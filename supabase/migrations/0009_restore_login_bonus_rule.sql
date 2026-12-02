-- 로그인 선물 지급 규칙 복구 — 0001~0008에 이어서 적용 (2026-12-02)
--
-- 문제: 0006이 ensure_user를 0003 기준으로 다시 만들면서 0004·0005의 수정이 사라졌다.
-- 그래서 로그아웃 → 새 익명 계정 생성 → "로그인 선물 3조각"이 매번 다시 지급됐다.
-- 수정: 0005의 지급 규칙(익명 제외, 검은고양이자리 먼저 → 로그인 선물 3조각)에
-- 0006의 referral_pending 신호를 합친다.
-- 주의: 앞으로 ensure_user를 다시 만들 때는 반드시 이 파일을 기준으로 할 것.

drop function if exists public.ensure_user();

create function public.ensure_user()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid             uuid := auth.uid();
  v_is_new          boolean;
  v_last_seen       timestamptz;
  v_gap_days        numeric;
  v_bonus           text := null;
  v_result          jsonb;
  v_completed       jsonb := '[]'::jsonb;
  v_days_away       int;
  v_login_result    jsonb;
  v_is_anon         boolean;
  v_referral_pending boolean;
begin
  if v_uid is null then
    raise exception 'not authenticated';
  end if;

  insert into users (id) values (v_uid)
  on conflict (id) do nothing
  returning true into v_is_new;
  v_is_new := coalesce(v_is_new, false);

  select last_seen_at into v_last_seen from users where id = v_uid for update;

  v_is_anon := coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false);

  -- 순서 중요: 검은고양이자리부터 통째로 완성시킨 다음, 로그인 선물(3조각)을 분배한다
  -- (그래야 로그인 선물이 검은고양이자리 마무리에 묻히지 않고 다음 별자리에 쌓인다)
  if not v_is_anon then
    v_login_result := jelly_grant_login_bonus(v_uid);
  end if;

  if not v_is_anon then
    v_result := jelly_grant_bonus(v_uid, 'first');
    if (v_result->>'granted')::boolean then
      v_bonus := 'first';
      v_completed := v_result->'completed';
    end if;
  end if;

  if v_bonus is null and not v_is_new then
    v_gap_days := extract(epoch from (now() - v_last_seen)) / 86400.0;
    if v_gap_days >= 7 then
      v_result := jelly_grant_bonus(v_uid, 'comeback');
      if (v_result->>'granted')::boolean then
        v_bonus := 'comeback';
        v_completed := v_result->'completed';
        v_days_away := floor(v_gap_days)::int;
      end if;
    end if;
  end if;

  select (referral_claimed_by_user_id is not null and not referral_reward_granted)
    into v_referral_pending
    from users where id = v_uid;

  update users set last_seen_at = now() where id = v_uid;
  perform jelly_ensure_current(v_uid);

  return jsonb_build_object(
    'bonus_granted', v_bonus,
    'completed', v_completed,
    'days_away', v_days_away,
    'login_jelly_granted', coalesce((v_login_result->>'granted')::boolean, false),
    'login_jelly_name', v_login_result->>'name',
    'referral_pending', coalesce(v_referral_pending, false)
  );
end;
$$;
grant execute on function public.ensure_user() to authenticated;
