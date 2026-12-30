# Transfer 1483: the interval tournament's maximum packing cannot become dominant

Source: [Opus S2](https://github.com/eliottcassidy2000/math/commit/dcbcb226eb776a330e5aea26d396e182cadc6bf8), the alpha crossover script's explicit prediction “At large n, the maximum packing (k=floor(n/3)) will eventually dominate”. The finite crossover table does not imply this. In fact the prediction is false with an exponentially strong deterministic bound.

Let I_n be the interval circulant on odd n (steps 1,...,(n-1)/2), alpha_k its number of unordered packs of k vertex-disjoint directed odd cycles of lengths >=3, H its Hamilton path count. Use the archived odd-cycle identity H=sum 2^k alpha_k (alpha_0=1). Then for every fixed C>log 4, the weighted fraction of packs with k>=C n/log n is exp(-Omega(n)). Hence every mode of 2^k alpha_k satisfies k <= (log 4+o(1)) n/log n in the limsup sense.

Proof, elementary lower bound: split the cyclic order into four contiguous blocks of balanced sizes, the first r=n mod 4 having size floor(n/4)+1. All arcs between successive blocks (including block 3 to block 0) are forward, since each successive union has size at most (n+1)/2, hence maximal clockwise difference <=(n-1)/2. Read the block pattern 0,1,2,3 repeatedly floor(n/4) times, followed by 0,...,r-1. Fill each block's occurrences by any permutation of its vertices. This builds at least product b_i! Hamilton paths, and product b_i! >= n!/4^n by the multinomial theorem. (The n=1,3 trivial cases do not matter.) This bound requires no extremal conjecture.

Upper bound: forget the tournament directions and permit all length-j directed permutations on a j-site support. The exponential generating function for unrestricted unordered packs with k components and unused sites is
[
 \sum_{n\ge0} \frac{u_{n,k}}{n!}z^n
 =\frac{e^z}{k!}\left(\sum_{j\ge3,\ j\text{ odd}}\frac{z^j}{j}\right)^k .
]
All coefficients are nonnegative and alpha_k<=u_{n,k}. Take z=1-1/n, n>=2. Then z^{-n}<=4, e^z<=e, and the odd sum is <=sum over j>=1 z^j/j=log n. Thus
[
 \frac{2^k\alpha_k}{H}\le 4e\,4^n\frac{(2\log n)^k}{k!}.
]
If K>=4log n, the sum over k>=K is at most twice its first term. Using K! >= (K/e)^K,
[
 \Pr_H(k\ge K)\le 8e\,4^n(2e\log n/K)^K.
]
For K=ceil(Cn/log n), the log of the last bound is n(log4-C+o(1)). Thus for C>log4 it is exponentially small, and in particular <1/(floor(n/3)+1) for large n. Since some weight is at least that fraction, no mode at or above K. Taking K=floor(n/3) also gives directly a superexponentially small upper bound, of form exp(-(n/3)log n+O(n log log n)). These are deterministic interval statements, not annealed random-tournament approximations. They do not show the modal k diverges or locate the finite k=2->3 crossover.

Exact source correction: the archived first ratio alpha_1/(2 alpha_2) crosses **1**, not 1/2 as one of its printed interpolation loops assumes. The reported odd-order crossing n=9 to 11 nevertheless agrees with the exact data: 837/708>1 and 18397/22220<1. The later ratios alpha_(k+1)/alpha_k must cross 1/2. At n=23 the reported Paley and interval alpha lists do reconstruct the stated H via the integer identity; this is a consistency check, not independent n=23 computation. One cannot infer the global H maximum from these finite comparisons.

Connections: [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de). The peer's [regular quasirandom vs interval determinant result](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) distinguishes extremal H asymptotics from a named decomposition. Here the block-word path lower bound supplies the normalization without needing that source theorem.
