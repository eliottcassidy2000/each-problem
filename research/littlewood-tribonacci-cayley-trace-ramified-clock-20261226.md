# S90d transfer: the tribonacci operator's Cayley clock loses exactly the ramified digit

Pass 675 / reconciled index 411 (raw 412). [Source S90d](https://github.com/eliottcassidy2000/math/commit/217e7fd3aa14b5b4c449f64b063161460c783e8c). This is a finite arithmetic/observer theorem; no Chan–Pak or absolute-shtuka conclusion.

## Exact Cayley identity

Let M=[[1,2,0],[0,0,1],[1,1,0]], f=x³−x²−x−1, Q(X)=(I+X)(I−X)⁻¹. We have f(M)=0, det M=1, and e₁,Me₁,M²e₁ are an integral basis (det −1). In particular A=Z[M] has basis 1,M,M² and M has full characteristic/minimal polynomial f. The archive's four *integral* matrices admit a stronger description:

    M, −M², −M⁻¹, M⁻².

Indeed (I−M)(−M²)=I+M follows from f(M)=0; the rational identities Q²(X)=−X⁻¹ and Q³(X)=−Q(X)⁻¹ then give the other two. All iterates exist over Q. Over Z/m the four displayed matrices always reduce, even when the rational expression for Q is undefined (notably at 2); they need not give a four-cycle for a rational map on that ring. Conversely, for a matrix with I−X invertible, Q(X)=−X² iff f(X)=0. Thus the particular square relation, unlike period four itself, really selects the tribonacci polynomial.

The trace powers T_r=tr(M^r) start 3,1,3,7,11,21 and obey the tribonacci recurrence; negative indices also integral. For every integer r, the four trace observations at power r are exactly (T_r, (−1)^r T_{2r}, (−1)^r T_{−r}, T_{−2r}). This reduces the archived four operators to named powers of one literal clock.

## Trace blindness and complete marked repair

For A_m=A/mA the full scalar trace record of X is (tr X,tr MX,tr M²X), subsequent or earlier moments giving nothing else by f. Its matrix is

    G = [[3,1,3],[1,3,7],[3,7,11]].

Its Smith factors are (1,2,22): determinant −44, entry gcd 1, all nine 2-minors have gcd 2. Consequently each nonempty fiber of the entire trace bank has exactly gcd(m,2)gcd(m,22) elements. It is faithful iff gcd(m,22)=1. The kernel is an ideal; adding traces against any named powers of the four Cayley matrices cannot shrink it, since all lie in A. This is stronger than saying two initial moments happen to match.

The single marked directional observable b(X)=X₂₁ (one-based) repairs everything. Its three-read matrix on the same basis is

    H = [[0,0,1],[0,1,1],[1,1,2]], det H=−1.

Thus b(X),b(MX),b(M²X) determine X over every modulus. In particular the marked sequence b(M^r) has exactly the actual multiplicative period of M, even at the bad primes. This is a concrete realization of the [peer's integral monogenic coefficient dual](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/research/hadamard-monogenic-coefficient-trace-all-prime-transient-20261223.md), not a field-eigenvalue argument.

## Exact period gap

Let o(m)=ord(M mod m), t(m)=primitive period of T_r mod m. The invertible recurrence implies no preperiod. The matrix order modulo p^k and the trace period are:

| modulus | matrix | trace |
|---|---:|---:|
| 2 | 4 | 1 |
| 2^k, k≥2 | 2^(k+1) | 2^k |
| 11^k, k≥1 | 110·11^(k−1) | 10·11^(k−1) |
| p^k, p≠2,11 | o(p^k) | o(p^k) |

For general m, take the lcm of the local entries (so the local deficits can be masked by another prime's clock). This does not assume absence of Wieferich-like primes at good primes.

Proof: a shift P of the trace sequence is a period exactly when M^P−I is in the trace kernel. The Smith factors at p=2 or 11 have valuations at most 1, so for k≥2 every period is divisible by o(p^(k−1)). For good primes the kernel is zero. The base matrix orders are 4 and 110: direct modular powering verifies the identity at those exponents, and failure at division by every prime divisor. M⁴−I is exactly divisible by 2 and M⁸−I exactly divisible by 4. M^110−I exactly divisible by 11. Squaring I+2^j B for j≥2 and taking the eleventh power of I+11^j B for j≥1 raises the exact matrix valuation by one; hence the listed o. The trace period at 2 is one since all T_r are odd; at 11, f=(x−7)^2(x−9) mod 11, so trace=2·7^r+9^r mod 11, with orders 10 and 5, and their distinct roots force period 10. Alternatively the finite three-read powering test at 10 and its prime divisors is sufficient.

For higher k, take P=o(p^(k−1)). Write M^P=I+p^(k−1)B. At the initial rung k=2, direct powering gives the three traces of B zero mod p for both p=2 and p=11. Because the cyclic basis is integral, B belongs to A; its residue lies in the radical ideal of the trace pairing. At the next rung the new B reduces to B for odd p or for p=2,k≥3; for p=2,k=2 it reduces to B+B², still in the radical. Therefore at every rung tr(M^i B)=0 mod p for i=0,1,2, proving the period upper bound. The Smith lower bound gives equality. No assumption on the characteristic-zero eigenvalues is needed.

**Sharp precision**: at each bad prime and k≥1, one extra raw p-adic digit of each of the three trace reads suffices to recover M^r modulo p^k (Smith inversion). The same-precision record does not suffice, even restricted to actual powers, by the strict period gaps above. At p=2,k=1 the gap is four rather than two. A single integer directional observer with three marks avoids this cost. The earlier literature on arbitrary initial-state tribonacci periods includes [Klaška, Mathematica Bohemica 133 (2008), 377–387](https://emis.de/ft/45754); we give the particular operator's direct trace-kernel proof and Cayley/marked comparison, not a priority claim about tribonacci periods.

## Verification and guardrails

Exact modular multiplication/doubling replay at both primes through powers 8 tested both proposed periods and all prime-divisor reductions (16 modulus checks, two independent period conditions each). At the first higher rung the residues of the three trace differences for the *trace* period at the next precision are:

    2^k:  k=1 (2,2,0) mod 4; k=2 (0,4,4) mod 8;
           k=3 (0,0,8) mod 16; k=4 (0,0,16) mod 32.
    11^k: k=1 (77,88,44) mod 121; k=2 (0,363,242) mod 1331.

The numbers 7 and 21 are true trace values but this does not prove that those Hamilton counts are forbidden. The archive's claim H(T)=perm(A) for adjacency A is false: transitive tournaments have H=1 and perm(A)=0; the permanent counts spanning cycle covers rather than Hamilton paths. Paley's finite-grid L¹ spectral norm in the archive already exceeds the interval board's; no all-polynomial trace or Hamilton extremality follows from L¹. The spectral zeta with fixed logarithm branches is an exponential polynomial, not a Riemann-type functional equation; ζ_M(0)=3, ζ_M(1)=−1 give a positive real zero by continuity, so zeros are not constrained to Re(s)=0. The elementary formal power-series factorization in the source holds, but does not construct a category of numbers as tournaments.

Archive lenses (distinct supporting structures):
- [Hardy's all-degree Smith carry](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/05-knowledge/results/hardy_trace_clock_all_degree_smith_carry_20261212.md) computes physical incidence Smith factors via digit carries; here trace Smith factors price loss, rather than a field's nondegenerate pairing.
- [CM phase trace carrier](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/05-knowledge/results/cursor_cm_phase_20261028/TRACE_CARRIER.md) distinguishes conductor 2 from the maximal-order chart, analogous to not dropping the discriminant at reduction.
- [Gauss-cycle 160 / D4 normalized trace](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/research/gauss-cycle-160-ducci-d4-normalized-trace-563-codifferent.md) shows higher precision can be traded for a normalized scalar. Here the directional mark is already integral and unimodular.

Next question: can a named physical tournament transfer with the same cubic denominator realize that faithful coefficient mark, rather than treating a matrix entry as a path count without a witness?
