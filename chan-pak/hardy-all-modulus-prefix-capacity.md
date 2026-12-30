# All-modulus height capacity via a finite mixing automaton

This extends [Littlewood's marked capacity](https://github.com/eliottcassidy2000/each-problem/commit/7c67b56c4988aeeab08aa1427ee6732a55823e91) beyond the hypothesis q|h, using [Fermat's joint modular image](https://github.com/eliottcassidy2000/each-problem/commit/2920e8a4b4e7675501d3227f970f0c352e53b113) and [Hardy's radical-inverse count](https://github.com/eliottcassidy2000/each-problem/commit/f1058546bad77b392a70704a1dbddb8a4e2c2d09).

Let F(L)=h f(L-1)+RL-e(L mod 2) as in the cited sources; h odd, R>0, R-e even. Write
c0=log((R+h/2)/R)/h, c1=log((R+h)/(R+h/2))/h.
Let M=2^k q (q odd), d=gcd(h,R,q). For prescribed b=0 or1, a mod M, the number of parameters with F(L)<=X, L mod2=b, F(L)=a mod M has asymptotic
[
X c_b (d/q) 1_{d|a+eb} \times
\begin{cases}1&k=0,\\2^{1-k}1_{a\text{ odd}}&k\ge1.\end{cases}
 + O_{h,R,e,M}(X^{1-\eta_M})
]
for some eta_M>0. Thus **no divisibility hypothesis q|h is needed**. It applies to actual integer heights, counting parameters with multiplicity, not distinct attained heights.

## Mixing proof
Put m=lcm(2,M), consider states (n mod m,f(n) mod m) with f odd. The fair-bit transitions append b to the binary address:
(n,z) -> (2n+b,z+(1-b)(n+(n mod2))) mod m.
Each target has exactly two incoming edges (the digit is forced by its n parity; two preimages of n, each determining a unique odd z). Consequently the uniform measure on m²/2 states is stationary.

Every state is reachable from (0,1) by the joint modular universality loop of Fermat's cited proof. To recall why: write m=2^j q. Append 1^a0^j with a>=2 and q|2^a-1. From n=0 mod m this returns to n=0, increases z by (2^a-1)(2^j-1)+1, and that increment has gcd 2 with m (if j=1 it equals 2^a, otherwise it is 2 mod4; it is 1 mod q). Repeat to generate all odd z. Append a fixed-width binary word addressing any target n; its z shift is independent of the old z. Thus all states are accessible. The full-support stationary measure implies strong connectivity: a finite chain's transient states have zero stationary mass, so the reachable graph must be a single recurrent class. The all-zero digit loops at (0,1), proving aperiodicity. There are C<infinity and theta in (0,1) depending only on m such that after K free digits TV distance from uniform is <=C theta^K. One direct certificate chooses a common length D large enough to reach (0,1) and then every target, padding with its loop; each entry of P^D is >=2^-D.

Fix a suffix of J binary digits, J>=max(1,k). Starting from uniform, the odd-q components remain independent and uniform jointly after that suffix, conditional on the prior n parity and dyadic components: multiplication of n by 2 is invertible mod q, and z undergoes translation. The dyadic f component remains uniform on odd values because every translation is even and n is independent of the original z. The dyadic n component is fixed once the suffix length is >=k. Therefore F(L) mod q is uniform on the coset -eb mod d; mod2^k it is independently uniform on odd residues (h odd invertible). This is the exact factor in the theorem, conditional on *any* such suffix.

Quantitative count: for r modulo B=2^J, write n=Bu+r. To count n<=Y in that class, decompose u<=floor((Y-r)/B) into disjoint binary prefix cylinders with distinct free suffix lengths K. On each cylinder start from its fixed leading prefix, mix K free bits, append r. Total error on this arithmetic progression is bounded by C sum_K (2 theta)^K or a harmless larger bound O((1+Y/B)^{1-delta}), where 0<delta<min(1,-log2 theta). The number of admissible u is multiplied by the exact conditional factor above. Use the same upper and lower height squeeze as Hardy: F(n+1)=n[R+h(1-v(n))]+O(log(n+2)), v within 1/B of the reversed J-bit fraction. The count in each suffix is obtained from Y=X/(R+h(1-v_J(r))) with slope/height errors summing to O(X/B+log X+B). The mixing errors sum to O(B (1+X/B)^{1-delta}). Take B comparable to sqrt X. The Riemann integral over the selected parity half is c_b. This gives eta_M=delta/2. No bound uniform in growing M is claimed; the q|h case retains Littlewood's stronger elementary sqrt error.

## Finite necessary capacity bank
For a finite bank let g_i=gcd(h_i,R_i), all odd, and D=lcm_i g_i. Eventual coverage requires for every a mod D
[
2\sum_i g_i\sum_{b:g_i|a+e_i b}c_{i,b}\ge 1.
]
These finitely many inequalities are equivalent to **all** necessary asymptotic residue-capacity inequalities, even those with q not dividing the h_i: projection to any q averages the D-inequalities over compatible a, since d_i=gcd(g_i,q); powers of two cancel against the odd-target class size. They do not suffice for coverage; distinct prefixes may attain the same heights or leave isolated holes.

## Checks and sources
Exhaustive binary-state BFS at all 50 even moduli m=2,4,...,100 reaches every one of the 85,850 states, with maximum first-access depth 18. For h=11,R=13,e=1, at X=2e6 we directly accumulated both parity branches modulo 3,9,10,12,14,18,20,22,27,34,39,50,77,99 using n<=300000. Moduli with q not dividing h exhibit appreciable finite mixing effects (e.g. maximum per-bin deviations 2211.89 at 3, 3557.20 at 14, 4.76 at 22); this is why simply asserting the sqrt error without a mixing proof is unsafe.

Three archive lenses: [deep clocks and Kummer ghost](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3). The physical suffix is simultaneously a reversed real slope and a local arithmetic mark; only after conditioning on it does a finite Markov chain supply the uniform residue law.

Next: use the finite residue capacity inequalities to optimize a candidate prefix bank, then separately measure collisions. No Chan–Pak solution.
