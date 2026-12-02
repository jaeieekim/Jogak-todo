# 플레이풀 투두리스트

한국형 플레이풀 투두리스트 스타일은 DESIGN.md 참조: 밝은 화이트 위의 메인 오렌지, Pretendard 단일 서체, 넉넉한 라운드, 친근한 무드, 모바일 퍼스트 밀도.

## 1. 비주얼 테마 & 분위기

플레이풀 투두리스트. 화면이 마치 친구가 오늘 할 일을 챙겨주는 것처럼 읽힌다 — 밝은 화이트 서피스, 확신 있는 오렌지 하나, 넉넉한 라운드, 플랫 벡터로 그려진 체크마크·캘린더 일러스트. 브랜드는 따뜻하지만 유치하지 않다. 타이포는 기하학적으로, 카피는 쉽고 담백하게, 모든 CTA는 탭을 유도한다. 한국어 우선이지만 라틴 문자에서도 시스템이 유지된다.

무드: 친근하고, 다가가기 쉽고, 확신 있으며, 절대 차갑지 않게.

## 2. 컬러 팔레트 & 역할

```
--bg:              #ffffff   /* 캔버스 */
--bg-alt:          #f9fafb
--surface:         #f2f4f6   /* 쿨 그레이 서피스 리프트 */
--surface-2:       #FEF2E0   /* 콜아웃용 오렌지 틴트 워시 */
--text:            #191f28   /* 잉크에 가까운 색 */
--text-secondary:  #333d4b   /* 본문 */
--text-muted:      #6b7684
--text-dim:        #8b95a1
--border:          #e5e8eb
--border-strong:   #d1d6db

--accent:          #FF9E00   /* 메인 오렌지 — 주요 액션 + 브랜드 */
--accent-hover:    #E68E00
--accent-deep:     #B87100   /* 눌림 / 다크 변형 */
--accent-soft:     #FEF2E0   /* 틴트 콜아웃, 세컨더리 버튼 배경 */

--success:         #00C807   /* 그린, 성공 / 완료 */
--warning:         #f04452   /* 경고 / 주의 */
--danger:          #f04452   /* 삭제 / 실패 */
--info:            #3182f6   /* 블루, 정보 */
```

규칙: 브랜드 컬러는 메인 오렌지 하나뿐이다. 상태 컬러는 상태(성공·완료, 주의, 삭제·실패)에만 예약한다. 상태 컬러를 장식용으로 재사용하지 않는다. 오렌지 틴트 워시 `--surface-2`는 콜아웃과 세컨더리 버튼을 담당한다 — 브랜드를 부드럽게 만드는 장치다.

## 3. 타이포그래피 규칙

- **모든 텍스트는 `Pretendard` 단일 서체 사용.** 폴백: `-apple-system`, `BlinkMacSystemFont`, `Apple SD Gothic Neo`, 시스템 폰트. 다른 서체는 어떤 경우에도 혼용하지 않는다.
- **자간: 전체 텍스트에 −1% (`letter-spacing: -0.01em`) 통일 적용.** 헤드라인·본문·레이블·숫자 구분 없이 동일하다.
- **헤드라인 + 디스플레이:** Pretendard 웨이트 600–700.
- **본문 + UI:** Pretendard 웨이트 400/500. 행간 1.5. 헤드라인 행간은 1.4.
- **UI 레이블:** Pretendard 웨이트 500, 14–15px.
- **숫자:** 완료 카운트, 통계, 차트 전반에 고정폭 숫자(tabular figures) 적용. Pretendard의 `font-variant-numeric: tabular-nums` 활용.

스케일: 12 / 14 / 15 / 17 / 20 / 24 / 32 / 40 / 50 / 66.

히어로 헤드라인은 데스크톱 66px, 모바일 50px. 한글과 라틴 글리프는 Pretendard 안에서 동일한 메트릭을 공유한다.

## 4. 라운디드(코너 라디우스) 규칙

```
--radius-4:     4px    /* 태그, 뱃지, 칩 */
--radius-8:     8px    /* 버튼 (프라이머리·세컨더리·터셔리 공통) */
--radius-12:    12px   /* 카드, 인풋, 리스트 컨테이너 */
--radius-16:    16px   /* 바텀 시트, 모달 (상단 코너만) */
--radius-24:    24px   /* 대형 카드, 히어로 모듈 */
--radius-32:    32px   /* 풀스크린 시트, 온보딩 대형 컨테이너 */
--radius-full:  9999px /* 아바타, 프로필 이미지, 토글, 필 뱃지 */
```

규칙:
- 라디우스는 위 7개 토큰만 사용한다. 임의 값 금지. 네이밍은 값 그대로 (`radius/8` = 8px).
- 일반 컴포넌트(버튼·카드·인풋)는 `--radius-12`가 상한이다. 16 이상(16/24/32)은 시트·모달·히어로 모듈 같은 대형 컨테이너 전용. **예외**: 할일 카드(TodoCard)는 서비스 시그니처 요소로 `radius/16` 사용 — "할일 카드(TodoCard)" 섹션 참조.
- 같은 위계의 컴포넌트는 같은 라디우스를 쓴다 (모든 버튼 = 8px, 할일 카드는 16px 예외, 그 외 카드는 12px).
- 바텀 시트는 상단 두 코너에만 `--radius-16` 적용, 하단은 0.
- 중첩 시 안쪽 요소는 바깥보다 한 단계 작은 라디우스를 쓴다 (카드 12px 안의 버튼 8px, 히어로 모듈 24px 안의 카드 12–16px).

## 5. 컴포넌트 스타일링

**버튼**
- 프라이머리: 메인 오렌지 채움 `--accent`, 화이트 텍스트 `#ffffff`, 라운드 8px, 패딩 14/20, 웨이트 500. 호버: `--accent-hover`. 눌림: `--accent-deep`. 리프트 없음, 스케일 없음.
- 세컨더리: 오렌지 틴트 채움 `--surface-2`, 딥 오렌지 텍스트 `--accent-deep`, 라운드 8px. 이 두 단계 오렌지가 시그니처 위계다.
- 터셔리 / 링크: `--text-secondary`, 호버 시 오렌지 밑줄.
- 파괴적 액션: `--danger` 채움, 화이트 텍스트, 확인 모달에서만 사용.

**카드 / 리스트 아이템**
- 화이트 채움, 1px `--border`, 라운드 12px, 패딩 20. 그림자는 `0 1px 3px rgba(25, 31, 40, 0.04)` 하나만.
- 할일 카드 내부에는 구분선을 쓰지 않는다. 항목 간 구분은 스페이싱 토큰으로만.
- 호버: 1px `--border-strong`. 리프트 없음.

**할일 카드 (TodoCard)**
- 카드 패딩은 좌우·상하가 다르다: 좌우 `spacing/24`, 상하 `spacing/20`. (초기엔 `spacing/20` 균일로 잡았으나, 체크 컨트롤의 탭 타겟 여백까지 감안해 실측 조정함 — 아래 "체크 컨트롤" 참조)
- 헤더 행 높이 `spacing/32`(32px). 체크 컨트롤은 행 오른쪽 배치.
  - 원래 64px, 이후 44px를 거쳐 현재 `spacing/32` 토큰으로 정착. 체크박스가 헤더에서 체크리스트 쪽으로 이동하면서 64px의 근거(탭 타겟)가 사라졌고, 44px 자체도 스페이싱 토큰이 아니어서(시각적 상하 여백 팽창의 원인이기도 했음) 토큰 스케일 안의 32px로 축소함.
- 헤더 행과 체크리스트 사이 간격: `spacing/20`.
- 진행 도트: 지름 6px, 원 사이 간격 `spacing/4`. 미체크 `color/border/strong`, 체크 `color/action/primary`.
  - **예외 사유**: 체크·도트는 상태 피드백이 아니라 브랜드 경험의 핵심 접점이므로, 완료 표시에 상태색(`color/status/success`) 대신 `color/action/primary`를 사용한다.
- 라운드 `radius/16`.
  - **예외 사유**: 할일 카드는 서비스 시그니처 요소로 `radius/16`을 사용한다(일반 컴포넌트 12px 상한 예외). 임의 값이 아니라 시트·모달에 쓰이는 기존 `radius/16` 토큰을 그대로 재사용.
- 체크리스트의 모든 행(미니스텝 2개 + 원본 할 일)은 텍스트 길이와 무관하게 항상 세로 중앙 정렬(`items-center`)을 쓴다. 2줄로 넘어가는 경우는 실사용상 드물다고 보고 상단 고정 예외를 두지 않음 — 텍스트가 2줄이 되면 체크 컨트롤도 두 줄 블록 중앙으로 함께 내려간다.

*펼침 카드 (기본)*
- 보더 1px `color/border/default`, 라운드 `radius/16`(카드 공통 라운드 예외 — 위 참조).
- 그림자 유지 — 카드 공통 규칙 `0 1px 3px rgba(25, 31, 40, 0.04)` 하나만.
- 호버(웹): 1px `color/border/strong`, 리프트 없음 (카드 공통 규칙과 동일).

*완료 축소 카드*
- 배경 `color/surface/primary-subtle`, 보더 없음, 그림자 없음 — 펼침 카드보다 시각적으로 가라앉게. 라운드는 `radius/16` 동일(카드 공통 라운드 예외).
- 할일명 `color/text/subtle`, 진행 도트(●●●)는 `color/action/primary` 유지.
- 탭 피드백: `scale(0.98)`, 96ms ease-out (깊이·인터랙션 공통 규칙).

*체크 컨트롤 (행 오른쪽)*
- 원형, 시각 지름 24px, 탭 타겟은 `spacing/32`(32px) 토큰.
  - 원래 44×44(WCAG 접근성 권장 최소 탭 타겟)였으나, 44가 스페이싱 토큰이 아니라 카드 상하 여백을 시각적으로 부풀리는 원인이 돼서 `spacing/32`로 축소함 — 접근성 권장치보다는 작지만, 토큰 일관성을 우선함.
- 미체크: 1.5px `color/border/strong` 링, 배경 투명.
- 체크: `color/action/primary` 채움 + `color/text/on-primary` 체크마크.
- 원본 할 일 항목도 동일 스타일 (시간 표기만 없음).
- **정렬 보정**: 탭 타겟(32px)이 시각 원(24px)보다 커서, 별도 보정 없이는 시각 원이 반대쪽(텍스트 기준) 여백보다 안쪽에 위치한다. `spacing/4`만큼 안쪽으로 당겨 보정 — (32−24)/2=4로 **잔차 없이 정확히 일치**한다 (이전 44px 탭 타겟 때는 8px 보정에 2px 잔차가 있었음).

*내부 항목 행*
- 구분선 없음 (여백으로만 구분). 항목 간 세로 간격은 `spacing/4`.
- 스텝 문구 `color/text/default` 17px Regular, 시간 표기 `color/text/subtler` 14px + tabular-nums.
- 체크된 항목의 문구는 취소선 없이 `color/text/subtler`으로 색만 전환 (기존 구현 방식 유지).
- 행 높이는 고정값이 아니라 내용 기반 가변이다 (고정 높이는 헤더 행에만 적용, 현재 `spacing/32`).

**인풋**
- `--surface` 채움, 기본 상태에서 보더 없음, 라운드 12px, 패딩 16/20 (큰 탭 타겟).
- 포커스: 2px `--accent` 링, 오프셋 없음. 포커스 시 레이블이 위로 플로팅.
- 숫자 인풋(목표 개수, 날짜 등)은 오른쪽 정렬 + 고정폭 숫자 사용.

**토스트**
- 다크 서피스 `color/surface/inverse` 채움, 텍스트 `color/text/on-inverse`, 하단 고정, 콘텐츠 폭 전체를 채우는 넓은 가로폭.
- 패딩은 좌우·상하 동일하게 `spacing/20`.
- 그림자는 모달·바텀시트 공통 규칙 `0 8px 24px rgba(25, 31, 40, 0.08)`.
- 라운드 `radius/12` (일반 컴포넌트 공통 규칙, 예외 없음).

**생애 첫 완수 별점 팝업 (바텀 시트)**
- 별 5개: 시각 크기 40px, 탭 타겟은 `spacing/48`(48px). 채움 `color/action/primary`, 미채움 `color/border/strong`.
  - **탭 타겟 48 사유**: 팝업의 핵심 인터랙션이라 넉넉한 탭 영역을 우선한다. 카드 체크 컨트롤(`spacing/32`)보다 크게 잡되, 44px(비토큰) 대신 토큰 스케일 안의 `spacing/48`을 쓴다.
- 별 선택 시 별 아래에 점수별 라벨을 노출한다: ★1 "잘 모르겠어요" / ★2 "조금 아쉬워요" / ★3 "나쁘지 않아요" / ★4 "약간 도움됐어요" / ★5 "많이 도움됐어요!". 라벨은 `typography/size/15` + `color/text/default`, 실패·부정 어휘 없음(라이팅 톤 준수).
- 라벨 영역은 선택 전에도 고정 높이 `spacing/24`로 자리를 확보해 선택 시 레이아웃이 흔들리지 않게 한다.
- 세로 여백(토큰): 질문 문구→별 영역 `spacing/24`, 별→라벨 `spacing/8`, 별 영역(별+라벨)→[알려주기] 버튼 `spacing/32`.

**내비게이션**
- 모바일은 하단 탭 내비가 기본, 높이 56px, 아이콘 최대 5개, 활성 상태는 오렌지.
- 웹 상단 내비: 화이트 채움, 하단 1px `--border`, 활성 탭에 오렌지 밑줄.

**일러스트레이션**
- 플랫 벡터. 체크마크, 캘린더, 메모, 캐릭터. 일러스트당 2–3가지 색상, 오렌지 + 소프트 뉴트럴에서 추출.
- 포토리얼리즘 금지, 일러스트에 드롭 섀도 금지.

## 6. 레이아웃 원칙

- 모바일 퍼스트. 360–430px가 주 캔버스. 웹은 1200px 셸 안에서 최대 480px 콘텐츠 폭으로 모바일 컬럼을 미러링.
- 4px 베이스. 스페이싱 토큰 9종: 4 / 8 / 12 / 16 / 20 / 24 / 32 / 48 / 64. 네이밍은 값 그대로 (`spacing/16` = 16px). 토큰 외 임의 값 금지. (`spacing/64`는 온보딩 등 대형 히어로 화면의 상단 여백용으로 추가 — 일반 콘텐츠 블록 리듬 32–48px보다 큰 여백이 필요한 경우 한정)
- 콘텐츠 블록 사이 세로 리듬은 넉넉하게 (32–48px).
- 밀도 높은 리스트 뷰는 탭 타겟 준수를 위해 행 높이 64px.

## 7. 깊이 & 엘리베이션

소프트 섀도는 절제해서 허용 — 카드에는 `0 1px 3px rgba(25, 31, 40, 0.04)` 하나, 모달과 바텀 시트에는 `0 8px 24px rgba(25, 31, 40, 0.08)`. 뉴모피즘 금지. 섀도 중첩 금지. 탭 타겟은 짧은 scale(0.98) 눌림 피드백 (96ms ease-out).

### 7-1. 로딩 모션

로딩 연출은 **피드백 크기로 두 상황을 구분**한다 — 신규 할일 등록(큰 피드백)은 캐릭터 전체가 움직이고, 재생성(작은 피드백)은 해당 카드 안 인라인 로더만 움직인다.

- **마스코트 점프 (신규 등록 전용, 큰 피드백)**: 미니스텝 생성 중 마스코트 캐릭터가 리듬감 있게 점프하는 loop 애니메이션. 최고점 `translateY(-12px)`(`spacing/12` 값과 정렬), 한 사이클 700ms, `ease-in-out`, `infinite`. 생성 완료 시 정지하고 말풍선은 순간 반응 ①로 전환. **재생성에는 쓰지 않는다**(캐릭터 점프는 신규 등록에만).
- **인라인 재생성 로더 (재생성 전용, 작은 피드백)**: 카드 메뉴 [할일 다시 쪼개기] 또는 수정 후 [다시 쪼개기] 실행 시, 해당 카드의 체크리스트 자리에 표시. 진행 도트(ProgressDots)와 같은 6px `color/action/primary` 원 3개가 순차 펄스(opacity 0.3↔1, 900ms `ease-in-out` `infinite`, 원마다 스태거 지연) + 문구 "쪼개는 중이에요". 완료 시 로더가 사라지고 새 미니스텝을 표시한다.
- 두 연출 모두, 생성이 순식간에 끝나도 연출이 인지되도록 **최소 노출 시간 700ms**를 보장한다(생성 결과 내용에는 영향을 주지 않고 성공 노출 시점만 지연).

### 7-2. 온보딩 '쪼개기 시연' 모션

온보딩 화면의 상단(서비스명+설명)과 핵심 포인트 사이에 배치되는 시연 애니메이션. **무한 루프**로 반복 재생한다(최종 상태 유지 → 페이드아웃 → 재시작).

- **시퀀스**: ① 흰 카드 1장이 영역 세로 중앙에서 scale-y 확장으로 등장(ease-out 400ms, 좌 할일 텍스트 + 우 주요 버튼) → ② 600ms 대기 후 버튼 자동 눌림(`color/action/primary-pressed` 전환 + scale 0.98, 96ms)과 함께 버튼 우상단에서 조각 파티클 2개(진한 삼각형 `color/action/primary`, 옅은 비정형 사각형 `color/surface/primary-subtle`+얇은 `color/action/primary` 외곽선)가 퍼지며 페이드아웃 → ③ 버튼 페이드아웃, 카드엔 텍스트만 남음 → ④ 1차 분열: 스텝2(착수) 카드가 원본 바로 위로 먼저 등장(원본은 아래로 밀림) → 2차 분열: 스텝1(진입) 카드가 맨 위로 등장, 아래 두 장이 함께 한 칸 더 밀려 내려감(각 350ms, `translateY`만 사용) → ⑤ 순차 체크 후 최종 유지 → 페이드아웃 → 재생(무한 루프).
- **최종 배치(위→아래)**: 스텝1(진입) / 스텝2(착수) / 원본 — 실제 체크리스트 순서와 동일. **3장 전부 체크된 상태**로 유지.
- 각 카드 오른쪽에 실제 TodoCard 체크 컨트롤과 같은 스타일의 미니어처 체크(원형, 미체크 `color/border/strong` 링, 체크 시 `color/action/primary` 채움 + 체크마크, scale-in 팝 180ms)를 두고, 분열 완료 500ms 후 위→아래 순서로 순차 체크(스텝1→스텝2 300ms, 스텝2→원본은 400ms로 살짝 벌려 마지막 강조)한다.
- **파티클 색 근거**: 옅은 조각은 `color/primary/100`이 아니라 기존 `color/surface/primary-subtle`를 쓴다 — color/primary/100은 예비 Primitive로 아직 semantic이 없고, 일회성 파티클을 위해 토큰을 늘리지 않는다. `color/surface/primary-subtle`는 흰 카드 배경과 대비가 약해 얇은 `color/action/primary` 외곽선으로 형태를 보강했고, 두 조각은 비정형 사각형/삼각형으로 모양을 다르게 하고 스폰 위치를 분리해 겹치지 않게 한다.
- **스타일**: 데모 카드 화이트 + `radius/16` + 카드 공통 그림자, 데모 버튼은 주요 버튼 공통 스펙 그대로. 신규 토큰 없음.
- **레이아웃 안정**: 시연 영역 높이는 최종 3장 기준으로 고정 — 애니메이션 중 아래 콘텐츠가 밀리지 않는다. 카드 이동은 `translateY`만 사용해 레이아웃 리플로우가 없다.
- **접근성**: `prefers-reduced-motion: reduce`에서는 루프 없이 최종 상태(3장 전부 체크)만 정적으로 표시한다.
- **노출 조건**: 온보딩 화면 자체의 노출은 첫 방문 1회(홈 진입 시 localStorage 게이트) — 상세는 PRD 6번 "온보딩" 참조. 이 애니메이션은 온보딩 화면이 열릴 때마다 재생.
- 타이밍(딜레이·duration)·파티클 위치·체크 간격은 코드에서 const 상수로 관리해 값만 바꿔 튜닝할 수 있게 한다.

## 8. Do & Don't

**Do**
- 메인 오렌지를 유일하고 확신 있는 액센트로 사용한다.
- 프라이머리 오렌지와 오렌지 틴트 세컨더리를 짝지어 사용한다 — 이 두 단계가 시그니처다.
- 모바일에서는 페이지 전환 다이얼로그가 아닌 바텀 시트 모달을 쓴다.
- 완료 카운트·통계 등 모든 숫자는 고정폭 숫자로 렌더링한다.
- 카피는 담백한 한국어 / 영어로 쓴다 — 짧은 문장, 친근한 동사.

**Don't**
- 두 번째 고채도 브랜드 컬러를 도입하지 않는다.
- 일반 컴포넌트에 12px를 초과하는 라디우스를 쓰지 않는다 (버튼 8px, 카드 12px가 최대 — 16px 이상은 시트·히어로 모듈 전용). **예외**: 할일 카드(TodoCard)는 시그니처 요소로 `radius/16` 사용.
- 다크 모드를 기본 캔버스로 쓰지 않는다.
- 배경을 그라디언트로 채우지 않는다 (플랫 채움만).
- 한 화면에 타입 웨이트를 두 가지 이상 섞지 않는다.
- Pretendard 외 다른 서체를 혼용하지 않는다.

## 9. 반응형 동작

- 모바일이 기준이다. 데스크톱은 중앙 정렬된 480px 콘텐츠 레인 안에서 모바일 컬럼을 미러링.
- 히어로 헤드라인은 모바일에서 66 → 50으로 스케일.
- 모바일의 하단 탭 내비는 웹에서 동일한 5개 목적지를 가진 상단 내비가 된다.
- 640px 이하에서 모달은 풀스크린 시트가 된다.
- 360px 뷰포트에서 리스트는 풀블리드가 된다.

## 10. 에이전트 프롬프트 가이드

지향: 밝은 화이트 `#ffffff` 캔버스, 단일 메인 오렌지 `#FF9E00` 액센트와 오렌지 틴트 `#FEF2E0` 세컨더리 조합, Pretendard 단일 서체 + 전체 자간 −1%, 라디우스 토큰 7종(4/8/12/16/24/32/9999)만 사용 — 버튼 8px·카드 12px, 모바일 퍼스트 480px 콘텐츠 레인, 64px 탭 타겟 행 높이, 모든 카운트·통계에 고정폭 숫자, 체크마크·캘린더 플랫 벡터 일러스트, 모바일 바텀 시트 모달.

지양: 다크 모드 기본 마케팅, 멀티 액센트 팔레트, 그라디언트 채움, 드롭 섀도 과다 카드, 포토리얼 이미지, 토큰 외 임의 라디우스 값, 12px 초과 라디우스의 버튼·카드, 밀도 높은 데스크톱 우선 대시보드, 크롬 영역의 장식용 이모지, Pretendard 외 타 서체 혼용.

## 11. Variables 구조 (피그마 토큰, 2계층)

피그마 Variables 세팅 기준. **Primitive(원시값) → Semantic(의미값) 2계층 구조**로 등록한다.
Primitive는 색 자체의 이름과 헥스값만 가지며, Semantic은 용도 이름을 갖고 값은 Primitive를 참조(Alias)한다.
브랜드 컬러 교체 시 Primitive 값만 수정하면 Semantic 전체가 자동 반영된다.

### 1계층 — Primitive Color (원시값)

| 램프 | 변수명 | 값 | 비고 |
|---|---|---|---|
| primary | `color/primary/50` | #FEF2E0 | 틴트 |
| primary | `color/primary/100` | #FFE4BD | 예비 (호버 틴트 등) |
| primary | `color/primary/500` | #FF9E00 | 브랜드 기준색 |
| primary | `color/primary/600` | #E68E00 | 호버 |
| primary | `color/primary/700` | #B87100 | 눌림 |
| gray | `color/gray/0` | #FFFFFF | 화이트 |
| gray | `color/gray/50` | #F9FAFB | |
| gray | `color/gray/100` | #F2F4F6 | |
| gray | `color/gray/200` | #E5E8EB | |
| gray | `color/gray/300` | #D1D6DB | |
| gray | `color/gray/500` | #8B95A1 | |
| gray | `color/gray/600` | #6B7684 | |
| gray | `color/gray/800` | #333D4B | |
| gray | `color/gray/900` | #191F28 | 잉크 |
| success | `color/success/50` | #E6FAE7 | 예비 (완료 배경 등) |
| success | `color/success/500` | #00C807 | 성공 기준색 |
| danger | `color/danger/50` | #FEECEE | 예비 (경고 배경 등) |
| danger | `color/danger/500` | #F04452 | 경고·삭제 기준색 |
| information | `color/information/50` | #EAF3FE | 예비 (안내 배경 등) |
| information | `color/information/500` | #3182F6 | 정보 기준색 |

"예비" 스탑은 아직 semantic에서 참조하지 않는 확장용 값. 사용 시점에 semantic 변수를 추가해 연결한다.

### 2계층 — Semantic Color (의미값)

| 그룹 | 변수명 | 참조 (Primitive) | 용도 |
|---|---|---|---|
| border | `color/border/default` | `color/gray/200` | 기본 헤어라인, 카드 보더 |
| border | `color/border/strong` | `color/gray/300` | 호버, 강조 구분선 |
| text | `color/text/bold` | `color/gray/900` | 제목, 잉크 |
| text | `color/text/default` | `color/gray/800` | 본문 |
| text | `color/text/subtle` | `color/gray/600` | 보조 텍스트 |
| text | `color/text/subtler` | `color/gray/500` | 힌트, 캡션 |
| text | `color/text/on-primary` | `color/gray/0` | 오렌지 버튼 위 텍스트 |
| text | `color/text/on-inverse` | `color/gray/0` | 다크 서피스(토스트) 위 텍스트 |
| background | `color/background/default` | `color/gray/0` | 캔버스 |
| background | `color/background/subtle` | `color/gray/50` | 보조 배경 |
| surface | `color/surface/default` | `color/gray/100` | 인풋, 회색 리프트 |
| surface | `color/surface/primary-subtle` | `color/primary/50` | 콜아웃, 세컨더리 버튼 |
| surface | `color/surface/inverse` | `color/gray/900` | 토스트 등 강조 다크 서피스 |
| action | `color/action/primary` | `color/primary/500` | 메인 액션, 액센트 |
| action | `color/action/primary-hover` | `color/primary/600` | 호버 |
| action | `color/action/primary-pressed` | `color/primary/700` | 눌림, 틴트 위 텍스트 |
| status | `color/status/success` | `color/success/500` | 성공, 완료 |
| status | `color/status/warning` | `color/danger/500` | 경고, 주의 |
| status | `color/status/danger` | `color/danger/500` | 삭제, 실패 |
| status | `color/status/information` | `color/information/500` | 정보, 안내 |

**이름 규칙 (KRDS 네이밍 원칙 참고, 색상값은 기존 유지)**
- 모두 소문자, 줄임말 금지(`bg` ❌ → `background` ✅). 색 이름(orange, red) 대신 역할 이름(primary, danger)을 쓴다. gray는 그대로 쓴다.
- 순서는 `color/분류/변형(-상태)`. 피그마는 `/`로 묶고 코드는 `-`로 잇는다 (`color/text/bold` ↔ `--color-text-bold`). 코드의 Primitive는 `--primary-500`처럼 `color`를 생략한다.
- 텍스트 강도: `bold` > `default` > `subtle` > `subtler`. `primary`는 브랜드 오렌지 계열에만 쓴다.

Spacing·Radius·Typography는 값 자체가 이름인 원시값 네이밍이라 단일 계층으로 유지한다.

### Variables — Spacing

| 그룹 | 변수명 | 값 |
|---|---|---|
| spacing | `spacing/4` | 4 |
| spacing | `spacing/8` | 8 |
| spacing | `spacing/12` | 12 |
| spacing | `spacing/16` | 16 |
| spacing | `spacing/20` | 20 |
| spacing | `spacing/24` | 24 |
| spacing | `spacing/32` | 32 |
| spacing | `spacing/48` | 48 |
| spacing | `spacing/64` | 64 |
| radius | `radius/4` | 4 |
| radius | `radius/8` | 8 |
| radius | `radius/12` | 12 |
| radius | `radius/16` | 16 |
| radius | `radius/24` | 24 |
| radius | `radius/32` | 32 |
| radius | `radius/full` | 9999 |

### Variables — Typography

| 그룹 | 변수명 | 값 | 용도 |
|---|---|---|---|
| size | `typography/size/12` | 12 | 캡션 |
| size | `typography/size/14` | 14 | 보조 텍스트 |
| size | `typography/size/15` | 15 | UI 레이블 |
| size | `typography/size/17` | 17 | 본문 |
| size | `typography/size/20` | 20 | 소제목 |
| size | `typography/size/24` | 24 | 섹션 제목 |
| size | `typography/size/32` | 32 | 페이지 제목 |
| size | `typography/size/40` | 40 | 디스플레이 |
| size | `typography/size/50` | 50 | 히어로 (모바일) |
| size | `typography/size/66` | 66 | 히어로 (데스크톱) |
| line-height | `typography/line-height/body` | 1.5 | 본문·UI |
| line-height | `typography/line-height/heading` | 1.4 | 헤드라인 |
| letter-spacing | `typography/letter-spacing/default` | −1% | 전체 텍스트 통일 |

> **예외 — 입력 인포 툴팁**: 좁은 팝오버 안에서 2줄 문구의 밀도를 낮추기 위해 `typography/line-height/heading`(1.4)을 본문 텍스트(12px)에 재사용. 새 값을 만들지 않고 기존 헤드라인 행간 토큰을 그대로 참조하는 방식(`var(--line-height-heading)`)이며, 다른 본문·UI 텍스트는 1.5 유지.

### Text Styles

| 스타일 | 웨이트 | 사용처 |
|---|---|---|
| Bold | 700 | 히어로 헤드라인, 대형 디스플레이 |
| SemiBold | 600 | 섹션 헤드라인, 강조 숫자 |
| Medium | 500 | 버튼, UI 레이블, 탭 |
| Regular | 400 | 본문, 보조 텍스트 |

---

## 12. 보관소(은하수) 전용 테마 — 고정 다크 테마

> **보관소 화면(은하수·별자리 상세)은 밤하늘 콘셉트의 고정 테마이고, 시스템 다크모드 대응이 아니다.**
> 즉 `prefers-color-scheme`에 반응하지 않고, 라이트 모드 기기에서도 항상 이 어두운 톤으로 보인다. 홈 등 나머지 화면은 지금처럼 라이트 고정이며, 이 절의 토큰은 보관소 화면에서만 쓴다.

**섹션 1~11(Primitive→Semantic 2계층)과는 별도의, 독립된 1계층 토큰 세트다.** Figma 시안(Mobile Dark Theme Galaxy)의 CSS 변수 이름을 그대로 가져와 `--color-vault-*` 접두어만 붙인다 — 값은 시안과 정확히 같고, 반올림하지 않는다.

### Vault Color (Figma 변수 1:1 대응)

| Figma 변수 | 프로젝트 변수 | 값 |
|---|---|---|
| `--sky-deep` | `--color-vault-sky-deep` | #070417 |
| `--sky-mid` | `--color-vault-sky-mid` | #140B34 |
| `--sky-violet` | `--color-vault-sky-violet` | #241454 |
| `--sky-glow` | `--color-vault-sky-glow` | #3A2B7A |
| `--foreground` | `--color-vault-foreground` | #EEF0FF |
| `--muted-foreground` | `--color-vault-muted-foreground` | #9B93C9 |
| `--faint` | `--color-vault-faint` | #4A4472 |
| `--amber` | `--color-vault-amber` | #FFC24D |
| `--amber-soft` | `--color-vault-amber-soft` | #FFDF9E |
| `--jelly-a` | `--color-vault-jelly-a` | #B48BFF |
| `--jelly-b` | `--color-vault-jelly-b` | #6FD6FF |
| `--jelly-c` | `--color-vault-jelly-c` | #FF9ECB |

**Figma 코드에 변수 없이 반복 등장하는 색(이름이 없어 그대로 옮길 수 없던 것)도 같은 방식으로 등록한다** — 값은 Figma 인라인 rgba에서 그대로 추출:

| 프로젝트 변수 | 값 | 원본(Figma 인라인) |
|---|---|---|
| `--color-vault-white` | #FFFFFF | 카드 테두리, 별 점 등 다수 |
| `--color-vault-black` | #000000 | 그림자, 젤리 눌림 자국 |
| `--color-vault-mascot-bg` | #1E1442 | `rgba(30,20,66,*)` (마스코트 말풍선 배경) |
| `--color-vault-link-line` | #BEB6E8 | `rgba(190,182,232,*)` (별자리 간 연결선) |

**투명도가 섞인 색(예: 시안의 `rgba(20,11,52,0.6)` 유리 배경)은 새 토큰을 또 만들지 않고, 위 토큰에 `color-mix()`로 투명도만 얹어 재현한다** — 예: `color-mix(in srgb, var(--color-vault-sky-mid) 60%, transparent)`. 색상값 자체가 항상 토큰에서만 나오므로 컴포넌트 코드에 헥스·rgba 숫자가 직접 박히지 않는다.

**별자리별 발광 색(HUE, 동물마다 다른 13색)은 이 토큰 목록에 넣지 않는다.** 별자리 모양(별 좌표)과 함께 교체될 콘텐츠 데이터라서 `lib/constellationShapes.js`에 좌표와 나란히 둔다 — 디자인 시스템 토큰이 아니라 별자리별 에셋의 일부로 취급.

### Vault Typography

폰트 패밀리는 새로 만들지 않고 기존 `--font-family-base`(Pretendard)를 그대로 쓴다. **사이즈만** 시안 값 그대로 전용 토큰으로 등록한다(기존 10종 사이즈 스케일에 억지로 맞추지 않음):

| 프로젝트 변수 | 값 | 용도 |
|---|---|---|
| `--font-size-vault-12` | 12px | 별자리 이름 라벨 |
| `--font-size-vault-13` | 13px | 보조 문구, 캡션, 칩 텍스트 |
| `--font-size-vault-26` | 26px | 별자리 상세 제목 |

행간·자간은 보관소 화면에서도 전역 규칙(자간 −1%)을 따른다.

### 적용 범위와 금지사항 예외

- 위 토큰은 `app/vault/**`와 `components/vault/**` 안에서만 쓴다. 다른 화면에서 이 토큰을 쓰지 않는다.
- 이 화면에 한해 그라디언트·블러·글로우(box-shadow 다중 레이어)를 허용한다. 나머지 화면은 기존 금지 규칙(섹션 8 Don't) 그대로 유지.
- 별자리 모양 좌표(`lib/constellationShapes.js`)와 별자리 상세의 캐릭터 젤리 이미지(`public/vault/`)는 임시 에셋이며, 각각 그 파일만 바꾸면 교체된다(컴포넌트 로직 수정 불필요).

모든 Text Style의 서체는 Pretendard, 자간 −1% 고정. 사이즈 × 웨이트 조합으로 스타일을 등록한다 (예: `Heading/24-SemiBold`, `Body/17-Regular`, `Label/15-Medium`).
