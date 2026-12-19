---
title: "충분히 풀린 문제"
url: https://raskell.io/ko/articles/solved-enough/
author: Raffael Schneider
date: 2026-12-14
description: "2026년에 저는 소프트웨어 엔지니어링이 대체로 풀린 문제라고 생각하게 되었습니다. 그것이 무슨 뜻인지, 흥미로운 일이 다음에 어디로 가는지, 제가 어떻게 틀릴 수 있는지를 씁니다."
tags: [ai-engineering, machine-learning, forecasting, interfaces, life-sciences, fractals, robotics, openai, google-deepmind, nvidia]
lang: ko
translation_of: https://raskell.io/articles/solved-enough/
---

# 충분히 풀린 문제

## 요약

2026년의 어느 시점에 저는 어떤 소프트웨어를 만들 수 있느냐고 묻기를 그만두었습니다. 소프트웨어 엔지니어링은 이제 충분히 풀렸고, 그래서 관심은 그것을 무엇에 적용하느냐로 옮겨 간다고 생각합니다. 벤치마크는 이것을 증명하지 않으며, 어떤 증거는 반대쪽을 가리킵니다. 이것은 1년 동안 만들어 본 경험에서 나온 판단이고, 저는 그것이 어디서 더 이상 성립하지 않는지 밝힙니다. 다음 혁신은 프로세서를 위해 규칙을 쓰는 사람들보다, 세상에 관한 데이터로 학습하는 쪽에서 더 많이 나올 것입니다. 생성 모델만이 아니라 모든 종류의 머신러닝으로입니다. 저는 먼저 로봇, 지도, 농장과 함께 오는 물리적 AI를 예상합니다. 그다음은 아무도 연결하지 않은 데이터를 잇는 온톨로지, 2028년 무렵 일상적 인터페이스가 되는 음성, 그리고 더 나중에 생명과학입니다. 콘텐츠는 프랙털처럼 점점 더 잘게 나뉜 틈새로 갈라질 것이고, 거기서 어려운 부분은 지금도 그렇듯 찾아내는 일일 것입니다. 엔지니어에게 남는 것은 관리자의 절반이 만드는 사람의 절반과 합쳐진 일입니다. 무엇이 있어야 하는지 말하고, 돌아온 것을 판단하고, 위험을 보면서 결정하는 일이며, 폭넓음과 안목이 함께합니다.

제 경력 대부분 동안 어떤 아이디어에 대한 첫 질문은 그것을 만들 수 있느냐였습니다. 사람이 있는가, 1년이 걸리는가, 프로덕션에서 버티는가. 올해 어느 시점에 저는 제가 그 질문을 그만두었다는 것을 알아차렸습니다. 지금 제가 묻는 것은 그것이 있어야 하는가, 그리고 그것이 세상에 대해 무엇을 알아야 하는가입니다.

그것은 한순간에, 한곳에서 일어나지 않았습니다. 대기업이 흔히 그렇듯 최전선보다 조금 뒤처져 있는 제 본업에서는, 무엇을 만들 수 있는가에 관한 대화가 무엇을 만들어야 하는가에 관한 대화로 바뀌었습니다. 밤에 제 프로젝트를 할 때 저는 코드를 직접 쓰기를 그만두었습니다. 무엇을 만들지 정하고, 그것을 적고, 에이전트에게 넘기고, 돌아온 것을 확인합니다. 프로그래머의 일이라기보다 관리자의 일입니다. 그리고 더 넓은 커뮤니티, X와 LinkedIn과 동료들 사이에서는 사례들이 더 이상 놀랍지 않게 되었습니다.

12월에 제가 읽은 사례는 [RSCode](https://github.com/rokartur/rscode)입니다. Artur Rok이 Visual Studio Code 1.150.0을 네이티브 Rust 애플리케이션으로 옮긴 것입니다. 그 README에 따르면, 이것은 2026년 11월 23일부터 12월 11일 사이에 AI 에이전트가 1,997개 세션에 걸쳐 썼고, 정가로 약 10,400달러어치인 187억 토큰이 들었습니다. README는 이것이 다루는 VS Code의 442개 부분이 원본과 일대일로 일치하고, 확장 기능이 바뀌지 않은 채로 돌며, VS Code가 1,153 MiB를 쓰는 곳에서 최대 199 MiB의 메모리를 쓴다고 보고합니다. 저는 그 숫자들을 확인하지 않았고, 그래도 믿습니다. 그 안의 어느 것도 이제 저를 놀라게 하지 않기 때문이고, 바로 그것이 변화입니다. 1년 전이라면 3주 만에 다시 만든 편집기는 뉴스거리였을 것입니다. 지금은 많은 사례 중 하나입니다. 기존 프로그램의 복제, Rust로 다시 쓴 것, 디컴파일해 공개적으로 다시 만든 폐쇄형 프로그램. 하나의 필요나 한 사람을 위해 맞춤으로 만든 소프트웨어가 일반적인 것이 되었습니다.

그중 많은 것이 Rust로 되어 있고, 저는 그것이 좋은 일이라고 생각합니다. 에이전트가 코드를 쓸 때 가질 가치가 있는 언어는, 사람이 결과를 읽기도 전에 컴파일러가 가장 많은 실수를 거부하는 언어입니다. 저는 [Almost Irrelevant](https://raskell.io/articles/almost-irrelevant/)에서 더 긴 논증을 폈습니다. 언어의 선택은 예전보다 훨씬 덜 중요하고, 그것이 아직 중요한 곳에서는 Rust를 가리킵니다. 제 생각에 Rust는 에이전트 시대의 언어, 그 시대가 가진 성배에 가장 가까운 것이 되었습니다.

저는 제가 뜻하는 것보다 크게 들리는 결론에 이르렀습니다. 소프트웨어 엔지니어링은 대체로 풀렸습니다. 이 글은 제가 그것으로 무엇을 뜻하는지, 왜 몇몇 좋은 증거에도 불구하고 그렇게 믿는지, 그리고 흥미로운 일이 여기서부터 어디로 간다고 생각하는지에 관한 것입니다.

## 풀렸다는 말로 제가 뜻하는 것 {#what-i-mean-by-solved}

다리 건설은 풀린 문제입니다. 사람들은 여전히 다리를 짓고, 그것은 여전히 기술이 필요하며, 이따금 하나가 무너집니다. 하지만 주어진 너비의 강을 건널 수 있느냐는 더 이상 열린 질문이 아닙니다. 남은 질문은 다리가 어디에 놓여야 하는지, 누가 비용을 대는지, 그리고 그것이 건너편 마을에 무엇을 하는지입니다.

제가 뜻하는 것은 그런 의미입니다. 프로그램이 무엇을 해야 하는지에 대한 명확한 기술이 주어지면, 동작하는 프로그램을 얻는 것은 일상, 비용, 인내의 문제가 되었습니다. 무게는 그 문장의 앞 절반에 있습니다. 명확한 기술은 언제나 드문 부분이었고, 이 직업의 역사 대부분 동안 그것은 프로그래밍이라는 일 안에 숨어 있었습니다. 타이핑하는 동안 자신이 무엇을 뜻하는지 알게 되었습니다. 타이핑이 그 사이에 생각할 수 있을 만큼 느렸기 때문입니다. 이제 타이핑은 몇 분이 걸리고, 예전에 그 과정에서 일어나던 생각은 그 전에 일어나야 하며, 그렇지 않으면 전혀 일어나지 않습니다. 병목은 상류로, 원하는 것을 말해야 하는 사람에게로 옮겨 갔습니다. [The Behavioural Turn](https://raskell.io/articles/the-behavioural-turn/)에서 저는 우리가 소프트웨어를 그것이 어떻게 하는지 읽는 것보다 그것이 무엇을 하는지로 점점 더 판단한다고 썼습니다. 그것과, 언어의 줄어드는 무게는 같은 것의 증상입니다.

측정치는 이 문제를 결론짓지 못합니다.

| 풀렸다는 쪽을 가리키는 것 | 그 반대를 가리키는 것 |
|---|---|
| SWE-bench Pro에서 공개 점수가 약 8개월 만에 23.3%에서 80.3%로 올랐습니다 (OpenAI, 2026년 7월) | 같은 글은 그 과제의 약 30%가 망가져 있다고 말하며, OpenAI는 오염되었다는 이유로 2월에 SWE-bench Verified 보고를 중단했습니다 |
| METR는 11월에, 에이전트가 완수할 수 있는 과제의 길이가 대략 3.6개월마다 두 배가 된다고 추정했습니다 | METR는 3월에, 벤치마크의 테스트를 통과하는 풀 리퀘스트의 약 절반을 메인테이너가 병합하지 않으리라는 것을 발견했습니다 |
| METR의 개발자 연구에서, 2025년에 측정된 속도 저하가 2026년 초에는 속도 향상으로 바뀌었습니다 | METR는 그 새 데이터를 신뢰할 수 없는 신호라고 부르며, 2025년 DORA 보고서는 AI 사용이 더 낮은 전달 안정성과 함께 간다는 것을 발견했습니다 |

그러니 벤치마크는 스스로 닳아 가는 시험에서의 빠른 진전을 보여 줍니다. 제 주장은 덜 깔끔한 것에 기대고 있습니다. 본업이 있는 한 사람인 제가 리버스 프록시 하나, 게임 엔진 셋, 컴파일러 프런트엔드 하나, 언어 앱 하나, 판타지 콘솔 하나를 만든 1년, 그리고 소프트웨어가 한 번도 저를 멈춰 세우지 않은 1년입니다. 그것은 일화이고, 저는 그것을 일화로 받아들입니다. 하지만 제가 이야기하는 무언가를 만드는 사람들이 같은 것을 보고한다는 점, 그리고 제가 듣는 반론이 대부분 마지막 10퍼센트에 관한 것이라는 점을 알아차립니다.

그것이 성립하지 않는 곳이 세 군데 있고, 그 셋에는 공통점이 있습니다.

첫째는 적대자가 있는 소프트웨어입니다. 사용자를 위해 작동하기만 하면 되는 프로그램은, 누군가 영리한 사람이 그것을 실패하게 만들려고 하는 동안에도 계속 작동해야 하는 프로그램과는 다른 문제입니다. 테스트를 통과하는 코드를 생성하는 것은 아무도 테스트를 쓰지 않은 입력에 대해 아무것도 알려 주지 않으며, 공격자는 바로 그곳에 삽니다. 웹 애플리케이션 방화벽을 튜닝해 본 사람이라면 어려운 부분이 필터를 쓰는 일이었던 적은 한 번도 없다는 것을 압니다.

둘째는 실수가 목숨을 앗아 가는 소프트웨어입니다. 의료 기기, 비행 제어, 신호소입니다. 거기서도 코드는 비싼 부분이었던 적이 없습니다. 비싼 부분은 그것이 옳다는 논증이며, 다른 누군가가 확인할 수 있도록 적혀 있어야 합니다. 그리고 그 논증은 코드가 싸졌다고 해서 싸지지 않습니다.

셋째는 더 이상 아무도 이해하지 못하는 오래되고 큰 코드베이스입니다. 모델은 사람보다 빨리 그것을 읽을 수 있지만, 읽는 것은 이해하는 것이 아니며, 어떤 분기가 왜 있는지에 대한 지식은 흔히 그것을 쓴 사람과 함께 건물을 떠났습니다. 이 셋이 공유하는 것은 어려움이 코드 바깥에 있다는 점입니다. 상대에게, 증명에, 기억에 있습니다. 그것이 또한 제가 이 셋이 몇 년 더 어려운 채로 남으리라고 예상하는 이유입니다. 충분히 풀린 것은 끝난 것과 같지 않습니다.

## 규칙을 쓰던 시대 {#the-rule-writing-era}

70년 동안 소프트웨어는 이런 뜻이었습니다. 사람이 세상의 한 조각을 이해하고, 그 이해를 규칙으로 바꾸고, 그 규칙이 프로세서에 대응됩니다. 우리는 그 규칙을 비즈니스 로직이라고 불렀습니다. 은행의 이자 계산, 라우팅 테이블, 세금 신고서는 모두 이런 종류이고, 이것은 사람들이 규칙을 아는 곳이라면 어디서든 작동합니다.

사람들이 규칙을 모르는 곳에서 우리는 휴리스틱을 썼습니다. 규칙의 모양을 한 추측입니다. 엄청난 엔지니어링 노력이 거기로 갔습니다. 초기 스팸 필터는 금지어 목록이었고, 각 목록은 그 단어를 틀리게 쓰는 법을 배운 스패머들에게 몇 주 안에 뚫렸습니다. 사기 탐지는 손실이 날 때마다 하나씩 추가된 천 개의 임계값이었습니다. 사진에서 얼굴을 알아보는 것은 연구자가 가장자리와 눈이 어떻게 생겼는지 손으로 기술하는 것을 뜻했습니다. 그 모두가 조금은 작동했고, 그 모두가 같은 모양이었습니다. 결과가 좋아야 할수록 누군가 더 많은 규칙을 써야 했고, 모든 규칙은 세상이 그것을 쓴 사람과 의견을 달리할 수 있는 자리였습니다. 이 셋은 이제 대부분 학습으로 이루어지고, 저는 그 목록이 돌아오기를 바라는 사람을 아무도 모릅니다.

다른 길은 한동안 기술되어 왔습니다. Andrej Karpathy는 2017년에 그것을 Software 2.0이라고 불렀고, “*실제 세계의 문제 중 상당 부분은 프로그램을 명시적으로 작성하는 것보다 데이터를 모으는 것(또는 더 일반적으로, 바람직한 행동을 식별하는 것)이 훨씬 쉽다는 성질을 가지고 있다*”고 관찰했습니다. Rich Sutton의 에세이 *The Bitter Lesson*은 2019년에 역사적 논거를 제시했습니다. 수십 년의 AI 연구에서, 계산에 따라 확장되는 일반적 방법인 탐색과 학습이 사람이 손으로 넣은 지식을 이겼다는 것입니다. Sutton의 강조점은 계산에 있습니다. 이 글에서 제 강조점은 학습에 무엇을 먹이느냐에 있습니다.

날씨는 제가 아는 가장 깔끔한 사례입니다. 수치 예보는 규칙 쓰기의 위대한 성취 중 하나입니다. 대기의 물리학을 코드로, 존재하는 가장 큰 컴퓨터 몇 대 위에서 돌립니다. 2023년 Google DeepMind는 GraphCast를 발표했습니다. 40년의 기록된 날씨로 학습하고, 열흘 예보를 1분 안에 만들어 내는 모델입니다. 2025년 2월 25일 유럽중기예보센터(ECMWF)는 자체 학습 모델 AIFS를 운영에 들였고, 많은 지표에서 최대 20%의 향상을 대략 천분의 일의 에너지로 이루었다고 보고했습니다. 아무도 더 나은 방정식을 입력하지 않았습니다. 모델은 이미 있던 데이터에 맞춰졌습니다.

*Two ways to get a forecast*

```text
  RULES     a person understands the world
               -> writes the equations as code
               -> the processor runs them
            better result = a better understanding, typed in

  LEARNING  the world is measured, for years
               -> a model is fitted to the measurements
               -> the model is asked
            better result = better data, or more of it
```

단서가 중요합니다. ECMWF는 자신의 학습된 예보가 시작 조건을 만들기 위해 여전히 물리 기반 자료 동화에 의존한다고 말합니다. 옛 코드는 사라지지 않았습니다. 규칙이 알려져 있고 정확한 곳으로 옮겨 갔습니다. 저는 그 패턴을 어디서나 예상합니다. 규칙이 있는 곳에는 규칙, 없는 곳에는 학습입니다.

우리가 여기에 이른 방식에는 아이러니가 있습니다. 규칙 기반 소프트웨어를 싸게 쓸 수 있게 만든 시스템은 그 자체가 학습된 것입니다. 옛 의미로는 아무도 프로그래밍하지 않은 언어 모델이, 이제 옛 종류의 프로그램 대부분을 씁니다. 그것이 사실이 되면 규칙은 배관이 되고, 드문 것은 세상에 관한 데이터와 그것을 쓸 판단력입니다. 저는 한 산업에 대해 그 논증을 [The Original Data Company](https://raskell.io/articles/the-original-data-company/)에서 폈고, 일반 규칙을 노트 하나에 적었습니다. [모델은 길을 보는 쪽에게 간다](https://raskell.io/notes/the-model-goes-to-whoever-sees-the-road/)는 것입니다.

예측에 들어가기 전에 하나만 더 말하겠습니다. 제가 머신러닝이라고 할 때는 그 전부를 뜻합니다. GraphCast는 그래프 신경망입니다. 뒤에 나오는 분무기는 컴퓨터 비전을 씁니다. 사기 탐지 모델은 흔히 표 위의 부스팅 트리입니다. 생성 모델은 마땅히 주목을 받지만, 아래에서 제가 기술하는 것 대부분은 챗봇이 필요하지 않습니다.

## 제가 예상하는 것, 그리고 그 시기 {#what-i-expect-and-when}

| 무엇 | 흔한 것이 되리라고 예상하는 시기 | 제가 틀렸음을 보여 줄 것 |
|---|---|---|
| 물리적 AI: 로봇, 그리고 감지하는 기계 | 2027년 | 학습된 제어가 데모에 머물고, 공장은 계속 프로그래밍된 팔만 삼 |
| 지구 데이터: 지도, 농장, 큰 물리적 시스템 | 2027년부터, 조용히 | 데이터가 닫힌 채로 남거나, 쓰이지 않은 채로 남음 |
| 온톨로지: 아무도 연결하지 않은 데이터를 연결 | 2027년, 먼저 기업 안에서 | 모델이 원시 데이터를 충분히 잘 읽어서 아무도 신경 쓰지 않음 |
| 일상적 인터페이스로서의 음성 | 2028년 무렵 | 2029년에도 저는 대부분의 일에 여전히 웹 양식을 채움 |
| 생명과학 | 그 뒤 | 더 일찍 옴, 그렇다면 저는 기쁠 것 |
| 점점 더 잘게 나뉜 틈새의 콘텐츠 | 이미 시작됨 | 틈새는 만들어지지만 결코 발견되지 않음 |

### 세상에 닿는 기계 {#machines-that-touch-the-world}

저는 다음 흥분의 주기가 물리적 AI의 것이라고 생각합니다. 먼저 로봇이지만, 분무기에서 창고, 건물에 이르기까지 감지하고 행동하는 모든 기계이기도 합니다.

기반은 휴머노이드에 관한 이야기가 암시하는 것보다 큽니다. 국제로봇연맹은 2025년에 설치된 산업용 로봇을 60만 대가 넘게, 가동 중인 것을 500만 대로 셌습니다. 그것들은 대부분 프로그래밍된 팔, 강철로 된 규칙 쓰기의 시대입니다. 제가 예상하는 변화는 그것들이 프로그래밍되기를 그치고 가르침을 받기 시작하는 것입니다.

냉정한 숫자는 휴머노이드 제조사에게서 나옵니다. 1월의 한 인터뷰에 관한 보도에 따르면, UBTech의 Walker S2는 사람 생산성의 30에서 50퍼센트에 이르며, 그것도 특정 과제에서만입니다. 그것이 오늘날 학습된 제어가 있는 곳이고, 제가 결과가 아니라 흥분에 대해 2027년이라고 말하는 이유입니다. 세상 속에서 행동하는 것은 또한 어떤 지능에게든 진짜 시험이며, 저는 그것을 [in vivo, not in vitro](https://raskell.io/notes/in-vivo-not-in-vitro/)에서 주장했습니다.

### 데이터셋으로서의 지구 {#the-earth-as-a-dataset}

덜 화려하지만, 저는 적어도 그만큼 중요하다고 생각합니다. 지리 정보, 농업, 그리고 그것을 AI라고 부른 적 없는 사람들이 수십 년 동안 측정해 온 다른 큰 물리적 시스템입니다.

2025년 7월 Google DeepMind는 AlphaEarth Foundations를 공개했습니다. 위성 관측을 땅의 모든 10미터 곱하기 10미터 칸에 대한 압축된 기술로 바꾸는 모델이며, 해마다 발행됩니다. Overture Maps Foundation은 이제 25억 개 건물과 8,800만 곳의 장소에 대한 개방 데이터를 제공합니다. John Deere는 식물 하나하나를 보고 잡초에만 뿌리는 See & Spray 기계가 2025년에 500만 에이커가 넘는 면적을 다루었고, 제초제를 거의 절반만 썼다고 보고합니다. 그 마지막 수치는 회사 자신의 것이고, 저는 그것을 다른 누군가가 측정한 것을 보고 싶습니다. 하지만 모양은 맞습니다. 카메라 하나, 모델 하나, 노즐 하나, 그리고 데이터셋으로서의 밭입니다.

### 다시, 온톨로지 {#ontologies-again}

2001년 5월 Tim Berners-Lee, James Hendler, Ora Lassila는 *Scientific American*에서 시맨틱 웹을 “별개의 웹이 아니라 현재 웹의 확장”으로 기술했습니다. 그 안에서 데이터는 자기 의미를 지니고 다니며, 그래서 기계가 그것을 다룰 수 있습니다. 그것은 그들이 바란 대로 일어나지 않았습니다. 데이터를 손으로 기술하는 것은 너무 적은 보상에 비해 너무 많은 일이었습니다.

저는 그것이 돌아오고 있다고 생각하며, 그 이유는 그들이 계획할 수 없었던 것입니다. 독자가 도착했습니다. 에이전트는 한 시스템의 이 고객이 다른 시스템의 저 보험 계약자이고, 지도 위의 건물이 계약서 안의 보험 목적물이라는 것을 알아야 합니다. 그런 관계는 제가 가치의 많은 부분이 나오리라고 예상하는 곳이며, 특히 아직 아무도 연결하지 않은 데이터 집합들 사이에서 그렇습니다. 그것이 제가 [IT Intelligence](https://raskell.io/articles/it-intelligence/)에서 향해 가고 있는 것이고, 이 사이트가 [자기 온톨로지](https://raskell.io/ko/ontology/)를 선언하는 이유입니다. 표준도 여전히 움직이고 있습니다. RDF 1.2는 11월에 W3C에서 Candidate Recommendation Draft에 이르렀습니다.

반론은 강합니다. 모델은 엉망인 것을 잘 읽으니, 어쩌면 아무도 깔끔한 층이 필요하지 않습니다. 제 답은, 모델은 관계를 추측할 수 있지만 조직은 그것을 확인할 수 있어야 하고, 확인할 수 있는 것은 적혀 있어야 한다는 것입니다. 그것을 적는 비용도 무너졌습니다. 에이전트가 초안을 쓸 수 있기 때문입니다. 사람에게 남는 것은 [주석](https://raskell.io/notes/the-annotations-are-the-most-valuable-records/)입니다. 지도가 틀린 곳들입니다.

### 음성과 대화 {#voice-and-conversational}

저는 음성과 대화가 소프트웨어를 다루는 일상적인 방식이 되고, 오늘 우리가 클릭해 지나가는 웹 양식, 메뉴, 마법사 대부분을 대체하리라고 예상합니다. 2028년까지 걸릴 수도 있습니다.

기술은 거의 다 왔습니다. OpenAI는 5월에 공개한 모델을, 추론 능력이 자사 주력 모델 등급에 드는 첫 음성 모델이라고 기술했습니다. 더 오래된 생각은 Mark Weiser의 것으로, 가장 좋은 기술은 사라지는 기술이라는 것이며, 저는 그에 대해 [the interface that disappears](https://raskell.io/notes/the-interface-that-disappears/)에서 썼습니다. 양식은 기계의 언어입니다. 말은 우리의 언어입니다.

양식이 왜 있는지 기억하는 것이 도움이 됩니다. 양식은 페이지 위에 인쇄된 스키마입니다. 프로그램이 여러분을 이해할 수 없으니, 여러분에게 그 대신 이해하는 일을 하라고, 칸 하나하나, 데이터베이스가 원하는 순서대로 하라고 요구합니다. 모든 드롭다운은 소프트웨어가 여러분이 무엇을 뜻하는지 모른다고 인정하는 자리입니다. 듣고, 무언가 빠졌을 때 되묻고, 행동하기 전에 이해한 것을 되풀이할 수 있는 시스템은 그 일을 여러분에게서 덜어 줍니다. 잃어버린 카드를 신고하는 것, 배송을 옮기는 것, 청구서가 왜 지난달보다 많은지 알아보는 것. 이것들은 웹사이트가 실패할 때 사람들이 이미 전화로 사람과 나누는 대화이고, 웹사이트는 언제나 그 통화의 더 싸고 더 못한 판이었을 뿐입니다.

여기가 또한 앞의 온톨로지가 들어오는 곳입니다. 분별 있게 되묻기 위해서 시스템은 완전한 답이 어떤 모양인지, 어떤 칸들이 함께 속하는지, 여러분의 어느 말이 자기 기록의 어느 것을 가리키는지 알아야 합니다. 양식은 그 지식을 화면 위의 칸으로 보여 줍니다. 대화는 그것을 아무도 보지 않는 아래쪽에 지니고 있어야 합니다.

두 가지 한계는 실재합니다. 듣는 것은 읽는 것보다 느립니다. 연구에 대한 대규모 검토는 묵독 속도를 분당 약 238단어로 잡고, 아무도 여러분에게 그만큼 빨리 말하지 않습니다. 그래서 저는 사람들이 모든 것을 듣기보다는, 말하고 나서 읽으리라고 예상합니다. 그리고 음성에는 조용한 방과 어느 정도의 사생활이 필요하며, 개방형 사무실과 기차는 그것을 주지 않습니다. 양식은 입력하는 것이 정확해야 하고 눈으로 보여야 하는 곳에서 살아남을 것입니다. 계약서, 주소, 결제입니다. 그래도 저는 양식이 예외가 되리라고 생각합니다.

### 유전자는 나중에 {#the-gene-later}

저는 생명과학이 이 모든 것 중 가장 크리라고 믿으며, 그것이 2027년이리라고는 생각하지 않습니다. [the atom, the bit, and the gene](https://raskell.io/notes/the-atom-the-bit-and-the-gene/)에서 저는 로봇공학과 AI를 비트가 자기 범위를 끝까지 채우는 것이라고 불렀고, 유전자를 그 뒤의 물결이라고 했습니다. 이 사이트의 다른 곳에서 제가 편 세 논증이 그 논거를 이룹니다.

**우리는 인터넷이 아니라 트랜지스터의 자리에 있습니다.** CRISPR는 서열을 자르고 편집하게 해 주지만, 우리는 그 대부분이 무엇을 하는지 작은 부분만 이해합니다. 물리학은 1905년 아인슈타인의 논문들에서 발전소까지 약 50년이 걸렸고, 컴퓨팅은 트랜지스터에서 웹까지 거의 그만큼 걸렸습니다. 생물학이 같은 궤적을 따른다면 의학, 노화, 식량, 소재는 거의 모두 아직 앞에 있습니다.

**유전체는 존재하는 가장 오래된 코드베이스이며, 아무도 그 이유를 적어 두지 않았습니다.** Philip Ball은 [*How Life Works*](https://raskell.io/articles/review-how-life-works/)에서 유전자가 “*지시가 아니라 자원*”이며, 생명의 모든 층위에 그 자신의 규칙이 있다고 주장합니다. 그것은 첫 절의 어려운 경우가 더 심해진 것입니다. 시퀀싱은 우리에게 소스를 주었지, 런타임을 주지 않았습니다. 측정으로부터 배우는 것은 그런 시스템에 통한다고 제가 아는 유일한 접근이며, 그것은 이미 통합니다. AlphaFold는 실험실들이 수십 년을 들인 단백질의 모양을 예측했고, 그 데이터베이스에는 이제 2억 개가 넘는 구조가 있습니다.

**생명은 우리의 것보다 나은 엔지니어링입니다.** Ball이 전하는 한 추정에 따르면, 세포는 이론적 최소 에너지의 약 열 배 안에서 계산합니다. 우리 컴퓨터는 약 백만 배를 더 씁니다. 우리가 아는 가장 효율적인 기계는 우리의 것이 아닙니다.

그것을 늦추는 것은 실험이 살아 있는 존재 안에서 돌아간다는 점입니다. 업계 단체 BIO는 첫 임상 단계에서 승인까지 평균 10.5년, 승인 가능성 7.9퍼센트를 측정했고, 어떤 모델도 5년짜리 생존 연구를 줄이지 못합니다. 그중 일부는 느려야 합니다. 배아에서 이루어진 편집은 동의서에 서명할 수 없는 사람을 바꾸며, 2018년에 첫 번째 편집을 한 He Jiankui에게도 [동의서는 있었습니다](https://raskell.io/notes/whose-consent/). 그것은 천천히 움직이는 기관들의 일입니다. 그러니 흥분은 로봇 다음에 오고, 결과는 흥분 다음에 올 것입니다.

### 프랙털 (다시) {#the-fractal-again}

마지막 것은 우리가 무엇을 보고 읽느냐에 관한 것입니다. 저는 콘텐츠가 우리가 본 적 없는 정도로 전문화되리라고 예상합니다. 너무 작아서 다룰 수 없던 모든 틈새가 다루어지고, 각 틈새 안에는 더 작은 틈새가 있습니다. 프랙털이 가까이 볼수록 더 많은 구조를 보여 주는 것과 같습니다. [Everything is a fractal](https://raskell.io/notes/everything-is-a-fractal/)은 제가 가장 오래 품어 온 생각이고, 그것을 YouTube에서 만나리라고는 예상하지 못했습니다.

이유는 비용입니다. 좋은 도구를 가진 한 사람이 중세 스위스 다리 목공에 관한 공들인 한 시간짜리 영상을 만들 수 있다면 누군가는 만들 것이고, 자동 더빙은 그것을 관심 있는 지구상의 4만 명 앞에 놓습니다. YouTube는 하루에 2,000만 개가 넘는 영상이 올라오며, 2025년 12월에는 하루 600만 명이 넘는 사람이 더빙된 영상을 적어도 10분 보았다고 말합니다. 저는 이것의 대부분이 YouTube와, X와 Reddit을 포함해 긴 콘텐츠를 위한 다른 곳에서 일어나리라고 예상합니다.

반대 증거는 언제나 그랬던 것과 같습니다. Ethan Zuckerman의 그룹이 한 연구는 YouTube 영상의 조회수 중앙값이 39회라는 것을 발견했습니다. 꼬리는 길고, 그 대부분은 아무도 보지 않습니다. YouTube는 또한 자신이 일반적이거나, 반복적이거나, 템플릿 기반이라고 부르는 콘텐츠에 돈을 내기를 그만두었습니다. 그러니 만드는 일은 풀렸고, 찾는 일은 풀리지 않았으며, 찾는 일을 하는 쪽이 문을 쥡니다. 저는 12월 말 한 해를 돌아보는 글에서 이 점으로 돌아옵니다.

## 엔지니어에게 남는 것 {#what-is-left-for-an-engineer}

만드는 일이 일상이라면, 만들던 사람들이 이제 무엇을 하느냐고 묻는 것은 정당합니다. 제 답은 그 일이 언제나 여러 일이었고, 코드를 타이핑하는 것은 가장 많은 시간을 먹는 일이었지 가장 중요한 일은 아니었다는 것입니다. 다른 일들은 여전히 거기 있고, 이제 그것이 대부분입니다.

- **무엇이 있어야 하는지 말하기.** 기계가 그것으로부터 만들 수 있을 만큼 정확한 명세, 그리고 무엇이 옳은지 말하는 테스트입니다. 이것이 첫 절이 상류로 옮긴 기술이고, 들리는 것보다 어렵습니다. 대부분의 사람은 틀린 것을 보고 나서야 자신이 무엇을 원하는지 알기 때문입니다.
- **돌아온 것을 판단하기.** 자신이 쓰지 않은 변경을 읽고, 그것이 뜻한 바를 하는지 정하고, 그 밖에 무엇을 하는지 알아차리는 것입니다. 그것이 리뷰이고, [The Behavioural Turn](https://raskell.io/articles/the-behavioural-turn/)에서 저는 그것이 코드를 읽는 것에서 행동을 지켜보는 것으로 옮겨 가고 있다고 주장했습니다.
- **그것을 운영하기.** 배포, 한도, 장애, 새벽 두 시의 호출입니다. 프로덕션은 누가 프로그램을 썼는지 신경 쓰지 않습니다.
- **그것을 지키기.** 첫 절의 적대자입니다. 모든 새 프로그램은 새로운 표면이고, 공격자도 같은 도구를 가지고 있습니다.
- **그것을 먹이기.** 학습된 시스템이 맞춰지는 데이터를 모으고, 정리하고, 연결하고, 그것이 어디서 틀렸는지 적는 것입니다. 이 글의 논증이 옳다면, 이것이 가장 빨리 자라는 부분입니다.

이 중 어느 것도 새롭지 않습니다. 새로운 것은 비율입니다. 대부분 만드는 사람이던 엔지니어는 대부분 명세하는 사람, 리뷰하는 사람, 운영하는 사람, 데이터를 다루는 사람이 되고, 그것은 그들을 거의 경쟁자로 본 적 없는 누군가와 경쟁하게 만듭니다. 관리자입니다.

목록을 다시 보고, 관리자들이 언제나 해 온 일을 보십시오. 그들은 결정합니다. 위험과 결과를 저울질하고, 올바른 정보를 가지고 결정함으로써 위험을 줄입니다. 묻고, 원하는 것을 분명히 말하고, 일을 배분하고, 그것을 끝까지 챙깁니다. 엔지니어들은 대체로 그 일을 원하지 않았습니다. 많은 이들이 사람과 이야기하기를 좋아하지 않았고, 윗사람들의 기술을 알지 못했으며, 어떤 이들은 관리자를 대놓고 싫어했습니다. 저는 그 감정을 이해합니다. 다만 제가 싫어하는 것은 나쁜 관리이고, 제게는 그럴 만한 이유가 있습니다. 어떤 관리자들은 그 일을 아주 잘하며, 다른 어떤 직업에서도 그 차이가 이만큼, 팀이 해내는 것에서도, 사람들이 출근할 때 느끼는 기분에서도 드러나지 않습니다. 저는 좋은 관리자들에게 공감과 얼마간의 존경을 품고 있습니다. 모든 직업에는 기술이 있고, 그들의 기술은 진짜입니다.

엔지니어들이 대신 좋아한 것은 문제 그 자체였습니다. 추상으로 생각하고, 그것을 돌려 다른 각도에서 보고, 해법을 구상하고, 만들고, 시험하고, 다음 걸음을 고를 만큼의 증거만 모으는 작은 규모의 과학자가 되는 것입니다. 저는 [에이전트 열여섯에게 조직도를 주었을 때](https://raskell.io/articles/what-sixteen-ai-agents-taught-me-about-management/) 관리자의 절반이 엔지니어 쪽에서 어떻게 느껴지는지에 대해 썼습니다.

그래서 저는 계속 고용되는 사람이 순수한 관리자도, 순수한 엔지니어도 아니리라고 생각합니다. 두 절반을 합치는 사람일 것입니다. 손을 직접 쓰는 문제 해결, 그리고 위험을 보면서 내리는 결정입니다. 세 가지가 더 그 사람을 훨씬 강하게 만듭니다.

- **폭넓음.** 엔지니어링 옆에 경제학, 기업가 정신, 과학, 법, 수학, 물리학입니다. 에이전트는 여러분이 가리키는 무엇이든 깊이 들어갑니다. 어디를 가리킬지 아는 것, 그리고 두 분야가 같은 것에 대해 이야기하고 있을 때 알아차리는 것은 여전히 사람의 일입니다.
- **사람에게도 기계에게도 사교적이기.** 같은 날, 흔히 같은 말로, 동료에게도 에이전트에게도 묻고, 설명하고, 브리핑하고, 끝까지 챙기는 것입니다. 회의를 피하던 엔지니어는 이제 하루 종일 브리핑해야 하고, 브리핑이 곧 일입니다.
- **안목.** 사람은 시각적인 존재입니다. 모델은 디자인을 만들어 내는 데 능숙하지만, 무엇이 좋은지 정하는 것은 여전히 사람의 일이고, 저는 그것이 가장 오래 그렇게 남으리라고 예상합니다. 에이전트로 빠르게 만들어진 것 중 제가 보는 많은 것이 그것을 보여 줍니다. 제품은 작동하지만, 그것이 어떻게 보이는지, 쓸 때 어떻게 느껴지는지에 아무도 이의를 제기하지 않았습니다. 저는 언제나 마지막 5퍼센트에, 무언가가 제대로 보이고 제대로 느껴지게 만드는 데 한 걸음 더 들이며, 그것은 드러납니다. 사용자가 가장 먼저 알아차리는 부분이기 때문입니다. 그것은 또한 [예술가로서의](https://raskell.io/notes/about-art-and-skill/) 제 성장 배경이 여전히 보답하는 곳이기도 합니다.

## 제가 틀릴 수 있는 이유 {#why-i-might-be-wrong}

**사람들은 전에도 이렇게 말했습니다.** 4세대 언어, CASE 도구, 노코드는 각각 프로그래밍을 끝낼 예정이었습니다. 제가 보는 차이는, 그것들은 타이핑을 없앴고 이것은 의도에서 프로그램으로 옮기는 일의 대부분을 없앤다는 것입니다. 하지만 전에 틀렸던 모든 사람도 차이를 보았습니다. 매번 일어난 일은, 도구가 어떤 종류의 프로그램을 싸게 만들었고, 프로그램에 대한 수요가 절감보다 빨리 자랐다는 것입니다. 그것이 되풀이된다면, 풀렸다는 것은 소프트웨어 엔지니어링이 줄어드는 것이 아니라 늘어나는 것을, 전에는 아무도 만들 여유가 없던 것들을 겨냥하는 것을 뜻하게 될 것입니다. 저는 그것을 절반은 맞은 것으로 치겠습니다.

**저는 작고 새로운 프로젝트를 봅니다.** 제가 집에서 만드는 것은 아무것도 없는 데서 시작하고 사용자가 한 명입니다. 그것은 존재하는 가장 쉬운 환경입니다. 역사도 없고, 합의해야 할 동료도 없고, 다음 릴리스에서 데이터가 살아남아야 하는 고객도 없습니다. 병원을 위해 20년 된 시스템을 유지보수하는 누군가는 이 글의 앞 절반을 읽고 웃을 수 있고, 그럴 만한 이유가 있습니다. 세상을 돌리는 소프트웨어의 대부분은 제 것이 아니라 그들의 것처럼 생겼습니다.

**저는 다른 사람들의 분야를 예측하는 소프트웨어 쪽 사람입니다.** 로봇공학, 농학, 생물학은 자기 문제가 실은 데이터 문제라고 설명하는 엔지니어의 말을 들어 본 사람들로 가득합니다. 그들이 그것에 지친 것은 대개 옳습니다. 그 분야들의 데이터는 모으기에 비싸고, 돌아오기에 느리며, 흔히 그것을 공유할 이유가 없는 누군가가 소유하고 있습니다. 인터넷의 풍요에 익숙한 사람이 과소평가하는 것이 바로 그것입니다. 제가 여기서 예측이라고 부르는 것의 일부는 바깥 사람의 낙관입니다. 저는 날짜들을 추측으로 표시하려고 애썼습니다.

**풀린 것도 여전히 돌봄이 필요합니다.** 소프트웨어가 열 배 많은 세상에는 패치할 것도 열 배 많고, 그것을 쓰는 에이전트는 그 결함도 씁니다. 다리는 풀린 문제이지만, 그 하나하나는 서 있는 한 몇 년마다 여전히 점검받아야 합니다. 싼 건설이 유지보수를 싸게 만들지는 않습니다. 오히려 유지보수할 것을 더 많이, 누가 읽는 것보다 빨리 만들어 냅니다.

## 제가 그에 대해 하고 있는 일 {#what-i-am-doing-about-it}

저는 다른 쪽을 배우고 있습니다. 올해 저는 게임 엔진들을 훈련했는데, 주로 모델을 데이터에 맞추는 일이 잘못될 때 어떤 느낌인지 이해하기 위해서였고, 그것은 배울 것이 있는 방식으로 잘못되었습니다. 제 엔진 하나는 맞추는 것을 잊은 [상수 하나 때문에 Elo 176점을 잃었습니다](https://raskell.io/articles/the-engine-plays-itself/).

다음으로 저는 게임이 아니라 세상에서 오는 데이터로 일하고 싶고, 그쪽으로 가는 첫걸음은 이번에도 일종의 게임입니다. 1월에 저는 [RoboGym](https://github.com/raskell-io/robogym)을 시작했습니다. 로봇 에이전트를 시뮬레이션에서, 브라우저 안에서 훈련하는 곳입니다. 물리적 AI는 물리적인 무언가를 맡기 전에 훈련장이 필요하기 때문입니다. 그것은 빈자리처럼 느껴졌습니다. 며칠 안에 NVIDIA는 CES에서 로봇 정책을 시뮬레이션에서 대규모로 평가하는 개방형 프레임워크 Isaac Lab-Arena를 발표했고, 4월에 Epic Games는 Unreal Engine이 로봇 시뮬레이션을 위해 선택되는 플랫폼이 되고 있다고 주장했습니다. 저는 그것을 경쟁이 아니라 확인으로 받아들였습니다. 그 생각은 뻔하고, 뻔한 생각이야말로 대기업이 먼저 만드는 것입니다. RoboGym은 아직 아주 초기입니다.

그 너머로 저는 구체적인 것은 없고, 확신 하나만 있습니다. 모으는 비용이 누구든 그것으로 벌 수 있는 것보다 컸기 때문에 한 번도 모을 가치가 없었던 세상에 관한 데이터가 아주 많습니다. 그 계산이 바뀌고 있습니다. 모델을 얹은 카메라는 싸고, 엣지의 장치는 무엇을 남길 가치가 있는지 스스로 정할 수 있으며, 지리 정보 시스템은 전문가 대신 에이전트가 조회할 수 있습니다. 저는 앞의 분무기가 암시하듯 그것이 먼저 농업에서 보답하리라고 예상합니다. 그다음은 도시 계획, 그리고 어느 한 회사나 기관도 전체를 감독하지 않는 큰 인프라입니다. 거기서 데이터는 조각으로 존재하고, 아무도 전체를 쥐고 있지 않습니다. 어느 정도는 지정학에서도 그렇습니다. 예전에는 정보기관이 있어야 알 수 있던 것의 많은 부분이, 이제 위성 사진과 인내심을 가진 누구에게나 보입니다. 그리고 기록 보관소에 있는 책과 기록에서입니다. 유럽은 그것을 누구보다 많이 가지고 있습니다. 저는 [The Bottleneck Is Data, and Europe Is Sitting on It](https://raskell.io/articles/the-bottleneck-is-data-and-europe-is-sitting-on-it/)에서 이 읽히지 않은 기록 보관소가 AI에서 유럽의 가장 강한 패이며, 그것을 내는 일은 기술보다 조율의 문제라고 주장했습니다.

저는 이것이 물이 가장 낮은 땅을 찾아가듯, 계획 없이 일어나리라고 예상합니다. 그 길의 병목은 칩과 에너지이고, 그것들은 실재합니다. 하지만 데이터는 오랫동안 새로운 석유라고 불려 왔고, 지금의 차이는 모두가 그것을 볼 수 있다는 점입니다.

제가 들이려고 하는 습관은 다른 첫 질문입니다. 이제 문제를 보면, 저는 프로그램이 어떤 모양일지 묻기 전에, 그것에 대해 무엇이, 누구에 의해, 얼마나 오래 측정되었는지를 묻습니다. 흔히 답은 아무것도 측정되지 않았다는 것이고, 그러면 흥미로운 일은 전혀 소프트웨어가 아닙니다. 그것은 센서, 로그, 혹은 모델이 무언가 배울 것을 갖기 전에 누군가 몇 년 동안 채워야 하는 양식입니다.

저는 이것이 소프트웨어 만들기를 사랑하는 사람들에게 슬픈 소식이라고 생각하지 않습니다. 제가 그 일에서 사랑한 것은 타이핑이었던 적이 없습니다. 존재하지 않던 무언가를 작동하게 만드는 것이었고, 이제 그런 일은 제가 기억하는 어느 때보다 더 많이, 세상의 더 많은 부분에 걸쳐 있습니다.

## 참고 자료 {#references}

- OpenAI, [Why we no longer evaluate SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/), 2026년 2월 23일, 그리고 [Separating signal from noise in coding evaluations](https://www.openai.com/index/separating-signal-from-noise-coding-evaluations), 2026년 7월 8일.
- METR, [Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), 2026년 11월 20일; [Many SWE-bench-passing PRs would not be merged into main](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/), 2026년 3월 10일; 그리고 [We are Changing our Developer Productivity Experiment Design](https://metr.org/blog/2026-02-24-uplift-update/), 2026년 2월 24일.
- Artur Rok, [RSCode: Visual Studio Code, rebuilt in Rust](https://github.com/rokartur/rscode), README는 2026년 12월 14일에 읽음. 모든 수치는 프로젝트 자신의 것입니다.
- Google Cloud, [Announcing the 2025 DORA report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report), 2025년 9월 23일.
- Andrej Karpathy, [Software 2.0](https://karpathy.medium.com/software-2-0-a64152b37c35), 2017년 11월 11일 ([보관된 사본](https://web.archive.org/web/20181230154813/https://medium.com/@karpathy/software-2-0-a64152b37c35)).
- Rich Sutton, [The Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html), 2019년 3월 13일.
- Google DeepMind, [GraphCast: AI model for faster and more accurate global weather forecasting](https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/), 2023년 11월 14일.
- ECMWF, [ECMWF's AI forecasts become operational](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational), 2025년 2월 25일, 그리고 [ECMWF's ensemble AI forecasts become operational](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ensemble-ai-forecasts-become-operational), 2025년 7월 1일.
- International Federation of Robotics, [Five million robots now operate in factories globally](https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally), 2026년 9월 24일.
- VnExpress, [Humanoid robots only half as efficient as humans, says UBTech](https://e.vnexpress.net/news/tech/tech-news/humanoid-robots-only-half-as-efficient-as-humans-says-third-largest-global-maker-ubtech-5009929.html), 2026년 1월 26일, Financial Times의 인터뷰를 보도.
- NVIDIA, [NVIDIA Releases New Physical AI Models as Global Partners Unveil Next-Generation Robots](https://nvidianews.nvidia.com/news/nvidia-releases-new-physical-ai-models-as-global-partners-unveil-next-generation-robots), 2026년 1월 5일.
- Epic Games, [UE5 is becoming the platform of choice for robotics simulation](https://www.unrealengine.com/spotlights/ue5-is-becoming-the-platform-of-choice-for-robotics-simulation), 2026년 4월, [Duality AI가 다시 게재한 발췌본](https://www.duality.ai/blog/ue5-robotics-simulation)으로 읽음, 2026년 4월 8일.
- Google DeepMind, [AlphaEarth Foundations helps map our planet in unprecedented detail](https://deepmind.google/blog/alphaearth-foundations-helps-map-our-planet-in-unprecedented-detail/), 2025년 7월 30일.
- Linux Foundation, [Overture Maps Foundation brings planetary-scale geospatial data to a new agentic AI toolkit](https://www.linuxfoundation.org/press/overture-maps-foundation-brings-planetary-scale-trusted-geospatial-data-to-new-nvidia-geonemo-agentic-ai-toolkit), 2026년 12월 1일.
- CropLife, [John Deere customers use See & Spray technology across five million acres in 2025](https://www.croplife.com/smart-tech/john-deere-customers-use-see--spray-technology-across-five-million-acres-in-2025/), 2025년 11월 6일. 회사 수치.
- Tim Berners-Lee, James Hendler, Ora Lassila, [The Semantic Web](https://www.cs.cmu.edu/~fgandon/lecture/licence_travaux_etude2002/TheSemanticWeb/), Scientific American, 2001년 5월.
- W3C, [RDF 1.2 Concepts and Abstract Data Model](https://www.w3.org/TR/rdf12-concepts/), Candidate Recommendation Draft, 2026년 11월 16일.
- OpenAI, [Advancing voice intelligence with new models in the API](https://openai.com/index/advancing-voice-intelligence-with-new-models-in-the-api/), 2026년 5월 7일.
- British Psychological Society Research Digest, [Most comprehensive review to date finds the average person's reading speed is slower than thought](https://www.bps.org.uk/research-digest/most-comprehensive-review-date-finds-average-persons-reading-speed-slower), Marc Brysbaert의 2019년 검토에 관하여.
- [AlphaFold Protein Structure Database](https://www.alphafold.ebi.ac.uk/), EMBL-EBI와 Google DeepMind, 2026년 12월 3일에 읽음.
- Biotechnology Innovation Organization, [clinical development success rates, 2011 to 2020](https://www.bio.org/gooddaybio-archive/nasdaqs-ceo-biopharma-diversity-and-gamestop), 2021년 2월 17일.
- YouTube, [press page](https://blog.youtube/press/)와 [The future of YouTube, 2026](https://blog.youtube/inside-youtube/the-future-of-youtube-2026/), 2026년 1월 21일.
- Ethan Zuckerman, [How big is YouTube?](https://gwern.net/doc/www/ethanzuckerman.com/abcd4165d0a5fc8872862aff4b97f4883367c367.html), 2023년 12월 22일, 보관된 사본.
- TechCrunch, [YouTube clarifies policies around AI slop and upsetting videos](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/), 2026년 7월 20일.
