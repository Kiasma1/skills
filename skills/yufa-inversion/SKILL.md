---
name: yufa-inversion
description: |
  仅当用户以「分析：」前缀给出英文句子或明确说「帮我分析这句」, 且问题落在倒装时激活。用户仅发英文内容、未请求分析时绝不激活。
  用于: 六类倒装的诊断——比较级/关系从句/假设语气/引用句/否定副词/地方副词, 统一按"距离与清楚性"动机判定。
  不用于: 虚拟语气退格机制(→yufa-mood)、从句识别(→yufa-clause-types)、普通语序问题。
source_book: 《英语魔法师之语法俱乐部》 旋元佑
source_chapter: 第二十二章 倒装句
tags: [grammar, inversion, rhetoric]
related_skills: [yufa-clause-types, yufa-mood, yufa-reduce-restore]
---

# 倒装句诊断 (yufa-inversion)

## R — 原文 (Reading)

> "倒装句是一种把动词（或助动词）移到主语前面的句型……恰当地运用倒装句，可以强调语气、增强清楚性与简洁性，以及更流畅地衔接前后的句子。"
>
> "关系词必须先向句首移动，造成顺序的反常，才有倒装的可能。如果关系词没有移动就不能倒装。"
>
> — 旋元佑, 第二十二章 倒装句

## I — 方法论骨架 (Interpretation)

倒装不是要背的规则清单，是**修辞手术**：把动词或助动词移到主语前面，目的只有一个——**解决"距离太远"的清楚性问题**。诊断任何倒装句只问两句：

1. **有没有倒装的动机？** 是否有成分前移导致主语与动词、助动词与它所代表的成分距离过远？
2. **有没有倒装的条件？** 成分是否真的前移过，造成了"顺序反常"？

**六类倒装的统一判法**：
- **比较级**：Girls like cats more than do boys——do 不能省 (省了歧义), 主语后有长修饰语时把 do 提到主语前, 让 do 与 like cats 靠近
- **关系从句**：on whom falls a heavy responsibility——on whom 前移后与 falls 隔太远, 倒装拉回。前提是关系词**前移过**; who bears 原本在句首、没移动, 就不能倒装
- **假设语气**：删 if, 把 be/助动词移到主语前顶替连词 (Had I been there)。从句里没有 be/助动词就没工具, 不能倒装
- **引用句**："None was killed." said the police——把读者最关心的引文移到句首, 主语动词可以后置
- **否定副词**：never/hardly/seldom/only 短语**前移**到句首强调 → 倒装 (Never have I heard)。但 hardly 修饰主语、本就在正常位置 → 不倒装 (Hardly anyone knew him)
- **地方副词**：here/there/介词短语开头 → 倒装, 功能是强调与衔接 (There goes the train)

**判断标准一句话**：倒装之后，主语和动词、代词和先行词是否更靠近了？不是，就别倒装（为炫技倒装是错的）。

## A1 — 书中的应用 (Past Application)

### 案例 1: Girls like cats more than do boys（c43）
- **问题**: than boys 有歧义 (boys 是主语还是宾语), 且主语后有长修饰语
- **方法论的使用**: 保留 do 消歧, 再把 do 倒装到 boys 前
- **结论**: 助动词与主语放在一起, 助动词与它所代表的 like cats 距离最小
- **结果**: 所有修辞问题一次解决

### 案例 2: The President is a man on whom falls a heavy responsibility（c44）
- **问题**: on whom 前移后与 falls 隔了插入语, 主语与动词距离过长
- **方法论的使用**: falls 移到主语前, 让 on whom 与 falls、falls 与 a heavy responsibility 都靠近
- **结论**: 关系词前移造成反常 → 倒装矫正
- **结果**: 无法倒装的对照句 (who bears) 解释了条件限制

### 案例 3: Had I been there（c45）
- **问题**: If I had been there 怎么更简洁
- **方法论的使用**: 删 if, had 前移顶替连词功能
- **结论**: be/助动词是倒装的"工具", 没有工具就不能倒装
- **结果**: 假设语气倒装的边界被划清

### 案例 4: "None was killed in the accident." said the police（c46）
- **问题**: 读者最关心引文内容, 却排在后面
- **方法论的使用**: 引文移到句首, 主语动词后置
- **结论**: 倒装服务强调, 不是固定格式
- **结果**: 直接/间接引句的倒装选择有了依据

## A2 — 触发场景 (Future Trigger) ★

### 用户会在什么情境下需要这个 skill?

1. 粘贴句子问"为什么这里倒装"
2. 问"这个句子要不要倒装 / 倒装对不对"
3. 问"Had I been / Never have I 是什么结构"
4. 问"than 后面为什么要加 do"
5. 遇到句首是 never/hardly/only/here/there 的句子问怎么分析

### 语言信号 (用户的话里出现这些就应激活)

- "为什么倒装" / "这里倒装了吗"
- "Never have I" / "Had I been" / "So do I"
- "than do boys" / "比较级倒装"
- "only 开头要不要倒装"

### 与相邻 skill 的区分

- 与 `yufa-mood` 的区别: Had I been there 的**倒装形式**归本 skill; 为什么用 had been (退后一格) 归 mood
- 与 `yufa-clause-types` 的区别: 倒装所在从句的**词类识别**归 clause-types; 倒装本身归本 skill
- 与 `yufa-reduce-restore` 的区别: 倒装句先还原语序归本 skill, 再谈简化还原

## E — 可执行步骤 (Execution)

1. **识别倒装**
   - 完成标准: 标出句子里所有"动词/助动词在主语前"的位置
2. **找前移成分**
   - 完成标准: 找出被移到句首的成分 (关系词/否定副词/only 短语/地方副词/引文/if 删留的 be 助动词), 并标出它原本的位置
   - 判停条件: 若找不到任何前移成分 (如 hardly 修饰主语) → 判定不倒装, 解释原因, 结束
   - 失败分支: 若句首成分既像修饰主语又像前移 → 用"移回原位句意是否不变"测试, 不变=正常位置, 变了=前移
3. **验证动机**
   - 完成标准: 回答"倒装后什么与什么靠近了", 主语-动词距离、助动词-代表成分距离已比对
4. **归类并输出**
   - 完成标准: 给出倒装类型 (六类之一) + 修辞动机 + 正常语序对照 + 为什么这里倒装是/不是必要的
   - 失败分支: 若归不进六类 (口语话题前置/诗歌韵律) → 说明属文学性或口语性倒装, 不套"距离"动机

## B — 边界 (Boundary) ★

### 不要在以下情况使用此 skill

- 用户问**虚拟语气动词形态** — 归 yufa-mood
- **普通语序的主语后置** (There is a book on the desk 的存在句分析) — 是 there 句型, 只有强调/衔接语境才谈倒装
- **口语倒装** (Here you are) — 习语化, 不套修辞动机
- 用户只是问**词义或翻译** — 不倒装分析

### 作者在书中警告的失败模式

- 比较级省略 do 造成歧义 (ce11) — than boys 两种读法
- 关系词未前移就想倒装 (ce12) — 没有反常就没有矫正
- 无 be/助动词硬倒装 (ce13) — 假设语气缺工具
- hardly 在句首就倒装 (ce14) — 没看它修饰谁
- not only 倒装后 but 两侧不对称 (ce15) — 倒装不能破坏对等

### 作者的盲点 / 时代局限

- "倒装只为清楚性"对文学性倒装 (韵律、强调的口语倒装) 解释力有限, 分析诗歌时不要套"距离"单一动机
- 框架以书面语为准, 口语中的倒装习惯 (口语前置话题) 不在模型内

### 容易混淆的邻近方法论

- 与传统"倒装规则清单" (这些词开头要倒装) 的区别: 本框架问"前移了吗 + 为什么前移", 清单变成推论

---

## 相关 skills

- depends-on: {yufa-clause-types, yufa-mood} — 倒装发生在从句内部 (需先识别), 假设语气倒装需先懂退格
- contrasts-with: {} — 无冲突项
- composes-with: {yufa-reduce-restore} — 倒装先还原语序, 再谈简化还原

---

## 审计信息

- **验证通过**: V1 ✓ / V2 ✓ / V3 ✓
- **测试通过率**: 100% 核心通过率, 诱饵 0 误激活 (详见 pressure-test-report.md)
- **蒸馏时间**: 2026-08-13
