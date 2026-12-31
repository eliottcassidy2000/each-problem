# S326 transfer: exact score-side entropy and rank-only leakage constant

Source [S326](https://github.com/eliottcassidy2000/math/commit/e5a4bedd151df8791964c688327641680d8e4fc9), actual code and output. It enumerates uniform LABELLED tournaments, fixed-index deletion, canonicalizes the child only, and reports H(residual|child class, deleted score). Its n=5 "3.66 bits" is conditional cost, omitting all score costs and last edge. The cross-level previous-residual dictionary is never populated in the measured routine; the claimed extra 10–20% savings is not measured. The later complete encoding also omits the final two-vertex orientation and hence cannot be assumed lossless. An adaptive deletion mark is not reconstructible for free on the labelled input unless the decoder has sufficient inverse-choice information.

## Exact chain entropy

For a fixed order and uniform labelled tournament, the residual rows R_l, l=n-1,...,1, are independent uniform binary words of lengths l; the child tournament and every previous peeled row use disjoint edge bits. Conditional on row weight W_l, the row is uniform among binom(l,W_l) words, so
H(R_l|W_l,child,previous)=E log2 binom(l,W_l)=l-H(Bin(l,1/2)).
H(W_l|child,previous)=H(Bin(l,1/2)).
The sum of ideal transmitted weights plus conditional ranks is exactly binom(n,2), including the final edge. The conditional rank part alone is M-(1/2)log2((n-1)!)-(n-1)/2 log2(pi e/2)+O(log n), using the standard binomial entropy expansion from Stirling with O(1/l) remainder. Thus even the *conditional* apparent compression ratio tends to 1, not 2. When only an unmarked class is needed, uniform-labelled sampling gives class entropy M-log2(n!)+E log2|Aut(T)|, not exactly M-log2(n!) and not log2(A000568(n)) unless the prior is uniform on classes. The fixed-label chain's final state does not magically provide this quotient.

## New result: the within-weight rank leaks only a constant number of bits of its own weight

Choose any fixed bijective lex rank I_l in 0,...,binom(l,w)-1 at each weight w, but transmit the rank as an integer without providing w. Then for every rank r, the conditional weight W|I=r is UNIFORM over the a_l(r)=#{w:binom(l,w)>r} admissible weights: each pair (w,r) corresponds to exactly one of the 2^l words. Thus the remaining weight entropy is exactly
H(W|I)=2^-l sum_r a_l(r) log2 a_l(r).
This is the sharp missing register when the rank has already been communicated (distinct from the usual conditional rank cost above). In fact
H(W|I)= (1/2)log2 l + (2-gamma_E-ln2)/(2 ln2) + o(1),
I(W;I) -> (ln pi -1+gamma_E)/(2 ln2) =~0.52077 bits,
where gamma_E is Euler's constant. The rank does NOT reveal most of the score register.

Proof in nats. B_l=binom(l,floor(l/2)). Add an independent uniform [0,1) jitter V and set U=(I+V)/B_l. Since I=floor(B_l U), conditioning on U gives the same weight law as conditioning on I. The density is exactly f_l(u)=B_l a_l(floor(B_l u))/2^l on (0,1). For fixed 0<u<1, the local central binomial asymptotic uniformly for bounded z=(2w-l)/sqrt(l) is binom(l,w)/B_l -> exp(-z²/2). Thus a_l(floor(B_l u))/sqrt(l) -> sqrt(2 log(1/u)): the z-grid has spacing 2/sqrt(l). The bound holds also when u lies near the threshold for a given w, since changing w by one changes the scaled count by O(l^-1/2). No far-away weights enter: the product of successive ratios on either side of the mode is <= exp(-c d²/l) at distance d from the central mode (use ln(1-x)<=-x on binomial ratios; odd l merely adds one central mode). Consequently a_l(floor(B_l u))/sqrt(l)<=C sqrt(1+ln(1/u)) uniformly in l and 0<u<1: the condition binom(l,w)>floor(B_l u) implies binom(l,w)>B_l u. Stirling gives B_l sqrt(l)/2^l -> sqrt(2/pi).

Put x_l=a_l(floor(B_l u))/sqrt(l), then
H(W|I)-(1/2)ln l = integral_0^1 f_l(u) ln x_l(u) du.
The integrand is bounded in absolute value by C[1+sqrt(1+ln(1/u)) ln(2+ln(1/u))], integrable, because f_l is a bounded multiple of x_l and x ln x is bounded near zero. Dominated convergence proves that the limiting U-density is 2/sqrt(pi) sqrt(ln(1/u)) and the limiting entropy correction is one half the expectation of ln(2 Z), where Z=-ln U ~ Gamma(3/2,1). The digamma identity psi(3/2)=2-gamma_E-2ln2 gives the stated constant. Subtract the binomial entropy asymptotic H(W)=(1/2)ln(pi e l/2)+o(1). This proves the exact rank-only leakage limit without assuming conditional independence of W and its rank. Rank order within each weight class does not matter.

For the numerical checks below, sweep the distinct binomial capacities C(l,w), using that a_l is constant on blocks between successive capacities; compute each block's probability exactly in the integer formula, or normalize by B_l to avoid overflow at large l. Values below are numerical evaluations in bits, not used in the proof:
2: I=0.311278124, H(W|I)=1.188721876
3: I=0.311278124, H(W|I)=1.500000000
4: I=0.413495126, H(W|I)=1.617143936
5: I=0.401011942, H(W|I)=1.797180469
10: I=0.478613983, H(W|I)=2.227814980
20: I=0.499027624, H(W|I)=2.708695033
50: I=0.511754060, H(W|I)=3.357219473
100: I=0.516177127, H(W|I)=3.852834282
200: I=0.518444247, H(W|I)=4.350576397
500: I=0.519830794, H(W|I)=5.010156450
1000: I=0.520299425, H(W|I)=5.509688182

Because the rows are independent, the conditional entropy of the ENTIRE omitted weight sequence given its within-weight rank sequence is (1/2)log2((n-1)!)+(n-1)(2-gamma_E-ln2)/(2ln2)+o(n). Thus even transmitting these ranks without their bit lengths leaves a Theta(n log n) missing score register. Providing extra metadata (e.g. original encoded rank widths) changes the observed random variable and must be charged, not implicitly supplied. This strengthens the earlier [empirical type-register obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d6deade0ea72db1d10534c045677969dda1b5ed1) by an exact asymptotic information-loss constant in the specific recursive codec.

Three archive lenses: [Huffman shift KL](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c), [central factorial layers](https://github.com/eliottcassidy2000/math/commit/78f6558a2e28f92713d2bdb1ead76adbadcebcea), [score-conditioned residual symmetry](https://github.com/eliottcassidy2000/each-problem/commit/929ff9d1a1f80fd8fabf48ac9e44ddf2efba7e1a). Compare the exact [Catalan endpoint predictor](https://github.com/eliottcassidy2000/each-problem/commit/8b1d555d9897f1326e439bf250e411ff4ba3adba): a count of predictor states is not an entropy measure on full orientations.
