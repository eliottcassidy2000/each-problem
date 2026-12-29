# C015: divisor staircases retain a Smith-weighted spectrum and exact binary Jordan clock

Source: private conversation corpus C015, lines 7001–7500 (whole chunk read, SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). Its cubic floor area, reciprocal Ferrers transposition, F=U+S and Petersen gluing raise a concrete distinction: the full zero-product board and its class-average quotient have the same rational nonzero spectrum, but completely different modular rank.

## 1. Exact carry corrections (inherited floor-law mechanism)
For n>=2 put A=sum_{1<=k<n} floor(k³/n), C=sum_{1<=i,j<n} floor(ij/n), Y=(n−1)(n−2), B=sum_{1<=y<=Y} floor((ny)^(1/3)). Let Z_3 be the number of nonzero residues k with n|k³; let Z_2 be the number of ordered nonzero pairs i,j with n|ij.
Pairing residues with their negatives in the odd cube or product gives
A=A_0+Z_3/2, C=C_0+Z_2/2,
where A_0=(n−2)(n−1)(n+1)/4 and C_0=(n−2)(n−1)^2/4. This pairing also works when n is even, because a nonzero self-negative residue is n/2.
Ferrers transposition gives B=(n−1)Y−A+Z_3: equality at the boundary contributes one extra precisely when n|k³. The last possible column k=n−1 has floor(k³/n)=Y but nonzero remainder, so contributes zero; k>=n cannot occur.
Thus 4C−A−B=2Z_2−Z_3 and 2(A−C)−(n−1)(n−2)=Z_3−Z_2.
The first equality 4C=A+B characterizes primes; the second A−C=binom(n−1,2) characterizes primes **and n=4**. Indeed every cube-zero residue gives gcd(k,n)>1, hence at least one product-zero partner. Each nonunit k of gcd d has d−1 such partners. For composite n>4 there is a proper divisor d>=3, giving strict Z_2>Z_3; n=4 has both 1. For a prime both vanish.
For context Z_3=n/product p^ceil(e_p/3)−1 and Z_2=sum_{i=1}^{n−1}(gcd(n,i)−1); these are weighted counts, not ranks.

## 2. Spectrum, physical lattice, and compressed integral lattice
Let T be the symmetric (n−1)×(n−1) matrix with T_ij=1[n|ij]. Let D be the set of proper nontrivial divisors of n, r=|D|. Write U for the disjoint indicator columns of exact gcd classes d in D, W=diag(w_d), w_d=φ(n/d), and B_d,e=1[n|de]. Then
T=U B U^T, U^TU=W.
Unit gcd residues are zero rows. On D let P reverse divisor complements d↦n/d and let Z_d,e=1[e|d] be the divisor zeta matrix. Then B=ZP with both factors unimodular. The Möbius inverse is
(B^(-1))_d,e = μ(n/(de)) if de|n, and 0 otherwise.
(The interval in the proper-divisor poset is the full divisor interval whenever both endpoints lie in D.) In particular U^T is surjective integrally, U has a left inverse selecting one physical residue per class, so the physical T has r unit Smith factors and image U Z^r, a saturated lattice.

But on its image lattice the **actual action** of T is B W, whose Smith list is the Smith list of W (sort the p-valuations of the individual w_d separately for each prime). The cokernel of this restriction is direct sum Z/w_d. It need not resemble the full physical cokernel, which is torsion-free.

Over R, the nonzero spectrum of T is that of W^(1/2) B W^(1/2), equivalently B W. Its signed pseudo-determinant is det(P) product w_d; det(P)=(-1)^((r-f)/2), f=1 when n is a square, 0 otherwise. The inertia is ((r+f)/2,(r−f)/2) on the nonzero space and n−1−r zeros. Proof: P Z^T P=Z (divisibility reversal). Real powers of unipotent Z exist as finite binomial polynomials Z^t; Z^tP is symmetric nonsingular throughout 0<=t<=1. Therefore its inertia equals that of P. Positive diagonal congruence by W^(1/2) does not change it.
At n=60, r=10, nonzero inertia (5,5), |pseudodet|=2^18, and the ten class weights are 8,8,8,4,4,2,4,2,2,1. Its F=U+S numerology 10=3+7 cannot be promoted to Petersen spectral equivalence.

## 3. All-order exact F2 Jordan classification
Over any field, for j>=1, T^j=U B (W B)^(j−1) U^T. The left and right class maps remain split, B invertible, so rank(T^j)=rank((W B)^(j−1)).
All totients of integers >2 are even; hence modulo 2 at most the single class d=n/2 has odd weight.
* Odd n: W=0 mod2, T²=0. Precisely r blocks J2(0), and n−1−2r blocks J1(0).
* Even composite n with 4|n: W has one unit at d=n/2, and B_dd=1. W B is rank-one idempotent, so rank(T^j)=1 for every j>=2. There is one eigenvalue-1 line, r−1 blocks J2(0), and n−2r blocks J1(0).
* Even composite n with n=2 mod4: W has one unit but B_dd=0. Then (W B)²=0, rank(T²)=1 and T³=0. One J3(0), r−2 blocks J2(0), and n−2r blocks J1(0).
* Prime n: zero board, all blocks J1(0).

This is a physical Jordan clock. In the even cases the quotient B W alone has rank one mod2, while the physical board's rank is r; a second multiplication has to consult the actual class multiplicities. At 60 there are nine J2 blocks, one eigenvalue-one line and forty zero lines. At 90 there are eight J2 blocks, one J3 and seventy zero lines, despite both having ten proper divisors and the same rational inertia. Contrast the *unit* quotient from the Mertens recurrence, whose Smith register survives every characteristic.

## Replay and provenance
For each n=2..200 constructed the actual bit-matrix T, computed independent GF2 ranks of its first four powers, checked determinant and Möbius inverse of the compressed matrix by exact rational arithmetic, and evaluated the raw floor and zero-product/cube boundary sums. 6,161 individual rank/formula/inverse-entry checks. First check recipe: enumerate residues using i*j mod n, compress only after counting gcd classes; each power is independently computed by XOR matrix products. Exact tests use no floating cube roots.

Three roots: [divisor balance family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260917_divisor_balance_family.md), [divisor layers and simplex pairs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/divisor_layers_pair_geometry_20261004.md), [odd-function floor-sum archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/collatz_mod6_20260917_floor_sums_odd_functions.py). The floor correction is a transfer of that old arithmetic, the weighted lattice/action and binary physical Jordan read are the extension here. Compare [Petersen integral eigenspace gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md) and Gauss's [aliquot tensor future-observer](https://github.com/eliottcassidy2000/each-problem/commit/381761759812715d2da9105db0b3c97dee0b38a6). Next test: at odd coefficient primes characterize the nilpotent index from the active totient subboard, rather than only rank W. No proof of Gilbreath, Collatz, or Chan–Pak is implied.
