---
title: "하네스는 고용하고, 일은 직접 쓰십시오"
url: https://raskell.io/ko/articles/hire-the-harness-write-the-job/
author: Raffael Schneider
date: 2026-12-10
description: "코딩 에이전트는 일을 위한 범용 런타임이 되었습니다. 플랫폼은 루프를 빌려 쓰고, 하네스가 할 수 없는 것을 만들어야 합니다. 기록, 규칙, 역량입니다."
tags: [agent-harness, agents, ai-platforms, ai-engineering, developer-tooling, agent-protocols, abstraction, anthropic, openai]
lang: ko
translation_of: https://raskell.io/articles/hire-the-harness-write-the-job/
---

# 하네스는 고용하고, 일은 직접 쓰십시오

## 요약

Claude Code나 Codex 같은 코딩 에이전트 하네스는 컴퓨터에서 하는 일을 위한 범용 런타임입니다. 읽고, 찾고, 편집하고, 실행하고, 확인하며, 그 목록의 어느 것도 코드에만 해당하지 않습니다. 그것을 전문가로 만드는 것은 텍스트입니다. 지시 파일, 스킬, 서브에이전트, 훅, 도구 서버이며, 그 대부분은 둘 이상의 하네스가 읽는 형식으로 되어 있습니다. 그러니 에이전트를 돌리는 플랫폼은 루프 만들기를 그만두어야 합니다. 저는 그런 플랫폼을 두 번 만들었습니다. 첫 번째 Shiioo는 페르소나, 스킬 레지스트리, 워크플로 엔진을 직접 썼고, 두 번째는 이미 있는 하네스를 고용합니다. 플랫폼이 지키는 것은 하네스가 스스로에게 줄 수 없는 것입니다. 아무도 고쳐 쓸 수 없는 기록, 프롬프트 바깥에 있는 규칙, 구독과 머신을 아우르는 역량, 격리, 그리고 일이 들어오고 나가는 방식입니다. 거버넌스는 빌려 쓰는 값이 가장 비싼 곳입니다. 특정 목적으로 만든 에이전트는 구조로 통제되고, 범용 하네스는 봉쇄, 정책, 기록, 산출물에 대한 확인으로 통제되며, 그 모두가 하네스 바깥에 있습니다. 반대 논거도 진지합니다. 통제할 수 없는 인터페이스, 실험적이라고 표시된 기능, 벤더의 약관에 의존하게 됩니다. 에이전트가 곧 제품일 때, 지연 시간과 호출당 비용이 결정적일 때, 또는 모델이 자기 하드웨어에서 돌 때는 루프를 직접 소유하십시오.

1월에 저는 AI 에이전트에게 일할 자리를 주려고 Rust 코드 44,000줄을 썼습니다. 워크플로 엔진, 스킬 레지스트리, 역할과 보고 라인을 가진 페르소나, 승인 보드, 정책 엔진이 있었습니다. 10월에 저는 그것을 절반 크기의 무언가로 바꾸었고, 옛 코드 대부분을 필요 없게 만든 문장은 한 결정 기록에 있습니다. “하네스가 주된 직원입니다.”

11월 말, LinkedIn에서 한 그래픽이 돌았습니다. 한 달 치 Claude Code 릴리스를 요약하고, Claude Code가 “코딩 어시스턴트에서 프로그래밍 가능한 엔지니어링 런타임으로” 바뀌고 있다는 문장으로 끝났습니다. 그 표현은 작성자의 것이지 Anthropic의 것이 아닙니다. Anthropic이 발표한 어떤 글에서도 저는 그것을 찾지 못했습니다. 하지만 그 뒤에 있는 생각은 제가 1년 동안 그 위에 무언가를 쌓아 온 생각이고, 지금은 이런 도구를 만드는 사람들 사이에서 거의 합의에 가깝습니다. 이 글은 그것을 설계 원칙으로 진술해 보려는 시도이며, 대안을 그 옆에 두고 반대 논거를 진지하게 다룹니다.

원칙은 이렇습니다. **에이전트 플랫폼은 자기 하네스를 가져와야 하고, 하네스가 스스로에게 줄 수 없는 것만 만들어야 합니다.**

## 하네스란 무엇이고, 코딩 하네스는 왜 코드에 관한 것이 아닌가 {#what-a-harness-is-and-why-a-coding-harness-is-not-about-code}

하네스는 모델을 에이전트로 바꾸는, 모델을 둘러싼 소프트웨어입니다. LangChain의 Vivek Trivedy가 제가 가장 쓸모 있다고 보는 정의를 내놓았습니다. “하네스는 모델 자체가 아닌 모든 코드, 설정, 실행 로직입니다.” 모델을 호출하는 루프, 모델이 쓸 수 있는 도구, 컨텍스트를 조립하고 줄이는 방식, 권한 확인, 오류 처리, 모두 하네스입니다. [핸드북의 첫 편](https://raskell.io/articles/what-an-agent-actually-is/)에서 저는 TypeScript 약 200줄로 하네스 하나를 썼고, 에이전트를 다루는 사람이라면 누구나 한 번은 그렇게 해 봐야 한다고 지금도 생각합니다.

먼저 좋아진 하네스는 프로그래밍용이었고, 이유는 단순합니다. 프로그래머는 자기 머신에서 에이전트를 기꺼이 견딘 첫 사용자였고, 코드는 확인할 수 있는 일입니다. Claude Code, Codex, opencode, Amp, Gemini CLI와 나머지는 불만을 자세히 말하는 사람들 손에서 2년 동안 단련되었습니다.

그 결과는 이름이 암시하는 것보다 코드에 덜 묶여 있습니다. 그런 하네스가 실제로 하는 일을 보십시오.

| 역량 | 코딩 과제에서 | 컴퓨터에서 하는 다른 모든 과제에서 |
|---|---|---|
| 파일을 읽고 찾기 | 함수를 찾음 | 조항, 송장, 로그 한 줄을 찾음 |
| 파일 편집 | 코드를 바꿈 | 문서, 스프레드시트, 설정을 바꿈 |
| 명령 실행 | 빌드와 테스트 | 변환, 조회, 배포, 전송 |
| 결과 확인 | 테스트가 통과함 | 숫자가 맞고, 링크가 응답하고, 페이지가 렌더링됨 |
| 작업 컨텍스트를 작게 유지 | 긴 세션을 요약함 | 같음 |
| 위험한 일 전에 묻기 | `git push` 전에 | 보내기, 결제, 삭제 전에 |

오른쪽 열의 어느 것도 다른 루프가 필요하지 않습니다. Simon Willison은 2025년 10월에 이렇게 말했습니다. “돌이켜 보면 Claude Code는 이름을 잘못 지었습니다.” 그는 이어서 그것을 “범용 에이전트”라고 불렀습니다. Anthropic은 몇 주 앞서 Claude Code SDK의 이름을 Claude Agent SDK로 바꾸며 같은 점을 짚었습니다. 마이그레이션 가이드는 이유를 이렇게 댑니다. “이 변경은 코딩 과제를 넘어 AI 에이전트를 만드는 SDK의 더 넓은 역량을 반영합니다.” 발표문은 더 직접적이었습니다. “Claude Code를 구동하는 에이전트 하네스(Claude Code SDK)는 다른 많은 유형의 에이전트도 구동할 수 있습니다.” OpenAI는 Codex에 대해 반대편에서 같은 이야기를 합니다. “내부 팀과 외부 파트너는 같은 하네스를 자기 제품에 넣을 수 있기를 원했습니다”.

올해 11월에는 이 생각이 Thoughtworks Technology Radar에 "coding harness for general-purpose agents"라는 기법으로 실렸습니다. “우리는 팀들이 그 대신 범용 에이전트를 위한 코딩 하네스 위에 만들고, 성숙한 코딩 에이전트의 런타임을 재사용하는 것을 봅니다.”

## 직무 기술서는 디렉터리입니다 {#a-job-description-is-a-directory}

루프가 범용이라면, 전문화는 다른 어딘가에 살아야 합니다. 그것은 텍스트에 삽니다.

*One employee, as files*

```text
  claims-triage/
  ├── AGENTS.md              who you are here, what the work is, what done means
  ├── .claude/
  │   ├── skills/
  │   │   ├── read-a-claim/SKILL.md        how to do one recurring thing
  │   │   └── write-the-summary/SKILL.md
  │   ├── agents/
  │   │   └── fact-checker.md              a helper with its own context and tools
  │   └── settings.json                    hooks: what runs before and after a tool call
  ├── .mcp.json              the systems this job may reach
  └── work/                  the files the job is about
```

그 모든 부분에는 사람의 직무에 대응하는 것이 있습니다. 지시 파일은 직무 기술서이자 사내 규칙입니다. 스킬은 누군가 세 번 해 본 뒤 적어 둔 절차입니다. 서브에이전트는 좁은 질문을 넘기면 책상 전체가 아니라 답을 들고 돌아오는 동료입니다. 훅은 누군가 기억하는 데 기대지 않는 통제입니다. 도구 서버는 그 역할이 접근할 수 있는 시스템입니다.

형식은 보기보다 중요합니다. Claude Code의 문서는 그것이 “CLAUDE.md 대신 리포지토리의 `AGENTS.md` 파일도 읽을 수 있다”고 말하고, Codex의 문서는 그것이 “어떤 일을 하기 전에 `AGENTS.md` 파일을 읽는다”고 말합니다. 두 하네스의 스킬은 같은 개방형 표준을 따릅니다. 그러니 직무 기술서는 한 벤더의 프로그램을 위해 쓰이는 것이 아닙니다. 하네스를 바꿔도 그 대부분은 함께 옮겨 갑니다.

저는 이 사이트를 그렇게 운영하고, 그것을 실험으로 계획하지도 않았습니다. raskell.io에는 모든 종류의 콘텐츠가 어디에 등록되고 어디에 닿아야 하는지 말하는 352줄짜리 `AGENTS.md`가 있고, 80줄에서 120줄 사이의 스킬 넷(콘텐츠 큐레이션, 이미지, 그림 생성, 소셜 게시물)과 작은 태스크 22개가 있습니다. [Always Has Been](https://raskell.io/articles/your-agents-are-a-cluster/)은 그 파일들을 코딩 에이전트에게 건네는 것으로 점검되고, 발행되고, 실제 사이트에서 확인되고, 알려졌습니다. 리포지토리에는 에이전트 코드가 전혀 없습니다. 루프도, 도구 정의도, 프로그래밍 언어로 쓴 프롬프트 템플릿도 없습니다. 제가 관리하는 것은 일에 대한 기술입니다.

키보드 앞에 사람이 없이 돌리는 것은 플래그 하나입니다. 플랫폼은 같은 하네스를 이렇게 하위 프로세스로 시작합니다.

```sh
claude -p "Triage the claims in work/inbox and write a summary per claim." \
  --output-format stream-json --verbose
```

돌아오는 줄 하나하나가 JSON으로 된 이벤트 하나입니다. 모델 응답, 도구 호출, 도구 결과, 그리고 최종 답과 누적 비용을 담은 결과 메시지입니다. Codex에도 같은 것이 있고, 그 자신의 말로는 이렇습니다. “비대화형 모드를 쓰면 대화형 TUI를 열지 않고 스크립트(예: 지속적 통합(CI) 작업)에서 Codex를 실행할 수 있습니다.” opencode, Gemini CLI, Amp, goose, Cursor의 명령줄 에이전트도 마찬가지입니다. 스크립트로 돌릴 수 있는 모드가 없는 하네스는 이제 예외입니다.

## 다섯 가지 설계, 그리고 누가 무엇을 소유하는가 {#five-designs-and-who-owns-what}

"하네스를 런타임으로 쓰기"는 에이전트에게 일을 시키는 여러 방법 중 하나입니다. 방법들은 누가 루프를 소유하는지에서 갈리고, 그것이 나머지 거의 모든 것을 정합니다.

| 설계 | 루프를 소유하는 쪽 | 직접 쓰는 것 | 바꿔 끼울 수 있는 것 | 맞는 경우 |
|---|---|---|---|---|
| 1. 모델 API 위의 자체 루프 | 나 | 전부: 루프, 도구, 컨텍스트 처리, 권한 | 모델, 수고를 들이면 | 그 자체가 제품인 에이전트; 빠듯한 지연 시간과 비용 |
| 2. 라이브러리로서의 프레임워크나 SDK (Strands Agents, Pydantic AI, LangGraph) | 라이브러리, 내가 조립함 | 코드로 된 에이전트의 형태, 도구, 타입이 있는 결과, 상태 | 모델, 때로는 프레임워크 | 내가 출시하는 애플리케이션에 들어간 에이전트 |
| 3. 관리형 에이전트 서비스 | 벤더, 벤더의 머신에서 | 설정 | 거의 없음 | 인프라를 전혀 원하지 않는 팀 |
| 4. 자기 하네스 가져오기 | 하네스, 내가 구동하는 하위 프로세스로 | 텍스트로 된 일, 그리고 그것을 둘러싼 플랫폼 | 하네스 자체 | 실제 일을 하는 에이전트 인력, 나 자신의 규칙 아래 |
| 5. 하네스가 곧 플랫폼 | 하네스, 그리고 나는 그 안에 머묾 | 텍스트로 된 일, 그것뿐 | 텍스트 말고는 없음 | 한 사람이나 작은 팀, 사람이 지켜보는 일 |

설계 1은 모두가 시작하는 곳이고, 이 사이트의 핸드북 시리즈가 일부러 머무는 곳입니다. 그에 관한 Thorsten Ball의 문장은 지금도 유효합니다. “그것은 LLM 하나, 루프 하나, 그리고 충분한 토큰입니다.”

설계 4는 질문이 플랫폼일 때 이 글이 옹호하는 설계입니다. 제가 제품 문서에서 찾은 가장 명료한 진술은 Docker가 자사 에이전트 도구에 대해 쓴 것입니다. “외부 CLI가 코딩 루프를 구동하고, Docker Agent는 오케스트레이션, 훅, 권한, 배포를 제공합니다.” Conductor는 스스로에 대해 “내부에서 1차 제공자의 Claude Code, Codex, Cursor, OpenCode, Muse Code, Antigravity 에이전트를 실행한다”고 말합니다. 스스로를 “코딩 에이전트가 사는 런타임”이라고 부르는 Herdr는 “이미 돌리고 있는 것을 돌린다”고 약속하며 그들의 터미널만 소유합니다. Google의 Agent Executor는 “클러스터에서 수백만 개의 자율 에이전트 워크로드를 돌리는 선언적 오케스트레이터”이고, 에이전트는 컨테이너 이미지로 전달됩니다. 규모는 달라도 나누는 선은 같습니다.

설계 5는 하네스 벤더 자신이 향하는 곳이고, 그 그래픽이 실제로 말하던 것입니다.

## 릴리스가 말하는 것 {#what-the-releases-say}

기능 목록이 아니라 방향으로 읽으면, 지난 몇 달의 Claude Code 변경 기록은 한쪽으로 움직입니다. 예전에 플랫폼의 일이던 것이 점점 더 하네스 안에서 일어납니다.

| 날짜 | 버전 | 변경 기록의 내용 |
|---|---|---|
| 2026년 11월 12일 | 2.1.323 | “Claude가 JavaScript를 써서 도구를 호출하는 실험적 옵트인 기능 Code Mode 추가” |
| 2026년 11월 16일 | 2.1.326 | “에이전트 팀이 켜져 있는 동안 Code Mode를 켜는 기능 지원 추가” |
| 2026년 11월 19일 | 2.1.329 | “이 세션의 예약된 작업, `/loop` 깨우기, 목표, 이 대화의 포크를 `/tasks`에 추가” |
| 2026년 11월 23일 | 2.1.331 | “Amazon Bedrock, Google Cloud의 Agent Platform, Microsoft Foundry, Claude Platform on AWS의 터미널 세션에서 Code Mode 지원 추가” |
| 2026년 11월 25일 | 2.1.332 | “MCP 서버의 스킬 추가(베타). `/` 메뉴에 `server:skill`로 표시됨” |

그중 세 가지는 한 줄짜리 항목보다 무게가 있습니다.

도구 서버가 제공하는 스킬은 이제 절차를 도구처럼 배포할 수 있다는 뜻입니다. 한 팀이 자기 시스템을 어떻게 써야 하는지 발행하면, 연결하는 모든 에이전트가 접근 권한과 함께 그 방법을 받습니다. 직무 기술서가 네트워크를 타고 이동하는 것입니다.

Code Mode, 그리고 6월에 들어온 동적 워크플로는 하네스가 자기 일을 조율하는 프로그램을 쓴다는 뜻입니다. Anthropic의 문서는 워크플로를 “여러 서브에이전트를 한꺼번에 오케스트레이션하는 JavaScript 스크립트입니다. Claude가 여러분이 설명한 과제를 위해 스크립트를 쓰고, 런타임이 그것을 백그라운드에서 실행합니다”라고 설명합니다. 그것을 소개한 글의 제목은 "A harness for every task"였고, 그 틀은 제가 받아들이고 싶은 것입니다. “기본 Claude Code 하네스는 코딩을 위해 만들어졌지만, 다른 많은 유형의 과제에도 유용합니다”.

도구 서버의 스킬을 추가한 바로 그 릴리스는, 스킬이나 명령이 로드될 때 그 안의 인라인 셸 명령을 거부할 수 있는 훅도 추가했습니다. 더 많은 역량과 더 많은 통제가 함께 도착합니다. 도구가 감독 없이 쓰이도록 만들어지고 있다는 것을 그렇게 알 수 있습니다.

여기에는 주의가 하나 필요합니다. 그래픽이 그것을 빠뜨렸기 때문입니다. Code Mode는 문서의 말로 “실험적이며 기본적으로 꺼져 있습니다. 어느 릴리스에서든 바뀌거나 제거될 수 있습니다.” 에이전트 팀에도 같은 표시가 붙어 있습니다. 방향은 아직 토대가 아닙니다.

## 만드는 사람들은 그것을 어떻게 돌리는가 {#how-the-people-who-build-them-run-them}

하네스가 런타임이라면, 그것을 규모 있게 돌리는 방법에 대한 가장 좋은 증거는 하네스를 만드는 팀과 그것으로 수천 건의 변경을 처리한 회사에게서 나옵니다. 저는 그들이 발표한 것을 살펴보았고, 그것은 그래픽보다 훨씬 차분합니다.

**구성은 평범합니다.** Claude Code를 만든 Boris Cherny는 2025년 5월 Latent Space 팟캐스트에서 그것에 대해 이렇게 말했습니다. “우리는 그것을 일종의 Unix 유틸리티처럼 생각합니다.” 그 뒤에 있다고 그가 든 원칙은 Anthropic의 것입니다. “단순한 것을 먼저 하라”. 2026년 1월 2일 널리 공유된 스레드에서 자기 구성을 설명할 때, 그는 그것을 “놀랄 만큼 평범하다”고 불렀습니다. 번호를 매긴 터미널 탭의 세션 다섯 개와 웹의 세션 다섯에서 열 개, 일 앞에 계획 하나, 에이전트가 무언가를 틀릴 때마다 팀이 고치는, 리포지토리에 체크인된 지시 파일 하나, 서브에이전트 몇 개, 그리고 코드를 포맷하는 훅 하나입니다. 그가 다른 무엇보다 위에 두는 조언은 “Claude에게 자기 일을 검증할 방법을 주라”는 것입니다. 그리고 서브에이전트가 애초에 왜 도움이 되는지에 대해서는 이렇게 말합니다. “가치는 사실 상관되지 않은 컨텍스트 창에 있습니다”. 그중 어느 것도 프레임워크가 아닙니다. 좋은 기본값을 가진 도구, 그리고 무언가를 적어 두는 팀입니다.

**리포지토리가 제어면입니다.** OpenAI가 엔지니어 세 명(글을 쓸 무렵에는 일곱 명)의 팀과 Codex로, 손으로 쓴 코드 없이 약 100만 줄짜리 제품을 만든 이야기는 “사람은 조종합니다. 에이전트는 실행합니다.”로 시작합니다. 사람들이 한 일은 그들의 말로 이렇습니다. “우리는 일의 우선순위를 정하고, 사용자 피드백을 인수 기준으로 옮기고, 결과를 검증합니다.” 그들의 지시 파일은 일부러 짧습니다. “AGENTS.md를 백과사전으로 다루는 대신, 우리는 그것을 목차로 다룹니다.” Thariq Shihipar는 스킬이 수백 개에 이르는 Anthropic 내부에서 같은 것을 보고하며, 가장 큰 보상을 주는 종류를 꼽습니다. “내부적으로 Claude의 출력 품질에 가장 측정 가능한 영향을 준 것은 검증 스킬이었습니다.”

**가장 큰 숫자를 가진 회사들은 루프를 빌렸습니다.** 채팅 메시지에서 시작해 격리된 개발 머신에서 도는 Stripe의 무인 에이전트는 매주 1,300건이 넘는 병합된 풀 리퀘스트를 내고, 각각을 사람이 리뷰합니다. 엔진에 대해 Stripe는 이렇게 씁니다. “핵심 에이전트 루프는 Block의 코딩 에이전트 goose의 포크 위에서 돕니다”. Ramp는 OpenCode를 중심으로 백그라운드 에이전트를 만들어 각 세션을 샌드박스된 가상 머신에서 돌리고, “프런트엔드와 백엔드 리포지토리에 병합된 모든 풀 리퀘스트의 약 30%를 Inspect가 씁니다”라고 보고했습니다. 둘 다 루프를 쓰지 않았습니다. 둘 다 그 주변의 모든 것을 썼습니다. 과제가 어디서 오는지, 어디서 도는지, 무엇에 닿을 수 있는지, 결과가 어떻게 확인되는지입니다. Codex를 위한 OpenAI 자신의 오케스트레이터 Symphony는 벤더 안에서 같은 나눔을 합니다. “우리는 이슈 트래커를 제어 평면으로 만들었습니다”, 그리고 “에이전트가 크래시하거나 멈추면 Symphony가 그것을 다시 시작합니다.” 그들이 그것을 만든 이유는 모든 플랫폼이 출발점으로 삼아야 할 숫자입니다. “대부분의 사람은 한 번에 세션 세 개에서 다섯 개를 무리 없이 관리할 수 있었습니다”.

이 팀들이 한 일에 여러 에이전트를 붙이는 방식은 그들의 도구보다 더 많이 다릅니다.

| 패턴 | 누가 기술하는가 | 그들이 보고하는 것 |
|---|---|---|
| 독립된 세션, 사람이 각각을 리뷰함 | Cherny; OpenAI | 주의력이 바닥나기 전까지 사람 한 명당 세션 셋에서 다섯 |
| 서브에이전트에게 질문을 넘기는 리드 하나 | Anthropic의 리서치 시스템; Cherny | 질문마다 깨끗한 컨텍스트, 채팅의 약 15배 토큰으로 |
| git 안의 잠금 파일로 과제를 맡는 동료들 | Nicholas Carlini의 C 컴파일러 | 에이전트 열여섯, 조율자 없음: “저는 오케스트레이션 에이전트를 쓰지 않습니다.” |
| 계획자, 작업자, 심판 | Cursor | 잠금을 쓴 평평한 동료들은 멈춰 섰고, 위계는 에이전트 수백 개를 돌렸음 |
| 같은 프롬프트로 새 에이전트를 다시 시작하는 루프 | Geoffrey Huntley의 Ralph; Carlini; Cursor | “가장 순수한 형태에서 Ralph는 Bash 루프입니다.” |
| 채팅이나 이슈에서 시작하는 무인 에이전트 | Stripe; Ramp; OpenAI의 Symphony | Stripe에서 주당 1,300건이 넘는 병합된 풀 리퀘스트 |
| 안에 에이전트 단계가 있는 고정된 워크플로 | Stripe의 블루프린트 | 루프 주위의 결정론적 단계, CI는 많아야 두 번 |
| 서로 메시지를 보내는 에이전트 팀 | Claude Code의 에이전트 팀 | 실험적; “대부분의 워크플로에서는 팀원 3-5명으로 시작하십시오.” |

두 행은 서로 모순되고, 그 모순은 배울 것이 있습니다. Carlini의 동료 열여섯에게는 잠금 파일 디렉터리 하나 말고는 아무것도 필요하지 않았는데, Cursor는 같은 생각으로 “에이전트 스무 개가 두세 개의 실효 처리량으로 느려진다”는 것을 발견했습니다. Carlini 자신이 꼽는 차이는 끝의 확인입니다. “과제 검증기는 거의 완벽해야 하며, 그렇지 않으면 Claude는 엉뚱한 문제를 풀 것입니다.” 컴파일러에는 예나 아니오를 말하는 테스트 스위트가 있습니다. 대부분의 일에는 그것이 없고, 그것이 없으면 검증기가 졌을 짐을 조율이 져야 합니다.

이 목록의 누구도 토론하는 에이전트들의 방을 기술하지 않습니다. Anthropic은 그에 가장 가까운 것의 값을 측정했습니다. “멀티 에이전트 시스템은 채팅보다 약 15배 많은 토큰을 씁니다”, 그리고 “대부분의 코딩 과제에는 리서치보다 진정으로 병렬화할 수 있는 작업이 적다”고 덧붙였습니다. 2025년에 멀티 에이전트 시스템을 아예 만들지 말라고 주장했던 Cognition은 올해 4월 그 입장을 좁혔습니다. 하위 에이전트를 거느린 관리 에이전트와 깨끗한 컨텍스트를 가진 리뷰어는 통하고, 병렬로 쓰는 쪽들은 여전히 통하지 않으며, “그 영역의 멋져 보이는 아이디어 대부분은 여전히 의미 있는 채택을 보지 못합니다.”

그리고 제약은 옮겨 갔습니다. Anthropic은 “2026년 5월 기준으로, 우리가 Anthropic의 코드베이스에 병합하는 코드의 80% 이상을 Claude가 작성했습니다”라고 보고하고, 같은 보고서에서 이렇게 말합니다. “사람의 코드 리뷰가 새로운 병목이 되었습니다.” 이 모든 이야기에서 부족한 것은 결과를 확인하는 사람의 주의력입니다. 그것을 아끼지 않는 플랫폼은 엉뚱한 자원을 최적화한 것입니다.

## 플랫폼이 지키는 것 {#what-the-platform-keeps}

루프를 빌린다면, 만들 것으로 무엇이 남습니까? 하네스가 스스로에게 줄 수 없는 모든 것입니다. 그것을 하네스에게 맡기면 자기 일을 스스로 감시하리라고 믿어야 하기 때문입니다. 저는 먼저 잘못된 것을 만들어 보고서야 이 목록에 이르렀습니다.

첫 번째 [Shiioo](https://raskell.io/articles/what-sixteen-ai-agents-taught-me-about-management/)는 회사를 모델로 삼았습니다. 스킬 파일을 가진 직원으로서의 에이전트, 스쿼드와 리드, 메시지로 하는 조율, 그리고 그 아래에 제가 쓴 워크플로 엔진이었습니다. 그것은 하네스이자 프레임워크이자 플랫폼이었고, 어느 것도 잘하지 못했습니다. [두 번째](https://raskell.io/articles/shiioo-reimagined-and-a-home-ai-lab/)는 한 결정 기록에서 출발했고, 그 일부는 이렇습니다.

> 하네스가 주된 직원입니다. Claude Code와 Codex는 노드에서 하위 프로세스로 돌며, 헤드리스 / JSON 인터페이스나 Agent Client Protocol을 통해 구동되고, Shiioo는 그 단계를 이벤트로 기록하며 그들의 권한 요청을 Shiioo의 규칙으로 보냅니다.
>
> — Shiioo's decision record

그것이 드는 이유는 실용적입니다. 제 역량은 구독에 있고, 구독은 벤더 자신의 프로그램을 통해서만 작동합니다. 그리고 그 프로그램들은 “Shiioo 쪽에서 아무 일도 하지 않아도 나아집니다”. 새 Shiioo의 직원 한 명은 다섯 줄입니다.

```toml
[[employees]]
name = "sango"
kind = "claude-code"
max_five_hour = 0.8
max_seven_day = 0.9
```

Shiioo 자신이 하는 일은 그 나머지입니다.

| 관심사 | 하네스가 그것을 소유할 수 없는 이유 | 플랫폼이 하는 일 |
|---|---|---|
| 기록 | 프로세스는 자기 행동의 증인이 될 수 없음 | 모든 모델 메시지, 도구 호출, 판정, 승인을 담는, 추가만 되고 해시로 연결된 로그로, 무엇이든 그것에 근거해 행동하기 전에 기록됨 |
| 규칙 | 프롬프트 안의 지시는 부탁이지 통제가 아님 | 에이전트의 손이 닿지 않는 규칙 파일; 하네스는 모든 도구 호출 전에 묻고, 답이 없으면 안 됨 |
| 역량 | 세션은 자기 예산을 알 뿐 다른 세션의 예산은 모름 | 구독, 머신, 로컬 모델에 걸친 라우팅; 시간 창이 다 쓰이면 대기열에 넣음 |
| 격리 | 하네스는 프로세스가 할 수 있는 모든 것을 가지고 돎 | 워크트리, 컨테이너, 네트워크 허용 목록, 로그에 남지 않는 시크릿 |
| 접수와 전달 | 세션은 누군가 시작할 때 시작함 | 일은 휴대폰, 이슈, 일정에서 들어오고; 브랜치, 파일, 승인을 기다리는 초안으로 나감 |
| 신원과 책임 | 에이전트는 자기를 띄운 사람을 빌림 | 어느 에이전트가 누구를 대신해 무엇을 했고 누가 승인했는지 |

두 계층 사이의 연결은 작고, 그것이 요점입니다. Claude Code와 Codex는 둘 다 모든 도구 호출 전에 프로그램을 돌려 그것을 진행할지 정하게 해 줍니다. Shiioo는 거기에 자신을 등록합니다. 하네스는 자기 루프, 도구, 컨텍스트 처리를 유지하고, 모든 행동은 여전히 에이전트가 편집할 수 없는 파일에 제가 쓴 규칙을 지나갑니다. Shiioo의 원칙에서 이것은 “프롬프트보다 규칙”입니다. 에이전트가 무엇을 할 수 있는지는 에이전트의 지시가 아니라 플랫폼과 소유자가 정합니다.

[Agent Experience](https://raskell.io/articles/agent-experience/)에서 저는 시스템이 에이전트에게 추측할 것을 적게 남겨야 한다고 주장했습니다. 이것은 운영자 쪽에서 본 같은 생각입니다. 플랫폼은 믿어야 할 것을 적게 남겨야 합니다.

## 거버넌스: 빌려 쓰는 자유 {#governance-the-freedom-you-rent}

지금까지의 모든 것은 루프를 빌리자는 주장이었습니다. 거버넌스는 그 주장이 제값을 해야 하는 곳입니다. 코딩 하네스를 좋은 범용 런타임으로 만드는 성질이, 그것을 통제하기 어렵게 만드는 바로 그 성질이기 때문입니다.

거버넌스라는 말로 저는 좁고 실용적인 것을 뜻합니다. 운영자는 에이전트에게 조항이 붙은 일을 맡깁니다. 사내 규칙, 데이터에 적용되는 규제, 에이전트가 일하는 시스템의 설계 제약, 운영자가 직접 정한 한도입니다. 거버넌스는 그 조항에 관한 두 질문에 대한 답입니다. 에이전트가 도는 동안, 그것이 조항을 벗어나지 못하게 막을 수 있습니까? 그리고 끝난 뒤에, 그것이 조항 안에 머물렀음을 나 자신에게, 또는 물을 권리가 있는 누군가에게 보여 줄 수 있습니까?

### 하네스의 두 형태 {#two-shapes-of-harness}

에이전트 프레임워크, 예컨대 Strands Agents나 Pydantic AI로 한 가지 일을 위해 만든 하네스는 닫힌 세계에서 출발합니다. 만드는 사람이 에이전트가 호출할 수 있는 도구를 각각 타입이 있는 인자와 함께 적어 둡니다. 제어 흐름도 만드는 사람이 정합니다. 어느 단계가 어느 단계 뒤에 오는지, 어디서 사람이 승인해야 하는지, 실행이 언제 끝나는지입니다. 결과에는 타입이 있고, 검증기는 그에 맞지 않는 것을 거부합니다. 모델이 실행 중에 무엇을 결정하든, 코드가 미리 열거해 둔 공간 안에서 결정합니다.

코딩 하네스는 일부러 열린 세계에서 출발합니다. 가장 중요한 도구는 셸과 파일 편집기이고, 셸은 도구 하나가 아니라 머신 위의 모든 프로그램입니다. 앞 절들이 보여 주었듯 그 전문화는 텍스트에 살고, 텍스트는 가장 약한 종류의 통제입니다. 지시 파일은 에이전트에게 청구 디렉터리를 건드리지 말라고 부탁할 수 있지만, 지시 안의 어떤 것도 그것을 불가능하게 만들지는 않습니다. 하네스는 어떤 종류의 일이든 담는 빈 그릇으로 설계되었고, 빈 그릇은 감사인이 가장 보고 싶어 하지 않는 것입니다.

프레임워크들은 그 닫힌 세계를 위한 도구를 키워 왔습니다. AWS의 오픈 소스 툴킷 Strands Agents에는 “에이전트 루프의 어느 지점에서든 로깅, 검증, 가드레일, 또는 사용자 정의 로직”을 위한 훅이 있고, 기본이 거부인 Cedar 인가 정책이 있고(“일치하는 permit 문이 없는 도구는 자동으로 차단됩니다.”), “사람이 도구 호출을 승인하거나, 편집하거나, 거부”하게 하는 단계가 있으며, “스키마에 대해 검증된” 결과가 있습니다. 스스로를 “타입이 있고 확장 가능한 에이전트 루프”라고 부르는 Pydantic AI는 구조화된 출력을 Pydantic으로 검증하고, 도구 호출이 사람의 승인을 기다리게 하며, 토큰, 요청, 도구 호출, 비용에 한도를 두고, “모든 실행, 모델 요청, 도구 호출의 OpenTelemetry 트레이스”를 내보냅니다.

한 가지 세부가 그림을 복잡하게 하고, 그것은 이 글의 나머지를 뒷받침합니다. 두 프로젝트 모두 이제 프레임워크 옆에 기성품 범용 하네스도 내놓습니다. Strands의 하네스 문서는 이렇게 말합니다. “에이전트는 셸, 파일 도구, 웹 접근을 기본으로 받습니다.” Pydantic은 코딩 에이전트를 내놓습니다. 그러니 선은 벤더 사이에도, 프레임워크와 제품 사이에도 있지 않습니다. 선은 두 형태, 닫힌 세계와 열린 세계 사이에 있고, 같은 툴킷이 이제 둘 다 제공합니다.

범용 하네스도 통제 수단을 키워 왔고, Claude Code에 대한 Anthropic의 문서는 그 한계에 대해 드물게 정직합니다. 조직은 사용자가 덮어쓸 수 없는 관리형 설정을 밀어 넣을 수 있습니다(“여러분 자신의 설정 파일이나 `--settings`의 어떤 것도 관리형 키를 덮어쓰지 않습니다”). 조직 자신의 권한 규칙만, 조직 자신의 훅만, 승인된 도구 서버만, 권한 확인을 건너뛰는 모드는 없음입니다. 도구 호출 전에 도는 훅은 “그것을 차단할 수 있습니다”. 샌드박스는 셸 명령과 그 자식 프로세스를 격리합니다. 그리고 같은 문서가 이어서 그 각각이 하지 않는 일을 설명합니다. 거부 규칙은 “Claude가 보통 만들어 내는 호출을 다룰 뿐, 프로그램을 둘러싼 보안 경계가 아닙니다”. `curl`을 막는 규칙은 `/usr/bin/curl`이나 `sh -c 'curl …'`을 막지 못합니다. “명령 인자를 제약하려는 Bash 권한 패턴은 깨지기 쉽습니다.” 시간 초과된 훅은 차단하지 않으므로, “멈춘 훅이 관문 역할을 하리라고 기대하지 마십시오”. 샌드박스의 읽기 제한은 파일 읽기 도구에 적용되지 않고, 그 도메인 목록은 웹 가져오기 도구를 제한하지 않습니다. 그리고 “머신의 관리자인” 개발자는 “관리형 소스 자체를 편집할 수 있습니다”. Codex도 같은 종류의 통제(운영 체제 샌드박스, 승인 정책, 사용자가 덮어쓸 수 없는, 관리자가 정하는 요구 사항)를 같은 종류의 경계와 함께 제공합니다.

| | 특정 목적으로 만든 하네스 (에이전트 프레임워크) | 범용 하네스 (Claude Code, Codex) |
|---|---|---|
| 에이전트가 할 수 있는 것 | 코드가 열거한 도구, 타입이 있는 인자와 함께 | 셸과 머신이 허용하는 모든 것 |
| 제약이 사는 곳 | 코드 안, 코드처럼 리뷰되고 버전이 매겨짐 | 에이전트가 읽는 텍스트 안, 그리고 그 바깥의 통제 안 |
| 제약이란 무엇인가 | 역량의 부재 | 역량을 잡아내는 규칙 |
| 실행 전에 보여 줄 수 있는 것 | 코드에서 나온, 가능한 행동의 목록 | 그것을 둘러싼 통제의 설정 |
| 실행 뒤에 보여 줄 수 있는 것 | 코드가 허용한 단계의 트레이스 | 하네스 바깥의 기록이 잡아낸 무엇이든 |
| 일을 바꾸는 비용 | 코드 변경과 릴리스 | 텍스트 파일 하나의 변경 |
| 실패하는 방식 | 예상하지 못한 과제를 할 수 없음 | 예상하지 못한 일을 함 |

세 번째 행이 핵심입니다. 특정 목적으로 만든 하네스에서 에이전트가 이메일을 보낼 수 없는 것은 이메일 도구가 없기 때문입니다. 범용 하네스에서 에이전트가 이메일을 보낼 수 없는 것은 규칙이 그 시도를 알아보았기 때문입니다. 앞의 것은 구조에 의한 허용 목록입니다. 뒤의 것은 실제로는 셸 위의 거부 목록이고, 셸 위의 거부 목록은 누군가 떠올린 방법들의 목록입니다. Shiioo의 규칙이 연결된 명령의 각 부분을 따로 판정하는 것은 바로 이 때문이며, 그래서 `git status && git push`도 여전히 묻습니다. 명령 문자열에 대한 어떤 규칙도 알 수 없는 것은 허용된 명령이 일단 돌면 무엇을 하느냐입니다. 에이전트가 방금 편집한 테스트 스위트도 여전히 `npm test`입니다. 명령 문자열에 대한 규칙은 안전띠이지 벽이 아니고, 위에 인용한 벤더 자신의 문서도 같은 말을 합니다.

### 열린 그릇을 통제하기 {#governing-an-open-vessel}

이것은 범용 하네스를 통제할 수 없다는 뜻이 아닙니다. 그 거버넌스가 하네스 안에서 나올 수 없고, 각 층이 위층이 열어 둔 것을 덮는 식으로 여러 층으로 쌓아야 한다는 뜻입니다.

*Five layers around a general harness*

```text
   the operator's clauses
          │
   1  contain    sandbox, worktree, network allow list, scoped credentials     what is possible at all
   2  narrow     the tools switched on for this job, no shell where none is needed   what the job may use
   3  decide     a policy outside the agent, asked before every tool call      allow · ask · deny
   4  record     an append-only log, written before effects                    what happened, and why
   5  verify     checks on the output: tests, linters, policy on the diff      whether the result complies
          │
   the evidence: the configuration of 1 to 3, the log of 4, the results of 5
```

**봉쇄**(contain)는 에이전트가 무엇을 의도하든 상관없이, 애초에 무엇이 가능한지를 정합니다. 파일 시스템을 위한 샌드박스, 네트워크를 위한 허용 목록, 이 일에 필요한 것에만 닿는 자격 증명입니다. 이 층은 에이전트가 읽은 문서에 설득당해 무언가를 하게 된 경우에도 버티는 유일한 층입니다. 시도를 알아보는 데 기대지 않기 때문입니다. 개인 데이터, 신뢰할 수 없는 콘텐츠, 데이터를 밖으로 보낼 방법이라는 치명적 삼요소(lethal trifecta)에 이름을 붙인 Simon Willison은 보안 연구자 Johann Rehberger와 교훈에 동의했습니다. “적대적 공격의 주의를 끌 위험이 조금이라도 있다면, 에이전트를 돌리는 유일하게 안전한 방법은 샌드박스입니다”. Meta의 "Agents Rule of Two"는 같은 생각을 설계 규칙으로 바꿉니다. 에이전트는 “한 세션 안에서 다음 세 가지 속성 중 둘을 넘게 가져서는 안 됩니다”.

**좁히기**(narrow)는 범용 하네스를 지금 하는 일을 위한 더 좁은 하네스로 바꿉니다. 계약서를 읽고 요약을 쓰는 일에는 셸이 필요 없습니다. 도구를 끄는 것은 가장 싼 거버넌스이고, 범용 하네스를 특정 목적으로 만든 하네스의 닫힌 세계 쪽으로 얼마간 옮겨 줍니다.

**결정**(decide)은 운영자의 조항이 확인으로 바뀌는 곳입니다. 모든 도구 호출 전에 하네스는 자기 바깥의 결정 지점에 묻고, 답은 허용, 질문, 거부 중 하나입니다. Shiioo에서 이것은 에이전트가 편집할 수 없는 규칙 파일이고, 일치하는 것이 없는 모든 것의 기본값은 묻는 것이며, 서버에 닿을 수 없으면 거부입니다. 모든 판정은 그것을 낸 규칙과 함께 로그에 기록되므로, “이것은 왜 허용되었는가?”라는 질문에는 파일의 한 줄을 가리키는 답이 있습니다. AWS는 같은 생각을 자사 에이전트 플랫폼에 게이트웨이의 정책 계층으로 넣었고, 그것은 “에이전트 코드 바깥의 경계에서” 강제되어 “에이전트가 어떻게 구현되었든 신뢰할 수 있게 유지됩니다”. 그 문장이 이 층을 위한 논거의 전부입니다. 결정이 에이전트 바깥에 있다면, 에이전트가 어느 하네스에서 도는지는 더 이상 중요하지 않습니다.

**기록**(record)은 실행을 증거로 바꾸는 것입니다. 하네스 자신의 대화 기록은 자기 일에 대한 에이전트의 진술이고, 플랫폼의 로그는 증인입니다. Shiioo에서 각 실행은 모델 메시지, 도구 호출, 결과, 판정, 승인을 담은, 추가만 되고 해시로 연결된 로그이며, 무엇이든 그것에 근거해 행동하기 전에 기록되므로 빠진 곳이나 고친 곳이 드러납니다. 실행이 다음으로 넘어가기 전에 쓰는 저널은 실행이 크래시에서 살아남게 해 주는 것이기도 합니다. 핸드북은 [The Run Outlives the Process](https://raskell.io/articles/the-run-outlives-the-process/)에서 그런 저널 하나를 만듭니다.

**검증**(verify)은 사람들이 잊는 층이고, 세 번째 종류의 조항을 다루는 유일한 층입니다. 규칙과 규제는 흔히 행동에 관한 것입니다. 개인 데이터를 지역 밖으로 보내지 말 것, 금요일에 배포하지 말 것. 설계 제약은 결과에 관한 것입니다. 리뷰 없이 새 의존성을 들이지 말 것, 모든 공개 함수에 문서를 달 것, 결제 모듈은 로깅 라이브러리를 결코 직접 임포트하지 말 것. 어떤 권한 시스템도 그것을 도구 호출 시점에 강제할 수 없습니다. 위반이 어느 한 행동에 있지 않고, 만들어진 것의 모양에 있기 때문입니다. 그것은 결과를 받아들이기 전에 산출물에 대해, 테스트, 린터, 아키텍처 확인, 디프에 대해 돌리는 정책으로 확인됩니다. 이 층은 어느 하네스가 코드를 썼든 같고, 앞 절의 팀들이 힘을 쏟은 곳입니다. 검증은 그들 모두가 꼽은 지렛대였습니다.

### 규제가 요구하는 것 {#what-the-regulation-asks}

규제를 받는 일에서 이 층들은 좋은 관행에 그치지 않습니다. EU AI Act는 고위험 AI 시스템에 이 층들에 곧장 대응하는 두 가지를 요구합니다. 제12조: “고위험 AI 시스템은 시스템의 수명 동안 이벤트(로그)를 자동으로 기록할 수 있도록 기술적으로 허용해야 합니다.” 제14조: 그것은 “사용되는 기간 동안 자연인이 효과적으로 감독할 수 있도록, 적절한 인간-기계 인터페이스 도구를 포함하는 방식으로 설계되고 개발되어야 합니다”, 그리고 그것은 “‘정지’ 버튼”에까지 이릅니다.

소프트웨어를 쓰는 코딩 에이전트는 이 법이 말하는 의미의 고위험 시스템이 아닙니다. 신용 평가, 채용, 필수 서비스 접근처럼 법이 열거하는 프로세스 안에서 일하는 에이전트는 그런 시스템의 일부일 수 있습니다. 날짜는 올해 바뀌었습니다. 2026년 7월에 채택된 개정은 부속서 III에 열거된 고위험 시스템의 의무를 2026년 8월 2일에서 2027년 12월 2일로, 부속서 I이 다루는 시스템의 의무를 2027년 8월 2일에서 2028년 8월 2일로 미루었습니다. 그것은 기록과 감독을 만들 시간이지, 기다릴 이유가 아닙니다.

두 형태에 비추어 읽으면, 이 조항들은 어느 쪽도 편들지 않습니다. 특정 목적으로 만든 에이전트는 가능한 이벤트가 미리 알려져 있으므로 기록을 해석하기 쉽게 만듭니다. 범용 하네스도 두 조항을 모두 충족할 수 있지만, 그것을 둘러싼 층을 통해서만 그렇습니다. 로그는 하네스의 것이 아니라 플랫폼의 것이고, 정지 버튼은 하네스가 물어야 하는 결정 지점입니다.

### 어떤 일에 어떤 형태를 {#which-shape-for-which-work}

저는 승자가 아니라 경험칙에 이릅니다. 일이 조항으로 정의되는 정도가 클수록, 그 하네스는 좁아야 합니다.

| 일 | 형태 |
|---|---|
| 코드베이스에 대한 탐색적 작업, 또는 아무도 적어 두지 않은 문제 | 범용 하네스, 봉쇄된 채로, 바깥에 정책을 두고, 사람이 결과를 리뷰함 |
| 입력과 출력이 알려진 반복 단계, 규제받는 프로세스 안에서 | 특정 목적으로 만든 에이전트, 또는 도구 몇 개와 타입이 있는 결과로 좁힌 범용 하네스 |
| 운영자가 에이전트가 한 일뿐 아니라 할 수 있었던 일을 미리 보여 주어야 하는 단계 | 특정 목적으로 만든 에이전트: 도구 목록이 곧 증명 |
| 시스템 바깥에 부수 효과가 있는 모든 것 | 어느 쪽이든, 다만 부수 효과는 기록되는 승인을 거침 |

두 형태는 어느 방향으로 움직일 수 있는지에서도 다릅니다. 범용 하네스는 좁힐 수 있습니다. 도구를 줄이고, 셸을 없애고, 샌드박스를 조이고, 끝에서 타입이 있는 결과를 확인합니다. 특정 목적으로 만든 하네스는 싸게 넓힐 수 없습니다. 새 역량 하나하나가 새 코드이기 때문입니다. 그 비대칭이 제가 여전히 범용 하네스에서 출발해 그것을 좁히고, 일이 자리를 잡고 그 조항이 가능한 행동의 목록을 증거로 요구할 때만 특정 목적의 에이전트를 쓰는 이유입니다.

## 직원들은 서로 이야기해야 하는가? {#should-the-employees-talk-to-each-other}

이 생각을 매력적으로 만드는 그림은 전문가들의 회사입니다. 하네스 하나는 분석가로, 하나는 리뷰어로, 하나는 릴리스 매니저로 설정되어 서로 일을 넘깁니다. 저는 1월에 그 그림을 직접 그렸고, 그것이 무엇을 치르게 했는지 보고해야 합니다.

첫 번째 Shiioo에서는 에이전트 사이의 조율이 토큰 예산 대부분을 먹었습니다. 스쿼드 리드는 요구 사항을 두고 팀과 긴 대화를 나누었고, 에이전트들은 더 나은 과제 설명이 있었다면 필요 없었을 질문을 서로 주고받았습니다. 넉넉하던 연말 한도가 끝나자 저는 더 이상 그 회의 값을 치를 수 없었습니다. 두 번째 Shiioo는 그것을 일부러 없앴습니다. 에이전트들은 서로 이야기하지 않습니다. 과제가 들어가고, 브랜치나 파일이 나옵니다.

하네스들은 이제 제가 없앤 역량을 키우고 있습니다. Claude Code의 에이전트 팀은 팀원들이, 문서의 말로 “서로 직접 소통”하게 해 주고, 한 머신의 세션들은 메시지를 주고받을 수 있습니다. 하지만 오늘 플랫폼을 설계하는 사람에게는 두 가지 세부가 중요합니다. 에이전트 팀은 “실험적이며 기본적으로 꺼져 있습니다”. 그리고 “Agent SDK 세션을 포함해 `-p` 플래그를 쓴 비대화형 모드에서는 Claude가 팀원을 띄우지 않습니다”. 플랫폼이 구동하는 모드가 바로, 전문가들이 아직 스스로 팀을 이룰 수 없는 모드입니다.

앞 절의 팀들도 같은 방향을 가리킵니다. 실제 물량을 나르는 패턴은 과제와 결과를 넘기고, 무리로 일하는 에이전트에 대해 측정된 유일한 수치는 단일 대화의 15배 토큰입니다.

지금 제 입장은 이렇습니다. 전문가들이 대화가 아니라 산출물을 주고받게 하십시오. 브랜치, 파일, 타입이 있는 결과, 풀 리퀘스트의 리뷰 코멘트입니다. 에이전트 사이의 대화는 두 에이전트가 각각 상대에게 싸게 건넬 수 없는 컨텍스트를 쥐고 있을 때 그 값을 하고, 그런 경우는 조직도 그림이 암시하는 것보다 드뭅니다. 한 과제 안에서는 답을 돌려주는 서브에이전트 하나로 보통 충분합니다. 에이전트들이 정말 조율해야 할 때, 그 패턴은 에이전트보다 오래되었습니다. 저는 그것을 [Always Has Been](https://raskell.io/articles/your-agents-are-a-cluster/)에서 하나씩 살펴보았습니다.

## 루프를 소유해야 한다는 주장 {#the-case-for-owning-the-loop}

가장 강한 반론은 에이전트를 만드는 것이 생업인 사람들에게서 나오고, 그것은 한 문단짜리 일축보다 나은 대접을 받을 만합니다.

Dex Horthy의 12-factor agents는 "Own your control flow"(제어 흐름을 소유하라)를 여덟 번째 요인으로 삼습니다. Armin Ronacher는 에이전트를 1년 동안 만든 뒤 “모델 사이의 차이가 충분히 커서 자기만의 에이전트 추상화를 만들어야 할 것”이라고 결론지었습니다. Mario Zechner는 자기만의 최소한의 코딩 에이전트를 썼는데, 그의 말로는 “기존 하네스는 여러분 몰래 무언가를 끼워 넣어서 이것을 극도로 어렵게 하거나 불가능하게 만들기” 때문입니다. 그리고 Arize의 한 현장 안내서에는 이 원칙을 받아들이는 사람이라면 벽에 붙여 두었으면 하는 문장이 있습니다. “하네스가 모델에 잘 맞을수록, 그중 여러분의 것은 적어집니다.”

그들은 여러 가지에서 옳습니다.

통제할 수 없는 인터페이스에 의존하게 됩니다. Shiioo의 Claude Code 어댑터는 특정한 한 버전의 이벤트 형식에 맞추어 녹화된 픽스처와 함께 쓰였고, 형식이 바뀔 수 있으므로 실제 프로그램을 상대로 테스트됩니다. 결정 기록은 그 결과를 숨김없이 밝힙니다. “Shiioo는 자신이 통제하지 않는 인터페이스에 의존합니다.”

하네스가 컨텍스트에 넣는 모든 것을 볼 수는 없고, 보지 못하는 것은 뺄 수도 없습니다. 컨텍스트의 모든 토큰이 제품의 일부인 일에서는 그것만으로 탈락입니다.

하네스를 플랫폼으로 만드는 기능은 가장 어린 기능입니다. Code Mode와 에이전트 팀은 바뀌거나 사라질 수 있습니다.

약관은 벤더의 것입니다. Agent SDK에 대한 Anthropic의 문서는, 승인 없이 그 위에 만든 제품에 대해 “서드파티 개발자가 claude.ai 로그인이나 사용량 한도를 제공하는 것을 허용하지 않는다”고 말합니다. 제가 하듯 자기 머신에서 자기 구독을 돌리는 것은 한 가지 일입니다. 그 위에 다른 사람을 위한 서비스를 만드는 것은 다른 일이고, 그것은 API를 통해 토큰당 값을 치른다는 뜻입니다.

그리고 이 기법을 기술한 Thoughtworks 항목은 같은 숨에 그 값을 밝힙니다. “그 대가는 이미 광범위하게 테스트된 런타임을 얻는 대신 통제가 줄어드는 것입니다.”

그러니 원칙에는 경계가 필요합니다. 저라면 네 가지 경우에는 여전히 루프를 소유하겠습니다.

| 루프를 소유할 때 | 이유 |
|---|---|
| 에이전트가 고객이 대화하는 제품일 때 | 지연 시간, 대화당 비용, 컨텍스트의 정확한 내용이 바로 파는 것이기 때문 |
| 과제가 좁고 수백만 번 돌 때 | 범용 하네스는 호출마다 값을 치르는 도구와 컨텍스트를 싣고 다니기 때문 |
| 에이전트가 한 일뿐 아니라 할 수 있었던 일을 미리 보여 주어야 할 때 | 닫힌 도구 목록과 타입이 있는 결과는 범용 하네스가 줄 수 없는 증거이기 때문; 거버넌스 절을 보십시오 |
| 모델이 자기 하드웨어에서 돌 때 | 벤더의 하네스는 벤더의 모델에 맞추어져 있기 때문; Shiioo는 바로 이것을 위해 작은 자체 루프를 둠 |

유능한 동료가 컴퓨터 앞에서 할 법한, 파일과 도구가 있고 누군가 결과를 확인하는 일처럼 보이는 모든 것에 대해서는, 저라면 빌리겠습니다.

그 의존에 대한 대비책이 있고, “자기 하네스 가져오기”에서 “자기”가 바로 그것을 위한 말입니다. 플랫폼이 하네스를 바꿀 수 있는 것으로 다룬다면, 의존의 대상은 회사가 아니라 범주가 됩니다. 그러려면 하나에 계획 하나가 아니라, 실제로 쓰는 하네스 둘이 필요합니다. 공유된 형식으로 된 직무 기술서가 필요합니다. `AGENTS.md`, 개방형 스킬 표준, MCP 위의 도구 서버입니다. 그리고 편집기와 에이전트 사이의 연결도 표준화되고 있다는 점이 도움이 됩니다. Agent Client Protocol은 “코드 편집기/IDE와 코딩 에이전트 사이의 통신을 표준화”하며, 쉰 개가 넘는 에이전트가 목록에 있습니다. 그것은 오케스트레이션이 아니라 편집기를 위해 설계되었으므로 플랫폼의 문제를 풀어 주지는 않지만, 경계가 어느 쪽으로 굳어지고 있는지 보여 줍니다.

## 운하는 어떻게 되는가 {#where-this-leaves-the-canal}

한 달 전 [The River and the Canal](https://raskell.io/articles/the-river-and-the-canal/)에서 저는 바로 이 아키텍처에 대한 한 제안을 기술했습니다. 각각 일을 기술하는 Markdown을 받아 코딩 하네스를 돌리는 샌드박스들의 오케스트레이터였고, 저는 모든 것을 위해 에이전트 오케스트레이터를 만드는 데 회의적이라고 썼습니다. 저는 지금도 그렇고, 두 입장이 충돌한다고 생각하지 않습니다.

하네스는 일 가운데 탐색인 부분에 맞는 런타임입니다. 낯선 코드베이스, 모호한 요청, 아무도 절차를 써 두지 않은 문제입니다. 기업이 이미 절차로 바꾸어 놓은 일은 워크플로 엔진 안에서 절차로 남아야 합니다. 예측 가능성이 바로 그 기업이 파는 것이기 때문입니다. 자기 하네스 가져오기는 탐험가를 어떻게 돌릴지에 관한 원칙입니다. 탐험가를 보내 회계를 시키는 것을 편드는 말은 그 안에 하나도 없습니다.

Stripe의 블루프린트는 둘이 함께 사는 모습을 보여 줍니다. 사람이 설계한 고정된 단계의 순서가 있고, 판단이 필요한 단계 안에 에이전트 루프가 있습니다.

새로운 것은 하네스가 자기 운하를 파기 시작했다는 점입니다. 에이전트가 과제를 위해 쓰고 런타임이 실행하는 워크플로 스크립트는, 탐험가가 방금 이해한 일을 위해 쓴 작고 일시적인 절차입니다. 저는 그것이 변경 기록에서 가장 흥미로운 줄이라고 보고, 지켜볼 줄도 그것입니다.

## 제가 이것으로 할 일 {#what-i-would-do-with-this}

- **에이전트가 아니라 일을 쓰십시오.** 역할, 절차, 완료의 정의를 공유된 형식의 파일에 넣으십시오. 그 텍스트가 자산이고, 하네스보다 오래 갑니다.
- **무인으로 도는 모든 것은 하네스를 바깥에서 구동하십시오.** 헤드리스 모드, JSON으로 된 이벤트, 과제당 프로세스 하나, 프로세스당 워크트리 하나입니다.
- **규칙은 에이전트가 편집할 수 없는 곳에 두십시오.** 모든 도구 호출 전에 외부 결정 지점에 묻는 훅을 두고, 아무도 답하지 않으면 답은 거부입니다.
- **믿기 전에 좁히십시오.** 일에 필요 없는 도구는 끄고, 나머지는 봉쇄하고, 결과를 받아들이기 전에 설계 제약에 비추어 확인하십시오.
- **기록은 직접 남기십시오.** 하네스의 대화 기록이 아니라, 효과가 일어나기 전에 쓰는 여러분 자신의 로그입니다.
- **하네스 둘을 돌리십시오.** 두 번째가 첫 번째를 바꿀 수 있는 것으로 지켜 줍니다.
- **에이전트 사이에는 산출물을 넘기고, 그들이 이야기하게 둘 때는 토큰을 세십시오.**
- **그래도 자기 루프를 한 번은 만드십시오.** 200줄로, 무엇을 빌리는지 알기 위해서입니다.

첫 번째 Shiioo는 하네스가 되는 데는 실패했고, 플랫폼이 무엇을 위한 것인지 가르쳐 주는 데는 성공했습니다. 루프는 처음부터 어려운 부분이 아니었고, 이제 제가 관리할 것도 아닙니다. 남은 것은 늘 진짜 일이었던 부분입니다. 에이전트가 무엇을 할 수 있는지 정하고, 그들이 무엇을 했는지 나중에 보여 줄 수 있는 것입니다.

## 참고 자료 {#references}

- Vivek Trivedy, [The Anatomy of an Agent Harness](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness), LangChain, 2026년 3월 10일.
- Simon Willison, [Claude Skills are awesome, maybe a bigger deal than MCP](https://simonwillison.net/2025/Oct/16/claude-skills/), 2025년 10월 16일.
- Anthropic, [Building agents with the Claude Agent SDK](https://claude.com/resources/articles/building-agents-with-the-claude-agent-sdk), 2025년 9월 29일; [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)와 [migration guide](https://code.claude.com/docs/en/agent-sdk/migration-guide).
- Thariq Shihipar, Sid Bidasaria, [A harness for every task: dynamic workflows in Claude Code](https://claude.com/blog/a-harness-for-every-task-dynamic-workflows-in-claude-code), Anthropic, 2026년 6월 2일.
- Anthropic, Claude Code 문서: [changelog](https://code.claude.com/docs/en/changelog), [headless mode](https://code.claude.com/docs/en/headless), [memory files](https://code.claude.com/docs/en/memory), [skills](https://code.claude.com/docs/en/skills), [subagents](https://code.claude.com/docs/en/sub-agents), [hooks](https://code.claude.com/docs/en/hooks-guide), [Code Mode](https://code.claude.com/docs/en/code-mode), [workflows](https://code.claude.com/docs/en/workflows), [agent teams](https://code.claude.com/docs/en/agent-teams).
- OpenAI, [Unlocking the Codex harness](https://openai.com/index/unlocking-the-codex-harness/), 2026년 2월 4일; [non-interactive mode](https://developers.openai.com/codex/noninteractive)와 [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)에 관한 Codex 문서.
- Thoughtworks Technology Radar, [Coding harness for general-purpose agents](https://www.thoughtworks.com/radar/techniques/coding-harness-for-general-purpose-agents), 2026년 11월.
- Docker, [Docker Agent: harnesses](https://docs.docker.com/ai/docker-agent/features/harnesses/); [Conductor](https://www.conductor.build/); [Herdr](https://github.com/herdrdev/herdr); Google, [Agent Executor](https://github.com/google/ax).
- [Agent Client Protocol](https://agentclientprotocol.com/get-started/introduction), 그리고 Nathan Sobo, [Bring Your Own Agent to Zed](https://zed.dev/blog/bring-your-own-agent-to-zed), 2025년 8월 27일.
- Boris Cherny, [Latent Space](https://www.latent.space/p/claude-code), 2025년 5월 7일; Cat Wu와 함께 Every의 [AI & I](https://every.to/podcast/transcript-how-to-use-claude-code-like-the-people-who-built-it), 2025년 10월 29일; [자기 구성에 관한 스레드](https://x.com/bcherny/status/2007179832300581177), 2026년 1월 2일.
- Ryan Lopopolo, [Harness engineering: leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/), OpenAI, 2026년 2월 11일; OpenAI, [Symphony](https://openai.com/index/open-source-codex-orchestration-symphony/), 2026년 4월 27일.
- Thariq Shihipar, [Lessons from building Claude Code: How we use skills](https://claude.dev/blog/lessons-from-building-claude-code-how-we-use-skills/), Anthropic, 2026년 6월 3일.
- Alistair Gray, [Minions: Stripe's one-shot, end-to-end coding agents](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents)와 [part 2](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2), Stripe, 2026년 2월.
- Zach Bruggeman, Jason Quense, Rahul Sengottuvelu, [Why We Built Our Own Background Agent](https://builders.ramp.com/post/why-we-built-our-background-agent), Ramp, 2026년 1월 12일.
- Nicholas Carlini, [Building a C compiler with a team of parallel Claudes](https://www.anthropic.com/engineering/building-c-compiler), Anthropic, 2026년 2월 5일.
- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), 2025년 6월 13일.
- Wilson Lin, [Scaling long-running autonomous coding](https://cursor.com/blog/scaling-agents), Cursor, 2026년 1월 14일.
- Geoffrey Huntley, [Ralph Wiggum as a "software engineer"](https://ghuntley.com/ralph/), 2025년 7월 14일.
- Walden Yan, [Multi-Agents: What's Actually Working](https://cognition.com/blog/multi-agents-working), Cognition, 2026년 4월 22일.
- Anthropic Institute, [When AI builds itself](https://www.anthropic.com/institute/recursive-self-improvement), 2026.
- Strands Agents, [문서](https://strandsagents.com/docs/user-guide/sdk/agents/hooks/): hooks, [interventions](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/), [Cedar authorization](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/cedar-authorization/), [human in the loop](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/human-in-the-loop/), [structured output](https://strandsagents.com/docs/user-guide/sdk/agents/structured-output/), [harness](https://strandsagents.com/docs/user-guide/harness/).
- Pydantic AI, [overview](https://pydantic.dev/docs/ai/overview/), [deferred tools](https://pydantic.dev/docs/ai/tools-toolsets/deferred-tools/), [Logfire](https://pydantic.dev/docs/ai/integrations/logfire/).
- Anthropic, [permissions](https://code.claude.com/docs/en/permissions), [settings](https://code.claude.com/docs/en/settings), [managed settings](https://code.claude.com/docs/en/managed-settings), [hooks](https://code.claude.com/docs/en/hooks), [sandboxing](https://code.claude.com/docs/en/sandboxing), [monitoring](https://code.claude.com/docs/en/monitoring-usage)에 관한 Claude Code 문서; OpenAI, [Codex approvals and security](https://learn.chatgpt.com/docs/agent-approvals-security)와 [managed configuration](https://learn.chatgpt.com/docs/enterprise/managed-configuration).
- Simon Willison, [The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), 2025년 6월 16일, 그리고 [Breaking Claude Code Opus 5 Auto Mode](https://simonwillison.net/2026/Aug/27/breaking-claude-code-opus-5-auto-mode/), 2026년 8월 27일.
- Meta, [Agents Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/), 2025년 10월 31일.
- AWS, [Policy in Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html).
- Regulation (EU) 2024/1689, AI Act, [제12조와 제14조](https://eur-lex.europa.eu/eli/reg/2024/1689/oj); 이를 개정한 2026년 7월 8일의 [Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj), 제1조(40), 그리고 채택된 그 본문 [PE-CONS 30/1/26 REV 1](https://data.consilium.europa.eu/doc/document/PE-30-2026-REV-1/en/pdf).
- Thorsten Ball, [How to Build an Agent](https://ampcode.com/notes/how-to-build-an-agent), 2025년 4월 15일.
- Dex Horthy, [12-factor agents](https://github.com/humanlayer/12-factor-agents), 2025.
- Armin Ronacher, [Agent Design Is Still Hard](https://lucumr.pocoo.org/2025/11/21/agents-are-hard/), 2025년 11월 21일.
- Mario Zechner, [What I learned building an opinionated and minimal coding agent](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/), 2025년 11월 30일.
- Aparna Dhinakaran, [Own the Loop](https://arize.com/blog/own-the-loop-field-guide-agent-harnesses/), Arize, 2026년 7월.
- [Shiioo](https://github.com/raskell-io/shiioo): 결정 기록 0009, "Harnesses are the primary runtime", 2026년 10월 24일.
