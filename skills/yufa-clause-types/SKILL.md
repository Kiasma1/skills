---
name: yufa-clause-types
description: |
  仅当用户以「分析：」前缀给出英文句子或明确说「帮我分析这句」, 且问题落在从句类型/关系从句/对等连接时激活。用户仅发英文内容、未请求分析时绝不激活。
  用于: 按位置判定三大从句词类、关系词=内含字眼改写、wh-ever 双重身份、对等连接对称检查。
  不用于: 从句的简化/还原(→yufa-reduce-clauses / yufa-reduce-restore)、倒装(→yufa-inversion)、简单句主干(→yufa-sentence-core)。
source_book: 《英语魔法师之语法俱乐部》 旋元佑
source_chapter: 第十二~十五章 名词从句/副词从句/关系从句/对等连接词
tags: [grammar, clause, relative-clause, noun-clause]
related_skills: [yufa-sentence-core, yufa-reduce-clauses, yufa-inversion]
---

# 三大从句与对等识别 (yufa-clause-types)

## R — 原文 (Reading)

> "复句的从属从句有三种，分别是名词从句、形容词从句和副词从句……各占据名词、形容词、副词的位置。"
>
> "关系从句有一个很重要的特色：关系从句的连接词是从句中内含字眼的改写，而名词从句与副词从句的连接词都是外加的。"
>
> — 旋元佑, 第十二、十四章

## I — 方法论骨架 (Interpretation)

从句分类不看引导词，看**它占据的位置**：同一个 when 可以是三种从句。位置对了，理解就对了。

**名词从句**（占主语/宾语/补语/同位语位）= 完整单句 + **无意义的 that**（直述句）或疑问词保留（间接疑问句）。that 只代表"那件事"。省略标准统一：**省略后还清楚吗**——宾语位可省，主语位不能省（He didn't show up is strange ✗）。

**副词从句**（修饰动词/全句）= 完整单句 + **有意义的连接词**（because/if/although/so that）。连接词承载逻辑关系，是学习的重点。

**关系从句**（修饰名词）= 连接词是**从句内含字眼的改写**：he→who、it→which、then→when、there→where。前提是两个句子有"交叉"（重复元素）。这是它和另两类从句的本质区别——关系词不是外加的。

**wh-ever 双重身份**：主句缺名词 → anyone/anything that（名词从句）；主句完整 → no matter wh-（让步副词从句）。

**对等连接词（and/or/but）**：两边必须**结构 + 内容双重对称**，对得越工整越好。not only…but also / either…or 要求更严。合句简化 = 删对应位置的重复元素。

## A1 — 书中的应用 (Past Application)

### 案例 1: That he didn't show up on time is strange（c26）
- **问题**: 主语位置的名词从句读起来头重脚轻怎么办
- **方法论的使用**: 名词从句占主语位 → 用虚字 it 前移: It is strange that...
- **结论**: that 从句的词类身份 (名词) 决定它可以被 it 顶替
- **结果**: 长主语句有了改写路径

### 案例 2: Man is an animal that is capable of reason（c28）
- **问题**: 这里为什么用 that 不用 who/which
- **方法论的使用**: that 借自指示代名词, 有"指出哪种"功能
- **结论**: 指示性关系从句用 that; 补充说明性 (打逗号) 用 who/which
- **结果**: that/which 选择有了语义依据

### 案例 3: I'll fire whoever stole（c28 同源）
- **问题**: whoever 是什么从句
- **方法论的使用**: fire 缺宾语 → 主句缺名词 → whoever = anyone that (名词从句)
- **结论**: wh-ever 的身份由主句是否缺名词决定
- **结果**: 双重身份有了判定法

## A2 — 触发场景 (Future Trigger) ★

### 用户会在什么情境下需要这个 skill?

1. 粘贴句子问"这个从句是什么从句"
2. 问"whoever/whatever 在这里是什么用法"
3. 问"关系从句怎么拆 / 先行词是哪个"
4. 问"这里 that 能不能省"
5. 问"and 连接的两个部分对不对"

### 语言信号 (用户的话里出现这些就应激活)

- "什么从句" / "是名词从句吗"
- "whoever / whatever / whichever 怎么用"
- "that 能省略吗" / "关系代词怎么选"
- "and 前后不对称吧" / "对等连接"

### 与相邻 skill 的区分

- 与 `yufa-reduce-clauses` 的区别: 本 skill 识别从句身份; 从句被简化后 (没有连词+主谓) 的溯源归 reduce-clauses
- 与 `yufa-sentence-core` 的区别: 主干定位后的从句层分析归本 skill
- 与 `yufa-inversion` 的区别: 关系从句里的倒装形式归 inversion, 本 skill 只管识别与拆分

## E — 可执行步骤 (Execution)

1. **圈出所有连词**
   - 完成标准: that/wh-/because/if/and 等全部圈出, 标注从属还是对等
   - 失败分支: 若某 wh- 词是疑问词还是连词两可 → 看它是否在主句缺名词的位置, 缺=从句连词, 不缺=疑问词
2. **定位从句在主句的位置**
   - 完成标准: 每个从句回答"占名词位/修饰名词/修饰动词或全句/与另一部分对等"
3. **判定词类与角色**
   - 完成标准: 名词从句→判断 that 省略合法性; 关系从句→找出先行词与交叉元素; wh-ever→查主句缺不缺名词
   - 失败分支: 若先行词有多个候选 → 按就近原则+语义交叉双重验证, 仍两可则指出歧义; 若 that 省略后确实歧义 → 判定不可省
4. **对等对称检查**
   - 完成标准: 每个 and/or/but 两边的词类与结构已比对, 不对称处指出
   - 失败分支: 若两边层级不同但语义通顺 (常见省略) → 还原省略部分后再比对称, 还原后对称=合法
5. **输出拆解**
   - 完成标准: 给出"从句类型 + 引导词 + 在主句的角色 + 一个可验证的判断依据"

## B — 边界 (Boundary) ★

### 不要在以下情况使用此 skill

- 用户问**为什么简写成 V-ing 短语** — 归 yufa-reduce-clauses
- **倒装形式** (on whom falls...) — 归 yufa-inversion
- **从句内部时态** — 归 yufa-tense-shapes / yufa-mood
- **无连词的习语化省略** (The more, the merrier) — 是固定构式, 不强行套三类从句

### 作者在书中警告的失败模式

- 主语位置省略 that (ce18) — 清楚性第一, 位置不是死规则
- 对等连接词连接不对称成分 (ce16) — 名词短语对形容词是硬错
- 关系从句硬贴先行词造成歧义 (ce17) — 位置以"放哪最清楚"为准

### 作者的盲点 / 时代局限

- "that 无意义"在语法文献里是争议立场 (有人分析 that 有指示残余), 与学校语法术语冲突时需说明
- 关系从句的"交叉"模型是教学装置, 真实语料中先行词与关系词的距离/省略远比模型复杂 (如介词悬空 Whom did you give it to?)

### 容易混淆的邻近方法论

- 与传统"从句三大类 + 引导词清单"的区别: 本框架按位置与"内含字眼改写"识别, 不背清单

---

## 相关 skills

- depends-on: {yufa-sentence-core} — 主干定位后, 从句层分析从本 skill 开始
- contrasts-with: {yufa-reduce-clauses} — 本 skill 识别完整从句; reduce-clauses 处理已简化的从句
- composes-with: {yufa-reduce-clauses, yufa-inversion} — 识别从句身份 → 简化溯源; 关系从句中的倒装归 inversion

---

## 审计信息

- **验证通过**: V1 ✓ / V2 ✓ / V3 ✓
- **测试通过率**: 100% 核心通过率, 诱饵 0 误激活 (详见 pressure-test-report.md)
- **蒸馏时间**: 2026-08-13
