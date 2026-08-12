---
name: yufa-tense-shapes
description: |
  仅当用户以「分析：」前缀给出英文句子或明确说「帮我分析这句」, 且问题落在时态时激活。用户仅发英文内容、未请求分析时绝不激活。
  用于: 把 be 动词当唯一动词、用"括弧(简单式)/箭头(完成式)"时间形状判定时态。
  不用于: 句型定位(→yufa-sentence-core)、虚拟语气退格(→yufa-mood)、简化从句里 Having done 的先后(→yufa-reduce-restore)。
source_book: 《英语魔法师之语法俱乐部》 旋元佑
source_chapter: 第三章 动词时态
tags: [grammar, tense, aspect, time-shape]
related_skills: [yufa-sentence-core, yufa-mood, yufa-reduce-restore]
---

# 时态形状判定 (yufa-tense-shapes)

## R — 原文 (Reading)

> "把 be 动词当做动词看，那么再复杂的动词时态也只剩下两种变化：简单式与完成式。"
>
> "简单式的时间是括弧的形状……完成式则是以箭头形状来表达时间，表示动作的截止时间。"
>
> — 旋元佑, 第三章 动词时态

## I — 方法论骨架 (Interpretation)

时态不需要背 12 或 16 种变化表。两步化简：

**第一步：把 be 当唯一的动词。** was being questioned 不再是一个"过去进行被动"的怪物——was 是动词（过去简单式），being questioned 整体是形容词补语（"正在被质询"）。is gone 同理：is 是动词，gone 是形容词补语（"已经离去"）。所有时态信息都压缩在 be/助动词这一个词上。

**第二步：看时间副词的形状，二选一。**
- **括弧形状**（in 1979、this month、the whole day yesterday、now）——括出一个时段，时段可大到无限、小到一个点 → **简单式**。括弧在 now 左边=过去，右边=未来，包住 now=现在。
- **箭头形状**（for a week、since 2020、before 1928、by then）——指向一个截止时间 → **完成式**。

推论（不用背的"规则"）：
- "真理用现在式" = 真理的括弧大到涵盖过去未来，是以 now 为中心的括弧
- I was watching TV when I heard the doorbell：when 从句的括弧是一个最小点（门铃响的一刹那）→ 简单式
- 进行式/被动式里的 -ing/-en 都是形容词补语，不与时态纠缠

## A1 — 书中的应用 (Past Application)

### 案例 1: in 1979 vs for a week（c09）
- **问题**: 简单式与完成式怎么选
- **方法论的使用**: in 1979 是括弧 → established (简单式); for a week 是箭头 → 完成式
- **结论**: 时间副词形状决定时态, 不是动词短语长度
- **结果**: 时态选择变成看图判断

### 案例 2: before the discovery of penicillin（c10）
- **问题**: "盘尼西林发现之前"为什么可能用过去完成式
- **方法论的使用**: 以 1928 (发现年份) 为截止点的箭头指向过去 → 过去完成
- **结论**: 完成式 = 箭头指向某个截止时间, 截止点可以在过去
- **结果**: 过去完成式不再是死记的"过去的过去"

### 案例 3: was being questioned in court（c09 同源）
- **问题**: 复杂时态怎么拆
- **方法论的使用**: was = 过去简单式 (括弧: when he had a heart attack); being questioned = 形容词补语
- **结论**: being 的 -ing 表"正在", questioned 的 -ed 表"被" — 补语自带信息, 时态只看 was
- **结果**: 长时态短语不再可怕

## A2 — 触发场景 (Future Trigger) ★

### 用户会在什么情境下需要这个 skill?

1. 粘贴句子问"这里为什么用完成式/简单式"
2. 问"has been being done 这类长时态怎么拆"
3. 问"这句话的时态对不对"
4. 纠结 since/for 后面该用什么时态
5. 问"was gone / is done 是被动吗"

### 语言信号 (用户的话里出现这些就应激活)

- "为什么用现在完成" / "要不要用完成式"
- "这个时态怎么拆" / "怎么有这么多词"
- "since / for 用什么时态"
- "was + 过去分词是被动吗"

### 与相邻 skill 的区分

- 与 `yufa-sentence-core` 的区别: 本 skill 只在主干已定位后处理动词的时态面
- 与 `yufa-mood` 的区别: 假设语气的"退后一格"(If I were...) 是语气问题不是时态选择, 归 mood
- 与 `yufa-reduce-restore` 的区别: 简化句里 Having done 表先后是简化/还原问题, 归 restore

## E — 可执行步骤 (Execution)

1. **圈出时间副词 (或时间从句)**
   - 完成标准: 所有时间信息 (含隐含的 now) 已列出
   - 失败分支: 若句中无显式时间副词 → 以 now 为默认括弧中心判定, 并说明这是默认假设
2. **拆动词组**
   - 完成标准: 把 be/助动词提为动词, 其余 -ing/-en/to V 标记为补语/形容词部分
3. **判断形状**
   - 完成标准: 每个时间副词标注"括弧"或"箭头", 定位其在时间轴上与 now 的关系
   - 判停条件: 若时间信息两可 (如个别副词歧义), 说明两种可能及语境影响
   - 失败分支: 若判断完时态后发现与语境矛盾 (如叙述过去却用现在式) → 优先检查是否历史现在式/叙事现在式, 仍矛盾则如实说明"标准书面语框架下此处时态非常规"
4. **给出时态结论**
   - 完成标准: "简单式/完成式 × 过去/现在/未来"已确定, 并解释补语部分贡献的"正在/被/已经"信息

## B — 边界 (Boundary) ★

### 不要在以下情况使用此 skill

- 用户问**虚拟语气** (If I had known...) — "退后一格"是语气机制, 归 yufa-mood
- **主谓一致** (单复数) — 归 yufa-noun-determiners
- **简化句 Having done 的先后** — 归 yufa-reduce-restore
- **口语化时态变异** (口语用过去式表委婉等) — 作者框架只覆盖书面语

### 作者在书中警告的失败模式

- 死记"真理用现在式"等规则清单 (ce01) — 抓不住括弧/箭头就会到处碰例外
- 把 be+Ven 一律当被动态 (ce03) — is gone 是"完成"的形容词补语, 不是被动

### 作者的盲点 / 时代局限

- 框架覆盖标准书面语; 新闻英语里的历史现在式、口语里的叙事现在式不在模型内
- "完成式=箭头"对 for 与 since 之外的完成式用法 (经历/结果) 解释力减弱, 作者靠例句回避

### 容易混淆的邻近方法论

- 与传统"16 时态表"的区别: 本框架只有 2 形状 × 3 时间, 其余信息由分词补语承担

---

## 相关 skills

- depends-on: {yufa-sentence-core} — 先定主干动词再谈时态
- contrasts-with: {yufa-mood} — 时间轴上的过去 (时态) vs 非事实标记的退格 (语气), 判错轴是最常见混淆
- composes-with: {yufa-mood, yufa-reduce-restore} — 假设语气退格叠加在时间轴上; Having done 的完成式是时态服务于先后顺序

---

## 审计信息

- **验证通过**: V1 ✓ / V2 ✓ / V3 ✓
- **测试通过率**: 100% 核心通过率, 诱饵 0 误激活 (详见 pressure-test-report.md)
- **蒸馏时间**: 2026-08-13
