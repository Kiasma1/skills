---
name: yufa-sentence-core
description: |
  仅当用户以「分析：」前缀给出英文句子 (如「分析：The soup tastes bitter.」) 或明确说「帮我分析这句/拆一下这句」时激活。用户仅发英文内容、未请求分析时绝不激活。
  用于: 句子主干定位 — 五句型框架定位 S/V/O/C、判定连缀动词与补语、区分双宾语与宾语补语; 也是「分析：」无具体指向时的总入口, 先定主干再按需分流。
  不用于: 时态选择(→yufa-tense-shapes)、从句/简化分析(→yufa-clause-types / yufa-reduce-clauses)、倒装(→yufa-inversion)、词义解释、拼写、翻译全文。
source_book: 《英语魔法师之语法俱乐部》 旋元佑
source_chapter: 第一章 基本句型及补语
tags: [grammar, sentence-pattern, complement, linking-verb]
related_skills: [yufa-clause-types, yufa-noun-determiners, yufa-tense-shapes, yufa-verbals, yufa-mood, yufa-reduce-clauses, yufa-inversion]
---

# 主干定位与补语判定 (yufa-sentence-core)

## R — 原文 (Reading)

> "在所有的英语动词中，只有解释为『是』的动词是空的，完全没有意义。也只有这种动词才需要补语来补足句子的意思。"
>
> "检验 S+V+O+C 句型最简便的方法：把宾语和补语拿出来，中间加 be 动词，看看能不能改成 S+V+C。"
>
> — 旋元佑, 第一章 基本句型及补语

## I — 方法论骨架 (Interpretation)

任何英文句子都是五种句型之一，而句型由**动词的性质**决定，不由别的决定：

1. 不及物动词 → **S+V**（die：动作独立发生）
2. 及物动词 → **S+V+O**（kill：动作必须落在对象上）
3. 连缀动词 → **S+V+C**（was：动词是空的，补语才负责叙述）
4. 双及物动词 → **S+V+O+O**（give：给谁+给什么）
5. 使补动词 → **S+V+O+C**（made：宾语"是什么/怎么样"）

判定的钥匙只有一把：**这个动词能不能解释为各种"是"？** look=看起来是、seem=似乎是、taste=尝起来是、become=成为、prove=证实为——能，就是连缀动词，后面是补语。be 动词在中文翻译中常常消失（"汤太烫了"没有"是"），这正是它"空"的证据。

**主干测试**：分析任何句子先划掉所有修饰语（介词短语、形容词、副词、从句），只留主语+动词。划掉后句子仍成立 → 划对了；不成立 → 你误划了主干。

**双宾 vs 宾补**：把宾语和后面成分抽出来中间插 be——"O 是 C"说得通就是宾补（I find the dress pretty → the dress is pretty）；说不通就是双宾（John's father gave him a dog → him is a dog ✗）。

**补语词类**：只该是名词（划等号）或形容词（修饰）。be 后无补语时 be 解释为"存在"（I think, therefore I am）。

## A1 — 书中的应用 (Past Application)

### 案例 1: John Smith 五句型演示（c03）
- **问题**: 同样一个主语 John Smith，五种动词造出五种句型，补语句型最易混
- **方法论的使用**: 逐个检验动词有没有叙述能力——died 叙述"死"；killed 叙述"杀"；was 什么都没有叙述，内容全在 a soldier 上
- **结论**: 只有解释为"是"的动词是空的，必须补语补足
- **结果**: 五分之二没弄懂的句型（S+V+C、S+V+O+C）有了统一判法

### 案例 2: 连缀动词九连测（c04）
- **问题**: look/seem/appear/sound/feel/taste/turn/prove/become/make 怎么归类
- **方法论的使用**: 把句中动词全部换成 be，意思和句型都不大变
- **结论**: 凡是接补语的动词都能解释为各种"是"，都是连缀动词
- **结果**: 不用背连缀动词清单

### 案例 3: 笛卡尔与哈姆雷特（c06）
- **问题**: I think, therefore I am 为什么不能翻成"我是"；To be or not to be 的 be 怎么讲
- **方法论的使用**: be 后无补语时改解释为"存在"
- **结论**: I am = 我存在；To be = 存活
- **结果**: "空动词"框架解释了经典引文

## A2 — 触发场景 (Future Trigger) ★

### 用户会在什么情境下需要这个 skill?

1. 粘贴英文句子问"这是什么句型/什么成分"
2. 问"这个动词后面的部分是宾语还是补语"
3. 问"帮我划出这句话的主干"
4. 问"这句话怎么断句 / 怎么翻译结构"
5. 看到 be/look/seem/taste/become 后接形容词名词, 问怎么理解

### 语言信号 (用户的话里出现这些就应激活)

- "分析这句话的结构" / "这是什么句型"
- "主干是什么" / "哪些是修饰语"
- "这里是补语吗" / "为什么后面跟形容词"
- "这句话的成分"

### 与相邻 skill 的区分

- 与 `yufa-clause-types` 的区别: 本 skill 管简单句的主干与成分; 出现从句 (that/wh- 引导) 就转给它
- 与 `yufa-tense-shapes` 的区别: 本 skill 不判时态; 用户问"用什么时态"转给它
- 与 `yufa-verbals` 的区别: 补语位置出现 V-ing/to V 的**词性定性**归 verbals, 本 skill 只定句型框架

## E — 可执行步骤 (Execution)

1. **标出全部动词**
   - 完成标准: 句子里每个限定动词 (含 be/助动词) 都已圈出, 没有遗漏
   - 失败分支: 若分不清某词是不是动词 (如 V-ing 作形容词 vs 动词) → 先不判词性, 标注为"候选动词", 用主干测试验证
2. **划修饰语, 找主干**
   - 完成标准: 介词短语、形容词、副词、从句全部划掉后, 剩下 S+V(±O/C) 骨架且意思完整
   - 判停条件: 若划完后句子不成立 → 把误划的部分放回来, 重新定位主干
   - 失败分支: 若主干残缺 (缺主语/缺动词) → 判定为不完整句, 如实说明并指出缺什么
3. **判动词类型**
   - 完成标准: 对主干动词回答"能解释为『是』吗"——能→S+V+C (或 S+V+O+C); 不能→判及物/不及物
   - 失败分支: 若动词"是"义与动作义两可 (如 stand/remain) → 用补语词类验证 (后接形容词/名词=补语, 后接副词=状语), 仍两可则两种解释并列给出
4. **及物时判双宾 vs 宾补**
   - 完成标准: "O 是 C"插 be 检验完成, 结论明确
5. **输出标注**
   - 完成标准: 给出 S/V/O/C 标注 + 补语词类检查 (名词/形容词) + 一句"为什么是这个句型"

## B — 边界 (Boundary) ★

### 不要在以下情况使用此 skill

- 用户要**翻译全文/查词义/纠拼写** — 本 skill 只做结构分析
- 句子主体是**从句结构** — 主干定位后交给 yufa-clause-types / yufa-reduce-clauses 深入
- 用户问**时态为什么这样用** — 归 yufa-tense-shapes
- **习语化表达** (How do you do? / Long time no see) — 结构分析会失灵, 直接说明这是习语, 不强行套框架

### 作者在书中警告的失败模式

- 把 be 当有意义的动词硬翻译 (ce02) — 叙述主角在补语, 不在"是"
- 补语位置误用副词词类 (ce04) — The soup is (副词) ✗
- 主语位置省略 that 造成断句困难 (ce18) — 清楚性第一

### 作者的盲点 / 时代局限

- "补语只该是名词/形容词"是教学简化, 副词/介词短语做补语的边缘情况被排除 (He is in the room 的 in the room 实际承担补语功能)
- 框架来自书面语/考试语域, 口语省略句 (Got it.) 不适用
- "清楚简洁是唯一标准" — 文学性表达可能刻意违反, 分析文学作品时不要纠错

### 容易混淆的邻近方法论

- 与传统"主系表"教学的区别: 本框架用"空的动词"解释为什么需要补语, 而非贴标签

---

## 相关 skills

- depends-on: {} — 一切分析的地基, 无前置依赖
- contrasts-with: {} — 无冲突项
- composes-with: {yufa-clause-types, yufa-reduce-clauses, yufa-reduce-restore, yufa-tense-shapes, yufa-verbals, yufa-mood, yufa-inversion} — 典型工作流: 主干定位后按句子特征分流到各下游 skill

---

## 审计信息

- **验证通过**: V1 ✓ / V2 ✓ / V3 ✓
- **测试通过率**: 100% 核心通过率, 诱饵 0 误激活 (详见 pressure-test-report.md)
- **蒸馏时间**: 2026-08-13
