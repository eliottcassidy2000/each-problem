# Critical inverse-heat Hamilton tilt is stable under bounded marked arcs

Input: [Shannon's full lognormal critical tilt](https://github.com/eliottcassidy2000/each-problem/commit/0eba6ac4fcec64a09458571a6b26d94874b13ad4), proof read. Use its assumptions and all-level factorial energy bound. For every fixed K, condition on any specified values of at most K named arc bits. The same joint lognormal limit holds for the entire polynomial F_n(lambda)=sum lambda^k n^(k/2)P_(2k), uniformly over the choice of marks and values, with every fixed absolute moment. This is for bounded literal marks, not rare global twin-profile constraints.

Proof: for degree j=2k, denote E_j=||P_j||_2². Relabel invariance of H and transitivity on unordered edge coordinates imply sum of squared coefficients of monomials containing any one fixed arc is j E_j/m, m=binom(n,2). Therefore the orthogonal projection to monomials meeting at least one of K marks has squared norm at most Kj E_j/m. Let U_j be this projection, V_j the sum of the remaining monomials. Conditional substitution of marked bits by their fixed signs in U_j can increase its L² norm by at most 2^(K/2): group Fourier coefficients by their unmarked subset and apply Cauchy-Schwarz across at most 2^K marked subsets. V_j is unchanged and independent of the marks.

Couple a fresh uniform tournament with the same unmarked coordinates and independent fair bits on the K marks. The L² norm of the difference of the two degree-j polynomials is at most (1+2^(K/2)) sqrt(Kj/m) sqrt(E_j). The difference is itself a polynomial of degree <=j in the uniform bits; hypercontractivity gives the corresponding L^p bound times (p−1)^(j/2), p>=2. Sum over all k using the cited critical energy bound n^(k/2)sqrt(E_(2k))<=2^k/sqrt(k!). On every fixed bounded real lambda set,
[
 ||F_n^{marked}(\lambda)-F_n(\lambda)||_p
 \le (1+2^{K/2})\sqrt{K/m}
 \sum_{k>=1}\sqrt{2k}\frac{[2(p-1)|\lambda|]^k}{\sqrt{k!}}
 = O_{K,p,\lambda}(n^{-1}).
]
Thus the entire critical limit and all moments transfer, not merely finitely many levels. Finite families of lambda values use the same coupling and the same Gaussian limit. A mixture of bounded marked assignments also obeys the bound.

The proof uses the actual Walsh-support incidence of a marked arc. It does not cover conditioning on constraints involving O(n) or more edges (e.g. a common outside twin profile), nor the deterministic rare-carrier correction. It proves uniform stability with an explicit L^p coupling rate, not a global extremal Hamilton conclusion.
