---
type: design-doc
date: 2026-12-01
---
# 벼르기 — UI·UX 설계 원칙과 진단

'예쁘게'는 판단 기준이 될 수 없다. 이 문서는 **측정·검증할 수 있는 원칙**으로 화면을 진단하고, 그 결과를 디자인 시스템(토큰)으로 고정한 기록이다.

---

## 1. 용어집 (이 앱에 실제로 적용한 것)

### 1-1. 사용성 휴리스틱 (Nielsen, 1994/2020 개정)
| 용어 | 뜻 | 이 앱에서 |
|---|---|---|
| 시스템 상태의 가시성 (Visibility of system status) | 지금 무슨 일이 일어나는지 즉시 피드백 | 상단 HUD(레벨·연속일·오늘 n/20), 퀘스트 진행 막대, +XP 플로팅 |
| 현실 세계와의 일치 (Match between system and real world) | 사용자의 언어·개념 사용 | 메뉴를 '오늘/학습/논술/튜터/기록'처럼 수험생의 일과 단위로 명명 |
| 사용자 통제와 자유 (User control and freedom) | 비상구·되돌리기 | 게임 '포기', 벽돌 일시정지, 조립 칸 눌러 빼기 |
| 일관성과 표준 (Consistency and standards) | 같은 것은 같게 보이고 같게 동작 | 이모지·텍스트가 섞인 메뉴 → 같은 선 굵기의 SVG 아이콘 세트로 통일 |
| 오류 예방 (Error prevention) | 실수를 애초에 못 하게 | 미완성 조립이면 '정답 확인' 비활성, 기록 초기화는 확인 대화상자 |
| 회상보다 재인 (Recognition rather than recall) | 기억하게 하지 말고 보여 줄 것 | 하위 메뉴를 항상 보이는 세그먼트로 노출(숨은 메뉴 X) |
| 유연성과 효율 (Flexibility and efficiency) | 숙련자용 지름길 | 키보드 1/2/3 채점, ⌘+Enter 정답, 4지선다 숫자키 |
| 미니멀한 디자인 (Aesthetic and minimalist design) | 관련 없는 정보는 관련 있는 정보와 경쟁한다 | 홈 첫 화면에 '지금 할 일' 하나만 주 버튼으로 |
| 오류 인식·진단·복구 | 쉬운 말 + 원인 + 해결책 | API 401, 시트 연결 실패 문구에 해결 방법 포함 |
| 도움말과 문서 | 과업 중심의 짧은 도움말 | `사용법.md`, 빈 화면(empty state)마다 다음 행동 안내 |

### 1-2. 인지심리 기반 법칙 (Laws of UX)
| 용어 | 뜻 | 이 앱에서 |
|---|---|---|
| 힉의 법칙 (Hick's law) | 선택지 수가 늘면 결정 시간이 로그로 증가 | 1차 메뉴 8개 → **5개**, 나머지는 하위 세그먼트 |
| 피츠의 법칙 (Fitts's law) | 목표까지의 거리·크기가 도달 시간을 결정 | 모바일 1차 메뉴를 **하단 탭 바**(엄지 영역)로, 주 버튼 크게 |
| 야콥의 법칙 (Jakob's law) | 사용자는 다른 앱에서 익힌 방식을 기대 | iOS·Android 표준인 하단 5탭 + 상단 세그먼트 컨트롤 패턴 |
| 밀러의 법칙 / 청킹 (Miller's law, chunking) | 작업 기억은 7±2개, 묶으면 늘어남 | 8개 기능을 학습(3)·기록(2) 그룹으로 묶음, 연상 암기의 두문자도 같은 원리 |
| 도허티 임계값 (Doherty threshold) | 400ms 안에 반응해야 몰입 유지 | 상태 전환 160ms, 즉시 피드백, 스트리밍 응답 |
| 폰 레스토프 효과 (Von Restorff / isolation effect) | 하나만 다르면 그것이 기억·주목됨 | 화면당 채워진 주 버튼(primary)은 1개만 |
| 목표 기울기 효과 (Goal-gradient effect) | 목표에 가까울수록 더 노력 | 퀘스트마다 진행 막대, 여정 지도 D-n |
| 심미적 사용성 효과 (Aesthetic-usability effect) | 보기 좋은 화면을 더 쓰기 쉽다고 느낌 | 토큰 기반의 일관된 리듬으로 신뢰감 확보 |

### 1-3. 시각 디자인·게슈탈트
| 용어 | 뜻 | 이 앱에서 |
|---|---|---|
| 시각적 위계 (Visual hierarchy) | 크기·굵기·색·위치로 중요도 순서를 즉시 인지 | 문항 텍스트 18px/600을 화면 1순위로, 메타 정보는 12px 회색 |
| 근접성 (Proximity) | 가까운 것은 한 그룹 | 4pt 간격 체계로 그룹 안 8px · 그룹 사이 24px |
| 유사성 (Similarity) | 비슷하게 생긴 것은 같은 기능 | 채점 버튼은 같은 형태 + 의미 색(맞음 초록, 애매 주황, 틀림 빨강) |
| 공통 영역 (Common region) | 같은 테두리 안은 한 묶음 | 카드(surface) 하나 = 한 과업 |
| 대비 (Contrast) | 차이가 정보를 만든다 | 주 버튼만 채움, 나머지는 외곽선·톤 버튼 |
| 정렬 (Alignment) | 보이지 않는 선이 질서를 만든다 | 카드 안 좌측 정렬, 수치는 오른쪽 정렬 + 고정폭 숫자 |
| 여백 (White space / negative space) | 비어 있는 공간이 읽기를 돕는다 | 카드 안쪽 24px(모바일 16px) |

### 1-4. 타이포그래피
| 용어 | 뜻 | 이 앱에서 |
|---|---|---|
| 타입 스케일 (Type scale / modular scale) | 정해진 비율의 글자 크기 단계 | 12·14·16·18·22·28px 6단계만 사용 |
| 행간 (Line height / leading) | 줄 사이 간격 | 본문 1.6, 제목 1.3, 정답 본문 1.75 |
| 자간 (Tracking / letter-spacing) | 글자 사이 간격 | 제목 −0.01em |
| 행 길이 (Measure) | 한 줄 글자 수 | 본문 폭 최대 920px |
| 고정폭 숫자 (Tabular numerals) | 숫자 폭을 같게 해 흔들림 방지 | 타이머·XP·n/20에 `font-variant-numeric: tabular-nums` |
| 한글 줄바꿈 (`word-break: keep-all`) | 어절 단위로 줄바꿈 | 전역 적용 ('인출하 / 기'처럼 끊기지 않게) |
| 웹폰트 + 대체 글꼴 (Font fallback stack) | 웹폰트가 없으면 시스템 글꼴로 대체 | Pretendard Variable → Apple SD Gothic Neo → Noto Sans KR |

### 1-5. 레이아웃·간격
| 용어 | 뜻 | 이 앱에서 |
|---|---|---|
| 4pt/8pt 그리드 (Spacing scale) | 모든 간격을 4의 배수로 | 4·8·12·16·24·32·48 |
| 반경 스케일 (Corner radius scale) | 모서리 둥글기 단계 | 8·12·16·완전 원형 |
| 엘리베이션 (Elevation) | 그림자로 높이 표현 | 2단계만. 다크 모드는 그림자 대신 면 밝기 |
| 모바일 우선 / 반응형 중단점 (Breakpoint) | 좁은 화면부터 설계 | 720px 이하: 하단 탭 바, 범위 칩 가로 스크롤, 헤더 비고정 |
| 안전 영역 (Safe area inset) | 홈 인디케이터를 피함 | `env(safe-area-inset-bottom)` |
| 스크롤 스냅 (Scroll snap) | 가로 목록이 항목 단위로 멈춤 | 모바일 범위 칩 |

### 1-6. 색·접근성 (WCAG 2.2)
| 용어 | 뜻 | 이 앱에서 |
|---|---|---|
| 명도 대비 (Contrast ratio, SC 1.4.3 AA) | 일반 글자 4.5:1 이상 | 모든 글자·배경 조합 계산 검증: 본문 17.9:1, 보조 글자 7.3:1, 3단계 회색 5.1:1, 상태 색 4.6~5.6:1 (다크 6.6~14.9:1) |
| 터치 대상 크기 (Target size, SC 2.5.8 AA 24px / 2.5.5 AAA 44px) | 누르는 영역의 최소 크기 | 버튼·입력·목록 행 최소 44px, 칩 36px, 하단 탭 52px |
| 포커스 표시 (Focus visible, SC 2.4.7) | 키보드 위치가 보여야 함 | `:focus-visible` 2px 링 |
| 색에만 의존하지 않기 (Use of color, SC 1.4.1) | 색 + 글자/형태로 이중 표기 | 채점 버튼에 '맞음/애매/틀림' 글자, 완료 퀘스트에 ✓ |
| 동작 줄이기 (`prefers-reduced-motion`) | 움직임 민감 사용자 배려 | 전환·폭죽 효과 끔 |
| 색 역할 토큰 (Color roles) | 색을 '파랑'이 아니라 '역할'로 정의 | primary / on-primary / container / surface / text-2 … |
| 다크 모드 (Dark theme) | 역할 토큰만 바꿔 테마 전환 | 같은 토큰명, 값만 교체 |

### 1-7. 정보 구조·내비게이션·인터랙션
| 용어 | 뜻 | 이 앱에서 |
|---|---|---|
| 정보 구조 (IA, Information architecture) | 기능을 사용자의 멘탈 모델대로 분류 | 오늘 / 학습(문제 풀이·연상 암기·게임) / 논술 / 튜터 / 기록(통계·설정) |
| 멘탈 모델 (Mental model) | 사용자가 머릿속에 그린 구조 | '푼다'는 같은 행동이 3개 탭에 흩어져 있던 것을 '학습'으로 통합 |
| 점진적 공개 (Progressive disclosure) | 필요할 때만 더 보여 줌 | 하위 세그먼트, 연결 설정·내 목록 추가는 접이식 |
| 행동 유도 (CTA, Call to action) | 다음 행동을 명시하는 주 버튼 | 홈 '지금 할 일' 카드: 상태에 따라 인출 → 논술 → 보스전 → 흘려듣기 |
| 행동 유도성·기표 (Affordance / Signifier) | 눌릴 것처럼 보이게 | 버튼 44px + 테두리, 호버 시 배경 변화, 누름 시 1px 이동 |
| 빈 상태 (Empty state) | 아무것도 없을 때 다음 행동을 안내 | 게임·연상 암기의 첫 화면 안내문 |
| 세그먼트 컨트롤 (Segmented control) | 같은 맥락 안의 보기 전환 | 학습·기록의 하위 메뉴 |
| 하단 탭 바 (Bottom tab bar) | 모바일 1차 내비게이션 | 5개, 아이콘 + 글자 라벨(아이콘만 쓰지 않음) |
| 마이크로인터랙션 (Microinteraction) | 작은 피드백 단위 | 160ms 전환, 흔들림(오답), +XP |

### 1-8. 디자인 시스템
| 용어 | 뜻 | 이 앱에서 |
|---|---|---|
| 디자인 토큰 (Design token) | 디자인 결정을 이름 붙인 변수로 | `--c-*`(색), `--fs-*`(글자), `--s-*`(간격), `--r-*`(반경), `--elev-*`, `--target` |
| 별칭 토큰 (Alias token) | 옛 변수 → 새 역할 연결 | `--accent → --c-primary` 등. 게임 캔버스 코드는 수정 없이 새 색을 따름 |
| 버튼 위계 (Button hierarchy) | primary / secondary / tonal | 채움(주) 1개 · 외곽선(보조) · 톤(채점 상태) |
| 상태 (States) | 기본·호버·포커스·누름·비활성 | 모든 버튼·칩·입력에 5상태 정의 |

---

## 2. 이전 화면 진단 → 조치
| 문제 (이전) | 위반한 원칙 | 조치 |
|---|---|---|
| 같은 높이의 1차 메뉴 8개 + 모바일 가로 스크롤 | 힉의 법칙, 피츠의 법칙 | 1차 5개 + 하위 세그먼트, 모바일 하단 탭 바 |
| '푸는 곳'이 교육과정·연상 암기·게임 3곳에 흩어짐 | 정보 구조, 멘탈 모델 | '학습' 하나로 묶고 세그먼트로 전환 |
| 홈에 주 버튼이 없음 (무엇부터 할지 모름) | 시각적 위계, CTA, 미니멀 디자인 | '지금 할 일' 카드 하나만 primary |
| 메뉴에 이모지와 글자 혼용 | 일관성과 표준 | 선 굵기 1.8의 SVG 아이콘 5종으로 통일 |
| 글자 크기 12.5·13·14·15·17px 등 임의값 | 타입 스케일 부재 | 6단계 스케일로 고정 |
| 간격 4·6·7·9·10·14·18px 등 임의값 | 간격 체계 부재 | 4pt 스케일로 고정 |
| 버튼 높이 약 36px, 칩 약 28px | 터치 대상 크기 (WCAG 2.5.5) | 버튼 44px, 칩 36px, 하단 탭 52px |
| 보스전·채점 버튼이 빨간 외곽선으로 경고처럼 보임 | 대비 남용, 의미 색 오용 | 보스전은 보조 버튼, 채점은 톤 버튼 |
| 퀘스트 '완료 0', '도전 0' 같은 표기 | 현실 세계와의 일치, 일관성 | 모두 'n/목표' + 진행 막대 |
| 모바일에서 범위 칩 16개가 두 줄 이상으로 쌓임 | 미니멀 디자인, 점진적 공개 | 한 줄 가로 스크롤 + 스크롤 스냅 + 끝부분 페이드 |
| 모바일에서 고정 헤더가 화면의 1/4 차지 | 콘텐츠 우선 | 모바일은 헤더 비고정, 내비게이션은 하단 |
| 터치 기기에 키보드 단축키 안내 노출 | 맥락 불일치 | `(hover:none) and (pointer:coarse)`에서 숨김 |
| 한글이 어절 중간에서 줄바꿈 | 가독성 | `word-break: keep-all` |

구현 중 생긴 버그 하나: 헤더의 `backdrop-filter`가 `position: fixed`의 기준 영역(containing block)을 헤더로 바꿔 하단 탭 바가 화면 아래로 가지 않았다. 모바일에서는 헤더 블러를 끄는 방식으로 고쳤다.

---

## 3. 토큰 명세
- **색 (light / dark)**: surface `#ffffff / #1a1a1d`, bg `#f7f7f5 / #111113`, text `#17171a / #ededef`, text-2 `#56565d / #a8a8b0`, primary `#2b59c3 / #8fb0ff`, success `#1c7a4a`, warning `#8f5400`, danger `#b42318` (각 container 색 포함)
- **글자**: 12 · 14 · 16 · 18 · 22 · 28px, 행간 1.3 / 1.6
- **간격**: 4 · 8 · 12 · 16 · 24 · 32 · 48px
- **반경**: 8 · 12 · 16px · full
- **터치 대상**: 44px
- **동작**: 160ms, cubic-bezier(.2,.8,.2,1), reduced-motion이면 끔

## 4. 출처
- Nielsen Norman Group, *10 Usability Heuristics for User Interface Design* — https://www.nngroup.com/articles/ten-usability-heuristics/
- Jon Yablonski, *Laws of UX* — https://lawsofux.com/
- W3C, *Understanding SC 2.5.8 Target Size (Minimum)* — https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- W3C, *What's New in WCAG 2.2* — https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- The Decision Lab, *Progressive Disclosure* — https://thedecisionlab.com/reference-guide/design/progressive-disclosure
- IxDF, *Visual Hierarchy* — https://ixdf.org/literature/topics/visual-hierarchy
- 명도 대비 수치는 WCAG 상대 휘도 공식으로 직접 계산했다. 1.4.3의 4.5:1 기준은 이번 검색 결과로 다시 확인하지 못해 WCAG 원문 지식에 근거했다.
