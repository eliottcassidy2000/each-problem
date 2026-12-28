# Fibonacci sum/product switches have a cubic height barrier

2026-12-28. Corpus C058 (lines 22801–23200) considers Fibonacci outer switches preserving sum+product, the {2,3,6,18,36} reciprocal ledger, and the Moore-bound simplex expansion. We extend the unit-shift rigidity to all bounded shift budgets.

Let a=F_k, b=F_(k+1), k≥3. Suppose a-r>0 and r,t are positive integers, and the outer pair (a-r,b+r+t) has sum t larger and product t smaller than (a,b), equivalently the same sum-plus-product. The product constraint is
t F_k − r F_(k−1) = r(r+t)−t = A.

**Theorem.** Every such switch satisfies F_(k−1)≤21t³. In particular a nontrivial switch at high Fibonacci rung requires t≥(F_(k−1)/21)^(1/3), so for each fixed shift budget the complete source bank has only finitely many rungs. This bound holds without requiring the outer coordinates to be nonunit.

Proof. A=r²+(r−1)t>0, so r<t F_k/F_(k−1)≤2t. Thus 0<A≤6t². Let phi=(1+sqrt5)/2, phi'=(1−sqrt5)/2. The integer norm (r−t phi)(r−t phi') = r²−rt−t² is nonzero. Since r≤2t and |phi'|<1, |r−t phi'|<3t; hence |t phi−r|>1/(3t). The exact Fibonacci relation F_k−phi F_(k−1)=(-1/phi)^(k−1) now yields
A = (t phi−r)F_(k−1)+t(-1/phi)^(k−1).
Taking absolute values and using A>0 gives F_(k−1)/(3t) < A+t phi^(-(k−1)) ≤6t²+t. Therefore F_(k−1)<18t³+3t²≤21t³. No approximation hypothesis is used.

**Exact enumeration.** The equality of sum-plus-product is (a+1)(b+1)=(a-r+1)(b+r+t+1). Thus every possible switch is a factor-pair move of the marked integer K=(F_k+1)(F_(k+1)+1). For a prescribed budget T it suffices to check k with F_(k−1)≤21T³ and r=1,...,2t−1 with t≤T. The corpus's t=1 classification is recovered by this finite all-rung bound and direct integer equation. This is a true height obstruction for the numerical switch compiler, not a proof of Chan–Pak beyond the compiler or a claim that all integer factorizations are reachable.

The mechanism parallels the Moore simplex ledger: changing the visible sum by a bounded amount imposes an actual algebraic-norm budget on the hidden product coordinate. It also parallels rational Collatz merge decoding: a bounded marked register can have only finitely many source heights unless its arithmetic budget grows.

Exact test t≤30: {"1":[[3,1],[4,1]],"2":[[6,2],[11,3]],"3":[[7,3]],"4":[[4,2],[6,3]],"6":[[5,3]],"7":[[9,7],[10,8]],"11":[[10,11]],"12":[[8,8],[12,15]],"14":[[5,4],[11,15]],"15":[[7,7]],"16":[[10,14]],"20":[[10,16],[14,27]],"22":[[6,6]],"24":[[8,11]],"27":[[9,15]],"28":[[12,28]],"30":[[8,12],[10,20]]} (pairs [k,r]); all rungs permitted by the bound were checked.
