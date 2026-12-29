# S31 — Signed cycle products: exact primary Smith decomposition and the first divisor-bank collision

Transfer 328/5399, named index 2610. [Mac-mini S31](https://github.com/eliottcassidy2000/math/commit/d1bb904a0dd85fb18d5b920c64e1a39714b83331) places the doublet autocorrelation on the shifted even cycle, not the tournament connection-set side. The shift identity is exact; the suggested physical LRC descent to that cycle remains unproved. [S30](https://github.com/eliottcassidy2000/each-problem/commit/c138e1a80b1915d64dbb784497f08af67dbf4754) already showed that two coupled doublets beat the single-doublet gap from odd order 11 onward. Here we compute the integral lattice structure of arbitrary products of these literal cycle factors and exhibit an exact distinction lost by forgetting the cyclotomic order label.

## 1. Product Smith formula (any odd n)

Write P for cyclic shift on Z^n, choose any shifts d_1,...,d_h modulo n (repeats allowed), and let
A=prod_i(I+P^{d_i}), G=A^T A.
These are integer circulants; A is a weighted subset-sum mask and G its weighted autocorrelation. Put g_i=gcd(n,d_i), with gcd(n,0)=n. For each e|n set r_e=#{i:e divides d_i}. Then
[
\operatorname{coker}A\cong\bigoplus_{e\mid n}(\mathbb Z/2^{r_e})^{\varphi(e)},\quad
\operatorname{coker}G\cong\bigoplus_{e\mid n}(\mathbb Z/2^{2r_e})^{\varphi(e)}.
]
A factor with r_e=0 means a trivial group.

Proof: the permutation P^d decomposes into g=gcd(n,d) cycles of length n/g, odd. For an odd cycle Q, det(I+Q)=2, by evaluating its characteristic polynomial at -1. Thus det A=2^(sum_i g_i), and det G is its square, with no odd prime torsion.

Work over the 2-adic integers, identifying the lattice with R=Z_2[x]/(x^n-1). Because n is odd, x^n-1 modulo 2 is squarefree, so the reductions of its cyclotomic factors Phi_e, e|n, are pairwise coprime. The corresponding factors are comaximal over Z_2 (their resultants are units), giving CRT splitting into the rings R_e=Z_2[x]/Phi_e, free of rank phi(e). In R_e, if e|d then x^d=1 exactly and 1+x^d=2. If e does not divide d then reduction modulo 2 has no common root with Phi_e: the roots of the reduced Phi_e have exact order e in the algebraic closure, since x^n-1 is separable and its divisor factorization retains the exact-order roots. Hence 1+x^d is a unit. On this sector A is multiplication by 2^{r_e} times a unit, and G by 2^{2r_e} times a unit (the transpose replaces x by x^{-1}, with identical divisibility). The 2-adic cokernels are as claimed; since the integer cokernels have no odd torsion this determines them integrally.

For h=1 this specializes to g copies of Z/2, or g copies of Z/4 for the Gram. The claimed cycle adjacency is really a disjoint union of g odd cycles when d is nonprimitive (d=0 gives 2I immediately). For h arbitrary with every d_i a unit, only e=1 has a positive exponent, so A has one nontrivial Smith factor 2^h and G one factor 4^h. In particular *all* primitive two-doublet products have the same G cokernel Z/16, including the much smaller S30 quartic gap and products with quite different real spectra. The fact that the determinant is a power of two is not enough by itself to infer this splitting.

## 2. Named sector decoder versus unmarked Smith collision

If the order labels e are retained, r_e is recovered from the determinant of the e-sector divided in logarithmic exponent by phi(e) (or 2phi(e) for G). Let m_g count shifts with gcd(n,d)=g. Then r_e=sum_{e|g|n}m_g. Möbius inversion on the divisor poset recovers m_g=sum_{g|e|n}mu(e/g) r_e. The named primary spectrum thus recovers the entire gcd-multiset, though not the actual shift directions.

If only the Smith factors are retained, this fails. At h=2, the multiplicity of Z/16 in G is gcd(n,d_1,d_2) and that of Z/4 is g_1+g_2−2gcd(g_1,g_2); this counts the intersection and symmetric difference of the two character kernels. At n=63, take the shift banks (1,9) and (3,7). Both have gcd sum 10 and common gcd 1, so both Gram cokernels are (Z/4)^8 plus Z/16, with 54 unit factors. But the divisor labels 7 and 9 are exchanged (both phi=6), and the named decoder distinguishes the banks. This is the first such collision among different unordered gcd pairs with 0<d_i<n at odd n: exhaustive integer divisor-pair sweep at odd n<63 checks uniqueness of (sum,gcd). Allowing zero shifts is unnecessary here.

There is also an exact real-spectrum distinction at the same n=63 collision. For G with shifts (a,b), trace G^k equals n times
sum_{-k<=i,j<=k, ai+bj=0 mod n} binom(2k,k+i)binom(2k,k+j).
Indeed (2+x^a+x^{-a})^k=x^{-ka}(1+x^a)^{2k}, and summing Fourier modes retains precisely congruence-zero terms. For k<=6 only (0,0) contributes for both banks. For k=7 the (1,9) bank adds (0,±7), while (3,7) adds (±7,∓3) and (±7,±6) with matched signs for the latter pair. Hence trace G^7 differs by 63·2[binom(14,7)-binom(14,10)-binom(14,13)]=304542. The first six traces and the integral Smith factors agree; the seventh trace separates. Thus unmarked integral data and several real spectral moments can both agree without recovering the marked shift geometry.

The product gap can have high-order small real singular values even when Smith is just one cyclic factor. For prime p and any h primitive shifts the Smith factors are independent of the directions, whereas choosing the superincreasing almost-antipodal steps in S30 suppresses the real squared gap like O_h(p^{-2h}). No positive p-independent bound follows from the integral read.

## 3. Replay and connections

Independent modular pivot elimination directly on A and G over Z/2^K (K=5 for h=2, K=7 for h=3) checked every two-shift multiset from 1,...,n−1 at odd n=3,...,21 and 25 three-shift examples per n, totaling 2,150 Smith comparisons. Zero discrepancies. The n=63 example independently returned eight factors with exponent 2 and one exponent 4 for each G. Exact seventh-trace formula above does not depend on rounding.

Three source lenses:
- [Jacobsthal path/cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) separates the closed-cycle parity term from the path recursion. Here each odd permutation cycle contributes the exact factor 2, and CRT keeps its sector's multiplicity.
- [Difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) is a further example where spectral information cannot simply be read as integral or topological structure across primes.
- [First cyclic cluster weight](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0) exhibits a marked overlap register that first separates after coarser statistics. The 63-site collision is an exact congruence version: the seventh trace sees a new zero-sum relation.
- Peer [von Staudt dependency closure](https://github.com/eliottcassidy2000/each-problem/commit/96aacad1e49f8a75bf5c405888dd7a991bd5407c) has a descending named divisibility dependency rather than merely counts of primes. The named r_e divisor bank similarly retains a complete inverse, but the unmarked bank loses it. Neither model proves a global bound for the other's dynamics.

This is a weighted cyclic-mask/Smith theorem, not a claim that actual LRC runner cores are all such products or that their integral cokernel bounds physical safe mass. A proof of that missing reduction would still need an explicit height and non-covering certificate.
