---
name: yufa-reduce-clauses
description: |
  仅当用户以「分析：」前缀给出英文长难句或明确说「帮我分析这句」, 且问题落在简化从句来源 (V-ing/to V/分词短语怎么来的) 时激活。用户仅发英文内容、未请求分析时绝不激活。
  用于: 旋元佑三步减法——删连词、删重复主语、删无意义 be; 有助动词改 to V, 无 be 无助动词改 V-ing。
  不用于: 词性定性(→yufa-verbals)、还原验证与连词去留(→yufa-reduce-restore)、倒装(→yufa-inversion)。
source_book: 《英语魔法师之语法俱乐部》 旋元佑
source_chapter: 第十六~十八章 从属从句简化的通则/形容词从句简化/名词从句简化
tags: [grammar, reduced-clause, long-sentence, core-method]
related_skills: [yufa-clause-types, yufa-verbals, yufa-reduce-restore]
---

# 简化从句三步减法 (yufa-reduce-clauses)

## R — 原文 (Reading)

> "不论是名词类、形容词类还是副词类的从属从句，简化的共同原则是省略主语与 be 动词，只保留补语部分。"
>
> "重复的主语与无意义的 be 动词都是多余的，徒然浪费文字。"
>
> "从属从句中如果有助动词，简化从句时只要直接改成不定词……没有助动词时，一律加上 -ing。"
>
> — 旋元佑, 第十六章 从属从句简化的通则

## I — 方法论骨架 (Interpretation)

这是全书的方法论顶点：**高级句式不是"加"出来的，是"减"出来的。** 任何复杂句都是"简单句 + 从句 − 冗余元素"。分析长难句的万能钥匙就是把这个减法倒过来看。

**三步减法**（从属从句 → 简化从句）：
1. **删连接词** — 从句删掉主语和动词后不再是完整句子，连接词失去功能
2. **删重复主语** — 从句主语与主句重复 (it/which 指同一物) 或空洞 (one/everybody/people) 才可删
3. **删 be 动词** — be 无意义，删掉不影响句意，留下补语

**没有 be 可删时**：
- **有助动词 → 改 to V**：所有助动词都能改写为 be + to V（must go = are to go），删 be 留 to V
- **无 be 无助动词 → 改 V-ing**：先加 be 变进行式 (saw → was seeing)，再删主语和 be，留 V-ing

**三类从句简化的落地形态**：
- 形容词（关系）从句：删关系词主语+be，留补语——被动态留 V-en、进行式留 V-ing、助动词留 to V、名词补语即"同位语"（Beer chilled to 6°C = Beer that is chilled...）
- 名词从句：只留名词类的 V-ing / to V；被动必须加 being 保词类（Being called a liar is the greatest insult）；主语不能省时用 S+V+O+C / 所有格 / for 三种保留法
- 副词从句：同理（细节与连词去留见 yufa-reduce-restore）

## A1 — 书中的应用 (Past Application)

### 案例 1: It is common courtesy to wear black while attending a funeral（c29）
- **问题**: 两个从句主语都是空洞的 one, 句子臃肿
- **方法论的使用**: one should wear black → 删 one + 助动词 should 改 to → to wear black; while one attends → 删 one, 加 be 改 V-ing → while attending
- **结论**: 空洞主语 + 无意义 be 都是冗余
- **结果**: 句子紧凑且意思不变

### 案例 2: John remembers seeing the lady before（c31）
- **问题**: that he saw the lady before 里 saw 既不能删也不能留 (John remembers saw ✗)
- **方法论的使用**: saw → was seeing (加 be), 删 he + was → seeing
- **结论**: 无 be 无助动词一律加 -ing
- **结果**: 双动词错误被化解, 名词从句成功简化为动名词宾语

### 案例 3: Beer chilled to 6°C（c32）
- **问题**: 关系从句 that is chilled to 6°C 怎么变短语
- **方法论的使用**: 删 that (主语关系词) + 删 is (be) → 留过去分词补语 chilled
- **结论**: 被动态简化 = 留 V-en
- **结果**: 形容词从句五种补语形态之一

### 案例 4: I imagined a beautiful girl singing to me（c35）
- **问题**: 从句主语 a beautiful girl 与主句主语 I 不同, 不能删
- **方法论的使用**: 改成 S+V+O+C——从句主语变宾语, 动词语气用 V-ing 呈现
- **结论**: 主语不能删时用宾补结构保留
- **结果**: 三种保留法 (S+V+O+C / 所有格 / for) 之一

## A2 — 触发场景 (Future Trigger) ★

### 用户会在什么情境下需要这个 skill?

1. 粘贴长难句问"这句话怎么拆 / 怎么来的"
2. 问"这个 V-ing 短语原来是哪个从句"
3. 问"为什么这句话没有连词 / 主语在哪"
4. 问"怎么把从句写得更简洁"
5. 遇到句首的 to V / V-ing / V-en 短语问怎么理解

### 语言信号 (用户的话里出现这些就应激活)

- "这句话怎么拆" / "这个短语怎么来的"
- "为什么没有连接词" / "主语怎么不见了"
- "怎么简化" / "怎么把从句变短语"
- "这个 V-ing 前面原来是什么"

### 与相邻 skill 的区分

- 与 `yufa-verbals` 的区别: verbals 回答"这个形式是什么词性"; 本 skill 回答"它是从哪个从句减出来的"——先定性 (verbals) 再溯源 (本 skill)
- 与 `yufa-reduce-restore` 的区别: 本 skill 讲减法机制与三类从句形态; restore 讲反向还原操作与连词去留的清楚性判断——分析句子时两者组合使用
- 与 `yufa-clause-types` 的区别: clause-types 识别未简化的从句; 本 skill 处理已简化的从句

## E — 可执行步骤 (Execution)

1. **识别简化残留物**
   - 完成标准: 句子里所有"没有连词+主谓的 V-ing/V-en/to V/形容词/名词短语"已圈出
   - 失败分支: 若无法确定某短语是否为简化残留 (可能是习语/固定搭配) → 查 B 段习语清单, 命中则按习语处理, 不强行还原
2. **逆推三步减法**
   - 完成标准: 对每个残留物倒推出删了什么: 连词是什么? 主语是谁 (主句主语/空洞词/别的主语)? be 在哪里?
   - 失败分支: 若连词无法唯一确定 → 候选集依次代回 (that/which/when/because), 选逻辑通顺者; 多个都通 → 并列给出, 说明歧义
3. **核对变形规则**
   - 完成标准: to V 对应有助动词的从句; V-ing 对应无 be 无助动词或进行式; V-en 对应被动; being + V-en 对应名词位的被动, 逐条核对
   - 失败分支: 若 to V 对应不出助动词 → 列出 should/will/can/be able to 候选, 按上下文选最合理者并说明取舍
4. **检查主语一致性**
   - 完成标准: 简化残留物的隐含主语与主句主语一致 (或明确标注不一致时的保留手段), 悬荡修饰语已识别
   - 失败分支: 若判定悬荡 → 给出具体改写 (改主句主语或保留从句主语), 不能只报错
5. **输出完整还原**
   - 完成标准: 给出"完整从句 → 删减过程 → 简化结果"的完整推导链

## B — 边界 (Boundary) ★

### 不要在以下情况使用此 skill

- **习语化表达** (Given that…, Considering…, Frankly speaking) — 已固化的简化形式, 强行还原反而失真, 直接说明习语义
- **悬荡修饰语判定细节** — 主语一致性检查归本 skill 第 4 步, 连词去留 (删 after 会颠倒先后) 归 yufa-reduce-restore
- **倒装句** — 先还原倒装归 yufa-inversion, 再来本 skill
- 用户只问**词性**不问来源 — 归 yufa-verbals

### 作者在书中警告的失败模式

- 简化时误删不同的主语造成歧义 (ce05) — 主语不同就不能删
- 留下普通动词造成双动词 (ce06) — John remembers saw ✗
- 悬荡修饰语 (ce07) — 主语不同而强行省略, 修饰语挂错对象

### 作者的盲点 / 时代局限

- "简化从句"是教学装置: 母语者并不真的"先造从句再删", 大量简化形式已独立固化——用它理解句子可靠, 用它生成"高级句子"则要防过度简化伤害清楚性
- 模型对部分习语化分词 (judging from, provided that) 的还原会失真
- "简洁"标准来自 TIME 新闻文体, 学术/法律文体里完整的从句并非缺陷

### 容易混淆的邻近方法论

- 与传统"非限定从句/非限定动词"的区别: 传统教"有哪些变化", 本框架教"怎么减出来的"——同一个 to V, 本框架总问"助动词是什么"

---

## 相关 skills

- depends-on: {yufa-clause-types, yufa-verbals} — 先识别从句类型、先定词性, 才能谈简化
- contrasts-with: {} — 无冲突项
- composes-with: {yufa-reduce-restore} — 减与还原是同一算法的正反两面, 分析长难句时组合使用

---

## 审计信息

- **验证通过**: V1 ✓ / V2 ✓ / V3 ✓
- **测试通过率**: 100% 核心通过率, 诱饵 0 误激活 (详见 pressure-test-report.md)
- **蒸馏时间**: 2026-08-13
