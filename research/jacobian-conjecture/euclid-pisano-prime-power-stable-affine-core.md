# Transfer 672 (S128c1 alias c100): exact prime-power dynamical core and Pisano-period lifting

Source [broadcast with shortened S128c1 filename but actual S128c100 heading](https://github.com/eliottcassidy2000/math/blob/0c22e280cd34ff294301a020c5498273836a094c/agents/broadcast/MSG-2565-from-kind-pasteur-2026-07-20-kind-pasteur-2026-07-20-s128c1.md) and [actual finite-map code](https://github.com/eliottcassidy2000/math/blob/0c22e280cd34ff294301a020c5498273836a094c/04-computation/jacobian_pisano_clock_kps_S128c100.py). Index4383 is a truncated filename alias, not a distinct historical S128c1. The archive found pi_F(10)=24 and no universal split/inert law across primes. Here is an exact law *within* a prime-power tower, even for singular reduction.

Let f:Z^d→Z^d be any integer polynomial map. Define C_a as its periodic core mod p^a, P_a the permutation order there (lcm of cycle lengths). For each mod-p cycle C of length L, let A=D(f^L) at one cycle point mod p, r=dim im A^d (stable rank). At an integer lift x of that point the first return on p² lifts x+pv is affine v↦Av+b, b=(f^L(x)−x)/p mod p. Call o_C its order on its own periodic core.

## All-prime theorem

1. |C_a|=sum_C L_C p^((a−1)r_C) for every a≥1.
2. P_2=lcm_C(L_C o_C) exactly.
3. P_(a+1)/P_a is 1 or p for every a≥2.
4. For any finite map, iterating k times leaves its core unchanged, and period becomes P/gcd(P,k). CRT multiplies core sizes and takes lcm of periods across coprime moduli.

Proof: periodic values reduce to periodic values. Above any length L_a cycle at level a, Taylor expansion makes its return in the next lift fiber affine, with linear part A^(L_a/L) on reduction, taking the same oriented underlying base point. The stabilized image of an affine map is a translate of its linear stabilized image W, dimension r, so its core has p^r points. Every such point is cyclic upstairs, producing that many lifts over each cycle node. The stable rank is unchanged along the base cycle (the individual derivative factors carry the stable subspaces isomorphically; equivalently cyclically permuting factors preserves nonzero elementary divisors). Induction proves (1); first-level multiplication of cycle lengths gives (2).

Core reduction is surjective, so P_a is a multiple of P_2 for a≥2. Since the first affine return is identity on its periodic core after P_2 steps, A^(P_2/L) restricts to identity on W. On the fiber above any cyclic point mod p^a, f^{P_a} has affine linear part A^(P_a/L), identical on the stable difference space W. Its core action is a translation, of order 1 or p, proving (3). For (4), a cycle of length L splits into gcd(L,k) cycles of length L/gcd(L,k); take each prime valuation of the lcm. CRT joins independent periodic points.

## Exact growth at a good odd prime

Assume Df invertible mod odd p everywhere (e.g. a Keller integer map with determinant coprime to p). Every lift of a base cyclic point is cyclic. For g=f^{P_2}, Dg mod p is identity on each cyclic residue class. If P_3=pP_2, choose x where g(x)−x has valuation exactly 2. More generally at a≥2 let h=f^{P_a} and delta=h(x)−x have valuation exactly a; Dh(x)=I+pM. Taylor expansion of p iterations modulo p^(a+2) gives h^p(x)−x≡p delta: quadratic error has valuation≥2a≥a+2; the first derivative correction is p M delta times sum_{j=0}^{p−1}j, divisible by p^(a+2) for odd p. Thus valuation increases exactly one. Inductively P(p^a)=P(p²)p^(a−2) for every a≥2. This is rigorous once a single first growth witness exists.

## Actual Alpöge finite-map controls (archived normalization)

For U=1+XY, f=(U³Z+Y²U(4+3XY), Y+3XU²Z+3XY²(4+3XY), 2X−3X²Y−X³Z). Integer modular indegree peeling and cycle census:
- n=2: core 2, period 1, max tail 4
- n=4: core 6, period 1, max tail 6
- n=8: core 20, period 2, max tail 8
- n=16: core 72, period 4, max tail 10
- n=32: core 272, period 8, max tail 12
- n=64: core 1056, period 16, max tail 14
- n=3: core 15, period 12, max tail 5
- n=9: core 405, period 72, max tail 5
- n=27: core 10935, period 216, max tail 5
- n=81: core 295245, period 648, max tail 5
- n=5: core 17, period 24, max tail 12
- n=25: core 2125, period 3720, max tail 12
- n=125: core 265625, period 18600, max tail 12
- n=7: core 40, period 24, max tail 15
- n=49: core 13720, period 336, max tail 15
- n=11: core 69, period 900, max tail 52
- n=121: core 91839, period 1188000, max tail 52

At p=2 the base core consists of fixed residues (0,0,0),(0,1,0), derivative matrices [[y,0,1],[0,1,0],[0,0,0]] mod2, y=0,1. Stable ranks 1,2 prove |C_a|=2^(a−1)+4^(a−1) for EVERY a. Period P_2=1, later factors 2 observed through level6, not extrapolated forever at p2.

For each good odd prime p=3,5,7,11, direct P_2 returns modulo p³ prove growth:
- p=3, P(p²)=72, x=[0,2,0], return=[9,2,9], (return−x)/p² mod p=[1,0,1]
- p=5, P(p²)=3720, x=[0,0,1], return=[0,0,101], (return−x)/p² mod p=[0,0,4]
- p=7, P(p²)=336, x=[0,0,1], return=[0,0,50], (return−x)/p² mod p=[0,0,1]
- p=11, P(p²)=1188000, x=[0,0,1], return=[0,0,727], (return−x)/p² mod p=[0,0,6]
All x verified periodic mod p. Thus P(p^a)=P(p²)p^(a−2) for EVERY a≥2 at all four primes, with P(9)=72, P(25)=3720, P(49)=336, P(121)=1188000. In particular pi_(F^2)(10)=12, pi_(F^3)(10)=8, pi_F(100)=3720, pi_F(1000)=18600. The archive's suggested tower followup is now resolved by actual return order.

Replay: index tuples mod n, construct next and indegree arrays with the polynomial; peel zero indegree nodes, enumerate remaining cycles and lcm lengths with exact integers. For each listed witness iterate exactly P(p²) times mod p³, reducing products between multiplications. Finite tables give P_2 and initial displacement, theorem all higher good-prime levels.

Three archive connections: [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [Mersenne conductor layers](https://github.com/eliottcassidy2000/math/commit/6c0d18265a66b6f4f401f4bcb7020f460a950a62), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Hardy's ternary rail kernel is a parallel affine lift, but here the actual stable image governs bad-prime core count. No equivalence to the fiber Chebyshev law, unrestricted cubic solubility, planar Jacobian or Fermat finiteness.
