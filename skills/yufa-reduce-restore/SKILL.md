---
name: yufa-reduce-restore
description: |
  仅当用户以「分析：」前缀给出英文句子或明确说「帮我分析这句」, 且问题落在省略/还原/连词去留/悬荡修饰语时激活。用户仅发英文内容、未请求分析时绝不激活。
  用于: 把简化句还原为完整从句、按清楚性判定连词去留、before/after/since 介系词化、悬荡修饰语识别。
  不用于: 三步减法机制本身(→yufa-reduce-clauses)、词性判定(→yufa-verbals)、倒装(→yufa-inversion)。
source_book: 《英语魔法师之语法俱乐部》 旋元佑
source_chapter: 第十九~二十一章 副词从句简化之一/之二/简化从句练习
tags: [grammar, reduction-reversal, conjunction, dangling-modifier]
related_skills: [yufa-reduce-clauses, yufa-clause-types]
---

# 还原验证与连词去留 (yufa-reduce-restore)

## R — 原文 (Reading)

> "简化是为了让句子更简洁，可是绝不可伤害清楚性。"
>
> "读者在看不到连接词时，会假设时间副词从句的连接词是 when。所以如果要省略 after，在时态上要做处理：Having written the letter, he put it to mail."
>
> — 旋元佑, 第十九章 副词从句简化之一

## I — 方法论骨架 (Interpretation)

这是三步减法的**反向操作与安全检查**。看到一个孤立的 V-ing/V-en 短语，把它拼回完整从句，一切模糊都消失。

**还原步骤**：补连词 → 补主语（从主句或上下文找）→ 补 be/助动词。还原后从句的词类、逻辑关系、先后顺序一目了然。

**连词去留的唯一标准——省略后读者会默认成什么？**
- 读者默认 **when**（时间）或 **because**（原因）——这两个是缺省解读
- 实际是 after/before（先后）→ 不能只删：用 **Having + V-en**（完成式）交代先后，或保留 After writing…
- 实际是 although（让步）/ as if（方式假设）→ **必须保留**连词或用 still 等词补偿，否则被读成原因
- **before/after/since 删主语动词后自动变介系词**，后面只能接名词类：动词改 V-ing，形容词加 being（Before being in school）

**悬荡修饰语**：副词从句简化的严格前提是主语与主句相同。主语不同而强行省略 → 修饰语挂到主句主语上，句意荒唐（Already sleeping soundly in bed, her mother came… ✗）。修法两条路：改主句主语；或保留从句主语做独立短语（The child already sleeping…, her mother came）。

## A1 — 书中的应用 (Past Application)

### 案例 1: Having written the letter, he put it to mail（c39）
- **问题**: after he had written the letter 简化时把 after 删掉, 先后顺序会丢
- **方法论的使用**: 读者默认 when → 必须用时态交代先后 → having written (完成式)
- **结论**: 删 after 的代价用完成式补偿
- **结果**: 简洁与清楚兼得

### 案例 2: Already sleeping soundly in bed, her mother came（c40）
- **问题**: 简化后句意变成"妈妈在床上熟睡"
- **方法论的使用**: 检查主语一致性 → child 与 mother 不同 → 悬荡
- **结论**: 主语不同不能径行省略
- **结果**: 错误机制被命名并给出修法

### 案例 3: The coffin (having been) interred, the minister said...（c41）
- **问题**: 主语不同的从句怎么保留主语
- **方法论的使用**: 独立短语——保留主语, 省略 be (having been 可整组省略)
- **结论**: 保留主语的简化必须配合分词补语, 否则像漏字
- **结果**: 主语不同的合法简化路径

### 案例 4: Before redecorated → Before being redecorated（c40 同源）
- **问题**: before 删主谓后变成介系词, 后面却跟形容词 redecorated
- **方法论的使用**: 介系词后必须接名词类 → 加 being 做词类转换
- **结论**: before/after/since 的介系词化陷阱
- **结果**: 一类高频错误有了统一修法

## A2 — 触发场景 (Future Trigger) ★

### 用户会在什么情境下需要这个 skill?

1. 粘贴句子问"这个分词短语省略了什么"
2. 问"为什么用 Having done 不用 doing"
3. 问"这句简化对不对 / 会不会歧义"
4. 问"连词能不能删 / 删了会不会被误解"
5. 问"为什么 before 后面跟 doing 不跟 done"

### 语言信号 (用户的话里出现这些就应激活)

- "省略了什么连词" / "还原成完整句子"
- "Having + 过去分词 什么意思"
- "这句话歧义吗" / "简化得对不对"
- "before / after 后面接什么"

### 与相邻 skill 的区分

- 与 `yufa-reduce-clauses` 的区别: reduce-clauses 讲减法机制与三类从句形态; 本 skill 讲反向还原 + 连词去留的清楚性判断——分析句子时两者组合使用
- 与 `yufa-inversion` 的区别: 倒装句先还原倒装归 inversion; 本 skill 还原的是简化从句

## E — 可执行步骤 (Execution)

1. **还原简化残留物**
   - 完成标准: 每个 V-ing/V-en/to V 短语已拼回完整从句 (连词+主语+be/助动词), 主语与主句的关系已标出
   - 失败分支: 若无法确定连词是什么 → 按缺省解读候选依次验证 (when → because → although), 每个候选代回原句看逻辑是否通; 全部不通则如实说明"无法唯一还原, 原句本身有歧义", 并列给出多种可能
2. **推演缺省解读**
   - 完成标准: 回答"读者看不到连词时会默认成什么 (when/because)?" 并与实际逻辑关系比对
   - 失败分支: 若上下文不足以确定逻辑关系 → 不硬选, 并列给出 when/because 两种解读及各自含义差异
3. **判定连词去留**
   - 完成标准: 默认解读 = 实际逻辑 → 可删; 不等 → 保留连词或用 Having done/still 补偿; before/after/since 后的词类已检查
   - 失败分支: 若 before/after/since 后接的是形容词/分词 (Before redecorated ✗) → 判定词类错误, 给出加 being 或改名词的修法
4. **悬荡检查**
   - 完成标准: 每个简化短语的隐含主语与主句主语一致性已验证, 悬荡处指出并给出两种修法
   - 失败分支: 若用户问"这句对不对"且判定为悬荡 → 必须给出两种修法之一的具体改写, 不能只报错
5. **输出还原链**
   - 完成标准: 给出"简化句 → 完整从句 → 原句逻辑关系"的对照, 并明确"这句简化是否清楚"

## B — 边界 (Boundary) ★

### 不要在以下情况使用此 skill

- **习语化表达** (Generally speaking, Judging from...) — 已固化, 强行还原失真, 说明习语义即可
- **三步减法机制讲解** — 归 yufa-reduce-clauses
- **倒装句还原** — 归 yufa-inversion
- **诗歌/文学语言的刻意歧义** — 歧义可能是修辞目的, 不要按"清楚性"纠错

### 作者在书中警告的失败模式

- 删 after 颠倒先后 (ce08) — 缺省解读是 when, 先后顺序必须补偿
- 删连词导致因果误读 (ce09) — as if 被读成 because
- before/after/since 介系词化后的词类错误 (ce10) — 介系词后必须名词类
- 悬荡修饰语 (ce07) — 主语不同不能省略

### 作者的盲点 / 时代局限

- "读者默认 when/because"是基于书面语读者的语感, 不同文体 (技术文档/法律) 的缺省解读可能不同
- 清楚性标准来自 TIME 文体; 文学叙述里 Having done 的先后标记有时被刻意违反 (倒叙)

### 容易混淆的邻近方法论

- 与"语法检查器"式纠错的区别: 本框架不背"可删不可删"清单, 只推演读者脑补——推演不出来时如实说, 不硬判

---

## 相关 skills

- depends-on: {yufa-reduce-clauses} — 不会减法就不会还原
- contrasts-with: {} — 无冲突项
- composes-with: {yufa-reduce-clauses, yufa-clause-types} — 还原后从句词类一目了然, 反哺 clause-types 的识别

---

## 审计信息

- **验证通过**: V1 ✓ / V2 ✓ / V3 ✓
- **测试通过率**: 100% 核心通过率, 诱饵 0 误激活 (详见 pressure-test-report.md)
- **蒸馏时间**: 2026-08-13
