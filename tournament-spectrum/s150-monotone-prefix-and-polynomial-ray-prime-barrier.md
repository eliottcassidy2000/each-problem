# S150 — sharp one-apex monotonicity threshold and polynomial-ray prime obstruction

Status: elementary refinements of two exact scoped S150 constructions, with classical Dirichlet/PNT in arithmetic progressions for the prime conclusion. No unrestricted spectrum or prime infinitude inside the realizable family is asserted.

Sources [S150 square-root family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/induction/RESULT.md) and [finite-ray obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/prime_induction/RESULT.md).

## 1. Sharp monotone one-apex prefix bank

For a length-r binary prefix starting in 1, value P, append t>=1 zeros. S150's exact Hamilton count is
H(P)=2+(2^t-1)P+C(P),
where the prefix contribution C is the sum of preceding-prefix integers at zero bits plus the number of 01 transitions. Every such tournament is strong.

For a fixed number h of ones, C is strictly increased by swapping any internal 01 to 10 (not changing the initial 1). If Q is the value before that adjacent pair, their old contribution is Q+1 and the new is delta+2Q+1 with delta=1 if the preceding bit was 0, otherwise 0. Afterwards every prefix integer is weakly increased (strictly for later zero contributions), and the next transition contribution cannot decrease: if the next bit is 1 it becomes a new 01, otherwise no new 01 is involved. Q>=1. Thus the maximum is the word 1^h0^(r-h), and its exact C is (2^h-1)(2^(r-h)-1). Maximizing over h gives
C_max(r)=(2^floor(r/2)-1)(2^ceil(r/2)-1)
because 2^h+2^(r-h) is minimized at balance.

Now increment P by one, with k trailing ones and old pivot zero.
- If k=0, let Q=floor(P/2) be the prefix before the pivot, and delta=1 if its final bit is 0. Then Delta C=delta-Q. Thus Delta H=2^t-1-Q+delta.
- If k>=1, let Q be the prefix before the pivot. The old pivot and suffix contribute Q+1, while new ones contribute delta+(2Q+1)(2^k-1). Hence Delta C>=Q>=1.

For r>=2, the sequence H(P) over P=2^(r-1),...,2^r-1 is strictly increasing for t>=r, weakly increasing for t=r-1 with exactly one tie (the final pair), and not weakly increasing for t<r-1. Indeed the worst k=0 step has Q=2^(r-1)-1, delta=0 at P=2^r-2, and the other steps have strictly greater Delta H at t=r-1. Therefore trailing r-1 zeros already give exactly 2^(r-1)-1 distinct counts on order 2r (for r=2 two words tie as stated). All lie below
2+(2^(r-1)-1)(2^r-1)+C_max(r) < 2^(2r-1)  for r>=2,
using C_max(r)<=2^r-2 and checking r=2 directly. This improves the exact order-specific lower bound and proves the sharp threshold for this monotone decoder, not for every possible injective selection when monotonicity fails.

## 2. Arbitrary polynomial-ray banks of fixed rank miss almost every prime

Fix an integer base b>=2. Consider any finite family of polynomials F_i with integer coefficients in d_i variables. Its output set is the union of F_i(b^k_1,...,b^k_di) over independent nonnegative integer exponents. No positivity, monotonicity, or no-cancellation hypothesis is needed. Fix also a finite list of nonzero target multipliers c_j, including 1 and 7 if desired.

For every fixed reduced arithmetic progression a mod Q, the primes in it for which SOME c_j p belongs to this output bank have relative natural density zero. In fact an arbitrarily large fraction of reduced residue subclasses of the progression avoids every output simultaneously, and explicit such subclasses exist.

Proof: take increasing odd primes m and M=(b^m-1)/(b-1). For any fixed prime l dividing Q*prod_j c_j the gcd(l,M)=1 eventually: if l|b then M=1 mod l; if b=1 mod l then M=m mod l; otherwise l|M implies the order of b mod l divides m, impossible for sufficiently large prime m. Thus gcd(M,Q*prod c_j)=1. M is odd and at least b^(m-1). Since b^m=1 mod M, each polynomial has at most m^d_i possible residues mod M, regardless of exponents or cancellation. The forbidden residues of p under all multipliers number at most J sum_i m^d_i. Yet phi(M)>=sqrt(M) for odd M, so their fraction among reduced residues tends to zero exponentially. (The lower bound follows prime power by prime power.) CRT combines any allowable class with a mod Q; Dirichlet gives infinitely many primes in every reduced class. The classical prime number theorem in arithmetic progressions, applied at each fixed M, bounds the upper relative density of represented primes inside a mod Q by J sum_i m^d_i/phi(M). Sending m to infinity proves zero.

This generalizes the archived finite affine ray obstruction to arbitrary fixed finite-dimensional compositions, even with signed cancellations and with *any prescribed prime progression*. It also gives density rather than just an isolated missed progression. It does not cover an unboundedly changing collection of templates, adaptive root operations with unbounded parameter rank, or unrestricted tournament counts. The representation itself remains the central issue.

Three historical mechanisms: S143 exact binary mask bank, S146 arbitrary prime-power stride active projection, S149 fixed-arm exponential output. The recent S246 rank-one resets show why actual adaptive languages require a separate rank analysis, while S6006 changing-line grammar is not a fixed polynomial bank.


Finite maximum-C controls: 4094 prefixes through r=12. All passed.