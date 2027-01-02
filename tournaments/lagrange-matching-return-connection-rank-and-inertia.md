# Exact connection rank and inertia for any number of matching returns

Take an ordered sum of tournaments $L,C,R$ (all arcs between summands go forward), then reverse $k$ matching arcs $p_i\to q_i$ with $p_i$ in L and $q_i$ in R. The middle C is fixed and may be empty. Left inputs are arbitrary finite tournaments with k distinct labelled ports. Use the same index set for columns, taking the **converse** of the column input for R. The matrix K of directed Hamilton-path counts is symmetric.

The [one-return formula](https://github.com/eliottcassidy2000/each-problem/blob/37d7cd8b1b73cd3803f244ffa1208d77992540e9/tournaments/lagrange-one-return-rank-and-conditional-minor-transition.md) gives ranks 2 and 3. The small multi-return pattern is governed by the class sum of full cycles, not the number of ways to order the used returns.

## Theorem

Over characteristic zero the rank is
$$
\boxed{\displaystyle
\sum_{s=0}^k\binom ks
\sum_{f=0}^{\min(k-s,s+[C=\varnothing])}
\binom{k-s}f\binom{s+\min(s,f)}s .}
$$
For the real signature, replace the last binomial by
$$\sum_{j=0}^{h}\binom{s}j\binom{h}j,\qquad h=\min(s,f),$$
allocating each term to the positive or negative index according as $f+j$ is even or odd. Rank means the supremum over finite submatrices. Both indices are attained together, even restricting each shore to at most $4k+3$ sites (and at least one). We do not claim the smallest possible witness sizes.

| k | nonempty C: rank (+,−) | empty C: rank (+,−) |
|---:|---:|---:|
|0|1 (1,0)|1 (1,0)|
|1|2 (2,0)|3 (2,1)|
|2|8 (6,2)|10 (6,4)|
|3|29 (20,9)|38 (23,15)|
|4|128 (76,52)|156 (88,68)|
|5|547 (292,255)|672 (362,310)|
|6|2495 (1269,1226)|2981 (1569,1412)|

## 1. The seam expansion

Fix the set S of returns actually used, $|S|=s$. The path has $m=s+1$ successive stretches, each moving only forward between summands. Each stretch contains one possibly empty path in each of L,C,R. Index left slots by $I=\{*\}\cup S$, the return preceding the stretch, * for the initial one. Index right slots by the return following the stretch, * for the terminal one. A used order is exactly an m-cycle $\sigma$ on I: the left and right slot indices for each stretch are $u,\sigma(u)$. This includes the one-cycle convention for m=1.

Take inclusion-exclusion over the forbidden **forward** contacts at a set F of unused returns, $|F|=f$. Such a contact at i forces an empty middle slice and a left path ending at $p_i$ immediately followed by a right path starting at $q_i$. No two can lie in one stretch. For an injection $\alpha:F\to I$, the left feature $X_{S,F,\alpha}$ counts spanning covers by the m indexed path slots, forcing slot j to start at $p_j$ for $j\in S$, and slot $\alpha(i)$ to end at $p_i$ for $i\in F$. Empty slots may be used only if unmarked. The right feature is the same on the converse input, with injection $\beta=\sigma\alpha$.

Write $D_l(C)$ for the number of covers by l ordered paths allowing empty slots. Thus $D_0(C)=[C=\varnothing]$ and $D_l(C)>0$ for $l>0$ by existence of a Hamilton path in any nonempty tournament (insert vertices successively). The exact bilinear form on these features has independent blocks
$$
(-1)^f D_{m-f}(C)\ K_{m,f},\qquad
(K_{m,f})_{\alpha,\beta}=\#\{\text{m-cycles }\sigma:\sigma\alpha=\beta\}.
$$
Indeed every unforced middle slice is arbitrary and the remaining gaps between summands have automatic forward transport in the inclusion-exclusion baseline. The used ports cannot also participate in a forward contact. Cutting at used returns is unique. In particular a nonempty middle **does not** prohibit every empty slice. It only eliminates $f=m$.

## 2. Rank of the cycle block

Here are the character details to make the dimension loss explicit. On the permutation representation on injections, this is the sum of all full cycles. Let V be the $(m-1)$-dimensional sum-zero representation of the symmetric group. For $0\le j<m$ let $\chi_j$ be the character of $\bigwedge^j V$.

These characters are orthonormal. Indeed for the full permutation representation P a cycle of length l contributes $1-(-x)^l$ to $\det(1+xP)$. Therefore the generating function over m of the group averages of $\det(1+xP)\det(1+yP)$ is
$$
\exp\sum_{l\ge1}\frac{z^l}l(1-(-x)^l)(1-(-y)^l)
=\frac{(1+xz)(1+yz)}{(1-z)(1-xyz)}.
$$
This follows directly by grouping permutations by cycle counts (each count $a_l$ has divisor $l^{a_l}a_l!$). Subtract the m=0 term and divide by $(1+x)(1+y)$ to remove the constant summands, obtaining $z/((1-z)(1-xyz))$. Its coefficient of $z^m$ is $\sum_{j=0}^{m-1}(xy)^j$, as claimed.

Also $\sum_j(-1)^j\chi_j(\sigma)=\det(1-\sigma|V)$ is m on a full cycle and zero otherwise, by the cycle fixed spaces or the geometric sum on one cycle. By ordinary character orthogonality and Schur's lemma the only nonzero eigenvalues of the class sum come from those exterior powers. The scalar on the jth is $(-1)^j(m-1)!/\binom{m-1}j$.

Its multiplicity as a **representation** in the injection space is the dimension of invariants of the pointwise stabilizer $S_{m-f}$: an equivariant map from the permutation module is determined by the stabilizer-fixed image of one basis vector. For $f<m$ the restricted V is a trivial f-space plus the standard representation on the remaining $m-f$ letters. Only exterior degree zero of the latter has invariants by the same orthogonality computation. For $f=m$ the stabilizer is trivial. Thus the multiplicity is $\binom{\min(f,m-1)}j$. Multiplying by the exterior dimension and using Vandermonde proves the asserted rank and, with the inclusion-exclusion sign, the two indices of the feature form.

**First loss.** For $m\le3$ all blocks are invertible. At $s=3,f=2$ there are twelve injections and rank ten. This occurs first at k=5 for both middle conventions and removes twenty dimensions in total. The nullity is not a defect of the shore evaluations.

## 3. Actual tournaments detect every shore feature

It remains to prove that the formal features are linearly independent as functions on marked tournaments. This is needed for sharpness. We adapt the [linear-forest Walsh read](https://github.com/eliottcassidy2000/each-problem/commit/d1dae16c9b4f36089efd6facbbbf3796d628898c) to marked starts and ends. Keep even the features for $f=m$ for now.

Classify a feature by the **minimum slot count to test** t:
* if $s\ge1$ and * has no prescribed end, put $t=s$, using an empty *;
* otherwise put $t=s+1$ (including $s=0$, since the shore is nonempty).

Suppose a linear combination vanishes. Work in increasing t, earlier coefficients already zero. On an n-site shore extract the Walsh coefficient of a spanning forest of t disjoint nontrivial paths. Its degree is $n-t$. Later features cannot contribute since each actual nonempty path costs one slot. Current ones contribute only if the forest is exactly the unoriented edge set of the t nonempty paths: no additional path edge can fit.

**Orientations can be separated.** Fix arbitrary reference directions of the t paths, and normalize edge signs to those directions. The coefficient times $2^{n-t}$ sums the numbers of compatible slot assignments for each orientation with sign $(-1)^{\sum_{i\in J}l_i}$ where J lists reversed paths and $l_i$ counts path edges. Vary each path length parity independently by inserting an unmarked internal vertex or not. The assignment numbers are unchanged since endpoints stay fixed. These $2^t$ equations are the invertible binary character table. Thus the vanishing relation holds for the assignment counts on **each directed** test forest. This use of variable n avoids any fixed-parity restriction.

First test features at this t with $s=t-1$. Give exactly those s starts their prescribed marks and the remaining start a fresh unmarked vertex. Put only the prescribed F marks at their exact ends, using unmarked vertices at all other ends. All unused marks are internal. There is exactly one slot assignment for the target feature. No feature with $s=t$ can contribute since it would require all t starts marked. Among those with $s=t-1$ the start set is forced and any competing end prescription is a restriction of the target injection. Induction on f gives each coefficient zero, including the $s=0$ case.

Now test the $s=t$ features with * empty. Prescribe all t starts and repeat the same end-set induction; the $s=t-1$ coefficients just vanished. This proves independence. Every test needs at most $2t$ endpoints, k internal marks and t parity switches, hence at most $4k+3$ sites.

The finite matrix of shore evaluations therefore has full column rank. Choosing a nonsingular row minor and using those inputs and their converses gives a congruence to the feature form. This proves sharpness of both rank and inertia.

## 4. Checks

For k=3 direct feature elimination modulo 1,000,003 on shores up to order five already attains both full dimensions 29 and 38. As a separate check, the bilinear formula agreed with direct subset Hamilton DP on 90 seeded instances, 30 each at k=1,2,3, with middle order between zero and three. No finite check is needed for the general proof. The small numerical rank table is reproduced by

```python
from math import comb
for k in range(7):
    for empty in [0,1]:
        idx=[0,0]
        for s in range(k+1):
            for f in range(min(k-s,s+empty)+1):
                h=min(s,f)
                for j in range(h+1):
                    idx[(f+j)%2]+=comb(k,s)*comb(k-s,f)*comb(s,j)*comb(h,j)
        print(k,empty,sum(idx),idx)
```
