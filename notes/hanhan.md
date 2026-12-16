---
title: "Hanhan: one script, read in every language"
url: https://raskell.io/notes/hanhan/
author: Raffael Schneider
date: 2026-12-16
revisions:
  - date: 2026-12-16
    note: "Why I dream about it: scripts, square scripts from Chinese to Hangul to Hebrew, and a world script made by fusion."
  - date: 2026-12-16
    note: "The root in the character, the rest in Hangul, as in okurigana; and under the written line, the line as each language reads it."
  - date: 2026-12-16
    note: "Honest about what is shared: the particles are markers that each reader turns into their own grammar, with a reading of their own in the example; the Korean word order and the place name are named as limits."
  - date: 2026-12-16
    note: "Hangul writes too, not only reads: grammar between the characters, as hiragana does, and sound words underlined in place of a character, as katakana does."
  - date: 2026-12-16
    note: "First sketch."
description: "A crazy idea: Chinese characters for meaning, Hangul above them for sound, and each reader pronouncing the same text in their own language."
tags: [constructed-languages, writing-systems, languages, linguistics, china, semiotics]
---

# Hanhan: one script, read in every language

This is a crazy note, and I know it. It is about a script that does not exist: Chinese characters for what a text means, Hangul written small above them for how it sounds, and every reader free to read the same page aloud in their own language. I call it **Hanhan** (漢한), because the character 漢, the *han* of *hanzi*, is read 한 in Korean, and 한 is the first syllable of Hangul. Two scripts, one syllable.

Here is the idea at work. The line of characters below never changes. Choose a language, and the small Hangul above each character tells you how to say it in that language.

<div class="hanhan not-prose" role="group" aria-label="One sentence, read in six languages">
<input type="radio" name="hanhan" value="en" id="hh-en" checked><label for="hh-en">English</label>
<input type="radio" name="hanhan" value="es" id="hh-es"><label for="hh-es">Español</label>
<input type="radio" name="hanhan" value="de" id="hh-de"><label for="hh-de">Deutsch</label>
<input type="radio" name="hanhan" value="ko" id="hh-ko"><label for="hh-ko">한국어</label>
<input type="radio" name="hanhan" value="zh" id="hh-zh"><label for="hh-zh">中文</label>
<input type="radio" name="hanhan" value="ja" id="hh-ja"><label for="hh-ja">日本語</label>
<p class="hanhan__line" lang="zh-Hans"><ruby>我<rt><span class="l-en">아이</span><span class="l-es">요</span><span class="l-de">이히</span><span class="l-ko">나</span><span class="l-zh">워</span><span class="l-ja">와타시</span></rt></ruby><ruby>喝<rt><span class="l-en">드링크</span><span class="l-es">베보</span><span class="l-de">트링케</span><span class="l-ko">마시다</span><span class="l-zh">허</span><span class="l-ja">노무</span></rt></ruby><ruby>水<rt><span class="l-en">워터</span><span class="l-es">아구아</span><span class="l-de">바서</span><span class="l-ko">물</span><span class="l-zh">수이</span><span class="l-ja">미즈</span></rt></ruby></p>
<p class="hanhan__gloss"><span class="l-en">I drink water.</span><span class="l-es">Yo bebo agua.</span><span class="l-de">Ich trinke Wasser.</span><span class="l-ko">나는 물을 마신다.</span><span class="l-zh">我喝水。 Wǒ hē shuǐ.</span><span class="l-ja">私は水を飲む。 Watashi wa mizu o nomu.</span></p>
</div>

## Why I dream about it {#why}

I have been fascinated by constructed languages and by [scripts](https://raskell.io/notes/scripts/) for as long as I can remember. I find beauty in every kind of writing, but two of them most of all: the Chinese characters in all their forms, as hanzi traditional and simplified, as Japanese kanji, as Korean hanja, and Hangul, the alphabet that was designed on purpose. What they share, and what I keep coming back to, is the square: every character, every syllable block, fills the same box. It is not only an East Asian shape. The Hebrew letters are a square script too, called *ktav ashuri*, the square form that the alphabet took from Aramaic, and to my eye it is one of the most beautiful ways of writing there is. I have spent time with [Japanese, Chinese, and Hebrew](https://raskell.io/notes/seven-languages-unevenly/) myself, unevenly.

So the idea I keep returning to is a world language with a world script, and I do not think the two have to come from the same place. I like it more if they do not: a fusion that takes the best parts of what people have already made, characters from China, an alphabet from Korea, the habit of mixing them from Japan, and the sounds from everyone who reads it. Borrowing what others built and using it well is the best way I know to honour them.

## Why it is less crazy than it sounds {#precedents}

Each half of it has been done before, separately.

**Characters that mean the same thing in different mouths.** For centuries, scholars from China, Korea, Japan, and Vietnam who shared no spoken language talked by writing. They wrote the same characters, and each of them read the characters in their own tongue. It was called [brushtalk](https://en.wikipedia.org/wiki/Brushtalk), 筆談, *hitsudan* in Japanese and 필담, *pildam*, in Korean, and it carried diplomacy and friendship from the Sui dynasty to the early twentieth century. A Korean official whose ship drifted to China in 1488 cleared his crew of a charge of piracy this way. Hanhan only writes down what brushtalk left to each reader's head: how to say it.

**A script designed for sound.** [Hangul](https://raskell.io/notes/scripts/#hangul) was designed on purpose in the fifteenth century, and the treatise that explains it, the *Hunminjeongeum Haerye* of 1446, says its consonant letters are drawn after the speech organs: ㄱ is the tongue closing the throat, ㅁ is the mouth. It is also built in blocks, each one a syllable, the same size as a Chinese character. That is what makes it the right script to sit on top of one.

**Sound written above meaning.** Japanese already does this. A kanji can be read in several ways, so children's books and difficult words carry [furigana](https://en.wikipedia.org/wiki/Furigana), small kana above the character that tell you which reading is meant. I learned Japanese with them. Hanhan uses the same idea for a different purpose: not which Japanese reading, but which language.

**A universal language.** In 1887 L. L. Zamenhof published, in Warsaw and under the name Doktoro Esperanto, the first book of what became [Esperanto](https://en.wikipedia.org/wiki/Esperanto), a second language for everyone. Before him, Leibniz dreamed of a [universal characteristic](https://en.wikipedia.org/wiki/Characteristica_universalis), a script of ideas modelled on what Europeans then believed Chinese characters were. In 1949 Charles Bliss published [Blissymbols](https://en.wikipedia.org/wiki/Blissymbols), a writing of meanings he started after seeing Chinese characters in Shanghai. Esperanto asks everyone to learn one new spoken language. Leibniz and Bliss wanted one written language and did not care how it sounded. Hanhan keeps the shared writing and lets the sound stay yours.

## How it would work {#design}

- **Characters for meaning.** Nouns and the important verbs and adjectives are written in Chinese characters. I would take the simplified forms as the standard, because they are what over a billion people read today, even though I find the traditional ones more beautiful; a traditional form could stand as a variant, the way two spellings do.
- **Hangul above, for sound.** Each character carries a reading in the reader's language, written in Hangul, small, above it. A text is written once; its readings are a layer, one per language, that a computer can fill in from a dictionary.

That is the furigana half. But Japanese does more with its kana than gloss its kanji: it writes with them. Hiragana carries the grammar, the particles and the endings of words, the parts that bend. Katakana carries the words that are sound before they are meaning: names, words borrowed from other languages, the noises of things. Coffee is written コーヒー, *kōhī*, in katakana; a pair of characters for it, <span lang="ja">珈琲</span>, exists, but it is the old-fashioned way. Hanhan gives Hangul both of those jobs too, so that it works in three places:

- **Above the characters, small: the reading.** The furigana layer, different for every reader.
- **One rule for where Hangul goes: the character writes the root, Hangul writes the rest.** This is the rule of Japanese [okurigana](https://en.wikipedia.org/wiki/Okurigana): in 飲む, *nomu*, to drink, the character writes the root *no-* and the kana write the ending *-mu*. In Hanhan a character stands for a root, and everything that is not part of it is spelled out in Hangul beside it: endings for tense and person, particles, plurals. Spanish *bebo* is 喝 read 베브, *beb-*, followed by 오, *-o*; German *trinke* is 喝 read 트링크 followed by 에; Japanese 飲む is 喝 read 노 followed by 무, as Japanese itself writes it.
- **Between the characters, full size: the grammar.** A small, fixed set of particles and endings, written the same for everyone, the way hiragana carries the endings of Japanese words. I would borrow them from Korean, since they are already written in Hangul: 는 marks the topic, 를 the object, 에서 the place, 다 ends a statement. They are written the same, but they are not read the same. They are markers: they tell each reader what role a word plays, and each reader turns them into their own grammar. 에서 becomes *in* for an English reader and *en* for a Spanish one; 는 and 를 become nothing at all in English, where the order of the words does their work.
- **In place of a character, full size and underlined: the sound words.** A name, a borrowed word, a brand, a new word nobody has given a character yet is written in Hangul as it sounds, and it sounds the same in every language. That is the katakana job. Since Hanhan has only one kana, it needs a mark to tell a sound word from grammar, and Chinese already has one: the [proper name mark](https://en.wikipedia.org/wiki/Chinese_punctuation_for_proper_nouns), 专名号, a straight line under a name, still used in school textbooks and in editions of classical texts. A sound word may earn a character later, the way coffee once earned 珈琲, or stay sound for good.
- **More letters for more sounds.** Hangul was made for Korean, and Korean has no f, v, or z, and one letter, ㄹ, for both l and r. Middle Korean had letters that fell out of use, among them ㅿ, a z sound, and ㅸ, a sound made with both lips that was gone by the 1460s. They could come back for the languages that need them, with one new mark to tell l from r.

Here are all three layers in one line. The characters 我, 茶, and 喝 change their reading with the language. The particles between them are written the same for everyone, and each carries its own small reading too: what a reader of that language says in its place, or nothing. Basel, underlined, is 바젤 for everyone, the city's own name, even for a Spanish reader who would otherwise say *Basilea*: that is the price of a sound word, and the same choice katakana makes with バーゼル. The translation under the line shows the order the words take in each language. Under it is the same line as a reader of each language takes it in: the words moved into that language's order, the particles turned into its own words or dropped. Japanese has a name for such a version of a Chinese text, *kakikudashibun*: the text written down in the order it is read.

<div class="hanhan not-prose" role="group" aria-label="A sentence with grammar and a name in Hangul, read in six languages">
<input type="radio" name="hanhan2" value="en" id="hh2-en" checked><label for="hh2-en">English</label>
<input type="radio" name="hanhan2" value="es" id="hh2-es"><label for="hh2-es">Español</label>
<input type="radio" name="hanhan2" value="de" id="hh2-de"><label for="hh2-de">Deutsch</label>
<input type="radio" name="hanhan2" value="ko" id="hh2-ko"><label for="hh2-ko">한국어</label>
<input type="radio" name="hanhan2" value="zh" id="hh2-zh"><label for="hh2-zh">中文</label>
<input type="radio" name="hanhan2" value="ja" id="hh2-ja"><label for="hh2-ja">日本語</label>
<p class="hanhan__tag">Written, the same for everyone</p>
<p class="hanhan__line hanhan__line--full" lang="zh-Hans"><ruby>我<rt><span class="l-en">아이</span><span class="l-es">요</span><span class="l-de">이히</span><span class="l-ko">나</span><span class="l-zh">워</span><span class="l-ja">와타시</span></rt></ruby><ruby class="hh-gram">는<rt><span class="l-en"></span><span class="l-es"></span><span class="l-de"></span><span class="l-ko">는</span><span class="l-zh"></span><span class="l-ja">와</span></rt></ruby> <span class="hh-sound">바젤</span><ruby class="hh-gram">에서<rt><span class="l-en">인</span><span class="l-es">엔</span><span class="l-de">인</span><span class="l-ko">에서</span><span class="l-zh">짜이</span><span class="l-ja">데</span></rt></ruby> <ruby>茶<rt><span class="l-en">티</span><span class="l-es">테</span><span class="l-de">테</span><span class="l-ko">차</span><span class="l-zh">차</span><span class="l-ja">오차</span></rt></ruby><ruby class="hh-gram">를<rt><span class="l-en"></span><span class="l-es"></span><span class="l-de"></span><span class="l-ko">를</span><span class="l-zh"></span><span class="l-ja">오</span></rt></ruby> <ruby>喝<rt><span class="l-en">드링크</span><span class="l-es">베브</span><span class="l-de">트링크</span><span class="l-ko">마시</span><span class="l-zh">허</span><span class="l-ja">노</span></rt></ruby><ruby class="hh-gram">다<rt><span class="l-en"></span><span class="l-es">오</span><span class="l-de">에</span><span class="l-ko">다</span><span class="l-zh"></span><span class="l-ja">무</span></rt></ruby></p>
<p class="hanhan__tag">Read, in the order of your language</p>
<p class="hanhan__line hanhan__line--full hanhan__read" lang="zh-Hans"><span class="l-en"><ruby>我<rt>아이</rt></ruby> <ruby>喝<rt>드링크</rt></ruby> <ruby>茶<rt>티</rt></ruby> <span class="hh-gram">인</span> <span class="hh-sound">바젤</span></span><span class="l-es"><ruby>我<rt>요</rt></ruby> <ruby>喝<rt>베브</rt></ruby><span class="hh-gram">오</span> <ruby>茶<rt>테</rt></ruby> <span class="hh-gram">엔</span> <span class="hh-sound">바젤</span></span><span class="l-de"><ruby>我<rt>이히</rt></ruby> <ruby>喝<rt>트링크</rt></ruby><span class="hh-gram">에</span> <ruby>茶<rt>테</rt></ruby> <span class="hh-gram">인</span> <span class="hh-sound">바젤</span></span><span class="l-ko"><ruby>我<rt>나</rt></ruby><span class="hh-gram">는</span> <span class="hh-sound">바젤</span><span class="hh-gram">에서</span> <ruby>茶<rt>차</rt></ruby><span class="hh-gram">를</span> <ruby>喝<rt>마</rt></ruby><span class="hh-gram">신다</span></span><span class="l-zh"><ruby>我<rt>워</rt></ruby> <span class="hh-gram">짜이</span> <span class="hh-sound">바젤</span> <ruby>喝<rt>허</rt></ruby> <ruby>茶<rt>차</rt></ruby></span><span class="l-ja"><ruby>我<rt>와타시</rt></ruby><span class="hh-gram">와</span> <span class="hh-sound">바젤</span><span class="hh-gram">데</span> <ruby>茶<rt>오차</rt></ruby><span class="hh-gram">오</span> <ruby>喝<rt>노</rt></ruby><span class="hh-gram">무</span></span></p>
<p class="hanhan__gloss"><span class="l-en">I drink tea in Basel.</span><span class="l-es">Yo bebo té en Basilea.</span><span class="l-de">Ich trinke Tee in Basel.</span><span class="l-ko">나는 바젤에서 차를 마신다.</span><span class="l-zh">我在巴塞尔喝茶。</span><span class="l-ja">私はバーゼルでお茶を飲む。</span></p>
</div>

So the line is the same for everyone, but the reading is not, and that is the honest limit of the idea: Hanhan is universal in writing, not yet equal in reading. The line above is in Korean order, with the verb last and the particles taken from Korean, so a Korean reader reads it almost as written, a Japanese reader nearly so, and an English or Spanish reader has to move the verb forward in their head. That problem has been solved once. Japanese scholars read Chinese texts for centuries by *kanbun kundoku*: small [return marks](https://en.wikipedia.org/wiki/Kanbun), *kaeriten*, beside the characters told them which word to read first, and kana added the Japanese endings. The particles in Hanhan would have to do the same job, for every language at once, and a fair version would need marks for verb-first and verb-middle languages too, not only for the ones that end on the verb.

<table>
<thead><tr><th>Character</th><th>English</th><th>Español</th><th>Deutsch</th><th>한국어</th><th>中文</th><th>日本語</th></tr></thead>
<tbody>
<tr><td lang="zh-Hans">山</td><td>마운틴</td><td>몬타냐</td><td>베르크</td><td>산</td><td>산</td><td>야마</td></tr>
<tr><td lang="zh-Hans">人</td><td>퍼슨</td><td>페르소나</td><td>멘쉬</td><td>사람</td><td>런</td><td>히토</td></tr>
<tr><td lang="zh-Hans">书</td><td>북</td><td>리브로</td><td>부흐</td><td>책</td><td>수</td><td>혼</td></tr>
<tr><td lang="zh-Hans">心</td><td>하트</td><td>코라손</td><td>헤르츠</td><td>마음</td><td>신</td><td>코코로</td></tr>
</tbody>
</table>

The Hangul in the table is an approximation, as any loan written in Hangul is: 베르크 for *Berg* needs no new letter, but 하트 for *heart* loses its r, and 런 for *rén* turns the Mandarin r into an l. That is what the extra letters are for.

## What is hard about it {#hard}

A lot. The characters still have to be learned, a few thousand of them, which is exactly what Hangul was invented to spare Koreans. Word order differs, and the particles only help a reader who has learned them, so a line will still read stiffly in some languages. And many words do not map one to one: a character covers a field of meaning, and each language cuts that field differently.

Leibniz never built his script, Blissymbols found their home as a way for people who cannot speak to communicate rather than as a world language, and Esperanto has its speakers but not the world. I do not think Hanhan would do better. What has changed is the reading layer. For Leibniz, a reading for every language was a library nobody could write. Today a browser draws ruby text without effort, as the example above shows, and a translation model could fill in the readings for any language as you write. The hard part was always the writing of the readings, and that part is now cheap.

So this is a toy, and a sketch. But I like what it says about writing: that the meaning of a sentence and its sound can be two layers, and that the layer of meaning could belong to everyone.

I see the challenges, all of them. But from where I stand, aesthetically and as an ideal, Hanhan is hard to resist. And a man can dream.

## References

- Wikipedia, [Brushtalk](https://en.wikipedia.org/wiki/Brushtalk): written communication in Literary Chinese across the Sinosphere, and Ch'oe Pu's drift to China in 1488.
- Wikipedia, [Origin of Hangul](https://en.wikipedia.org/wiki/Origin_of_Hangul), on the *Hunminjeongeum Haerye* of 1446 and its account of the consonant shapes; [Obsolete Hangul jamo](https://en.wikipedia.org/wiki/Obsolete_Hangul_jamo), on ㅿ and ㅸ.
- Wikipedia, [Ktav Ashuri](https://en.wikipedia.org/wiki/Ktav_Ashuri), on the square script of Hebrew and its origin in the Aramaic alphabet.
- Wikipedia, [Furigana](https://en.wikipedia.org/wiki/Furigana); [Kanbun](https://en.wikipedia.org/wiki/Kanbun), on *kundoku* and the return marks; [Chinese punctuation for proper nouns](https://en.wikipedia.org/wiki/Chinese_punctuation_for_proper_nouns), on the proper name mark.
- CJVLang, [Coffee](https://www.cjvlang.com/Writing/writjpn/signs/coffee.html), on コーヒー and 珈琲.
- Wikipedia, [Unua Libro](https://en.wikipedia.org/wiki/Unua_Libro): Zamenhof's first book of Esperanto, Warsaw, 1887.
- Wikipedia, [Characteristica universalis](https://en.wikipedia.org/wiki/Characteristica_universalis) and [Blissymbols](https://en.wikipedia.org/wiki/Blissymbols).
