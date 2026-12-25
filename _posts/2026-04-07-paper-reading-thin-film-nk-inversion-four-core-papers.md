---
layout: post
title: "[论文阅读] 薄膜光学常数反演：四篇核心文献精读"
date: 2026-04-07 19:28:42 +0800
categories: Learning
mathjax: true
type: 论文阅读
tags: [光学常数反演, 光谱表征]
keywords: [PRETTI, 偏振反射, 多解歧义, 弱吸收基底, 四篇精读]
summary: "精读四篇R、T反演薄膜n、k核心文献，对比增强Swanepoel、PRETTI、多解歧义与包络法的技术路线。"
cover: /assets/posts_figs/paper-reading-thin-film-nk-inversion-four-core-papers/fig_p03_01.png
series: nk-ellipsometry-deep
series_order: 8
---

# [论文阅读] 薄膜光学常数反演：四篇核心文献精读

> **阅读时间**: 2026-04-07
> **主题**: 基于反射/透射光谱的薄膜光学常数 (n, k) 和厚度 d 的反演方法
> **文献来源**: Applied Optics / Optics Express

---

## 文献一：oe-33-6-13376 — 增强 Swanepoel 方法：薄膜透射光谱的精确包络检测

### 基本信息

| 项目 | 内容 |
|------|------|
| **标题** | Enhancing the Swanepoel method: precise envelope detection of thin-film transmission spectra |
| **期刊** | Optics Express, Vol. 33, No. 6, 24 Mar 2025, pp. 13376–13400 |
| **作者** | Ballester, Marquez A.P., Lopez-Tapia, Fernandez, Bass, Minkov, Wuersch, Willomitzer, Marquez E., Katsaggelos |
| **DOI** | 10.1364/OE.553824 |

---

### 1. 研究背景与问题

**Swanepoel 方法**（1983年由 Ryno Swanepoel 提出）是薄膜光学表征中最广泛使用的技术之一。其核心思想是：

- 薄膜（厚度 ~ μm 级）在透明基底上产生 Fabry-Perot 干涉，形成振荡的透射光谱 T(λ)
- 通过构造上、下包络线确定"切点"（tangent points）
- 由切点处的干涉级次推算折射率 n、厚度 d 和消光系数 k

**关键瓶颈**：包络线的精确构建直接影响最终结果的可靠性。即使包络仅有微小偏差，误差也会通过整个代数过程传播。

1991年 McClain 等人提出的 McClain 算法是当前包络检测的主流方法，但它存在以下问题：
- 切点必须与局部极值重合，导致短波长区域（强吸收区）切点与极值不重合时产生显著误差
- 对噪声敏感
- 难以处理仅有 2~3 个切点的超薄膜

---

### 2. 研究方法

#### 2.1 物理启发的全局优化框架

本文提出的核心创新是将包络检测重新表述为**全局优化问题**，施加两条物理约束：

**约束 1（包络边界约束）**：
- 上包络始终位于透射曲线之上 $T_{\text{sim}}^M(\lambda) \geq T(\lambda)$，切点处取等号
- 下包络始终位于透射曲线之下 $T_{\text{sim}}^m(\lambda) \leq T(\lambda)$，切点处取等号

**约束 2（凸性约束）**：
- 上切点位于透射曲线的**凹区间**（二阶导数 < 0）
- 下切点位于透射曲线的**凸区间**（二阶导数 > 0）

#### 2.2 代价函数设计

使用 **ReLU（Rectified Linear Unit）** 函数惩罚违反约束的情况：

$$
C_M(\lambda_1^M, \ldots, \lambda_U^M) = \sum_{i=1}^{k} \text{ReLU}\left[ T(\lambda_i) - T_M(\lambda_i; \lambda_1^M, \ldots, \lambda_U^M) \right]
$$

约束条件：$\lambda_t^M \in [u_t^{\min}, u_t^{\max}]$（每个凹区间恰好包含一个上切点）

类似地构造下包络的代价函数。

#### 2.3 求解器

- 使用 **Simulated (Dual) Annealing**（模拟退火）算法求解
- 在标准计算机上 30~60 秒内收敛
- 局部优化器（梯度下降、Levenberg-Marquardt、Nelder-Mead）因存在大量局部极小值而**失败**

#### 2.4 边界处理

- **短波边界**：强吸收区 T(λ) → 0，将点 $(\lambda_{\text{init}}, T(\lambda_{\text{init}}))$ 加入边界
- **长波边界**：使用抛物线模型或双指数模型拟合最后两个切点，外推末端包络值

#### 2.5 与现有方法对比

| 方法 | 上包络 RMSE | 下包络 RMSE | 切点定位误差 |
|------|------------|------------|-------------|
| McClain 算法 | 0.202% | 0.090% | ~2.5 nm |
| **本文方法** | **0.080%** | **0.043%** | **~0.3–0.5 nm** |
| 深度学习方法 | 0.14% | 0.05% | 不提供切点 |

- 精度提升超过 **50%**
- 50 个随机生成的模拟光谱验证
- 2 个非晶硅 (a-Si) 真实样品验证

---

### 3. 主要创新点

1. **首个将 Swanepoel 包络检测表述为物理约束全局优化问题**的方法
2. 证明了 McClain 算法的切点必须与极值重合这一假设在强吸收区引入系统性误差
3. ReLU 代价函数 + 凸性约束的组合提供了可靠的物理先验
4. 开源 Python 包 **swanpy**（包含完整 Swanepoel 方法实现）

---

### 4. 主要结论

- 上包络 RMSE < 0.10%，下包络 RMSE < 0.06%
- 切点定位精度：上切点 1.06±0.95 nm，下切点 2.99±2.62 nm
- 非晶硅薄膜厚度测量相对误差：Sample #1 为 0.65%，Sample #2 为 0.90%
- 方法计算时间 < 1 分钟（标准硬件）
- 可与逆合成（inverse synthesis）方法结合使用

---

### 5. 与椭偏仪方法的关联

本文属于**纯透射光谱法**（不需要椭偏仪），属于光度学方法。其优势在于：
- 设备简单（普通分光光度计即可）
- 不需要精确的角度控制或偏振光学元件
- 缺点：无法处理极薄膜（干涉条纹不足）和强吸收膜

---

## 文献二：ao-29-34-5069 — PRETTI 方法：偏振反射法同时测量薄膜折射率和厚度

### 基本信息

| 项目 | 内容 |
|------|------|
| **标题** | Simultaneous measurement of refractive index and thickness of thin film by polarized reflectances |
| **期刊** | Applied Optics, Vol. 29, No. 34, 1 Dec 1990, pp. 5069–5073 |
| **作者** | Tami Kihara, Kiyoshi Yokomori（Ricoh 公司 R&D 中心） |
| **发表年份** | 1990 |

---

### 1. 研究背景

传统方法存在的问题：
- **CARIS / VAMFO**：要求膜厚 > λ/4，且需要基底上有膜/无膜区域
- **椭偏仪**：对厚膜需已知厚度周期阶次；数据分析较复杂
- **PIRM**：仅适用于透明膜
- **多角入射法**：需要多次测量且数据分析繁琐

**PRETTI** = Polarized Reflectance measurement Technique for Thickness and Index

---

### 2. 理论方法

#### 2.1 物理模型

单层透明膜（n₁, d₁）沉积在吸收基底（复折射率 n₂ = n₂ - ik₂）上，测量不同入射角 θ₀ 下的 p 偏振和 s 偏振反射率 Rₚ(θ₀) 和 Rₛ(θ₀)。

#### 2.2 核心方程推导

从 Fresnel 系数出发，推导薄膜系统的复反射系数 $\tilde{r}$：

$$\tilde{r}_{01p} + \tilde{r}_{12p} \exp(-2i\beta) \over 1 + \tilde{r}_{01p} \tilde{r}_{12p} \exp(-2i\beta)$$

其中 $\beta = 4\pi d_1 (n_1^2 - n_0^2 \sin^2\theta_0)^{1/2} / \lambda$

平方取模得到反射率 Rₚ 和 Rₛ。

#### 2.3 关键发现：n₁ 与 d₁ 分离

式 (24) 给出关键方程：

$$\cos\phi' - g_p(n_0, n_1, n_2, \theta_0, \lambda, R_p) = f_p(n_0, n_1, n_2, \theta_0, \lambda) - f_s(n_0, n_1, n_2, \theta_0, \lambda)$$

**此方程不含 d₁！** 因此，可以先独立求解 n₁。

#### 2.4 步骤

1. **求 n₁**：固定 θ₀，通过数值搜索找到满足式 (24) 的 n₁ 值
2. **求 d₁**：一旦 n₁ 确定，厚度由周期性方程给出：
   $$d_1(M) = \frac{M\lambda + F_s}{4\pi(n_1^2 - n_0^2 \sin^2\theta_0)^{1/2}}$$
   其中 M = 0,1,2,...（干涉级次）
3. **多角验证**：在另一入射角 θ₀' 下计算 d₁(M')，当 d₁(M) = d₁(M') 时确定真实厚度

---

### 3. 实验验证

#### 3.1 实验装置

- He-Ne 激光（632.8 nm, 2 mW）
- Glan-Thompson 棱镜起偏（消光比 < 10⁻⁵）
- θ-2θ 旋转台（角度精度 ±0.01°）
- 反射率测量精度 ~0.01%

#### 3.2 单层膜（SiO₂/Si）

| 参数 | 测量值 |
|------|--------|
| 折射率 n₁ | **1.457** |
| 厚度 d₁ | **911.7 nm** |

验证：计算反射率曲线与实测曲线吻合良好。

#### 3.3 双层膜（SiON/SiO₂/Si）

| 参数 | SiON 层 | SiO₂ 层 |
|------|---------|---------|
| 折射率 | 1.660 | 1.457（已知）|
| 厚度 | 559.6 nm | 911.7 nm（已知）|

---

### 4. 主要创新点

1. **首次提出 n₁ 可从 d₁ 中数学分离**：通过偏振反射数据，在不同入射角下独立求解
2. 不需要迭代最小二乘（对比传统多角入射法）
3. 可推广至多层膜（逐层剥离法）
4. 测量和数据处理均较为简单

---

### 5. 主要结论

- He-Ne 激光波长下，SiO₂ 薄膜 n = 1.457，d = 911.7 nm
- 双层膜验证成功
- 反射率测量精度 ±0.01% 可实现高精度表征
- 建议测量角度在 Brewster 角附近（54°~68°）灵敏度最高

---

## 文献三：ao-36-25-6364 — 薄膜光学常数反演的多解歧义问题

### 基本信息

| 项目 | 内容 |
|------|------|
| **标题** | Problem of ambiguity in the determination of optical constants of thin absorbing films from spectroscopic reflectance and transmittance measurements |
| **期刊** | Applied Optics, Vol. 36, No. 25, 1 Sep 1997, pp. 6364–6371 |
| **作者** | K. Lamprecht, W. Papousek, G. Leising（Graz 工业大学） |
| **发表年份** | 1997 |

---

### 1. 研究背景

光度学方法（测量 R, T）确定薄膜光学常数面临两大困难：
- **缺失解**：实验误差或膜不完美导致无物理解
- **多解**：同一组 (R, T) 数据对应多组 (n_F, k_F) 物理合理解

**本文核心问题**：从法向入射 R 和 T 的组合中，能否唯一确定薄膜光学常数？

---

### 2. 理论框架

#### 2.1 多层膜模型

- 薄膜（厚度 d_F，复折射率 N_F = n_F - ik_F）沉积在厚基底上
- 假设：**相干**处理薄膜，**非相干**处理基底（2n_F d_F >> λ_C，且 λ_C << 2n_S d_S）

#### 2.2 多色波反射/透射系数

对于 s 偏振和 p 偏振多色波，给出了完整的 Fresnel 系数推导，包含：
- 多色波 Gaussian 光谱分布
- 有效相干长度
- 薄膜/基底界面处的多次反射

---

### 3. 多解歧义分析

#### 3.1 仅用 Rₙ 和 Tₙ（法向入射）的情况

通过等高线图（contour diagram）分析发现：
- 等高线 $R = R_{\text{exp}}$ 和 $T = T_{\text{exp}}$ 在 (n_F, k_F) 平面有**多个交点**
- 即同一组 (R, T) 对应多组 (n_F, k_F)

#### 3.2 加入 R_∞（基底侧入射反射）的情况

加入从基底侧测量的反射率 R_∞ 后：
- 三条等高线理论上只有一个交点
- **但实际测量误差（~5%）导致等高线无法交于一点**
- 仍存在歧义

#### 3.3 误差容限分析（关键结果）

| 测量组合 | 可消除歧义的误差阈值 |
|---------|---------------------|
| Rₙ + Tₙ + R_∞ | ~0.9% |
| Rₙ + Tₙ + Rₚ(θ=70°) | ~7% |
| Rₙ + Tₙ + Tₚ(θ=70°) | **>20%**（最鲁棒）|

**核心结论**：仅用法向入射测量**无法**消除多解歧义；至少需要一次斜入射测量。

---

### 4. 误差传播分析

#### 4.1 代价函数

定义了加权最小二乘目标函数：

$$f(n_F, k_F, e) = \sum_i \left( \frac{R_i(n_F, k_F) - R_i^{\text{exp}}}{e_R} \right)^2 + \left( \frac{T_i(n_F, k_F) - T_i^{\text{exp}}}{e_T} \right)^2 + \left( \frac{R_\infty(n_F, k_F) - R_\infty^{\text{exp}}}{e_{R\infty}} \right)^2$$

#### 4.2 真实解的选取规则

1. 计算 f 在两个解区域的最小值 f₁ 和 f₂
2. 若 f₁ < f₂，选择解区域 1 对应的 (n_F, k_F)
3. 否则选择解区域 2

#### 4.3 误差影响

- 光学常数对测量误差高度敏感
- 薄膜厚度误差 < ±10% 时对歧义消除无影响

---

### 5. 主要创新点

1. **首次系统量化分析了薄膜光学常数反演的多解歧义问题**
2. 建立了误差容限与解的唯一性之间的关系
3. 证明了法向入射测量本身不足以消除歧义（反证了某些文献声称的唯一解）
4. **推荐测量方案**：Rₙ + Tₙ + Tₚ(50°~70°) — 在允许 ~20% 测量误差下仍可正确识别解

---

### 6. 主要结论

| 结论 | 内容 |
|------|------|
| 歧义存在性 | 法向入射 R/T 测量必有多解 |
| 解决条件 | 需要至少一个斜入射测量 |
| 最佳第三测量 | p 偏振斜入射透射 Tₚ(50°~70°) |
| 误差耐受度 | Tₚ 斜入射方案可达 ±20% 误差容忍 |

---

## 文献四：ao-34-34-7914 — 弱吸收基底上薄膜光学常数的包络法

### 基本信息

| 项目 | 内容 |
|------|------|
| **标题** | Determination of the optical constants and thickness of thin films on slightly absorbing substrates |
| **期刊** | Applied Optics, Vol. 34, No. 34, 1 Dec 1995, pp. 7914–7924 |
| **作者** | Rusli, G. A. J. Amaratunga（剑桥大学） |
| **发表年份** | 1995 |

---

### 1. 研究背景

- Swanepoel 方法（1983）和 Manifacier 方法（1976）**仅适用于透明基底**
- 现有方法的问题：
  - Leveque-Villachon 方法：需要 Kramers-Kronig 外推，不够灵活
  - Windt 方法：需要多角入射测量
  - Stenzel 方法：使用双面抛光 Si，仅适用于近红外（Si 无吸收区）

**本文目标**：对 Si 衬底（弱吸收，k₂ 很小但非零）上的薄膜，仅用**单次法向反射率测量**同时反演 n₁, k₁, d₁。

---

### 2. 理论方法

#### 2.1 基本假设

1. $n_1^2 \gg k_1^2$（薄膜为弱-中度吸收）
2. $n_2^2 \gg k_2^2$（基底为弱吸收，Si 在 λ > 400 nm 时成立）

这些假设使空气-膜和膜-基底界面的相位变化可忽略，从而干涉极值条件简化为：

$$\text{constructive: } 2n_1 d_1 = m\lambda, \quad \text{destructive: } 2n_1 d_1 = \left(m + \frac{1}{2}\right)\lambda$$

#### 2.2 包络线构造

从法向反射率 R 展开，推导出两个包络方程：

$$R_c = \frac{Fx^2 - Gx + E}{Ix^2 - Gx + H}, \quad R_d = \frac{Fx^2 + Gx + E}{Ix^2 + Gx + H}$$

其中：
- $x = \exp(-\alpha d_1)$，$\alpha = 4\pi k_1 / \lambda$
- R_c = constructive interference（极大）包络，R_d = destructive interference（极小）包络
- E, F, G, H, I 均为 n₁, n₂ 的函数

#### 2.3 n₁ 的求解

将 R_c 和 R_d 代入，得到关于 y = x² 的五次多项式：

$$C_1 y^5 + C_2 y^4 + C_3 y^3 + C_4 y^2 + C_5 y = 0$$

其中 $y = x^2 = e^{-2\alpha d_1}$。

求解发现：n₁ 有**两个可能的分支**（对应 n₁ > n₂ 或 n₁ < n₂）。通过以下物理判据排除：
- 在可见光区 n₁ → 1 的解不物理
- 需要色散模型（如 Forouhi-Bloomer 模型）验证

#### 2.4 厚度 d₁ 的求解

从相邻干涉极值的波长 $\lambda_i$ 和 $\lambda_j$：

$$d_1 = \frac{\lambda_i \lambda_j}{2(\lambda_j - \lambda_i)} \cdot \frac{1}{n_i - n_j} \cdot \frac{1}{\frac{1}{\ln 2} \ln\frac{x_j}{x_i}}$$

更简洁的形式（类似 Swanepoel）：

$$d_1 = \frac{\lambda_i \lambda_j}{2(\lambda_i n_j - \lambda_j n_i)} \cdot \frac{1}{\frac{1}{\ln 2} \ln\frac{x_j}{x_i}}$$

干涉级次修正（取整数半阶次）后精度大幅提升：
- 初值：~1002.6 nm（误差 ~0.3%）
- 修正后：~998.8 nm（误差 **< 0.12%**）

#### 2.5 k₁ 的求解

从 $x = e^{-2\alpha d_1}$ 反推：

$$k_1 = -\frac{\lambda}{4\pi d_1} \ln x$$

#### 2.6 强吸收区的处理

当 λ 减小至接近光学带隙时，x → 1，干涉条纹消失。此时：
$$R \approx \frac{E}{H} = |r_{01}|^2 \quad (\text{仅界面反射，无多次干涉})$$

使用 **Forouhi-Bloomer 近似 Kramers-Kronig 色散模型**拟合全波段 n₁(λ), k₁(λ)：

$$n(E) = \frac{AE^2 + B}{E^2 - E_g} + C, \quad k(E) = A\frac{(E - E_g)^2}{E^2}$$

其中 E 为光子能量，E_g 为光学带隙。

---

### 3. 数值模拟验证

对假想 DLC（类金刚石碳）薄膜（d = 1000 nm, n₁ ~1.7~2.0, k₁ ~0.001~1.0）进行模拟：

| 参数 | 理论值 | 测量值 | 相对误差 |
|------|--------|--------|---------|
| d₁ | 1000 nm | 998.8 nm | **0.12%** |
| n₁（最大） | ~1.93 | ~1.93 | ~0.009 |
| k₁（最大） | ~1.0 | ~1.0 | ~0.014 |

精度分析：
- n₁ 误差来源主要是包络构造中的 R_c
- 当 n₁ 接近 n₂ 时，k₁ 误差急剧增加
- **建议工作波段**：λ > 400 nm（Si 开始吸收）

---

### 4. 实验验证

#### 4.1 样品

- DLC 薄膜：PECVD 沉积在 Si 和玻璃基底上
- 厚度：~1276 nm（Si 衬底上）

#### 4.2 结果对比

| 方法 | n₁ (632.8 nm) | d₁ (nm) |
|------|--------------|---------|
| 本文方法（Si基底） | ~1.62 | 1276.2 |
| 椭偏仪（632.8 nm, 假设 k=0） | 1.67 | 1244.4 |
| Swanepoel法（玻璃基底） | ~1.62 | 1156.8 |

三者一致性良好。

---

### 5. 主要创新点

1. **首次将 Swanepoel 包络法推广至弱吸收基底（Si）**
2. 仅需**单次法向反射率测量**，同时确定 n₁, k₁, d₁ 三个参数
3. **不存在多解歧义问题**（相比逆合成方法）
4. 厚度测量精度 ~0.12%（模拟），与椭偏仪结果吻合
5. 提出 n₁ > n₂ 和 n₁ < n₂ 两种情况的统一处理框架

---

### 6. 主要结论

- 适用于弱-中度吸收薄膜（k₁ 在中等量级）
- Si 基底适用波段：λ > 400 nm（对应光学带隙 < 3.1 eV 的薄膜）
- 厚度下限：建议 > 500 nm（干涉条纹可辨）
- 主要优势：单次测量 + 无多解歧义
- 主要局限：不适用于极薄膜、强吸收膜、基底光学带隙 < 3.1 eV 的情况

---

## 四篇文献综合对比

### 技术路线对比

| 维度 | 文献一 (Ballester 2025) | 文献二 (Kihara 1990) | 文献三 (Lamprecht 1997) | 文献四 (Rusli 1995) |
|------|------------------------|---------------------|----------------------|-------------------|
| **测量类型** | 透射光谱 | 偏振反射多角 | R + T 光谱 | 单次反射光谱 |
| **基底要求** | 透明基底 | 任意 | 任意 | 弱吸收基底 |
| **测量维度** | 法向、单波长 | 多角度 | 法向+斜入射 | 法向 |
| **未知参数** | n, k, d | n, d | n, k | n, k, d |
| **多解问题** | 无（包络法） | 无 | 存在，需斜入射 | **无**（重要贡献）|
| **适用膜厚** | > 干涉条纹可辨 | 任意 | 任意 | > 500 nm |
| **发表年份** | 2025 | 1990 | 1997 | 1995 |

### 核心洞察

1. **多解歧义是光度学方法的本质困难**（文献三系统证明），但包络法通过干涉级次的半整数约束天然消除了多解（文献四）

2. **测量策略的选择**：
   - 透明基底 → Swanepoel 包络法（文献一大幅改进检测算法）
   - 弱吸收基底（Si）→ Rusli 包络法（文献四）
   - 需要更普适解 → 偏振反射法（文献二）或加斜入射（文献三）

3. **算法演进脉络**：手动包络 → McClain 迭代算法 → 全局优化 + 物理约束（文献一）

4. **与椭偏仪的关系**：所有这些方法都是椭偏仪的补充或替代，优势在于设备简单，但精度和信息量不如椭偏仪

### 对本项目的参考价值

对于非晶硅等半导体薄膜在 Si 基底上的光学常数表征：
- **优先方案**：文献四（Rusli）的方法 — 单次反射即可同时获取 n, k, d
- **精度验证**：可结合文献一（Ballester）的包络检测改进算法
- **不确定性评估**：参考文献三（Lamprecht）的误差分析，理解多解风险
- **椭偏互补**：文献二（PRETTI）的思路可用于独立验证

---

## 论文原图（自原文 PDF 提取）

> 下列图片由论文原文 PDF 自动提取，用于辅助理解；图片编号与图注以原文为准。

![原文第 3 页插图](/assets/posts_figs/paper-reading-thin-film-nk-inversion-four-core-papers/fig_p03_01.png)

![原文第 4 页插图](/assets/posts_figs/paper-reading-thin-film-nk-inversion-four-core-papers/fig_p04_02.png)

![原文第 9 页插图](/assets/posts_figs/paper-reading-thin-film-nk-inversion-four-core-papers/fig_p09_03.png)

![原文第 11 页插图](/assets/posts_figs/paper-reading-thin-film-nk-inversion-four-core-papers/fig_p11_04.png)

![原文第 15 页插图](/assets/posts_figs/paper-reading-thin-film-nk-inversion-four-core-papers/fig_p15_05.png)

![原文第 18 页插图](/assets/posts_figs/paper-reading-thin-film-nk-inversion-four-core-papers/fig_p18_06.png)

![原文第 22 页插图](/assets/posts_figs/paper-reading-thin-film-nk-inversion-four-core-papers/fig_p22_07.png)
