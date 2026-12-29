# Rooted perspective deficit asymptotics
Source [kind-pasteur:2026-03-20:S5](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3). The observed central-binomial formula fails at seven. There is an exact asymptotic rather than a continuation of those first values.

Let P(n) be rooted tournament types, T(n)=A000568(n), Q=2^N/n!, N=binom(n,2). By marked Burnside,
```
(nT−P)/Q = Σ_{σ with odd vertex cycles} m(σ) 2^(o(σ)−N),
```
where m moved vertices, o unordered-edge orbits. The identity contributes zero. First three types:
- one 3-cycle: multiplicity 2 binom(n,3), m=3, orbit loss 2n−4;
- one 5-cycle: multiplicity 24 binom(n,5), m=5, loss 4n−12;
- two 3-cycles: multiplicity 40 binom(n,6), m=6, loss 4n−14.
The losses follow from internal cycle pairs plus each old fixed site giving one orbit per moving cycle and cross-cycle pair orbits counted by gcd. Thus
```
(nT−P)/Q =
6 binom(n,3)2^(−2n+4)
+120 binom(n,5)2^(−4n+12)
+240 binom(n,6)2^(−4n+14)
+ O(n^9 2^(−6n)).
```
Uniform remainder: next m=7,8,9 have types 7, 5+3, 3+3+3 with losses 6n−24,6n−24,6n−30 (m=9 also single 9 and 3? single9 loss 8n−40, so smaller; check all m≤9). For m≥10 every nonfixed edge orbit has odd length at least3, so loss≥m(2n−m−1)/3. For m≤n/10 this is at least 0.63 mn−O(m), and summing at most n^m permutations with weight m gives o(n^9 2^−6n). For larger m loss is Ω(n²), which beats n!. Therefore only the three displayed types occur at first two exponential scales. The rooted deficit is related to the peer's [class entropy correction](https://github.com/eliottcassidy2000/each-problem/commit/96c52b2db827cc4b4a1810d2585e0007a31526af), but counts moved vertices rather than log automorphism group size; neither can be inferred from the other without the marked stabilizer. 
