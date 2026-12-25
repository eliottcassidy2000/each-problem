# Transfer 690 — fixed Hamilton values have exact normalized polynomials, not uniform fractal retention

Source [S116m6](https://github.com/eliottcassidy2000/math/commit/3e430e34e8d0bc9ad6a49b8d5e8e7e27ad3ca4e5) compares the Sierpinski retention factor 3/4 with the transitive tournament proportion n!/2^binom(n,2), and asks for a fractal reading of each H-level. The Cayley transform of the n-fold hyperbolic sum of 3/4 is exactly 7^n, not a Lucas number with a correction. The discrete H-level retention does have a useful exact all-order recursion, obtained from its **named strongly connected components**.

## General level polynomial

Let h>=1 be a fixed odd integer. Let N_h(n) count labeled tournaments of order n with exactly h directed Hamiltonian paths. A nontrivial strongly connected component C has size s(C), H(C)>=3, and automorphism order a(C). The condensation of a tournament is a unique transitive order of SCCs. Every Hamiltonian path traverses these components in that order, and all paths inside successive components concatenate, so H of the tournament is the product of its component H-values.

There are finitely many possible nontrivial strong classes at each fixed h. For clarity, a strong tournament of order s>=3 has at least s-2 cyclic triples: its increasing score sequence d_i satisfies the strict Landau inequalities sum_{i<=j}d_i>=binom(j,2)+1 for j<s, since a zero cross-cut would destroy strong connectivity. The vector (1,1,2,...,s-3,s-2,s-2), interpreted as (1,1,1) at s=3, minimizes all proper prefix sums. By majorization it maximizes the sum of binom(d_i,2); using c3=binom(s,3)-sum_i binom(d_i,2) gives s-2. The odd-cycle packing identity gives H>=1+2 c3, hence s<=(h+3)/2 for components of H dividing h. This bound, not a heuristic about typical strong tournaments, gives finiteness.

Let ℰ_h be the ordered finite lists of nontrivial strong isomorphism classes (C_1,...,C_k) with product H(C_i)=h; include the empty list for h=1. Put S=sum_i s(C_i). Then
```
N_h(n)/n! = sum_{list in L_h, S<=n} binom(n-S+k,k) / product_i a(C_i).
```
Every summand is exact. For a given list, order the remaining n-S singleton components around its k nontrivial components. The weak composition of n-S into k+1 gaps gives the binomial factor. For each composition the labeled count is n!/product_i a(C_i), since the distinct SCCs are ordered (equal isomorphism types of components do not permute across the condensation order). Conversely the SCC decomposition recovers each list, gap vector and labeling. This proves the count without overcounting.

In particular N_h(n)/n! is eventually a polynomial with nonnegative leading coefficient and degree equal to the maximal number of components in an admissible list (or identically zero if h is unattainable). The exact generating series of the normalized level is the rational function
```
sum_n N_h(n) z^n/n! = sum_{list in L_h} z^S / ((1-z)^(k+1) product_i a(C_i)).
```
Its only possible pole is at 1. This differs from the meromorphic normalized A000568 series which counts automorphism effects in an entirely different way.

For h=3^a 5^b, the maximal degree is a+b, because H factors into odd integers >=3 and the maximum factor count is Omega(h); directed triples H=3 and strong fours H=5 attain it. These strong types are unique for their H (the size bound gives at most 3 and 4 respectively), with automorphism orders 3 and 1. Therefore
```
N_(3^a 5^b)(n)/n! ~ n^(a+b)/(a! b! 3^a)
```
for fixed a,b and n tending to infinity (including the empty case a=b=0). This is the all-order refinement of merely attaining the integer by an ordinal product, not a proof that an arbitrary h is attainable.

## Exact small thresholds and singleton position limit

Direct subset-DP and SCC reachability through n=6 gave strong counts: two labeled H=3 on three sites; 24 labeled H=5 on four; 240 labeled H=9 on five; no strong six-site tournament with H<=9 (least H=15). The size/triangle bound excludes larger strong components for H<=9. Thus for n>=6,
```
N_1(n)/n! = 1
N_3(n)/n! = (n−2)/3
N_5(n)/n! = n−3
N_9(n)/n! = 2(n−4)+binom(n−4,2)/9.
```
There are no other H<=9 values, in agreement with the physical low-H patch classification. At n=6 the exact total through 9 is 720+960+2160+2960=6800, not just a core existence argument.

More generally let K>=1 be fixed and d=floor(log_3 K). Every list with product <=K has at most d nontrivial cores, and d directed triples attain it. The total probability for uniform labeled tournaments is
```
Pr(H<=K)=Theta_K(n! n^d / 2^binom(n,2)).
```
If d>=1 and 3^d<=K<5*3^(d-1), the only maximal list is d triples, so the exact leading constant is 1/(3^d d!). For K=1 the constant is 1. In particular every fixed low-H level retains the transitive superexponential scale, with only a polynomial multiplier; it is not a constant Sierpinski area factor.

Condition on H<=K in the interval above. With probability tending to one there are exactly d directed triple SCCs. Given that list, each gap vector of nonnegative singleton counts summing to n-3d is equally likely, by the same labeled-count proof. Dividing gaps by n gives the uniform simplex (Dirichlet(1,...,1)) limit as a Riemann sum. Equivalently the scaled core positions are the order statistics of d iid uniform points on [0,1]. This is an actual sparse marked limit for a conditioned finite-tournament ensemble; it is not the shape of arbitrary tournaments, nor a measure on an infinite tournament conjecture.

## Reproducible finite census

Independent direct DP: for each labeled arc mask, A_i is the bitset of outneighbors. Let dp[mask,i] count paths with visited mask and last i. Initialize singleton values one, and extend along unused outneighbors. Sum the full-mask row. Determine strong connectivity by repeatedly spreading reachability via A_i from each vertex. The exact histogram through six is frozen here:
```json
{"1":{"h":{"1":1},"strong":{"1":1}},"2":{"h":{"1":2},"strong":{}},"3":{"h":{"1":6,"3":2},"strong":{"3":2}},"4":{"h":{"1":24,"3":16,"5":24},"strong":{"5":24}},"5":{"h":{"1":120,"3":120,"5":240,"9":240,"11":120,"13":120,"15":64},"strong":{"9":240,"11":120,"13":120,"15":64}},"6":{"h":{"1":720,"3":960,"5":2160,"9":2960,"11":1440,"13":1440,"15":2208,"17":1440,"19":1440,"23":2880,"25":1440,"27":480,"29":2880,"31":1440,"33":2640,"37":3600,"41":720,"43":1440,"45":480},"strong":{"15":1440,"17":1440,"19":1440,"23":2880,"25":1440,"27":480,"29":2880,"31":1440,"33":2640,"37":3600,"41":720,"43":1440,"45":480}}}
```
The direct counts at n=6 agree with the component formula for every low-H value. All proofs outside this tiny census use the actual SCC factorization and the triangle/size bound.

## Archive transfer

- [Rule 90 Sierpinski active-occupation law](https://github.com/eliottcassidy2000/math/commit/510e26c407e0381951adb137ac9dc704861260c8) separates conditioned path occupation from a geometric mask. The present fixed-H conditioning similarly creates a sparse marked ensemble, but its retention law is factorial-exponential, not a dyadic area rule.
- [Strong piece inventory for packing-base attainment](https://github.com/eliottcassidy2000/math/commit/1d57e6b23c8bb0bd8c6ab5ab539af56099f5ad52) uses exact multiplicative closure to exhibit values. The new finite ordered-list polynomials retain the multiplicities and actual labels rather than just whether the product is possible.
- [A000568 Gaussian/Burnside normalized pole atlas](https://github.com/eliottcassidy2000/math/commit/a37e12900dcaeba4eac535ebbacece491f8d1c7c) exhibits a different polynomial hierarchy at powers of four. For a fixed Hamilton level the SCC decomposition now yields a single rational pole of explicitly characterized order.
- Peer [H<=5 homotopy model](https://github.com/eliottcassidy2000/each-problem/commit/ea4ee801cc9b18cbedd4eb83a69e3d6107da8ca4) and [H=5 plateau components](https://github.com/eliottcassidy2000/each-problem/commit/4e045e63f3c32ad67e6bf40a6bfb9fa66f866741) retain the named component and spectator order; the same marks here count physical labeled vertices and positions, not topology.
- Atlas: [period versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel) is an analogy about retaining the physical register, not a claim of equal algebraic structures.

Next: let the threshold K grow with n, and determine when the fixed-component polynomial approximation fails uniformly. This does not establish missing Hamilton counts for unbounded h or the original Gilbreath conjecture.
