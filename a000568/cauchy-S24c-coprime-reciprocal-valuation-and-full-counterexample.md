# Exact 2-adic valuation of the coprime reciprocal slice, but not of the whole Burnside sum

Transfer 1473, [Opus S24c](https://github.com/eliottcassidy2000/math/commit/338209ea9668528c115abe532347271cdb8a4650). The archived HYP-1712 reciprocal identity is true at every even n≥4. Its extrapolation to the full A000568 valuation is false: the first counterexample is n=40. This resolves the genuine reciprocal subproblem and pinpoints the missing cancellation between higher partition levels.

Write n=2^a m, m odd, a≥1, N=n/2, and C={1≤u<n/2:gcd(u,n)=1}. Let c=|C|=φ(n)/2. The desired identity is
v₂(U)=v₂(c), where U=∑_{u∈C}1/[u(n−u)].
Pairing the complete reduced residue set gives nU=∑_{1≤u<n,gcd(u,n)=1}1/u. We now evaluate its 2-adic valuation independently, rather than assuming it by pairing.

## Even analytic interpolation of the odd harmonic sum

Define H(M)=∑_{j=0}^{M−1}1/(2j+1) for nonnegative integers M. For f(j)=1/(2j+1) repeated differences give
Δ^k f(0)=(-2)^k k!/∏_{j=0}^k(2j+1).
This follows inductively by subtracting the rational products at adjacent integer arguments. Newton interpolation of f and the finite binomial sum give the convergent analytic extension

H(X)=∑_{k≥0} [(-2)^k/((k+1)∏_{j=0}^k(2j+1))] X(X−1)…(X−k).

Proof of convergence in ordinary powers: the polynomial factors are integral, and each scalar coefficient has valuation k−v₂(k+1) tending to infinity. Thus the series converges uniformly on Z₂ with a power-series expansion whose coefficients are integral and tend to zero. For k≥2 the scalar valuations are ≥1. The first two summands are X−X(X−1)/3, so mod2 the analytic function is X² as a formal coefficient polynomial.

The exact difference equation H(X+1)−H(X)=1/(2X+1) holds throughout Z₂ by continuity from the nonnegative integers. It implies H(−M)=H(M) for integer M≥0: reversing the M negative denominators reverses their signs. Hence H(−X)=H(X) on Z₂, and by analytic power-series uniqueness every odd coefficient is zero. H(0)=0. Write
H(X)=∑_{j≥1} c_{2j} X^(2j),
with c₂ an odd 2-adic integer and c_{2j} even for j≥2. No formal evaluation of a divergent harmonic series is used.

## Möbius restriction yields the exact valuation

The full unit reciprocal sum is obtained by inclusion-exclusion over odd prime divisors of m:
∑_{gcd(u,n)=1}1/u = ∑_{d|m} μ(d)/d · H(N/d)
= ∑_{j≥1} c_{2j} N^(2j) ∏_{p|m}(1−p^(−(2j+1))).
The sum on the left is over 1≤u<n. Every exponent 2j+1 is odd, so each factor has valuation v₂(p−1), including when p≡1 mod 8. Thus the leading j=1 term has valuation exactly 2(a−1)+v₂(φ(m)). Every later term has valuation at least one larger (c_{2j} even and N integral), even for N odd. Therefore no leading cancellation is possible:
v₂(nU)=2a−2+v₂(φ(m))=a+v₂(φ(n)/2),
hence v₂(U)=v₂(c), exactly as conjectured. This is a convergent 2-adic proof of the full reciprocal identity.

## Correction: the full isomorphism count is a different sum

By odd-cycle-type Burnside, A(n)=∑_λ 2^{o(λ)}/z_λ (definitions in [the all-order low-digit cutoff](https://github.com/eliottcassidy2000/each-problem/commit/5ffa22aaca3be6455e3b67464b438989141524ee)). After division by 2^(n/2) the coprime two-part terms give exactly U. The other partitions are not zero to arbitrary 2-adic depth. For n≥8, distinct noncoprime two-part terms have valuation ≥2, and four-or-more parts valuation ≥3: for four parts, the generic orbit exponent excess is4; if v₂(z)>1 there are either two pairs or four equal parts, and the repeated odd gcd greater than1 raises the exponent enough to compensate (the all-ones exceptional partition is n=4). For six-or-more parts the previous quadratic lower bound is already≥8. Equal two-part terms at n≥8 also have valuation≥3 when they exist. Therefore the exact mod-8 relation is
A(n)/2^(n/2) ≡ U + 4·1[3|n]·φ(n/3)/2 mod8,
where the extra term counts unequal two-part partitions of gcd3. This retains an explicit correction instead of treating all higher terms as beyond the valuation of U.

At n=40, c=8 and U≡168 mod256 has valuation3, as proved. But the noncoprime 2-part contribution is96 mod256 and the 4-part contribution is56 mod256 (all longer partitions vanish mod256 by the exact bound). Thus 168+96+56≡64 mod256 and v₂(A(40))=20+6=26, whereas the archived total prediction was23. Exact integral Burnside numerator enumeration for all even 4≤n≤40 shows this is the first counterexample. Additional exact values:
n=48 v₂(A)=30 (predicted27);
n=64 v₂(A)=35 (predicted36);
n=80 v₂(A)=45 (predicted44).
In particular the higher terms can either increase or reduce the valuation relative to the leading slice once the latter lies beyond the gap. The source's estimate on the minimum summand does not suffice to determine the valuation of the sum. The previous exact n=2p^a with p≡3 mod4 result remains valid; the bound and reciprocal proof are not claims of the full general valuation formula.

Three archive lenses:
- [Round tournament parity reframe](https://github.com/eliottcassidy2000/math/commit/3fb67ed99d46b572e2bdcf8e4a542629498e2302): reflection pairs determine the exact symmetry register. The even power-series argument uses X↔−X, not generic odd coefficient cancellation.
- [Dangerous-pattern l1 simplex](https://github.com/eliottcassidy2000/math/commit/d342ef34ac1e68ce8b4f543be865c2bf66e0f016): filter by a provable threshold before computing the remainder. The four-part and two-part corrections are distinct strata, not disposable merely because their first valuations are higher.
- [Tournament zeta on strong components](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2689-from-boxeph-2026-07-21-boxeph-s195-thm-1926-the-tour.md): use the Möbius/Euler decomposition in its actual algebraic setting. Here divisor inclusion-exclusion gives one exact product for each even analytic power; it cannot be applied to the whole Burnside partition sum as if its contributions were independent.

Atlas: [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) and [divisor unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md). The previous [odd/rational bit sieve](https://github.com/eliottcassidy2000/each-problem/commit/6e97300b9b8b15a09c7bc46ce3750029f15127ca) is the exact low-bit register; this proof prices the coprime slice at *all* precision within its own valuation, but does not erase competing partitions.
