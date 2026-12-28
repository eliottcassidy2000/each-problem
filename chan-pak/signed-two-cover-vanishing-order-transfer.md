# Signed two-cover polynomial: exact cancellation and vanishing-order witness

The archival S6 [off-diagonal transfer sum](https://github.com/eliottcassidy2000/math/commit/530404982e62dff84566efeaf7a3a1ba4cbb2ba1) was supported by finite tests. It follows all-order from the odd-cycle formula. Define H(empty)=1 and
B_T(t)=sum_{S subset V} t^|S| H(T[S])H(T[V-S]).
Let P range over partitions of V into vertex-disjoint directed odd cycles (each with its specified cyclic ordering) and leftover singletons. For block lengths l_i and k(P) nontrivial cycles, the exact identity is
B_T(t)=sum_P 2^k(P) prod_i(1+t^l_i).

Proof. Apply the known odd-cycle packing identity H(U)=sum_{P on U}2^k(P) separately to the two induced subtournaments. Combining the objects gives a single packing and a binary assignment of each entire block to the first or second shore. The weight for a first-shore block of length l is t^l; every block allocation is unique. This derives the identity using only the archived OCF, not a new proof of OCF.

At t=-1 every block factor vanishes. Thus B_T(-1)=0 for every nonempty tournament. The off-diagonal sum of the S6 transfer matrix is exactly sum_{nonempty proper S}(-1)^(|S|-1)H(S)H(S^c), by choosing the last vertex a of the first path and first vertex b of the second. Removing the two trivial terms of B_T(-1) gives
sum_{a!=b} M[a,b]=(1+(-1)^n)H(T),
closing the archived sum identity without needing pointwise transfer symmetry.

More strongly the order of vanishing of B_T at -1 is exactly
r_min=min_P #blocks(P).
Indeed each odd-length factor (1+t^l)/(1+t) evaluates to positive l at -1, and every weight is positive. The leading coefficient in powers of t+1 is the positive sum over minimizing packings of 2^k(P) prod_i l_i. No cancellation can obscure the minimum. All orders are exact: higher derivatives can be read from the same factorization, but need not be nonnegative.

For odd n>=3, B'_T(-1)=2n c_n(T), where c_n counts directed Hamilton cycles, since only one-block packings survive. For even n, B'_T(-1)=0, and the coefficient of (t+1)^2 counts the two-block odd-cycle/singleton covers weighted by their two lengths and 2 per nontrivial cycle. Thus H(T) and the signed two-cover jet generally separate. For Euler's same-order strong five-site pair [mask rows 10,16,3,6,13] and [24,17,3,6,12] (bit j of row i marks arc i->j), both have H=15, while direct permutation replay gives c5=3 and2, so their first derivatives are 30 and20. This directly links Euler's [modular-interface obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798496915602009) to a signed cover observable.

An arbitrary multi-shore generalization is exact: sum over ordered partitions into q (possibly empty) shores of prod_a t_a^|S_a| H(S_a) equals sum_P 2^k prod_i (sum_a t_a^l_i). For even q with q/2 weights +1 and q/2 weights -1 every nonempty odd block vanishes; shifting all negative weights together gives the same minimum-block order with positive leading coefficients. This is an exact parity-cancellation operator, not a global Chan–Pak proof.