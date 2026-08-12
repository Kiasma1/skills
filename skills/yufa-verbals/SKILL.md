---
name: yufa-verbals
description: |
  仅当用户以「分析：」前缀给出英文句子或明确说「帮我分析这句」, 且问题落在 V-ing/不定词/分词词性时激活。用户仅发英文内容、未请求分析时绝不激活。
  用于: 不定词=助动词改写的语气判定、动名词/分词的位置词类判定、分词=形容词、及物性词根分析。
  不用于: 句型定位(→yufa-sentence-core)、从句内部结构(→yufa-clause-types)、简化从句操作(→yufa-reduce-clauses)。
source_book: 《英语魔法师之语法俱乐部》 旋元佑
source_chapter: 第四章 不定词短语 / 第五章 动名词 / 第六章 分词
tags: [grammar, infinitive, gerund, participle]
related_skills: [yufa-sentence-core, yufa-reduce-clauses]
---

# 分词、动名词与不定词词性判定 (yufa-verbals)

## R — 原文 (Reading)

> "所有的语气助动词都可以改写成 be 动词加不定词。"
>
> "把分词一律视为形容词，可收驾简驭繁的效果……现在分词 -ing 字尾的弦外之音是『正在』『一直』，过去分词字尾 -ed 表示被动。"
>
> "动名词与现在分词写来完全相同，但位置决定词类：主语位是动名词，修饰位是分词。"
>
> — 旋元佑, 第四、五、六章

## I — 方法论骨架 (Interpretation)

英语里最令人头疼的三种形式（to V / V-ing / V-en）不是三种独立的语法项目，而是一条语气线 + 一条词类线：

**语气线（不定词的真相）**：不定词 to V 是**助动词的改写**。must go = are to go，can go = able to go，will leave = is to leave。to 承载"将要/该去/能够"的**不确定语气**。
- 使役动词 make/let/have 与感官动词 see/hear/watch 后面接**原形动词**——因为结果确定、确实发生，没有"不确定"的空间，助动词无处安放
- 动词后宾语选 to V 还是 V-ing，只问两句：① 有没有"将要/可能"的语气（remember to give = 别忘了要给）→ to V；② 是不是既成事实/持续活动（remember calling = 记得真的打过）→ V-ing

**词类线（分词与动名词的真相）**：V-ing 和 V-en 写出来一样，**位置决定词类**：
- 主语/宾语/介词后 = 动名词（名词类，带"动作+持续"味）
- 修饰名词、做补语 = 分词（形容词类）
- **分词一律当形容词看**：-ing = "正在/主动/令人"；-en = "被动/已经/感到"
- be + V-en 不一定是被动态：is gone / are fallen 是**完成**含义的形容词补语，不及物动词没有被动
- 及物/不及物看词根语义：consist 的词根 sist=站（不及物，无被动）；compose 的词根 pos=放（及物，有被动）
- 感觉动词分词：disappointing=令人失望（物/事），disappointed=感到失望（人）

## A1 — 书中的应用 (Past Application)

### 案例 1: remember to give vs remember calling（c13）
- **问题**: 同一个动词 remember 后面 to V 与 V-ing 意思完全不同, 怎么记
- **方法论的使用**: to V 是不确定语气 (还没做); V-ing 是既成事实 (做过了)
- **结论**: remember to give = 记得要给; remember calling = 记得打过电话
- **结果**: 不背动词搭配表, 只判语气

### 案例 2: That flying bird vs that flying jacket（c15）
- **问题**: 两个 flying 一样吗
- **方法论的使用**: 位置判定——修饰 bird 是分词 (那只正在飞的鸟); jacket 名词短语里表用途是动名词 (飞行夹克 = a jacket for flying)
- **结论**: 位置决定词类
- **结果**: V-ing 歧义有了统一判定法

### 案例 3: It's gone / The leaves are fallen（c16）
- **问题**: go/fall 不及物, 为什么有 be+Ven
- **方法论的使用**: 不及物动词无被动 → gone/fallen 是"完成"含义的形容词补语
- **结论**: "be+Ven=被动态"公式是误导
- **结果**: 打破一条教条公式

### 案例 4: consist of vs be composed of（c18）
- **问题**: 为什么 consist 没有被动而 compose 有
- **方法论的使用**: 词根 sist=站 (不及物) vs pos=放 (及物)
- **结论**: 及物性由词根语义决定, 不背动词表
- **结果**: 分词选择可推导

## A2 — 触发场景 (Future Trigger) ★

### 用户会在什么情境下需要这个 skill?

1. 粘贴句子问"这个 V-ing 是什么成分/什么词性"
2. 问"为什么这里用 to V 不用 V-ing"
3. 问"过去分词在这里是被动还是完成"
4. 问"为什么 make 后面不加 to"
5. 问"disappointed 和 disappointing 怎么选"

### 语言信号 (用户的话里出现这些就应激活)

- "这是动名词还是分词"
- "为什么用不定式" / "要不要加 to"
- "这里是被动吗" / "为什么没有 be"
- "-ing 和 -ed 怎么选" / "make sb. do 为什么没 to"

### 与相邻 skill 的区分

- 与 `yufa-reduce-clauses` 的区别: 本 skill 回答"这个形式是什么词性、什么语气"; reduce-clauses 回答"它是从哪个从句减出来的"——先定性再溯源
- 与 `yufa-sentence-core` 的区别: 补语位置的 V-ing/to V 词性判断归本 skill, 句型框架归 core

## E — 可执行步骤 (Execution)

1. **定位目标形式**
   - 完成标准: 圈出所有 to V / V-ing / V-en, 逐个编号
2. **位置定性**
   - 完成标准: 每个形式回答"在名词位置还是修饰位置/补语位置"
   - 失败分支: 若位置两可 (如补语位兼修饰味) → 两个词性都标, 按语义侧重排序
3. **语气/语义判定**
   - 完成标准: to V 还原出隐含助动词; V-ing 判"动作持续/正在/令人"; V-en 判"被动/完成/感到", 及物性用词根交叉验证
   - 失败分支: 若词根不透明 (词源不可拆) 无法定及物性 → 承认并查证, 不硬拆; 若 to V 还原不出唯一助动词 → 列出候选助动词按语境取舍
4. **输出词性结论**
   - 完成标准: 每个形式给出 "词性 (动名词/现在分词/过去分词/不定词) + 语气或含义 + 判定依据"

## B — 边界 (Boundary) ★

### 不要在以下情况使用此 skill

- 用户问**从哪个从句简化来的** — 归 yufa-reduce-clauses / yufa-reduce-restore
- **固定搭配记忆** (enjoy doing 为什么不用 to V) — 语义线索只能解释大部分, 纯约定要如实说明
- **词根分析过度**: 词根法对词源透明的词好用 (consist/compose), 对词源模糊的词不适用——判定不了就承认, 不要硬拆
- **口语省略** (Wanna go?) — 作者框架面向书面语

### 作者在书中警告的失败模式

- 感官/使役动词后误用不定词 (ce22) — hear sb. to play ✗, 确定性排除助动词空间
- 逐个死背动词及物不及物 (ce23) — 词根有限, 动词背不完
- 死记 be+Ven=被动态 (ce03) — 误判 It's gone

### 作者的盲点 / 时代局限

- "语义决定一切"在 to V / V-ing 选择上只有统计优势, 不少动词 (try/stop/mean) 的双形式区别要逐个记——作者框架会给人"全能"错觉
- 词根法依赖拉丁词源, 对日耳曼词源的常用动词 (do/make/go) 基本无用

### 容易混淆的邻近方法论

- 与传统"非限定动词三兄弟 + 变化表"的区别: 本框架用语气线+词类线两条原则取代变化表

---

## 相关 skills

- depends-on: {yufa-sentence-core} — 词性判定以主干位置为前提
- contrasts-with: {yufa-reduce-clauses} — 本 skill 定性 (是什么), reduce-clauses 溯源 (从哪减出来), 顺序不可反
- composes-with: {yufa-reduce-clauses} — 定性后溯源, 是长难句分析的标准两步

---

## 审计信息

- **验证通过**: V1 ✓ / V2 ✓ / V3 ✓
- **测试通过率**: 100% 核心通过率, 诱饵 0 误激活 (详见 pressure-test-report.md)
- **蒸馏时间**: 2026-08-13
