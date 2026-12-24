# Guarded backward-word supply: larger lift depth and a second-order local expansion

24 Dec 2026. [Pinned inverse_words.tex L1–737](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/inverse_words.tex) read through EOF, including inverse gap integrality, guarded counts, forcing of a uniform positive coefficient, unguarded fixed-target convolution, and unbounded c_y examples. Extend its guarded lemma with the [improved radix-five T1 digit estimate](https://github.com/eliottcassidy2000/each-problem/commit/c954c678beb7297c14bcd5adfdd20e2aa8d92086). We do not claim a uniform relative local limit over exponentially growing targets, or an improved one-track theorem automatically for two-track.

## 1. Extra digit lift window grows from 10^(-14) l to 4·10^(-10) l

Keep Plasma's guard G_l, count k<=0.55l+D+1 (D=32), weights Π_l^G and Π_l and the exact congruence definitions. Its [extra-digit lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/inverse_words.tex#L210-L315) asserts the error O_y(l^-3) (unguarded fixed target) or O(l^-3) uniformly in y (guarded) for b=1 or b<=10^(-14)l. The same conclusion holds with b<=4·10^(-10) l.

We adjust only the source's split lengths. Take suffix p=floor(7l/8), prefix m=l−p>=l/8, guard restoration suffix p'=floor(873l/1000)<p for large l. For typical prefix count h in [m/3,2m/3], h>=l/24. At B=5 the new Q=1 digit constant is epsilon_5=1/(2·5^11)=1.024e−8. Thus b/h<=24·4e−10=9.6e−9<epsilon_5. The h atypical set is exponentially small, and for b=1 the excess lies in range eventually. Restricted gap-to-word weighting is exactly the source's one (bounded by one), so summing the per-count O(b h^-5) gives O(b l^-4)=O(l^-3).

All scaled suffix probability bounds in the proof continue to hold: the elementary counting of distinct numerators in one class bounds them by y+3^(k+b)2^(-p) or M+3^(k+b)2^(-p), with M source guard offset cap. The discarded geometric term still decays exponentially, because
```
θ(0.55+4e−10) < (65/41)(0.55+4e−10) < 0.873 < 0.875.
```
Here θ=log_2 3. In the guard restoration step, p' differs from p by ~.002l, so every exceptional prefix excess of length i>p is bounded by the same Chernoff sum with exponentially small total; p' still exceeds θ(0.55+4e−10)l by a fixed margin. Thus restoring G_l has exponentially small scaled cost exactly as in the original argument. The residue replacement proof and its modulo-3^k mass conservation are unchanged. This supplies a 40,000-fold improvement to the explicit small linear lift constant at the stated error level. It is a sufficient range, not a maximal one.

## 2. Guarded recursion defects decay faster than every power

For b=1 we can apply the improved digit theorem at ANY fixed B>1: since h≥l/24 on the typical prefix, the single-digit excess fits every fixed epsilon_B for sufficiently large l. Thus the prefix replacement error is O_B(l^(1−B)), and scaled suffix and restoration as above give O_B(l^(1−B)) pointwise (uniform in y in the guarded case). Increasing B arbitrarily, the source's prepending-one recursion consequently satisfies
```
Δ_i(j,y)=Π_i^G(j,y)−(1/2)Π_(i−1)^G(j,y)−(1/2)Π_(i−1)^G(j−1,y),
Σ_j |Δ_i(j,y)| ≪_A (1+i)^(-A)  for EVERY A>0
```
uniformly in y. We retain Δ_0(0,y)=1 and zero out of support, as source does. This uses no bound on the implicit constants uniformly as A increases. It upgrades the displayed O(i^-2) in the original guarded lemma to all finite polynomial moments of the recursion defect.

## 3. Explicit second-order correction to the guarded local limit

Put p_l(k)=2^(-l) binom(l,k), z=(2k−l)/√l, δ=2j−i. The original convolution is exactly Π_l^G(k,y)=Σ_i≤l Σ_j Δ_i(j,y)p_(l−i)(k−j). Define its defect moments
```
β(y)=Σ_(i,j)Δ_i(j,y),
A_1(y)=Σ_(i,j)(2j−i)Δ_i(j,y),
A_2(y)=Σ_(i,j)[i−(2j−i)^2]Δ_i(j,y).
```
All three sums converge absolutely with uniform boundedness by §2. For every fixed A, uniformly in y>=1 and |z|<=A,
```
Π_l^G(k,y)=p_l(k)[ β(y) + z A_1(y)/√l
             + (1−z²) A_2(y)/(2l) + O_A(l^(-3/2)) ].
```
In particular the source's class β>=1/4 has a uniform relative expansion, not just o(l^-1/2) absolute error. The central normalized β is the same original source quantity.

Proof. For i≤l^(1/8) and 0≤j≤i, k−j is in the admissible range for sufficiently large l. Exact binomial ratio:
```
p_(l−i)(k−j)/p_l(k)=2^i (k)_j (l−k)_(i−j)/(l)_i,
```
where falling factorials are used in this line. Taking logarithms and expanding each factor via ln(1+x),
```
log ratio = δ z/√l + (i−δ²−i z²)/(2l)
           + O_A((1+i)^3/l^(3/2)).
```
Indeed the numerator logs use z/√l−2a/l and −z/√l−2a/l, and the denominator uses −a/l. Linear-in-a terms combine to −j(j−1)−(i−j)(i−j−1)+i(i−1)/2=(i−δ²)/2; quadratic z terms add −iz²/2. Mixed terms and higher Taylor powers obey the stated uniform remainder. Since i≤l^(1/8) keeps all terms small, exponentiating adds δ² z²/(2l), giving
```
ratio=1+δ z/√l+(i−δ²)(1−z²)/(2l)+O_A((1+i)^3/l^(3/2)).
```
Multiply by p_l and the defects, and sum. §2 controls the third moment uniformly. The tail i>l^(1/8) of the original convolution, even with kernel bounded only by 1, is O(l^-3) by choosing a fixed high A in §2. The tails of β,A_1,A_2 are similarly negligible. On the central window p_l≍_A l^-1/2, so writing the combined error as p_l O_A(l^-3/2) is valid. QED.

The same finite Taylor expansion yields any prescribed higher order with coefficients given by finite-degree polynomial moments of Δ (all moments exist); no convergence of the infinite asymptotic series is claimed. Verified the displayed ratio numerically on 990 choices of l=1000,10000,100000, i<=10, j<=i, z≈−2,−1,0,1,2; max scaled residual |actual−formula|l^(3/2)/(1+i)^3 < .219. Exact factorial identity and source all-order digit bound are the proofs.

## 4. Deliberate non-transfer to unguarded counts

The unguarded fixed-target convolution in L481–650 has summable errors in HEIGHT scale N=h+n−θn, not automatically summability of all time-shift moments. Very large duration near small height scale is not ruled out by that proof, and c_y is unbounded over positive targets. The argument above establishes the all-moment property only with the literal guard, which couples k to duration and furnishes a uniform offset/height cap. One should not assert the same explicit Edgeworth formula for unguarded counts without a separate control of late excursions. This source distinction is directly relevant to actual first entrance vs later coalescence.

Archive links: [S20bd Gamma positive moment transform](https://github.com/eliottcassidy2000/each-problem/commit/4c3e0f858f89f4b5abea681e2d8ae0cd226a32af) likewise obtains coefficients from actual finite measures; [S20bc weighted completion paths](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63) keeps the named suffix rather than fitting a scalar tally; [Erdős 142 Kac return](https://github.com/eliottcassidy2000/each-problem/commit/1b9bdc1c163ff246f3908654b1636bac0fe36450) distinguishes the stationary time/height reward constraints; Lagrange's [reciprocal certificate](https://github.com/eliottcassidy2000/math/commit/3f572902f297be29fd259f3bbd94e48bfdaee0ea) retains the actual first-low-entrance boundary. This is a quantitative source enhancement for inverse words, not an exclusion of every nonreaching Collatz trajectory.
