---
name: yufa-mood
description: |
  仅当用户以「分析：」前缀给出英文句子或明确说「帮我分析这句」, 且问题落在语气 (虚拟/条件/祈使) 时激活。用户仅发英文内容、未请求分析时绝不激活。
  用于: 四种语气的真假/时间两轴判定、假设语气"退后一格"、间接命令句原形动词。
  不用于: 普通时态选择(→yufa-tense-shapes)、倒装形式 Had I been(→yufa-inversion)、句型定位(→yufa-sentence-core)。
source_book: 《英语魔法师之语法俱乐部》 旋元佑
source_chapter: 第九章 语气
tags: [grammar, mood, subjunctive, imperative]
related_skills: [yufa-tense-shapes, yufa-inversion]
---

# 语气真假两轴判定 (yufa-mood)

## R — 原文 (Reading)

> "假设语气就是说反话……以动词的『过去形态』来表达『非事实』。"
>
> "祈使句……就是省略了 must 的原形动词。"
>
> — 旋元佑, 第九章 语气

## I — 方法论骨架 (Interpretation)

语气不是要背的动词变化表，只用两根轴判断：**真假 + 时间**。

**四种语气**：
1. **叙述事实** — 说真话, 动词正常时态
2. **条件语气** — 若 A 则 B, 条件是否成立看语境 (If you come, I'll tell you)
3. **假设语气** — **说反话**: 用动词形态把非事实标出来。机制是"退后一格": 现在的非事实用过去式 (If I were you); 过去的非事实用过去完成 (If I had known earlier)。were 不是因为单复数, 是"退后"的标记
4. **祈使语气** — 命令/期望 = 尚未成事实 = 省掉 must 的原形动词。demand/suggest/insist 后面的 that 从句是**间接命令句**: The court demands that the witness leave (leave 不加 -s) — 因为"要他离开"还不是事实

**推论**：
- could/might 不是 can/may 的过去式, 是"更不确定"的语气助动词
- 未来时间/条件从句用现在式 (I'll wait until you're married) — 语气上"当作到了那个时候"来说, 不是死规则
- It's time we left / I wish I knew — 都是"退后一格"的非事实标记

## A1 — 书中的应用 (Past Application)

### 案例 1: If I were you / If I had known earlier（c24）
- **问题**: 为什么 I 配 were, 为什么"早知道"用过去完成
- **方法论的使用**: 说反话 → 动词退后一格; 现在的反话退到过去式, 过去的反话退到过去完成
- **结论**: were/had known 都是"非事实"的标记, 不是时态
- **结果**: 虚拟语气变化表被一根轴取代

### 案例 2: The court demands that the witness leave（c25）
- **问题**: 第三人称单数为什么 leave 不加 -s
- **方法论的使用**: 命令尚未成为事实 → 保留命令句语气 → 省 must 的原形
- **结论**: that 从句是间接命令句, 不是叙述事实句
- **结果**: demand/suggest/insist + 原形不再是要背的例外

## A2 — 触发场景 (Future Trigger) ★

### 用户会在什么情境下需要这个 skill?

1. 粘贴句子问"为什么用过去式却说的是现在/将来"
2. 问"if 从句的动词怎么变形"
3. 问"demand/suggest 后面为什么用原形动词"
4. 问"I wish / It's time 后面为什么是过去式"
5. 问"were 用在 I 后面是怎么回事"

### 语言信号 (用户的话里出现这些就应激活)

- "虚拟语气怎么用" / "为什么是过去式"
- "if I were" / "wish 后面用什么时态"
- "demand that" / "suggest that 加不加 s"
- "这里说的是现在为什么用过去时"

### 与相邻 skill 的区分

- 与 `yufa-tense-shapes` 的区别: 语气"退后一格"不是时间轴上的过去, 是非事实标记——用户若说"说的是现在", 就是 mood 不是 tense
- 与 `yufa-inversion` 的区别: Had I been there 的倒装形式归 inversion; 为什么用 had been (退格) 归本 skill

## E — 可执行步骤 (Execution)

1. **判真假轴**
   - 完成标准: 句子的主张是事实还是非事实 (反话/假设/未发生的期望)? 已明确
   - 失败分支: 若真假两可 (如 if 从句同时可读为条件与假设) → 用"退格是否发生"反向验证: 动词已退格=假设语气, 未退格=条件语气
2. **判时间轴**
   - 完成标准: 非事实的内容指向现在/将来还是过去? 已明确
3. **套退格机制**
   - 完成标准: 现在非事实 → 过去形态; 过去非事实 → 过去完成形态; 命令/期望 → 原形动词, 逐词核对
   - 失败分支: 若遇到英式 should 结构或口语 was 变体 → 说明变体存在及美式书面标准形式, 不判"错"
4. **输出解释**
   - 完成标准: 说明"这个动词形态是语气标记, 不是时态", 并给出现代口语中可替换的说法 (若有)

## B — 边界 (Boundary) ★

### 不要在以下情况使用此 skill

- 用户问**真实时态** (since/for 用完成式) — 归 yufa-tense-shapes
- **if 从句的一般条件句** (If it rains, I'll stay) — 条件语气, 不涉及退格, 只在用户困惑时说明与假设语气的区别
- **口语中虚拟语气的弱化** (if I was you 的口语用法) — 作者框架只给书面标准, 遇到要说明口语变体存在, 不判"错"
- **would/could 的礼貌用法** (Could you...?) — 是语气助动词的社交用法, 不是反话退格

### 作者在书中警告的失败模式

- 死背虚拟语气动词表 (ce01 精神) — 记不住"退后一格"的机制, 换个动词就卡住
- 把 could/might 当 can/may 的过去式 — 它们是独立的"更不确定"语气

### 作者的盲点 / 时代局限

- 作者不承认虚拟语气 (subjunctive) 这个术语而统称"假设语气说反话", 对 were 的历史来源 (古英语虚拟式残余) 完全回避——教学上更简洁, 但学习者查资料会遇到术语冲突
- 现代英语中虚拟语气的退格机制在英式英语正在弱化 (should 结构), 框架以美式书面语为准

### 容易混淆的邻近方法论

- 与传统"虚拟语气三时态变化表"的区别: 本框架是一根"退后一格"轴, 不是表格

---

## 相关 skills

- depends-on: {yufa-tense-shapes} — 退格机制叠加在时间轴上, 先懂时间轴
- contrasts-with: {yufa-tense-shapes} — 过去形态表非事实 (语气) vs 表过去时间 (时态)
- composes-with: {yufa-inversion} — Had I been 类句子: mood 管退格, inversion 管语序

---

## 审计信息

- **验证通过**: V1 ✓ / V2 ✓ / V3 ✓
- **测试通过率**: 100% 核心通过率, 诱饵 0 误激活 (详见 pressure-test-report.md)
- **蒸馏时间**: 2026-08-13
