# Every oblong fugacity: exact prime-power clock, tail, and Smith return

Chronological transfer 593, [Opus S86](https://github.com/eliottcassidy2000/math/commit/449d6dfa9bcb0f11c4cb4ff13dd2c4e5ce912f96). The integer-eigenvalue fugacities of T_x=[[1,x],[1,0]] are exactly x=k(k+1), k≥0, with eigenvalues u=k+1,v=−k. This is the correct scope of the archive's oblong law. The path Euler-characteristic period six at x=−1 follows from roots ζ₆, not from every modular period. S86's claim that the Jacobsthal clock is undefined at even modulus refers to *return to identity*, not to eventual periodicity. The latter has a complete local law.

## All prime powers

Take k≥1, x=k(k+1), D=u−v=2k+1, T=T_x, and a_n=(u^n−v^n)/D. Then a_0=0,a_1=1 and a_(n+2)=a_(n+1)+x a_n. Let (μ,L) mean least preperiod and least subsequent positive period, for either the matrix powers T^n or the actual marked pair (a_n,a_(n+1)), starting at n=0. They agree because T^n=a_n T+(a_(n+1)−a_n)I includes a_n as an offdiagonal entry and both determine each other. For p^e:

- If p|x, D is a unit; precisely one root w is a unit and the other z is divisible by p. Then μ=ceil(e/v_p(x)), L=ord_(p^e)(w).
- If p∤xD, μ=0 and L=lcm(ord_(p^e)(u),ord_(p^e)(v)).
- If p|D, p is odd, μ=0 and L=p^e ord_p(u).

Proof: when D is a unit the eigenvectors (u,1) and (v,1) form an invertible basis. In the nonunit case no equality of powers separated by a positive period before μ is possible since z^h−1 is a unit. Afterwards that coordinate is zero, and the unit coordinate has exactly its group order. In the collision case use the identity above; return to I is equivalent to a_n≡0 and u^n≡1. The lifting-the-exponent formula for odd p gives v_p(a_n)=v_p(n), since u≡v mod p and neither is divisible by p. The remaining u-power order has prime-to-p part ord_p(u) and its p-part divides p^(e−1). This yields the stated exact order, including potential Wieferich lifting irregularities which do not affect this clock.

By CRT the global μ is the maximum and L the lcm of local answers. In particular for Jacobsthal k=1, modulo 2^e the pair is exactly eventually periodic with μ=e and period 1 if e=1, otherwise 2; modulo 3^e it is purely periodic of exact period 2·3^e. At odd p≠3 the local period is lcm(2,ord_(p^e)(2)). No return to the initial vector at any even modulus is asserted. This repairs HYP-1311 without confusing pure and eventual cycles. For the actual scalar a_n, least eventual period/preperiod are the same: a repeated scalar tail implies the pair repeats from that position.

## Smith refinement of the return map

The [clock-vs-cokernel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) asks for the integral defect on the same clock, not just its period. Let m≥1 and Q=T^m−I. At each prime p its local Smith exponents α≤β are as follows; v_p(0)=∞, interpreted as a zero Smith factor (free direction).

If p∤D, take the sorted pair v_p(u^m−1),v_p(v^m−1), using the same invertible eigenbasis even if one root is a nonunit. If p|D, write h=ord_p(u). When h∤m, both exponents are 0. When h|m,
```
α = v_p(m),
β = v_p(u^m−1)+v_p(v^m−1)−v_p(m).
```
In fact write Q=a_m T+cI, c=a_(m+1)−a_m−1. The entries have common divisor gcd(a_m,c), and c=u^m−1−u a_m. Hence the first exponent is min(v_p(a_m),v_p(u^m−1)). In the collision branch, LTE gives v_p(a_m)=v_p(m), and h|m implies v_p(u^m−1)≥1+v_p(m); the other exponent follows from determinant. If h does not divide m, both eigenvalue differences are units. These arguments cover singular Q without dividing by its determinant. The second exponent can exceed the first by a substantial amount even where the two scalar eigenvalues are congruent. The identity clock is reached when the **smaller** exponent reaches e.

For k=1 and even m, the −1 eigenvalue contributes one free factor; at every 3-primary collision the other exponent is exactly v_3(m), not v_3(2^m−1)=1+v_3(m). Thus the eigenvalue-only Smith read overcounts at ramified primes despite giving correct rational determinant. Marked root coordinates matter.

## Exact checks

2,148 direct eventual pair cycles for 1≤k≤12, 2≤M≤180 match the CRT formula. Reproduce by keeping the earliest visit of each (a,b) modulo M, starting at (0,1), and applying (a,b)→(b,b+x a). The first repeat gives μ and L. Compute independent prediction by trial factorization of M and trial unit orders of the named roots, then take max and lcm. Additionally 1,600 exact Smith exponent pairs for k=1..10, m=1..20, primes 2,3,5,7,11,13,17,19 match the formula; form Q directly from the recurrence above, take minimum entry valuation and subtract it from determinant valuation. Example Jacobsthal outputs at modulus 2,4,8,16,32 are (1,1),(2,2),(3,2),(4,2),(5,2); at 3,9,27,81,243 the orders are 6,18,54,162,486. They are arithmetic clock readings, not a proof of any finite Fermat-prime cutoff or Chan–Pak spectrum.

## Distinct previous structures
- [Marked ramified corank shift](https://github.com/eliottcassidy2000/math/commit/5998106190e498fad115fd2d75af083ebee2b1cd): exact coordinates are preferable to estimating a decay rate. Here the nonunit coordinate really disappears at a finite sharp time, while the marked unit persists.
- [T5 kernel-volume and Fermat-clock recurrence](https://github.com/eliottcassidy2000/math/commit/b39949c67316f7fc3997402d290589d332e2bf59): tail and period are separate from primary Smith volume; preserve their CRT decomposition.
- [Gap-nine period/exception frontier](https://github.com/eliottcassidy2000/math/commit/d51f25947600ed3fb336a9585ada174c182d74ce): an eventually periodic clock must retain the genuine exceptions in the initial segment; this is a concrete exact version in a different deterministic recurrence.
- Peer [sharp ramified cyclotomic digit-sum valuation](https://github.com/eliottcassidy2000/each-problem/commit/673ae7da2b523432da7f52fc0eb3260e78ce85be) separates ramification precision from an ordinary p-read. The companion collision here instead reads the divided root difference (u^m−v^m)/(u−v), not either scalar factor. Neither proves a global arithmetic classification of tournaments.

The S86 numerical factorization H=63=7·9 alone does not establish that every realizing independence graph must have a K₃ component; no H=63 proof is inferred from the oblong clock.
