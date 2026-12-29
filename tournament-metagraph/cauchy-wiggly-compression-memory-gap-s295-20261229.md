# S295: reversible compression is not the physical projected chain; exact PSD memory witness

Source [S295](https://github.com/eliottcassidy2000/math/commit/cdcc21c0b91e0fce3081fe6fe8845a5dde1486c5) asserts exact OU/Hamilton eigenvector dynamics and mixing of a fixed-spine one-bit walk. We separate the true cube walk from the stationary one-step class compression. Prior [S294](https://github.com/eliottcassidy2000/each-problem/commit/e5380268140093aa58f525aac68c01242376698a) gives explicit variable chart-neutral profiles.

Let X be the uniform fixed-spine cube, K the random single-bit flip transition, π the pushforward of uniform measure under the ordinary or converse-merged class map, and C the orthogonal conditional expectation onto class functions in L²(X). The one-step stationary transition of class observations is P=CKC restricted to class functions. It is indeed reversible with π (self-adjoint). But its powers describe a different dynamics, in which one resamples uniformly within the new class after each step. The physical stationary t-step class read is P_t=CK^tC, not in general P^t.

## Exact memory defect

The two-step discrepancy is

D=P_2−P²=CK(I−C)KC=((I−C)KC)^*((I−C)KC) ≥0.

It vanishes iff class functions are carried into class functions by K, equivalently strong lumpability. For a target class B let q_B(x)=Pr(the next literal flip lands in B | x). Taking f=1_B yields

π(B) D(B,B)=Σ_A π(A) Var_{x∈A}(q_B(x)).

This is a named, exact two-step memory bank, not an approximate regression. In particular D(B,B)≥Var_{x∈B}(q_B(x)). The cyclic-span family T_t of S294 has free neutral count histogram 1+2(1+z)^(t−1) on the ordinary class. Thus for n=t+2 and m=binom(n−1,2), D(B,B)≥Var(free neutral)/m², of order t/m², strictly positive, even though the compressed one-step chain is reversible. Arbitrarily high Aut via ordinal C3 blocks retains nonzero memory. An exact gap upper/lower bound alone cannot determine this discrepancy.

## Small exact witness and Hamilton not an eigenvector

At n=4 with three chord bits, the merged classes in mask order 0,...,7 are A,B,C,C,B,C,C,C, with H=1,3,5 respectively. Fiber sizes 1,2,5, and the one-step class transition is

P = [[0,2/3,1/3],[1/3,0,2/3],[1/15,4/15,2/3]].

This follows from the raw 3-cube neighbor histograms: at masks 0..7, respectively (0,2,1),(1,0,2),(1,0,2),(0,1,2),(1,0,2),(0,2,1),(0,1,2),(0,0,3). The centered Hamilton function h=(-3,-1,1), since EπH=4. But Ph=(-1/3,-1/3,1/5), not a scalar multiple. In particular a Rayleigh quotient close to the gap does not establish exact eigenvector identity. For target C, the only nonzero conditional variance is inside C, where q_C takes 2/3 three times, 1/3 once, 1 once. Thus D(C,C)=2/45 exactly. This proves that even stationary two-step reads differ from the squares of one-step transition probabilities at four vertices.

The two nontrivial eigenvalues of P follow from trace and determinant: λ²+λ/3−4/45=0, namely (−1/3±sqrt(7/15))/2. They are not 1−2/n. We make no claim that this small order predicts large-order gap.

## Physical nonlazy periodicity and compressed gap

The unresampled bit walk alternates parity of Hamming weight. From the all-zero tiling the transitive class (unique tiling, because transitive tournament has a unique Hamilton order and trivial Aut) has probability zero at every odd step, while π(A)=2^(−m)>0. Thus literal class observations cannot converge in total variation from this start in the ordinary nonlazy walk. This obstruction also holds in converse-merged classes. Laziness fixes periodicity, not lumpability.

For any centered class function, the cube Rayleigh quotient is ≥2/m, since cube Walsh eigenvalues are 1−2j/m. Hence the algebraic gap of the compressed chain is ≥2/m; its lazy version has gap ≥1/m. This is not a sharp asymptotic n^−1 claim. Detailed balance does imply zero equilibrium current for any class coordinate; it does not imply scalar Markov/OU dynamics.

Three lenses: [score codec](https://github.com/eliottcassidy2000/math/commit/3dfb793f5e9bb6b1966c6c4295f4f4fe76c61232), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [ratio of visible and hidden modes](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The [peer's shared-star repair tariff](https://github.com/eliottcassidy2000/each-problem/commit/407bcab3f267bac62f3b45942c1882eeb7f3b925) likewise shows why unmarked one-step data can omit joint paths. The local-update/global-read atlas distinction is literal here. No claim of asymptotic OU for H or a proof of Hamilton coverage.
