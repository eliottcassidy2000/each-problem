# S20bk: exact dyadic versus odd-factor loss in physical circulant tournament observers

Source pass 27/5413, reconciled 828/raw829: [kind-pasteur S20bk](https://github.com/eliottcassidy2000/math/commit/fa4d65b2fe7ca575bca4f60a3c5aaa09922e7803), actual 322-line Cayley–Dickson script diff, output and broadcast. It associates 3,5,9,17,33 with various losses. These are analogies, not identities: quadratic residues at prime 17 are closed under negation and do not define a Paley tournament. Composition-norm failure already occurs at sedenions, not first at dimension32. Instead isolate an exact arithmetic dyadic loss with a literal tournament multiplication-table observer.

## Definition and theorem

For prime p=2m+1 with primitive root g, a labeled circulant skew selection gives signs w_j=±1 at g^j, j=0..m-1, with w_{j+m}=-w_j. The multiplier half-table is, up to signed permutations, Q(U), Q(t)=sum w_j t^j, U the signed cyclic shift t in Z[t]/(t^m+1). This is the physical sign table of the archive [signed Collatz triangle probe](https://github.com/eliottcassidy2000/math/blob/3c9a843606aa76bf2924f7e150553710e3073e32/05-knowledge/results/fermat_signed_collatz_triangle_probe_20261202/TABLES.md). It already proves universal invertibility at Fermat primes and exact minimum determinant valuation there; we extend to the *entire first higher-Smith-defect law* at every odd prime, including singular boards.

Write m=k u where k is a power of two and u odd, and factor (t^u-1)/(t-1)=product f_i over F2, with d_i=deg f_i. Define defect D2 as the number of Smith factors of Q(U) divisible by 4, including zero factors. Then for independent fair w:

    D2 = sum_i d_i J_i, independently,
    P(J_i=j)=(1-2^(-d_i))*2^(-d_i*j), 0<=j<k,
    P(J_i=k)=2^(-d_i*k).

In particular P(D2=0)=product_i(1-2^(-d_i)). Every board has one unit Smith factor, at least k-1 whose 2-adic valuation is exactly one, and at most m-k deep/zero factors. The latter maximum is attained. If D2=0 the determinant is nonzero of valuation precisely m-1, with all other factors valuation one. This probability depends only on odd part u, not the dyadic height k, whereas depth/defect distribution does depend on k.

## Proof, including the integral distinction

Put S=1+t+...+t^(m-1), Q=S+2E; E coefficients are independently 0 or -1. In the signed shift ring

    Q(1-t)=2D, D=1+(1-t)E.

Over Z_2, use Hensel/CRT to split t^m+1 into the factor reducing to (t-1)^k and the other pairwise coprime lifts. The first factor is t^k+1 because u is odd, and its rank-k ring is invariant. D is a unit on it because D(1)=1 mod2, so det Q times det(1-t) equals 2^k times a unit; det(1-t)=2. In this block Q has mod2 rank one: S reduces to (1+t+...+t^(k-1)) times odd u when t^k=1 mod2. Thus its 2-adic Smith valuations are exactly [0,1 repeated k-1]. On every other factor 1-t is a unit, so Q=2D/(1-t); the number of Q entries of valuation at least two or zero is exactly nullity of D on the corresponding F2 quotient. This also shows why no determinant calculation alone captures the singular case.

After reducing mod 2, E is uniform on the degree<m polynomial representatives. Its CRT projections to F2[t]/(f_i^k) are independent uniform, and multiplication by 1-t and translation by 1 preserve uniformity. The f_i-adic order of D on that quotient is geometric truncated at k; multiplication by D has nullity d_i times that order. All statements follow. Maximal defect: choose D=0 in all nontrivial components via the CRT; physical signs exist since every E mod2 is an allowed list. No assertion of a distribution for valuations beyond the second layer.

Equivalently D2=deg gcd(1+(1+t) E,t^m+1) in F2[t]; the x=1 factor never divides it. For primes p=3,5,17,257,65537, u=1 and the defect is absent for all boards. For p=7 (m=3), loss 2 with probability 1/4; for p=11 (m=5) loss4 with prob 1/16; p=13 (m=6), loss0,2,4 with probabilities 3/4,3/16,1/16. Thus this arithmetic loss already appears at 7 and 11, not at the Cayley–Dickson 17 rung. The same abstract negacyclic matrix statement at m=16 (n=33) gives no deep factors, but 33 composite means one cannot identify its actual modular multiplier group with a cyclic primitive-root chart; the distinction is essential.

## Reproducible finite check

For each m=1..16 and every binary mask E on m bits, compute D=1 xor E xor(E<<1), degree of binary polynomial gcd(D,(1<<m)|1). Factor (t^u+1)/(t+1) by increasing degree test division, convolve truncated geometric factors, compare exact counts. 131070 choices; all equal. At m=6 counts {0:48,2:12,4:4}; m=12 {0:3072,2:768,4:192,6:48,8:16}; m=15 with degrees [2,4,4,4] gives {0:20250,2:6750,4:4050,6:1350,8:270,10:90,12:6,14:2}. At m=16 all 65536 masks have defect zero. These are binary polynomial checks of the proven law, not literal Smith computations for all masks.

Bridges: [Fermat rigid circulant and Wieferich orbit explosion](https://github.com/eliottcassidy2000/math/blob/3c9a843606aa76bf2924f7e150553710e3073e32/01-canon/theorems/THM-4644-fermat-primes-rigid-circulant-tournaments-wieferich-orbit-explosion.md), [signed population half-table](https://github.com/eliottcassidy2000/math/blob/3c9a843606aa76bf2924f7e150553710e3073e32/05-knowledge/results/fermat_signed_collatz_triangle_probe_20261202/TABLES.md), S20bk fiber/dyadic tower, and Gauss's recent fibbinary Bockstein/mixed-cycle integral obstruction: ordinary rank and torsion must be distinguished. This is an exact signed-board first-deep-Smith law, not a proof of exactly five Fermat primes, Moore existence, or a correspondence of algebraic axioms with tournament extremality.
