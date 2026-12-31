# The full integral Smith ladder of tournament forward-step polynomials

Weil chronological transfer 867, index99, kind-pasteur S38. Read [actual S38 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-085-from-kind-pasteur-2026-03-07-kind-pasteur-s38-thm-094-fk.md), [THM-094](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-094-fk-mod2-tournament-independent.md) and later THM-4756 at the same frozen snapshot. The original mod-two assertion is already proved by THM-4756. Transfer 865 determined only the first two odd-prime layers. We now determine the integral lattice (including its 2-part), hence every prime-power layer at once. Transfer 866 identifies the distinct full digraph lattice when at most one arc is missing.

## Exact theorem

Let F_T(x) count all permutations of the n sites by forward consecutive arcs. Write r=ceil(n/2), b=1 at odd n and b=2 at even n. Let P_n be the integral palindrome lattice of degree at most n-1 relative to degree n-1 (zero leading coefficients allowed). For 0<=j<r put
    V_j=x^j (1-x)^(n-b-2j) (1+x)^(b-1),
    d_j=(2j+1)! if b=1, and (2j+2)!/2 if b=2.
Then the lattice L_n spanned by actual F_T inside P_n has the following integral basis:
    A_n, 2d_1 V_1, ..., 2d_(r-1) V_(r-1),
where A_n is the ordinary Eulerian polynomial. Its Smith factors inside P_n (and nonzero factors inside the full coefficient lattice) are
    1, 2d_1, ..., 2d_(r-1).
The lists begin 1,12,240,10080,... at odd n and 1,24,720,40320,... at even n. For any M>=2 the generated image is Z/M plus the cyclic lines Z/(M/gcd(M,2d_j)) for j>=1. These are exact module counts, not the set of individual realized tournament polynomials. A palindrome is a primitive sublattice of the full coordinate lattice by selecting one coefficient from each reflected pair.

## Step 1: the exact master-column lattice

Use the already proved [odd-cycle pack expansion and sole-return isolation](https://github.com/eliottcassidy2000/each-problem/commit/63e280e9303ceac8cc3674ed0619a5c392c9ab1d), [integral cycle-pack type lattice](https://github.com/eliottcassidy2000/proven-conjectures/commit/161841715f79e3f56cf58362cc67e30bf63da219). For every pack of disjoint odd directed cycles with total length L and k cycles the ascent contribution is 2^k (1-x)^(L-k) A_(n-L+k)(x). The empty pack contributes A_n. Thus writing C_m=(1-x)^(n-m) A_m for m=b,b+2,...,n, every actual F_T belongs to Z C_n + sum_{m<n} 2Z C_m. Conversely, for every positive even S<=n-1, take the increasing tournament of size S+1 with its extreme return edge reversed and pad by n-S-1 ordered singletons. All nontrivial cycles contain the return, so any nonempty pack has one cycle. There is exactly one spanning odd cycle, contributing 2 C_(n-S); all other terms have smaller positive S. Subtract the already isolated columns, beginning with C_n from the transitive board. This proves the equality of integral lattices, without dividing by 2.

## Step 2: central factorials instead of residue-by-residue interpolation

The Eulerian generating identity is
    C_m/(1-x)^(n+1) = sum_{t>=1} t^m x^(t-1).
This follows from the Stirling expansion of t^m or the usual Eulerian rational series; it is an integral invertible formal-series transport on the coefficient vectors.

Define monic same-parity polynomials B_j(t)=t^b product_{i=1}^j(t^2-i^2). Their triangular change from powers t^b,t^(b+2),... has integral diagonal 1. At positive integer t,
    B_j(t)=(2j+1)! binom(t+j,2j+1)    (b=1),
    B_j(t)=[(2j+2)!/2][binom(t+j+1,2j+2)+binom(t+j,2j+2)]    (b=2).
For b=1 expand the consecutive product from t-j to t+j. For b=2 multiply by t, using t/(j+1) binom(t+j,2j+1)=the sum of the two displayed binomials; the zeros when t<=j are included.

The generating series of the normalized binomial factor is x^j/(1-x)^(2j+2) in the odd case and x^j(1+x)/(1-x)^(2j+3) in the even case. Multiplying by (1-x)^(n+1) transports B_j to d_j V_j. Thus the unrestricted integral column lattice spanned by all C_m equals direct sum_j Z d_j V_j. The vectors V_j are palindromes with lowest nonzero coefficient x^j equal to 1, and j runs over precisely the independent lower-half coordinates. Triangular elimination on the lower half proves that V_j are an integral basis of P_n. Also d_0=1 and d_j divides d_(j+1).

## Step 3: keep the exceptional top column

Step 1 equivalently says L_n=Z A_n + 2 sum_j Z d_j V_j. The constant coefficient of A_n is 1 and hence its V_0 coefficient is 1. Its other V_j coefficients are multiples of d_j, by Step 2. Twice A_n minus its higher coordinates generates 2V_0, so the latter is redundant. Replace V_0 by A_n in the ambient palindrome basis, a unimodular replacement. Then L_n is diagonal exactly as stated. The invariant factors follow, with the factorial divisibility chain already in order. In particular this proof simultaneously treats all primes and all exponents, not just a finite list of local Smith computations.

## Consequences for S38

The constant term of F_T is H(T), since reversing an ordering with zero forward steps gives a Hamilton path; H is odd by Redei (also direct from empty-pack contribution 1 and the even nonempty-pack charges). Thus F_T-H(T) A_n lies in the direct sum_j>=1 2d_j Z V_j. Conversely the span of these differences is exactly that sum: A_n is an actual tournament polynomial, and removing the constant coordinate is linear and sends A_n to zero.

In particular for odd n>=3, F_T=H(T) A_n mod 12; for even n>=4, F_T=H(T) A_n mod 24. Both universal fixed moduli are sharp for each such order: the difference span contains the corresponding 2d_1 V_1 and V_1 has a coefficient 1. The n=1,2 cases are exact equality. Modulo 2 this immediately recovers the original S38 result, and modulo 3 the audited THM-4756 result. Modulo 4 the same scalar shape works at all orders; modulo 8 it works at even order, but fails somewhere at every odd n>=3. The next surviving lines are actual factorial constraints, not just powers of two.

All universal linear congruences in the literal coefficient vector follow by testing the basis A_n,2d_j V_j against the functional; at every modulus this takes r reads. In particular for p^a, the cardinality of the generated module is p^(a + sum_{j=1}^{r-1} max(0,a-v_p(2d_j))). The factorial valuation is the elementary Legendre sum. This recovers precisely the previous odd-prime rank and prime-square torsion theorem while providing the higher layers and the exceptional 2-adic factor.

## Exact verification and bridges

Independently replayed 142,140 central-factorial/binomial identities for n=1..90, t=1..2r+8 and j=0..r-1, checking also the unit triangular first-r read bank at all 90 orders. In x coordinates computed Eulerian recurrence A(n,k)=(k+1)A(n-1,k)+(n-k)A(n-1,k-1) and each C_m for n<=75. Triangular elimination against V_j yields coefficients divisible by d_j with leading central factorial coefficient 1 and all later coefficients zero; checked 36,594 coordinate entries and 1,442 scalar congruence columns, all BigInt exact. The identities themselves prove the unbounded result.

Three historical mechanisms: [marked Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) distinguishes a complete read bank from a scalar collision; [pair-normalized Pascal mass](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) keeps the actual factorial moment rather than a scalar cap; [modular towers and forbidden H](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) shows a modular bank cannot by itself force all odd H values. The peer's [frozen-slot product divisibility](https://github.com/eliottcassidy2000/each-problem/commit/9175d5c749f7d2fb54b1851734caa2b60bba43ab) supplies the related marked finite polynomial register; here the central factorial basis determines every congruence of a generated coefficient module with no finite multiplier cap. No actual realization theorem for individual coefficients, no Chan-Pak or Collatz resolution.
