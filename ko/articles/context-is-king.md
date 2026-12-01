---
title: "컨텍스트가 왕입니다: 모델을 나의 것으로 만드는 레이어"
url: https://raskell.io/ko/articles/context-is-king/
author: Raffael Schneider
date: 2026-12-01
description: "모델은 범용이고, 컨텍스트가 모델을 나의 것으로 만듭니다. 왜 모든 사람이 컨텍스트 레이어를 갖게 될지, 그리고 제 에이전트를 위해 하나를 만들며 배운 것을 씁니다."
tags: [agent-experience, context-engineering, knowledge-management, external-memory, provenance, local-first, agents]
lang: ko
translation_of: https://raskell.io/articles/context-is-king/
---

# 컨텍스트가 왕입니다: 모델을 나의 것으로 만드는 레이어

## 요약

생성형 사전 학습 트랜스포머는 능력을 범용적이고 값싼 것으로 만들었습니다. 그것을 특정한 사람에게 효과적으로 만드는 것은 컨텍스트이고, 효과와 효율에서 다음의 큰 향상은 바로 거기서 나옵니다. 에이전트와 함께 일하는 모든 사람은 개인 컨텍스트 레이어를 갖게 되고, 그들이 대화하는 어시스턴트는 그 레이어만큼만 좋을 것입니다. 모델은 빌려 쓰는 것이므로, 컨텍스트는 그 사람이 열린 형식으로 소유해야 합니다. 제가 제 에이전트를 위해 만든 레이어는 git에 담긴 서로 연결된 Markdown 노트로 이루어진 작은 라우터이고, 모든 세션이 여기서 시작합니다. 분리는 코드로 강제되고, 유일한 인터페이스는 명령 하나입니다. 매일 밤의 꿈(dream)은 사람의 검토 없이 세션 기록과 대조해 이 레이어를 통합합니다. 이것이 정당화되는 이유는 오직 관문이 기계적이고 어느 밤이든 되돌릴 수 있기 때문입니다. Kurumi는 그런 레이어 위에 놓인 어시스턴트이고, IT Intelligence는 조직 전체를 위한 같은 레이어입니다. 패턴은 하나이고, 어떤 규모에서도 같습니다.

지난 몇 년의 대규모 언어 모델은 능력을 범용적인 것으로 만들었습니다. 생성형 사전 학습 트랜스포머는 인류가 써 온 것의 상당 부분을 읽었고, 거의 어떤 분야에서든 초안을 쓰고, 추론하고, 번역하고, 코드를 쓸 수 있습니다. 그것이 혁명이었습니다. 하지만 그것이 하지 못한 일은 모델이 여러분에 대해 무언가를 알게 하는 것입니다. 여러분의 프로젝트, 여러분의 규칙, 이미 내린 결정과 그 이유, 함께 일하는 사람들, 되풀이하고 싶지 않은 실수입니다. 모델은 모든 사람에게 똑같습니다. 그것을 여러분의 것으로 만드는 무언가는 다른 곳에서 와야 합니다.

그 다른 곳이 컨텍스트이고, 저는 이 시스템들이 할 수 있는 일의 다음 큰 걸음이 거기서 나온다고 생각합니다. 같은 모델에, 그 모델이 일해 주는 사람에 관한 알맞은 몇 킬로바이트를 주는 것입니다. 대부분의 사람은 이 레이어를 과소평가하는데, 저는 제 것을 만들면서 어떤 논문보다 더 많은 것을 배웠습니다.

## 범용 모델과 빠진 맥락 {#the-general-model-and-the-missing-context}

범용성은 이 모델들의 선물이면서 동시에 빈틈입니다. 거의 무엇이든 할 수 있는 모델은 그중 무엇이 여러분에게 필요한지, 어떤 스타일로, 어떤 제약 아래에서, 어떤 이력을 가지고 해야 하는지 알지 못합니다. 그 지식이 없는 어시스턴트와의 세션은 매번 낯선 사람과 함께 시작하고, 여러분은 그 비용을 두 번 치릅니다. 효과에서 한 번 치르는데, 낯선 사람은 추측하고 그 추측의 일부는 틀리기 때문입니다. 효율에서 또 한 번 치르는데, 쓸모 있는 일을 하기 전에 여러분의 세계를 다시 알아내느라 토큰과 시간을 쓰기 때문입니다. 저는 [Context is cheaper than exploration](https://raskell.io/notes/context-is-cheaper-than-exploration/)에서 회사에 대해 같은 주장을 했습니다. 컨텍스트는 캐시이며, 한 번 계산해서 여러 번 읽습니다.

컨텍스트는 두 빈틈을 모두 메웁니다. [Context Is the Product](https://raskell.io/articles/context-is-the-product/)에서 저는 모델은 범용품이 되어 가지만 컨텍스트는 그렇지 않다고 주장했습니다. [Agent Experience](https://raskell.io/articles/agent-experience/)에서는 에이전트가 얼마나 추측해야 하는지를 시스템이 에이전트를 얼마나 잘 돕는지의 척도로 설명했습니다. 개인 컨텍스트 레이어는 한 사람을 위한 에이전트 경험입니다. 같은 모델이라도 여러분이 누구인지, 무엇을 만들고 있는지, 어떤 실수를 되풀이하지 말아야 하는지를 적은 짧은 한 페이지를 받으면, 질문을 덜 하고, 덜 추측하고, 방향을 잡는 데 토큰을 덜 쓰고, 여러분이 했을 법한 종류의 변경을 합니다. 다시 학습시키지 않고도 맞춤형이 됩니다.

이 기술에는 이미 이름이 있습니다. Andrej Karpathy는 2025년 6월 [Simon Willison이 인용한 대로](https://simonwillison.net/2025/Jun/27/context-engineering/) 컨텍스트 엔지니어링을 “컨텍스트 창을 딱 알맞은 정보로 채우는 섬세한 기술이자 과학”이라고 불렀습니다. 그 정보의 대부분은 작업에 관한 것입니다. 개인 컨텍스트 레이어는 그중 여러분에 관한 부분이고, 한 작업에서 다음 작업으로 넘어가도 바뀌지 않는 부분입니다.

잘 다듬어진 레이어가 검색만으로는 얻을 수 없는 무언가를 더한다는 측정된 증거가 있습니다. [The components of agent memory](https://www.anthropic.com/research/components-of-agent-memory)에서 Anthropic은 Claude가 검색 도구와 시간이 지나며 스스로 쌓아 온 위키를 함께 가졌을 때, 점수가 “그 위키가 자라면서 54%에서 61%로 올랐고, 검색 도구만 가졌을 때는 53%였다”고 보고합니다. 검색은 무엇이 있는지를 찾아 줍니다. 다듬어진 레이어는 무엇이 중요한지를 말해 줍니다.

## 모든 사람에게 컨텍스트 레이어를 {#every-person-a-context-layer}

저는 에이전트와 함께 일하는 모든 사람이 몇 년 안에 이런 것을 갖게 될 것이고, 사람들이 어시스턴트와 상호작용하는 방식도 그것에 따라 모양이 잡힐 것이라고 생각합니다. 여러분은 모델에 프롬프트를 쓰는 대신, 이미 여러분의 프로젝트와 약속과 일하는 방식을 알고 여러분의 도구들을 가로질러 여러분을 대신해 행동하는 어시스턴트와 글이나 목소리로 대화하게 될 것입니다. 아마 여러 공급자의 여러 어시스턴트가 서로 다른 일을 맡을 것입니다. 그것들을 여러분의 것으로 만들고 서로 일관되게 유지하는 것은 그것들이 모두 기대는 레이어입니다.

중요한 질문은 그 레이어를 누가 소유하느냐입니다. 오늘날 메모리는 대부분 제품 안에 삽니다. 에이전트 도구마다 저마다의 형식으로 저마다의 메모리를 갖고 있고, 하나가 여러분에 대해 알게 된 것은 그 안에 머뭅니다. 편리하지만 함정이기도 합니다. 어시스턴트가 여러분에 대해 많이 알수록 떠나기는 어려워지고, 여러분의 일하는 삶 가운데 더 많은 부분이 여러분이 읽지도, 옮기지도, 고치지도 못하는 저장소에 놓이게 됩니다. 대안은 그 사람에게 속한 컨텍스트 레이어입니다. 자기 기기 위에 열린 형식으로 있고, 코드처럼 버전이 관리되며, 작은 인터페이스를 통해 그 사람이 고른 어떤 어시스턴트에게든 제공되는 레이어입니다. 모델은 빌려 쓰는 것입니다. 컨텍스트는 소유해야 합니다.

*[An interactive figure (context graph) is drawn here on the HTML page.]*

적어도 지금은, 소유한다는 것은 직접 만든다는 뜻이기도 합니다. 이어지는 내용은 제가 제 것을 어떻게 만들었는지를 일반적인 용어와 단순화한 이름으로 설명하고, 제가 지킬 결정들을 정리한 것입니다.

## 하나를 만들기 {#building-one}

제가 시작한 코딩 에이전트 세션은 모두 낯선 사람과 함께 시작했습니다. 에이전트가 세션 중에 배운 것은 작업 디렉터리별, 도구별로 저장되었기 때문에, 한 에이전트가 한 리포지토리에서 얻은 교훈은 다음 리포지토리의 다른 에이전트에게 결코 닿지 않았습니다. 한동안 저는 같은 규칙을 서로 다른 두 에이전트 도구의 지시 파일에 손으로 관리하는 사본 두 개로 두었는데, 며칠 만에 서로 어긋났습니다. 그래서 저는 제가 무엇을 하고 있는지, 제 규칙이 무엇인지, 제가 일이 어떻게 되기를 바라는지를 아는 한 곳을 만들었고, 모든 에이전트 세션이 거기서 시작합니다. 저는 그것을 제 뇌(brain)라고 부릅니다. 제 에이전트에게는 그것이 바로 그런 역할이기 때문입니다. 코딩 에이전트와 함께한 긴 세션 하나, 그리고 설계를 두고 에이전트와 꽤 많이 논쟁한 시간이 들었습니다.

처음에 제가 밝힌 요구사항은 이랬습니다.

- git에 담긴 평범한 Markdown이고, 서로 연결되어 있으며, 파싱하고 검색하기 쌀 것;
- 둘 이상의 에이전트 도구가 쓸 수 있고, 나중에는 다른 것들도 쓸 수 있을 것;
- 개인 프로젝트와 고객이나 고용주를 위한 일처럼, 절대 섞여서는 안 되는 컨텍스트들을 분리할 것;
- 사람의 검토 없이 노트를 통합하고, 반박하고, 다듬는 매일 밤의 “꿈”;
- 무엇도 무효로 할 수 없는 몇 가지 절대 규칙을 두고, 그 밖의 모든 것은 수정할 수 있게 열어 둘 것.

무엇이든 만들기 전에 에이전트와 저는 이 요구사항 거의 하나하나를 두고 의견이 갈렸고, 그 불일치가 설계를 만들었습니다.

## 라우터이지 저장소가 아닙니다 {#a-router-not-a-store}

첫 번째 초안은 뇌가 모든 것을 알기를 바랐습니다. 그것은 불러오기 싸야 한다는 요구와 충돌하고, 이미 제자리가 있는 정보를 중복시킵니다. 살아남은 버전은 라우터입니다. 노트에는 정제된 사실과 포인터만 담고, 각 프로젝트의 자체 파일, 즉 README, 결정 기록, 상태 파일이 진실의 원천으로 남습니다. 세션은 작은 진입 페이지를 불러오는데, 실제로는 약 2,600바이트이고, 더 필요할 때 거기서 링크를 따라갑니다.

모든 노트는 한 가지에 관한 Markdown 파일 하나입니다. 프로젝트, 규칙, 교훈, 기계, 열린 질문입니다. 이것은 Andy Matuschak가 [evergreen notes](https://notes.andymatuschak.org/Evergreen_notes)라고 부르는 것에 가깝습니다. 그것은 “프로젝트를 가로질러, 시간이 지나며 진화하고, 기여하고, 쌓이도록 쓰이고 정리된” 노트입니다. 차이는 독자입니다. 이 노트들은 먼저 에이전트를 위해 쓰이고, 사람은 그다음에 읽습니다. 프런트 매터는 그것이 무엇이고 얼마나 믿을 수 있는지를 말합니다.

```markdown
---
id: lesson.verify-before-done
type: lesson
context: core
title: Verify before reporting done
summary: A passing build is not a finished change; look at the result.
status: confirmed
source: person
date: 2026-11-02
---

Screenshots of the page in light, dark and phone width before saying a site
change is done. Applies to every project with a UI; see [[rule.no-unverified-claims]].
```

`status`는 사람이 말했거나 확인한 것과 에이전트가 추론한 것을 구분하고, `source`는 노트가 어디서 왔는지를 말합니다. 사람, 세션, 가져오기, 또는 꿈입니다. 이 구분 하나가 많은 일을 합니다. 에이전트는 확인된 규칙은 묻지 않고 따르고, 확인되지 않은 규칙은 점검해 볼 단서로 다룰 수 있습니다.

노트는 `[[id]]`로 서로 연결됩니다. 작은 컴파일러가 폴더를 두 가지로 바꿉니다. 훑어보고 싶은 에이전트를 위한 노트당 한 줄짜리 인덱스, 그리고 순회하고 싶은 모든 것을 위한 그래프 파일입니다.

```json
{
  "nodes": [
    { "id": "lesson.verify-before-done", "type": "lesson", "status": "confirmed" },
    { "id": "rule.no-unverified-claims", "type": "rule", "status": "confirmed" }
  ],
  "edges": [
    { "from": "lesson.verify-before-done", "to": "rule.no-unverified-claims" }
  ]
}
```

린터는 깨진 링크, 알 수 없는 유형, 너무 커진 진입 페이지, 그리고 다른 컨텍스트를 가리키는 모든 노트를 거부합니다. 이 구조는 Anthropic이 Claude 자신의 메모리에 대해 설명하는 것과 일부러 가깝게 만들었습니다. 진실의 원천으로서의 기록, 각각 한 주제를 다루는 서로 연결된 페이지들의 위키, 그리고 그 위에 주입되는 작은 레이어입니다. “메모리 계층의 맨 위 레이어는 비교적 작게 유지되어야 하기” 때문입니다. Claude Code도 같은 정신으로 그것을 작게 유지합니다. 같은 글에 따르면 Claude Code는 메모리 인덱스 가운데 “처음 200줄 또는 25 KB만” 각 세션에 불러옵니다. 계층 자체는 이 제품들 어느 것보다도 오래되었습니다. 2023년 Charles Packer와 동료들의 [MemGPT](https://arxiv.org/abs/2310.08560)는 운영체제의 “계층적 메모리 시스템에서 영감을 얻은 기법인 가상 컨텍스트 관리”를 제안했습니다. 컨텍스트 창 안의 작고 빠른 레이어, 그리고 에이전트가 필요할 때 불러들이는 크고 느린 레이어입니다.

## 분리된 리포지토리, 그리고 벽 {#separate-repositories-and-a-wall}

한 리포지토리 안에서 폴더로 컨텍스트를 나누는 것은 통하지 않습니다. 리포지토리를 읽을 수 있는 것은 그 전체를 읽을 수 있기 때문입니다. 대신 이 설계에는 일하는 스타일이나 일반 규칙처럼 모든 컨텍스트에서 그 사람에 대해 참인 것을 담는 핵심(core) 리포지토리 하나와, 컨텍스트마다 그 프로젝트와 교훈을 담는 리포지토리 하나씩이 있습니다. 세션은 core와 정확히 하나의 컨텍스트를 불러옵니다. 컨텍스트 안의 노트는 core로 링크할 수 있지만, 다른 컨텍스트로 가는 링크는 아예 표현할 수 없습니다. id는 core와 현재 컨텍스트 안에서만 해석되기 때문입니다.

*[An interactive figure (context graph) is drawn here on the HTML page.]*

이것은 읽을 때의 분리입니다. 더 어려운 문제는 쓸 때의 분리, 즉 무언가가 기계를 떠날 때의 분리입니다. 에이전트에게 컨텍스트를 섞지 말라고 말하는 것은 지시이고, 지시는 대부분의 경우에 지켜집니다. 커밋을 거부하는 훅은 벽입니다. 그래서 벽은 코드가 되었습니다. 커밋, 커밋 메시지, 푸시에 거는 훅, 그리고 에이전트가 바깥을 향해 실행하는 셸 명령에 거는 훅입니다. 각 훅은 리포지토리가 어느 컨텍스트에 속하는지 알아내고, 다른 컨텍스트를 식별하는 용어가 담긴 내용, 작성자 신원, 커밋 메시지, 푸시 대상을 막습니다. 실패하면 닫히는(fail closed) 방식이고, 켜기 전에 버릴 리포지토리에서 아홉 가지 경우로 시험했습니다.

세션 전체에서 가장 쓸모 있었던 한 시간은 이미 있던 리포지토리들에 벽의 감사(audit)를 돌린 일에서 나왔습니다. 아무도 찾아보지 않았던 것들이 나왔습니다. 어떤 도구의 로컬 캐시 파일이 실수로 공개 리포지토리에 커밋되어 있었고, 그 안에 내부 계정 이름이 들어 있었습니다. 공개 파일에 홈 디렉터리의 절대 경로가 있어 기계의 사용자 이름이 드러났습니다. 에이전트 지시 파일 하나는 그 내용을 에이전트들이 프로젝트 지시 파일에 복사해 넣고 있었습니다. 어떤 수정은 평범한 커밋이었고, 하나는 이력 재작성이 필요했으며, 한 리포지토리는 비공개가 되었습니다. 재작성에 기대기 전에 알아 둘 만한 한계가 두 가지 있습니다. 호스팅 제공자는 옛 커밋을 해시로 계속 접근할 수 있게 둘 수 있고, 다른 사람이 소유한 포크는 공개된 채로 남습니다. **분리는 프롬프트가 아니라 내용이 기계를 떠나는 곳에서 강제되어야 하며**, 감사 하나만으로도 그 경비를 만들 가치가 있습니다.

같은 생각이 규칙 자체에도 적용됩니다. 절대 바뀌어서는 안 되는 작은 공리(axiom)의 집합은 해시를 담은 잠금 파일로 봉인되고, 봉인에는 대화형 터미널이 필요하므로 어떤 에이전트도 그것을 할 수 없습니다. 그 밖의 모든 것은, 제가 직접 밝힌 규칙까지 포함해, 반박에 열려 있습니다. 처음에 저는 제가 쓴 모든 규칙을 꿈으로부터 보호하고 싶었는데, 에이전트가 반대했습니다. 그것은 너무 넓다고 했습니다. 틀린 것으로 드러난 규칙까지 얼려 버리기 때문입니다. 또 너무 약하다고 했습니다. 꿈이 편집할 수 있는 보호는 아무것도 보호하지 않기 때문입니다. 몇 안 되는 공리를 기계적으로 봉인하고 나머지는 열어 두는 것이 더 나은 답이었습니다.

## 명령 하나, 어떤 에이전트든 {#one-command-any-agent}

모든 세션은 같은 방식으로 시작합니다. `ctx context`라는 명령이 진입 페이지, 한 줄씩 적은 공리들, 현재 컨텍스트의 홈 페이지, 그리고 작업 디렉터리가 알려진 프로젝트에 속하면 그 프로젝트의 노트를 출력합니다. 한 에이전트 도구는 세션 시작 훅에서 이것을 실행하고, 다른 하나는 지시 파일에서 이것을 실행하라는 말을 듣습니다. 세 번째 도구도, 아직 존재하지 않는 도구도 같은 명령을 부를 수 있습니다. `ctx find`와 `ctx show`는 무언가를 찾아보고, `ctx capture "..."`는 받은 편지함(inbox)에 덧붙입니다.

이것은 설계에서 가장 덜 흥미로운 부분이고, 제가 가장 먼저 따라 할 부분입니다. 텍스트를 출력하는 명령을 통한 통합은 모든 소비자가 뇌가 어떻게 저장되는지 모르게 해 줍니다. 노트는 옮겨질 수 있고, 형식은 바뀔 수 있고, 그래프 밑에 데이터베이스가 자랄 수도 있지만, 어떤 에이전트 설정도 바뀔 필요가 없습니다. 이것은 [가독성의 사다리](https://raskell.io/articles/agent-experience/#the-legibility-ladder)의 두 번째 단에 놓인 안정적인 계약이고, 뇌가 어느 한 에이전트 공급자에게도 묶이지 않는다는 뜻입니다.

## 꿈꾸기 {#dreaming}

뇌를 자라게 하는 부분은 매일 밤의 통합입니다. Anthropic과 다른 이들이 그렇게 부르기 때문에 저도 이것을 꿈꾸기라고 부릅니다. 제 노트가 꿈꾸게 한다는 생각은 Helvetia의 동료인 [Joachim Prinzbach](https://www.linkedin.com/in/joachimprinzbach/)에게서 왔습니다. 그는 Anthropic이 에이전트 메모리에 관한 글을 내기 전에 저에게 이것을 보여 주었습니다. 그 이야기의 짧은 버전은 [Memory that dreams](https://raskell.io/notes/memory-that-dreams/)에 있습니다. 이 생각은 사람의 기억이 작동한다고 여겨지는 방식에서 왔습니다. Anthropic의 글이 말하듯, 잠과 조용한 휴식 동안 “해마는 우리의 최근 경험을 재생”하고, 그중 일부가 오래가는 지식으로 정제됩니다. 에이전트 버전에는 짧은 역사가 있습니다. 2023년 Joon Sung Park와 동료들의 [Generative Agents](https://arxiv.org/abs/2304.03442)는 시뮬레이션된 각 인물의 경험을 모두 기록해 두고, 그 인물이 “시간이 지나며 그 기억들을 더 높은 수준의 성찰로 종합”하게 했습니다. Letta는 2025년 4월 Kevin Lin, Charlie Snell과 동료들의 논문에서, 에이전트가 “쉬는 시간을 이용해 정보를 재조직”하는 [sleep-time compute](https://www.letta.com/blog/sleep-time-compute)를 제안했습니다. 그리고 Anthropic은 2026년 5월 [dreaming in Claude Managed Agents](https://claude.com/blog/new-in-claude-managed-agents)를 리서치 프리뷰로 내놓았습니다.

매일 밤, 각 컨텍스트마다 따로 이렇게 합니다.

*One night of dreaming, for one context*

```text
  step            what happens
  ──────────────  ───────────────────────────────────────────────────────────
  1 harvest       session transcripts (text only, capped), new inbox entries,
                  the tools' own memory files, notes written by hand in Kurumi
                          │
                          ▼
  2 consolidate   a headless model, run in this context's repository:
                  test the notes against the transcripts; correct, merge
                  and prune; record what lasts; raise conflicts as open
                  questions; write a short journal of what changed
                          │
                          ▼
  3 gate          touched a protected path?  linter fails?  hook refuses?
                          │
                 yes ─────┴───── no
                  │               │
                  ▼               ▼
            discard the     commit and push:
            whole run       one dream, one commit
```

사람의 검토 없이도 이것을 정당화할 수 있게 하는 것은 관문입니다. 기록이 진실의 원천이고, 결코 편집되지 않습니다. 보호된 경로, 즉 공리, 컨텍스트 레지스트리, 도구 자체, 훅, 그리고 꿈 자신의 프롬프트는 건드릴 수 없습니다. 그중 하나라도 건드린 실행은 통째로 버려집니다. 린터와 커밋 훅은 다른 모든 작성자와 마찬가지로 꿈에도 적용됩니다. 그리고 꿈 하나가 커밋 하나이므로, 어느 밤이든 명령 하나로 되돌릴 수 있습니다. 검토 없는 자동화는 관문이 기계적이고 되돌리기가 쌀 때 합리적이고, 유일한 관문이 모델의 판단일 때 무모합니다.

첫 번째 실제 실행은 약 3분이 걸렸습니다. 세션 세 개와 도구들의 자체 메모리 파일을 읽고 파일 열세 개를 커밋했습니다. 뇌의 씨앗으로 제가 손으로 쓴 노트 속의 낡은 주장 하나를 바로잡았습니다. 한 에이전트 도구가 자기 비공개 메모리에 써 둔 규칙들을 가져와 다른 도구도 볼 수 있는 노트로 바꾸었습니다. 그리고 서로 반대 방향으로 당기는 제 두 입장에 관한 열린 질문을 하나 제기했는데, 그것이야말로 제가 두 번째 뇌에게 바라는 일이고, 제가 스스로는 결코 적어 두지 않았을 일입니다.

Anthropic의 글에는 왜 기록이 진실의 원천으로서 중요한지 보여 주는 좋은 예가 있습니다. 어떤 게임의 긴 실행에서, 한 메모리 노트가 Claude에게 필요한 장소의 위치를 잘못 담고 있었고, 꿈꾸기는 “그 노트를 세션 기록과 대조해 오류를 잡아내고 다시 썼습니다”. 바로잡힌 노트로 Claude는 곧장 나아갔고, 바로잡히지 않은 노트로는 “그 이전 경로로 세 번 되돌아갔습니다”. 실제로 일어난 일과 한 번도 대조되지 않는 메모리는 중립으로 남지 않습니다. 그것은 표류하고, 에이전트는 그것을 따라갑니다. 가지치기는 이 일의 나머지 절반입니다. 늘어나기만 하는 메모리는 결국 스스로 모순되기 때문이며, 제가 [strategic forgetting](https://raskell.io/notes/strategic-forgetting/)이라고 부른 문제가 바로 이것입니다.

## Kurumi: 레이어 위의 어시스턴트 {#kurumi-the-assistant-on-top-of-the-layer}

에이전트만 읽을 수 있는 컨텍스트 레이어는 그것이 묘사하는 사람에게서 멀어지므로, 저도 그것을 편하게 읽고 고칠 수 있어야 합니다. 저는 그 일을 제가 만드는 로컬 우선 노트 앱 [Kurumi](https://kurumi.raskell.io)에서 하고, 개인 컨텍스트 레이어 위에 개인 어시스턴트를 두는 생각이 가장 멀리 나아간 곳도 Kurumi입니다.

Kurumi는 데이터를 자체 데이터베이스에 두지만, Markdown 로컬 폴더를 동기화하고 변경 사항을 다시 읽어 들일 수 있습니다. 뇌는 Kurumi가 자기 노트를 직접 가리키게 하지 않습니다. `ctx mirror`라는 명령이 Kurumi 자체 형식으로 된 단방향 사본을 컨텍스트마다 볼트(vault) 하나씩 씁니다. Kurumi는 제목으로 링크를 해석하므로, 링크는 id에서 제목으로 다시 쓰입니다. 꿈의 열린 질문은 Kurumi 자체의 질문 레코드가 되고 프로젝트 노트는 프로젝트 레코드가 되어, 제가 이미 질문과 프로젝트를 관리하는 곳에 나타납니다. 매일 밤의 일지는 노트가 되므로, “지난밤에 무엇이 바뀌었는가”는 제가 커피를 마시며 읽는 것이 됩니다. 뇌를 떠나는 노트는 지워지지 않고 삭제됨으로 표시됩니다. Kurumi는 그냥 사라진 파일을 복원하기 때문입니다. 그리고 제가 Kurumi에 쓰는 것은 무엇이든 다음 꿈이 `source: person`과 함께 제 말로 가져갑니다.

Kurumi는 이미 사람 쪽에서 같은 생각을 다루고 있었습니다. 내장 에이전트는 “Kurumi memory”라는 노트를 두고 모든 대화를 시작할 때 그것을 읽는데, 누구나 이 노트를 열고 편집할 수 있습니다. 이것은 정확히 위에서 말한 의미의 작은 주입 레이어입니다. 어떤 사람이나 프로젝트에 대해 물으면, 에이전트는 링크를 따라 양방향으로 노트를 걸어 거기 달린 할 일, 결정, 열린 질문까지 가고, 자기가 걸어간 경로를 작은 그래프로 보여 줍니다. 그리고 “살아 있는 노트(living note)”는 자기 주제에 관한 노트들로부터 많아야 여섯 시간마다 스스로를 다시 쓰고, 모든 출처로 돌아가는 링크를 답니다. 이것은 한 페이지 규모의 꿈꾸기입니다.

미러는 임시방편입니다. 제대로 된 버전은 제가 시작한 Kurumi 기능입니다. 뇌의 파일을 직접 여는 연결된 폴더 볼트로, 낯선 프런트 매터를 바이트 단위로 그대로 지키고, 설정할 수 있는 키로 링크를 해석하며, 모든 쓰기를 콘텐츠 해시로 지킵니다. 첫 부분, 즉 Kurumi의 저장소 뒤에 있는 읽기 전용 연결 볼트는 브랜치에 있고, 나머지는 진행 중입니다.

## 같은 레이어, 회사 전체를 위해 {#the-same-layer-for-a-whole-company}

[IT Intelligence](https://raskell.io/articles/it-intelligence/)와 그 [참조 구현](https://raskell.io/articles/building-it-intelligence/)에서 저는 조직 전체의 IT 환경을 위한 지식 레이어를 설명했습니다. 개인 컨텍스트 레이어는 한 사람 규모의 같은 패턴입니다.

| | IT Intelligence, 조직을 위해 | 컨텍스트 레이어, 한 사람을 위해 |
|---|---|---|
| 원재료 | 모든 시스템의 내보내기와 API | 세션 기록, 받은 편지함, 손으로 쓴 노트 |
| 보관하는 것 | 근거, 신뢰도, 출처가 달린 엔터티와 엣지 | 상태와 출처가 달린, 엔터티당 노트 하나 |
| 진실의 원천 | 각 기록 시스템 | 각 프로젝트의 자체 파일 |
| 통합 | 일정에 따른 수집, 판정, 구축, 점수 매기기 | 매일 밤의 꿈 |
| 사람이 검토하는 것 | 확인할 불확실한 링크의 대기열 | 꿈이 제기한 열린 질문 |
| 에이전트가 읽는 방법 | 작은 답과 출처를 주는 MCP 서버 | 작은 페이지를 출력하는 명령 하나 |
| 사람이 읽는 방법 | 엔터티 페이지와 그래프가 있는 웹 인터페이스 | Kurumi |
| 절대 일어나서는 안 되는 일 | 추론된 링크가 조용히 사실로 승격되는 것 | 한 컨텍스트의 내용이 다른 컨텍스트의 리포지토리에 들어가는 것 |

두 경우 모두 설계는 같은 몇 가지 결정 위에 서 있습니다. 출처가 말한 것과 결론으로 내린 것을 떼어 두고, 각 사실을 얼마나 믿을 수 있는지 말하고, 통합은 기계에 맡기되 기계의 판단에 기대지 않는 관문 아래에서 하게 하고, 에이전트에게는 작고 안정적인 입구를, 사람에게는 같은 것을 읽을 수 있는 화면을 주는 것입니다. 저는 이 평행을 계획하지 않았고, 문제가 같기 때문에 나타났습니다. 특정한 세계에 떨어진 범용 모델에게는 믿을 수 있는 그 세계의 지도가 필요합니다. [the enterprise context warehouse](https://raskell.io/notes/the-enterprise-context-warehouse/)에 관한 노트는 기록 시스템 쪽에서 본 회사 버전을 그립니다.

## 따라 할 것 {#what-to-copy}

여러분이 자신의 것을 만들고 싶다면, 제가 지킬 결정들은 이렇습니다. 얼마나 중요했는지의 순서입니다.

- **저장소가 아니라 라우터.** 진짜 출처를 가리키는 작은 노트들, 그리고 작은 진입 페이지.
- **엔터티당 노트 하나, 상태와 출처와 함께.** 확인된 것과 추론된 것은 서로 다른 종류의 지식입니다. 표시해 두십시오.
- **id로 된 링크, 인덱스와 그래프로 컴파일.** 훑어보기 싸고, 순회하기 싸고, 린터가 점검합니다.
- **유일한 인터페이스로서의 명령 하나.** 모든 에이전트 도구가 그것을 부르고, 어느 것도 노트가 어떻게 저장되는지 모릅니다.
- **코드로서의 분리.** 섞여서는 안 되는 컨텍스트에는 분리된 리포지토리, 그리고 떠나서는 안 되는 것을 거부하는 훅.
- **손으로 봉인한 몇 안 되는 공리.** 그 밖의 모든 것은 수정에 열려 있습니다.
- **기계적인 관문이 있는 통합.** 진실의 원천으로서의 기록, 보호된 경로, 린터, 실행마다 되돌릴 수 있는 커밋 하나.
- **같은 노트를 사람이 보는 화면.** 자신의 컨텍스트 레이어를 편하게 읽고 고칠 수 없다면, 그것은 여러분에게서 멀어질 것입니다.

## 아직 증명되지 않은 것 {#what-is-not-proven-yet}

이것은 작동하는 시스템이지만 아직 어린 시스템입니다. 첫 번째 꿈은 손으로, 한 컨텍스트에 대해 실행했습니다. 11월 중순부터 예약된 작업이 처음 두 주의 대부분의 밤에 새벽 세 시 반, 각 컨텍스트에 대해 스스로 꿈을 꾸었고, 몇몇 밤에는 실행되지 않았습니다. 두 에이전트 도구 모두 같은 명령에서 세션을 시작합니다. 두 주는 실적이라고 할 수 없습니다. Kurumi로의 미러는 처음에 Kurumi의 코드, 즉 파서, 링크 해석기, 레코드 리더와 대조해 점검했고, 그 뒤 실행 중인 앱에서도 시험해 보았습니다. 미러를 대체할 연결된 폴더 볼트는 브랜치에 단위 테스트가 있을 뿐 그 이상은 없습니다. 몇 달의 밤을 보낸 뒤 그것이 어떻게 버티는지 쓰겠습니다.

## 모델은 빌려 쓰는 것입니다 {#the-model-is-rented}

모델은 계속 좋아질 것이고, 모든 사람이 같은 모델을 갖게 될 것입니다. 달라지는 것은 각 모델이 자기가 일해 주는 사람이나 회사에 대해 무엇을 아느냐입니다. 그 지식은 모델과 함께 오지 않고, 공급자의 제품 안에 갇혀 있을 필요도 없으며, 시작하기도 어렵지 않습니다. 서로 연결된 노트가 담긴 폴더 하나, 알맞은 페이지를 출력하는 명령 하나, 그리고 믿을 수 있는 관문 몇 개면 됩니다. 컨텍스트는 범용 모델을 여러분의 어시스턴트로 바꾸는 것이고, 여러분이 소유할 수 있는 부분입니다.

## 참고 문헌 {#references}

- Lance Martin, [The components of agent memory](https://www.anthropic.com/research/components-of-agent-memory), Anthropic, 6 November 2026.
- Anthropic, [New in Claude Managed Agents: dreaming, outcomes, and multiagent orchestration](https://claude.com/blog/new-in-claude-managed-agents), 19 May 2026.
- Letta, [Sleep-time Compute](https://www.letta.com/blog/sleep-time-compute), 21 April 2025.
- Kevin Lin, Charlie Snell, Yu Wang, Charles Packer, Sarah Wooders, Ion Stoica, and Joseph E. Gonzalez, *Sleep-time compute: Beyond inference scaling at test-time*, arXiv:2504.13171, 2025, as cited in the Letta post.
- Charles Packer, Sarah Wooders, Kevin Lin, Vivian Fang, Shishir G. Patil, Ion Stoica, and Joseph E. Gonzalez, [MemGPT: Towards LLMs as Operating Systems](https://arxiv.org/abs/2310.08560), arXiv:2310.08560, 2023.
- Joon Sung Park, Joseph C. O'Brien, Carrie J. Cai, Meredith Ringel Morris, Percy Liang, and Michael S. Bernstein, [Generative Agents: Interactive Simulacra of Human Behavior](https://arxiv.org/abs/2304.03442), arXiv:2304.03442, 2023.
- Simon Willison, [Context engineering](https://simonwillison.net/2025/Jun/27/context-engineering/), simonwillison.net, 27 June 2025, quoting Andrej Karpathy.
- Andy Matuschak, [Evergreen notes](https://notes.andymatuschak.org/Evergreen_notes), Andy's working notes.
- [Kurumi](https://kurumi.raskell.io), a local-first second brain, and its [documentation on AI and the agent](https://github.com/raskell-io/kurumi/blob/main/docs/ai.md).
- Raffael Schneider, [Memory that dreams](https://raskell.io/notes/memory-that-dreams/), [Context Is the Product](https://raskell.io/articles/context-is-the-product/), [Agent Experience](https://raskell.io/articles/agent-experience/), [IT Intelligence](https://raskell.io/articles/it-intelligence/) and [Building IT Intelligence](https://raskell.io/articles/building-it-intelligence/).
