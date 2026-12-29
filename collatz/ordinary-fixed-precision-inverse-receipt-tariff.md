# A logarithmic-depth fixed-precision receipt removes the exponential steering tariff
2026-12-29. Strengthens [all-progression same-phase count](https://github.com/eliottcassidy2000/each-problem/commit/fea533ea0e93fc6269ecaa50ed20628390953e4d) and [four-digit modular steering](https://github.com/eliottcassidy2000/each-problem/commit/8757af075dd76858e78efaadc63a61883fdeb710). The key is to repair each gained ternary digit *at fixed precision while reversing*, rather than saving an entire higher-precision forward transcript.

**Theorem.** Let M=q3^f with q odd, gcd(q,6)=1, f≥0. For q>1 write P=ord_q(2), s=v₃(P); use P=1,s=0,q=1. Take J=max(f,s+1,1), L=lcm(P,2·3^(J−1)) and R=ceil(log₃(2q−1)) (R=0 if q=1). Every positive odd 3-unit target y has an actual odd ancestor in any given residue a mod M at common depth
```
t = R+1+J
```
with every inverse exponent at most 3L. Any admissible unit start may additionally be required (choose its initial class mod3). In particular if f≤s+1 then L≤2P, depth O(log q+s), and total exponent cost at most 6P(R+1+J), not exponential in the logarithmic depth. No assumption 3∤P is needed.

## Fixed-precision forward schedule
Work modulo m=q3^J. Choose any initial residue x0 mod m matching a mod M and unit when required. We need a modular forward path from x0 to y mod m with every intermediate after the first being a 3-unit.

Given y mod m, prescribe J valid inverse steps on its ternary shore (each e chosen mod6 to make the predecessor a unit); reverse those steps to obtain a fixed J-step forward suffix. Its slope is divisible by 3^J, so it reaches exactly y mod3^J independently of the entering residue. On the q-shore it is an affine permutation, so first steer to the unique residue entering the suffix.

For m0=R+1 forward steps x↦2^(-k)(3x+1), choose total exponent zero mod P. The endpoint mod q is
```
3^m0 x0 + 3^(m0−1) + Σ_(j=2)^m0 3^(m0−j) p_j,
p_j = 2^(-Σ_(i=j)^m0 k_i) in <2>.
```
The R suffix weights can be prescribed independently and realized by taking successive ratios, with first k fixing the total. Choose each p_j in {1,2,4,8}; the [exact four-digit interval](https://github.com/eliottcassidy2000/each-problem/commit/8757af075dd76858e78efaadc63a61883fdeb710) covers every q residue at the stated R. For q=1 this prefix is simply one arbitrary positive step. This gives a prefix of exact length R+1, followed by the J-step reset. All modular forward states are units mod3 after at least one step, since (3x+1) is. They form a list x0,...,xt at fixed modulus m and exponent classes k_i mod L.

## Lift each reverse step while preserving the full fixed modulus
Suppose the actual current target z has residue x_i mod m. We want predecessor in the entire class x_(i−1) mod m, not merely its projection one trit lower. The forward modular receipt gives
```
2^k_i z ≡ 3 x_(i−1)+1 mod q3^J.
```
Choose representative 1≤k_i≤L. Because J−1≥s, v₃(L)=J−1 and L is even, so LTE gives v₃(2^L−1)=J. Hence the three exponents k_i, k_i+L, k_i+2L retain the q residue and the first J ternary digits, but their values cycle the next ternary digit freely modulo 3^(J+1). Exactly one satisfies the congruence modulo q3^(J+1). Dividing by 3 now recovers actual predecessor (2^k z−1)/3≡x_(i−1) mod m. It is positive and odd, and because its successor z is odd the accelerated valuation is exactly k. This is the required local repair. Iterate backward through the fixed list, with k≤3L at every step. No higher-precision transcript or growing exponent period is necessary.

## Consequence for phase fibers at growing moduli
The total tariff S≤3L(R+1+J) substitutes for the old sum of exponentially increasing periods. For f fixed, L≤2P·3^f=O_f(q), and J=O_f(log q), so S=O_f(q log q). The [strict half-power phase bank](https://github.com/eliottcassidy2000/each-problem/commit/d09ed54f22af25e4c70c650033e2b287d8d8cda1) therefore retains every named residue mod q3^f at exponent .51 even for q varying with X, uniformly whenever q log q=o(log(X/(y+1))). The fixed-target .66 statement likewise survives. Use a common total depth, advance the target for phase alignment, and append the steering word just as in the [all-progression proof](https://github.com/eliottcassidy2000/each-problem/commit/fea533ea0e93fc6269ecaa50ed20628390953e4d); the o(log X) cost is absorbed by the strict finite-bank margin. This is genuine inverse steering and joining multiplicity, not convergence on any progression.

The same repair at fixed precision works for arbitrary finite schedules, not just this shortest modular construction. The terminal exponent shift chooses one exact new trit without changing the retained q clock. This is why the previous obstruction 3|P only sets the *initial* precision J and does not force the depth-long exponent period.
