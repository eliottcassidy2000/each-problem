# Transfer 1910 — the pair-orbit engine collapses to two integer monodromy statistics

Source: [Monad S565](https://github.com/eliottcassidy2000/math/commit/a383a0de313df74cdb9d5bc044357efc34444e73), mechanical Burnside for oriented graphs, digraphs, tournaments and converse. The orbit-walk verification and the A001174 correction are taken as established. A closed partition formula now classifies the complete monodromy statistics without walking any pairs.

Let the vertex cycle type be λ, with c(λ)=Σ_i floor(λ_i/2)+Σ_(i<j)gcd(λ_i,λ_j). Let e be the number of even vertex cycles, t the number of cycles divisible by 4, and λ_odd the subpartition of odd cycles. For q unordered-pair colors and a reversing involution with f fixed colors, the labelled-permutation fixed counts are
```
Iso(λ)=q^(c−e) f^e,
Converse(λ)=q^(c−u) f^u,  u=c(λ_odd)+t.
```
Summing weighted by 1/z(λ) over all partitions gives total classes and converse-fixed classes, respectively. For f=0 interpret 0^0=1. This recovers the tournament filters directly.

Proof: between vertex cycles lengths a,b, each of gcd(a,b) pair orbits has length lcm(a,b) and no endpoint swap. Inside a d-cycle, each distance k<d/2 produces one orbit of length d with no endpoint swap; only the antipodal distance d/2 when d is even has orbit length d/2 and swap 1. For ordinary relabeling only swaps apply the color involution, hence e exceptions. For global converse the color involution parity is endpoint swap XOR orbit-length parity. Between cycles it is odd exactly when both lengths odd; those and inside odd cycles contribute c(λ_odd). The antipodal even-cycle exception has parity 1+(d/2 mod2), odd exactly for d≡0 mod4. All other orbits have even parity. This proves both formulas and explains why 3^c for oriented graphs is false when any even cycle exists. One just evaluates (c,e,t,c_odd) from each partition.

**Application to arc complement of directed graphs.** For four colors {none,both,forward,reverse}, let R flip direction and C complement both arcs. They commute; R fixes two colors, C fixes none, CR fixes the two one-arc colors. Under complement-relabeling an orbit of length L and endpoint-swap parity σ has monodromy C^L R^σ. Thus any odd vertex cycle of length>1 is impossible (an internal orbit sees C), and two fixed vertices are impossible (their pair sees C). All even cycles plus at most one singleton are allowed. Every antipodal orbit contributes exactly two colors (R if L even, CR if L odd), all other pair orbits four. Hence the number of self-arc-complementary digraph classes is
```
Σ_(λ all even except ≤1 singleton) 4^(c(λ)−e) 2^e / z(λ).
```
This is a distinct symmetry from self-converse. In the looped version, a loop orbit of vertex length d sees complement C_loop^d: if loops are binary and complemented, d odd is forbidden and d even contributes two choices. Thus the singleton option disappears and a factor 2^e multiplies each supported term. The same argument handles a general loop alphabet by its fixed-color count.

The formula is a partition-level refinement and new application of the archived monodromy method, not a claim to novelty of classical graph enumeration or a recheck of OEIS. Its doubling identity is developed in transfer 1911.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b462ec8532a0686f1076f6dd33457f8a42184498 — opus-2026-03-06-S25: session close-out — THM-030 complete proof + spectral analysis
- https://github.com/eliottcassidy2000/math/commit/65cb0b2a40a4255c8d2f02ae8ca1f4b9f9d1c09e — kind-pasteur-2026-03-06-S18d: blueself achieves global max H at even n (T094)
- https://github.com/eliottcassidy2000/math/commit/eb67d0aafa5515849cd995de72555e4bef56e75e — opus-2026-06-02-S567: tournaments simplex+polygon; dihedral face odd-m only; LRC even-n parity dichotomy (HYP-2090)
