# S90ah: the 4/3 inverse-clock ceiling cannot be certified at any finite ternary depth

Archive [S90ah](https://github.com/eliottcassidy2000/math/commit/f47efe93ebe87629f73cad0d5a1a8c7effec40db) proposes a Stern–Brocot/p-adic clock for tournament comparison, two spectral timers and a topology bit. The mediant identity is literal: consecutive odd Cayley addresses a/(a+1),(a+1)/(a+2) have determinant −1 and insert (2a+1)/(2a+3), the even address. But p-adic valuation is not a hierarchy of graph depths: an ordered sum of 2^j directed triangles has H=3^(2^j), v₂(H−1)=j+2 for j≥1 by LTE, while every strong component has size 3. Packing coefficients are not binary digits without carries. The two-clock idea becomes rigorous below for the actual ternary precision consumed by Collatz inverse branching.

The [recent dimension fence of Nemenyi](https://github.com/eliottcassidy2000/each-problem/commit/1d59cb613c74cfe72e0d576da8d476211e2a8ddf) approaches log₂(4/3) on both sides with deeper residue potentials. We give an all-depth obstruction to finite attainment, both for the one-step pruned core and its six-wait/odd-exit macro tree. It does not rule out convergence of the finite precision bounds to 4/3 or an infinite-memory potential.

## 1. One-step pruned clock

On U=Z₃^× with normalized Haar probability μ, use B={y≡2,8 mod9}, D(y)=2y, E(y)=(2y−1)/3. Define
```
L f(y)= f(Dy)+1_B(y) f(Ey).
```
D preserves μ and E pushes the restriction μ|B to (1/3)μ: B comprises two of the six unit classes mod9, and E takes each one bijectively onto one unit class mod3 with the normalized measure. Thus ∫Lf=(4/3)∫f, and L has L¹ operator norm at most4/3.

**Theorem.** For any positive weight f depending only on residues mod3^k, k≥1, a pointwise lower certificate Lf≥λf satisfies
```
λ ≤ 4/3 − 1/(4·7^k).
```
In particular neither a lower nor an upper certificate can attain λ=4/3 at finite ternary precision.

At equality integration forces Lf=(4/3)f. If k≥2, vary y in a single branch residue class mod3^k while holding f(y) and f(Dy) fixed. E(y) sweeps exactly the three lifts of a class mod3^(k−1). This applies to every unit class, since y=(3x+1)/2. The three f values must be equal, so f descends by one digit; repeat to k=1. At depth1 write a=f(1 mod3), b=f(2 mod3). The y=5 mod9 equation is (4/3)b=a, while y=2 mod9 adds f(Ey)=a>0, impossible. In fact no nonzero signed real weight solves equality (the same equations force a=b=0).

### Quantitative defect

Let P_j be conditional expectation on the mod3^j classes of U, j≥1, Δ_j=P_j−P_(j−1), j≥2, d_j=||Δ_j f||₁. Put M=∫f>0, ε=4/3−λ≥0 and S=Lf−λf≥0, so ||S||₁=εM. For j≥2,
```
Δ_(j+1)S = (Δ_(j+1) f)∘D − λ Δ_(j+1)f + 1_B (Δ_j f)∘E.
```
This follows from the affine conditional expectation under E, which consumes precisely one ternary digit; D commutes with the projections. Hence d_j/3≤(1+λ)d_(j+1)+2εM, or d_j≤7 d_(j+1)+6εM for λ≤4/3. The finite precision gives d_(k+1)=0 and induction yields d_j≤(7^(k-j+1)−1)εM. Consequently
||f−P₁f||₁ ≤ (7^k−7)εM/6.

Let f₁=P₁f. For y in type2, Lf₁ has three values a+a, a, a+b on the three mod9 classes. The sterile value a differs from their average by (a+b)/3. Centering has mean zero, so the conditional L¹ difference is at least 2(a+b)/9, hence unconditionally ||(I−P₁)Lf₁||₁≥(a+b)/9=2M/9. On the other hand ||(I−P₁)||₁≤2, and P₁f₁=f₁. Therefore this difference is at most
2[εM+(4/3+λ)||f−f₁||₁] ≤ [2+(8/9)(7^k−7)] εM < (8/9)7^k εM.
Rearrangement proves ε>1/(4·7^k) (the weak statement above suffices). It remains valid for k=1 with the empty sum. For example at k=7 the forced gap is larger than 1/(4·823543), not sharp but explicit at every depth.

The binary branch compression of [Hardy's heptagonal tree](https://github.com/eliottcassidy2000/each-problem/commit/cc220884de2d6114cf3707de9a740a877486b5a8) also cannot attain 4/3 using a finite residue weight: extend a branch weight W to each unary vertex by f(y)=λ^(−d)W(2^d y), where d∈{0,1,2,3} is the delay until the next branch (as tabulated mod9). A marked branch inequality implies the corresponding raw Lf≥λf, and the same argument works for an upper certificate. This does not apply to arbitrary additional history variables or unbounded/infinite precision.

## 2. Six-wait ternary macro tree: shared-lift cancellation also cannot attain the ceiling

In the [Erdős six-wait tree](https://github.com/eliottcassidy2000/each-problem/commit/40b0ce7ad1c8818d868b3675cfe7085c82a990d8), let q=4/3 and
```
M_q f(y) = q^(-6) f(64y) + Σ_(1≤j≤6, F_j(y)∈U) q^(-j)f(F_j(y)),
F_j(y)=(2^j y−1)/3 (only integral y in its domain).
```
For each j the live domain has μ-measure1/3 and maps onto U with that scaling. Therefore ∫M_q f=[q^(-6)+(1/3)Σ_{j=1}^6 q^(-j)]∫f=∫f exactly at q=4/3. Again either pointwise inequality M_q f≥f or ≤f forces equality.

Here two odd exits share the same extra digit; separate tests could incorrectly miss a cancellation. Nevertheless **no nonzero finite-depth signed f solves M_q f=f**. Suppose k≥2 and f depends on mod3^k. Put g=f−P_(k−1)f. Taking the difference between the equality and its P_k conditional expectation cancels the wait term and f(y), and gives a weighted sum of two g values at the live exits equal to zero. Let x be **any** unit of type1. Set S(x)=4x+1 and choose y=(3x+1)/2 or y=(3x+1)/32. Both are 3-adic units of type2, with the same legal odd j bank 1,3,5. In the first case live exits are x at j=1 and Sx at j=3 (j=5 sterile); in the second live exits are S^(−2)x at j=1 and x at j=5 (j=3 sterile). Hence
```
g(Sx) = −q² g(x),
g(S^(−2)x) = −q^(−4)g(x).
```
Writing z=S^(−2)x (type2) gives g(S³z)=q⁶g(z). S³ permutes the finite type2 residue set mod3^k, so any cycle forces g(z)=0 because q⁶>1. The first relation then kills type1 as well. Thus f descends one ternary digit. At k=1, set f(1)=a, f(2)=b. For one fixed parent type the three lifts mod9 rotate (a,b,0) through the three possible exponents. The three entries must yield the same weighted sum, since both wait and parent weights are fixed for that type. The real circulant with distinct weights q^(-1),q^(-3),q^(-5), or all multiplied by q^(-1), is invertible: its determinant is (A+B+C)(A²+B²+C²−AB−BC−CA), nonzero. A constant output therefore forces a constant input, so (a,b,0)=(0,0,0). This proves strict nonattainment for the macro certificate even though one must keep the common lift of both odd exits. It is a precise obstruction, not a claim that the true Hausdorff dimension differs from log₂(4/3).

## 3. Exact regressions and scope

Independent modular linear algebra at prime1009 on all unit residue rows mod3^(k+1) of both systems, scaled to integer matrices 3L−4I in the raw equation (i.e. 3 times the unweighted L minus4 times identity) and 4⁶(M_q−I) for macro, gives full column ranks 2,6,18,54,162 at k=1..5 for each system. Total 1,452 rows across both. The proof above is over real weights at all k, not inferred from finite rank. The computation uses arithmetic of 3-adic residue representatives, including division before taking the output modulus; each row records the actual shared lift. Finite exact replays support the source audit, not ordinary Collatz convergence.

Three archive connections: [S90ah's p-adic comparison stages](https://github.com/eliottcassidy2000/math/commit/f47efe93ebe87629f73cad0d5a1a8c7effec40db), [mod-192 sibling clock and Haar rate](https://github.com/eliottcassidy2000/math/blob/8b361caa8d0a8800c920dc0862bfad94084b570d/05-knowledge/results/collatz_procgen_20260924_inverse_tree_mod192.md), and [ternary midpoint integral seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md). The extra bit/ternary digit cannot be treated as a free quotient: it supplies exactly the obstruction to a finite perfect eigenweight. The remaining question is whether compatible bounded approximate weights converge to a genuine continuous or measurable infinite-precision eigenfunction, or whether the extremal lower/upper rates converge without such a weight. No consequence for δ₁=1 is claimed.
