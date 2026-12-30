# Transfer 1489: first-last Zeckendorf pairing has a literal seven-clock when orientation is forgotten

Source [Oracle May 9 S1](https://github.com/eliottcassidy2000/math/commit/3f7707885374c5317349ee27045e3970c3856dee) distinguishes adjacent binary pairs (three states) and first-last pairs (long-range four states). The latter statement needs a central boundary exception for an even word. A different ternary projection is available, and its spectrum differs from the adjacent-pair golden-square spectrum. The prior [grid-mirror quotient](https://github.com/eliottcassidy2000/each-problem/commit/f215a84ab58c64f6f733c62fc057e6d823abc991) concerns the two-dimensional *physical grid mirror*, not this one-dimensional first-last pairing.

For a binary Zeckendorf word b_1...b_m with no 11, put k=floor(m/2), p_i=b_i+b_(m+1-i) in {0,1,2}; retain the single middle bit if m is odd. This forgets which side of a mirror pair contains a lone 1.

**Image and full fiber law.** A ternary pair-sum word p_1...p_k is realizable iff every 2 is adjacent only to 0 (within the word), and when m=2k the final digit is not 2. For odd m, the retained middle bit can be 1 iff the innermost pair is 0 (k=0 handled separately), otherwise it must be 0. The fiber size of any such marked word is exactly 2^r, r=number of maximal runs of 1. In particular maximum ambiguity is 2^ceil(k/2).

Proof: digit 2 means both mirror bits are 1, so its neighboring pairs must be 00. Along consecutive 1's the lone ones must alternate sides, since adjacency on either rail is prohibited. Each maximal run has exactly two starting choices, independent from other runs separated by 0. At the center, the final pair of an even word comprises adjacent physical bits, while for odd length a middle 1 forces both its neighbors zero. Conversely alternate each run independently to construct every preimage. Alternating 1,0 maximizes run count and obeys all center guards (take middle 0).

## Exact weighted quotient and a seven-fold spectral clock

Let Z_k(y) weight each distinct folded word by y^r. For k>=1, use initial row (1,y,1), transition
[
 M_y=\begin{pmatrix}1&y&1\\1&1&0\\1&0&0\end{pmatrix}.
]
For m=2k, terminal column (1,1,0)^t; for m=2k+1, terminal (2,1,1)^t because both middle-bit possibilities are included at final 0. Thus Z=(1,y,1)M_y^(k-1)terminal. At y=2 it is exactly F_(m+2), counting the original physical binary words; y=1 counts distinct folded records. The characteristic polynomial is
[
 p_y(\lambda)=\lambda^3-2\lambda^2-y\lambda+1 .
]
At y=2 it factors as (lambda+1)(lambda²-3lambda+1), so the Perron root is phi². At y=1 the roots are exactly 1+2cos(2jπ/7), j=1,2,3, since 2cos(2jπ/7) obeys t³+t²-2t-1=0. In particular the quotient grows at lambda_1=1+2cos(2π/7)=2.2469796..., a real cyclotomic **degree-three** root instead of the golden quadratic. This is a literal change produced by forgetting the side, not a numerical resemblance to seven.

For uniform distinct projected records the logarithmic count loss relative to original binary words is k log_2(phi²/lambda_1)+O(1). The uniform physical-word distribution weights the folded fiber by 2^r. Its conditional entropy is E[r] bits: every member of a fiber is equiprobable. From Perron-Frobenius near y=2, differentiating log Z gives
[
 \lim_{k\to\infty} E[r]/k
 =2\lambda'(2)/\lambda(2)
 =2/(3\lambda(2)^2-4\lambda(2)-2)
 =2/(5\phi).
]
This is different from the logarithmic ratio of set sizes. The derivative follows by differentiating the cubic characteristic equation; the simple dominant root and positive boundary weights ensure uniform differentiable asymptotics in a neighborhood of y=2. Both center parities have the same rate.

Replay: enumerate all admissible words of lengths 1..16, compute the marked pair-sum record and center, and compare its fiber to 2^r. All 2,062 distinct marked fibers pass. At length 8 the 55 physical words have 25 folded records, maximum fiber 4; length16 has 2584 physical words, 636 records, maximum fiber16. For length7 the 34 physical words have 20 records because the central bit is explicit. No isomorphism-invariant tournament quotient claimed.

Atlas [cross-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md) says preserve the side that matters before merging. Three lenses: [primitive necklace Euler factors](https://github.com/eliottcassidy2000/math/commit/513eb4081e625c5a3323c46968ec3763c52046ae), [tile diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). The peer's [quarter-fold H-pair](https://github.com/eliottcassidy2000/each-problem/commit/714ff805f50ecb33171a1f4f64fd2eabae27df91) also shows that an orientation-forgetting map need not preserve Hamilton values; here we price the lost named side in the word language, not the actual H statistic. This is a distinct ternary transition from the source's adjacent-pair transfer.
