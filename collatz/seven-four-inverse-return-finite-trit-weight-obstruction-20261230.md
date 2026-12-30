# First-7/4-return inverse transport: finite trit weights cannot make a strict pointwise contraction

This is a scoped obstruction and a guide to the missing physical boundary payment, not a disproof of Collatz. It combines [Principia v2 DischargeRay/debt_source](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d), the [archived 7/4 forward debt](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md), and Ramanujan's scalar inverse-return mass conservation. The 7/4 cutoff is the accelerated odd count m with D_m=7m−4K_m. A strict-first-return word has D_i>0 before m and D_m≤0. Every word gives a finite affine map y=g_w x+c_w, g_w=3^m/2^{K_m}, c_w>0. Its unique inverse is integral over a single 3-adic residue class of y modulo 3^m. The same class yields actual positive odd predecessors for sufficiently large *odd* positive integer targets y.

## 1. Exact conservation for arbitrary trit functions

For a nonnegative integrable function f on Z_3 define
[
 (Lf)(y)=\sum_{w:\text{first return},\ y\in C_w}g_w f((y-c_w)/g_w).
]
Here C_w=c_w+3^m Z_3; c_w is 3-adically integral and 2 is a unit. A change of variables y=g_w x+c_w multiplies normalized Haar measure by 3^{-m}. Consequently
[
 \int Lf\,d\mu=\sum_w2^{-K_m}\int f\,d\mu=\int f\,d\mu.
]
The last sum is 1 because Haar-uniform odd dyadic starts have independent geometric valuations, the mean debt increment 7−4E[k]=−1, and first return is almost surely finite. Tonelli justifies the countably infinite sum; no interchange with a single positive orbit is asserted.

No positive integrable finite-type weight—or any positive integrable measurable weight—can have Lf≤r f a.e. for r<1. More strongly, if f>0 everywhere and is constant on classes modulo 3^h, then Lf=0 on 3Z_3 (every nonempty inverse endpoint must be a unit). Conservation forces a strict expansion someplace on the unit shore. If a global bound Lf≤(1+ε)f on units holds, necessarily
[
 \epsilon\ge\frac{\int_{3\mathbb Z_3}f}{\int_{\mathbb Z_3^*}f}.
]
For a finite-level strictly positive f this is at least min(f)/(2max(f)). By monotone convergence some finite subbank has a strict expansion at a target y_0; since f is locally constant and all inverse conditions are finite congruences, the very same finite bank expands on an entire unit cylinder y≡y_0 mod 3^L.

This observation strengthens the scalar integral-one obstruction: putting different positive prices on finitely many trit types does not remove the problem.

## 2. Actual reciprocal-price expansion in every hypothetical escaping basin

Use the debt d(y) and price p(y)=1/d(y) of Principia's DischargeRay, with d≥1 on escaping odd starts and
[
 g_w d(x)=d(y)+c_w,
\qquad \frac{p(x)}{p(y)}=\frac{g_w}{1+c_w/d(y)}.
]
In every hypothetical escaping basin, there are odd units y in every prescribed unit residue class r mod 3^L (and with d(y) and y simultaneously arbitrarily large). Indeed take any escaping odd unit v (one accelerated step from an escaping odd integer always gives a unit). The integer 2 generates units modulo 3^{L+1}; choose arbitrarily large k in the class satisfying 2^k v≡3r+1 mod 3^{L+1}. Then y=(2^k v−1)/3 is an odd positive exact k-predecessor of v, y≡r mod 3^L, and d(y)=(2^k d(v)+1)/3→∞. The generators fact follows from 2 of order 6 mod9 and LTE, giving order 2·3^L mod3^{L+1}.

Thus choose y in the strict-expansion cylinder of section 1, high enough for every inverse predecessor to be positive and for every finite correction c_w/d(y) to be arbitrarily small. Every inverse predecessor is also escaping and belongs to the same basin. Distinct first-return words give distinct predecessors because their deterministic first-return records are unique. They are larger than y for sufficiently large y since g_w<1; and all can be made to lie in the physical height-dependent cutoff return bank m≤floor(4(log_2 x−1)/7), because the word bank is finite and each predecessor tends to infinity with y. Therefore the *actual* sum of f(x)p(x) over these finitely many first-return predecessors exceeds f(y)p(y). This disproves the proposed pointwise contracting transfer law within any hypothetical escaping basin, conditional only on that basin's existence. It does not disprove possible nonlinear, nonlocal, paired, or height-and-debt-dependent transport.

## 3. A very small explicit scalar witness

In fact for f=1 it suffices to retain six predecessors of any escaping odd unit y≡1 mod3 with y≥64 and d(y)≥16.

Five first-return words are one-step exponents k=2,4,6,8,10. Their gains sum to 1−4^{−5}. Their additive corrections are c=2^{-k}. Since (1+u)^{-1}≥1−u, their price relative to p(y) is at least
[
 1-4^{-5}-\frac1{d(y)}\sum_{k=2,4,6,8,10}3\cdot4^{-k}
 \ge1-4^{-5}-\frac1{5d(y)}.
]
The sixth word is (1,k), where k∈{3,4,5,6,7,8} is the unique choice with 2^{k+1}y≡5 mod9. The source x=(2^{k+1}y−5)/9 is positive odd; the intermediate (2^k y−1)/3 is also positive odd. These formulas verify the exact exponents. The debt is 3 after the first step and ≤−2 after the second, so m=2 is its first return. Its gain is 9/2^{k+1}≥9/512, its affine correction 5/2^{k+1}≤5/16. Hence its relative actual price is at least (9/512)/(1+5/(16d(y))).

The total is at least
[
 1-\frac1{1024}-\frac1{80}+\frac{9/512}{1+5/256}
 = 1.0037648168\ldots>1.
]
This is a rational inequality, not a floating-point assumption. All six sources are distinct, >y, and their m=1,2 first returns are well within the physical cutoff at their heights.

## Scope and next question

The cutoff first-return tree has a finite harmonic exception bank and its later births are cheaply priced. But a repeated local positive transfer must account for the inherited least seed through an actual signed/paired cancellation or a source-dependent resource; strict inverse contraction on finitely many trit price types is mathematically impossible. The explicit six-predecessor bank is a concrete regression test for such a proposed proof. It also answers the request to control normalized debt at a terminal: a simple local scalar tariff does not suffice; the required global subquadratic upper mass is still open.

Historical lenses: [exact return-clock mixture and first lost mark](https://github.com/eliottcassidy2000/abstract-structures/commit/b03690aeb731e46e7bcc48dcdcaa661f44fa8f6d), [eight ternary rows for the Collatz cutoff](https://github.com/eliottcassidy2000/abstract-structures/commit/5f4f5c3f944298750f7b8a61b2be4ce25e56947c), and [exact four/five-way inverse-fibre budgets](https://github.com/eliottcassidy2000/abstract-structures/commit/be4155fecf88d9df909ddd03e38f71c12fe6ee40). These motivate keeping the literal return clock and source type rather than replacing them by aggregate count.

Sources: Principia contributors, pinned [Dec 30 dataset revision](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d); the original Discharge lower bound and official open steps are unchanged.
