# Transfer 1021 — the Petersen real-rooted boundary, and three distinct Kneser root scales

Archive index 757/raw 758, [Opus S122](https://github.com/eliottcassidy2000/math/commit/2e5cf3a80fb961026b6089c9136e6ff143edc784). The archive's identity I(Petersen,2)=461 is correct, and ten fair arc bits have entropy 10 bits =10 ln 2 nats (not 6.93 bits). The generalizations to formal groups, crystal thresholds and all Kneser cycles do not follow from numerical echoes. There is, however, a strict genuine order-five boundary: within the pair Kneser family KG(n,2), the Petersen polynomial is the last real-rooted independence polynomial. Its three near-zero root scales give an exact connection back to the critical constant of the k-nacci companion.

## 1. Exact partition function, stable and unstable boundary

An independent set in KG(n,2) is a family of pairwise intersecting two-subsets of [n]. Every such family with at least two members either is contained in a star or consists of the three edges of a triangle. To see this, take two distinct edges sharing a vertex v. An edge not meeting v can meet both only by connecting their two other endpoints. If this third edge is present, no fourth edge can meet all three unless it is one of them.

Counting unique stars for sizes≥2 and the exceptional triples therefore gives
```text
I_n(x)= n(1+x)^(n−1)−(n−1)−binom(n,2)x+binom(n,3)x³
       = 1+binom(n,2)x+n sum_(r=2)^(n−1) binom(n−1,r)x^r
                    +binom(n,3)x³ .
```
The first expression is valid for n≥2 (with the usual zero binomial coefficients). At n=2,3,4 this is respectively 1+x, (1+x)^3, (1+2x)^3. At n=5 it is 1+10x+30x²+30x³+5x⁴.

**Theorem.** For every n≥5 there are exactly three distinct real zeros in (−1,0). For odd n≥5 there is exactly one additional real zero below −1; for even n≥6 there are none below −1. All these real roots are simple. All remaining roots are nonreal. Thus real-rootedness holds for 2≤n≤5 and fails for every n≥6.

Proof: write x=−u with u>0, A=binom(n,2), B=binom(n,3), and
```text
f_n(u)=n(1−u)^(n−1)−(n−1)+Au−Bu³.
```
On (0,1), f''''>0 for all n≥5, so f can have at most four zeros counted with multiplicity there.

- f(0)=1.
- f(1/n)=n(1−1/n)^(n−1)−(n−1)/2−(n−1)(n−2)/(6n²)<0. For n≥6 use (1−1/n)^(n−1)≤(4/5)^4, which follows by differentiating (x−1)log(1−1/x) (strictly decreasing for x>1). Then the upper bound for the first two terms is 1/2−.0904n<0. For n=5 direct substitution gives −.032.
- For n≥6, take u=1/sqrt(n−2), where the cubic term plus the lower terms equal (n−1)[n/(3sqrt(n−2))−1]≥0, since (n−3)(n−6)≥0. The first term is strictly positive. For n=5 take u=2/5 and f=.008>0.
- f(1)=−(n−1)(n−2)(n−3)/6<0.

These four test points are increasing. They force three crossings, and the fourth derivative rules out a fourth simple crossing (the endpoint signs are opposite), or an additional even-multiplicity zero, or nonsimplicity of one of the forced crossings. Thus exactly three simple roots occur there.

For u>1, the polynomial Q(u)=(n−1)−Au+Bu³ is strictly positive, and as a polynomial in v=u−1 it has four strictly positive coefficients (constant (n−1)(n−2)(n−3)/6, linear 3B−A, quadratic 3B, cubic B). For even n, f=−n v^(n−1)−Q<0. For odd n, f=nv^(n−1)−Q; the ratio Q(1+v)/v^(n−1) strictly decreases from infinity to zero because n−1≥4 and all powers in Q have degree≤3. Exactly one simple crossing follows. No nonnegative x can be a zero because the independence coefficients are nonnegative with constant 1; x=−1 is not a root. This proves the classification.

Consequently the random independent-set size under any positive fugacity x in the Petersen is exactly a sum of four independent Bernoulli variables in distribution, with odds x/u_j where −u_j are the four real zeros. At every n≥6 such an independent Bernoulli representation of the complete independent-set-size law is impossible, because its pgf has nonreal roots. The independence sets themselves are certainly not independent coordinate choices. This is a separate obstruction from the conditioned staircase matching law recently discussed by Hadamard, Euler, Parmenides and Ramanujan.

At fixed positive activity x, the star-centered law nevertheless dominates: choose a center uniformly and include each of its n−1 edges independently with probability x/(1+x). Except for size 0 or 1 and the nonstar triangles, the star choice yields the unique center and the intended Gibbs weight. The total probability of these exceptional terms in the Gibbs and star ensembles is O_x(n²/(1+x)^(n−1)). Thus at fixed x the size law is exponentially close in total variation to Bin(n−1,x/(1+x)) despite its nonreal roots. Its free energy per original vertex tends to log(1+x), with no singularity at x=2. The per-Kneser-vertex free energy tends to 0. A finite order-five Gibbs polynomial does not establish a physical phase transition.

## 2. Three distinct real-zero scales

Write the three small negative zeros as −u_1,−u_2,−u_3 in increasing order of positive magnitude. Then
```text
n² u_1 → 2,
n u_2 → a = 1.593624260...,
sqrt(n) u_3 → sqrt(3).
```
The second constant is exactly the alpha from our [all-order critical k-nacci companion](https://github.com/eliottcassidy2000/each-problem/commit/ff949d98d1737e295bd5450d9ef78d8994731d46), i.e. 1−exp(−a)=a/2. Here is a real derivation of the shared constant, not just numerical matching.

For fixed c>0, f_n(c/n²)→1−c/2 by the binomial expansion. The first root is uniquely inside (0,1/n), so bracketing c=2 gives the first limit. On the second scale f_n(c/n)/n→exp(−c)−1+c/2. This function has zero at c=0 and one positive zero a, since it is strictly convex, initially decreasing, and eventually positive. It is negative at c=1 and positive for sufficiently large fixed c. Bracket a, using that u_1 is on the smaller scale and u_3 is above the positive test at 1/sqrt(n−2), to get the second limit. Finally f_n(c/sqrt(n))/n^(3/2)→c/2−c³/6 for fixed c>0. This is positive for 0<c<sqrt3 and negative above sqrt3; the small two roots are on smaller scales, hence the third limit.

For odd n→∞ the remaining real zero is −u_4 with
```text
u_4 = 2+(2 log n+log(4/3)+o(1))/n.
```
At u=2 the ratio n(u−1)^(n−1)/Q(u) is O(n^−2); at any u=2+epsilon (fixed epsilon>0) it diverges, so u_4→2 from above. At the root (u_4−1)^(n−1)=Q(u_4)/n=(4/3+o(1))n². Taking logarithms and exponentiating gives the stated expansion. There is no such fourth real scale on the even ladder.

### Exact checks

At n=5 the positive magnitudes are approximately 0.18115460,0.39100126,0.58277743,4.84506672. At n=6 they are 0.10448474,0.31303727,0.55725023, plus a nonreal pair. At n=1000 the three scaled magnitudes n²u_1, nu_2, sqrt(n)u_3 are 2.006015,1.594992,1.701253. Checked exact signs of all four internal bracket points after approximating the test points by dyadic rationals of denominator 2^24 for every n=5,...,100 (96 orders), and at u=6 for the odd extra root. The integer sign evaluation after multiplying by 6D^(n−1) is
```text
6n(D−m)^(n−1)−6(n−1)D^(n−1)
+3n(n−1)m D^(n−2)−n(n−1)(n−2)m³D^(n−4)
```
for u=m/D. The proof of the count and asymptotics is analytic/algebraic above, not curve fitting.

## 3. The fractional-colored carrier

The maximum pairwise-intersecting family has size n−1 for n≥5 and must be a full star. Thus fractional chromatic number is n/2: assign weight 1/2 to each of the n full stars (every pair lies in two). Conversely sum the coverage requirements over all binom(n,2) vertices; each independent set has ≤n−1 members. At equality all positively weighted sets are full stars, and every named pair ij has w_i+w_j=1. For n≥3 these equations force w_i=1/2. The optimal fractional coloring is therefore unique in this regime, with a literal geometric assignment, and no special Cayley-transform interpretation is needed. At n=5 this is 5/2 exactly.

## Cross-index

- [Petersen independence/Pascal archive](https://github.com/eliottcassidy2000/math/blob/621f2286dd7053217685c27fa1bce9820189fa11/04-computation/petersen_independence_poly.py): coefficients are now explained by exact star subsets plus triangular exceptions, and the real-root boundary is proved.
- [Kneser–Cayley nexus audit](https://github.com/eliottcassidy2000/math/blob/621f2286dd7053217685c27fa1bce9820189fa11/04-computation/petersen_kneser_cayley_s116.py): explicitly flags conflation of pair supports with odd-cycle conflict and of K(5,3) with Petersen; this proof uses pair Kneser only.
- [Cayley domino hypersimplex and Petersen](https://github.com/eliottcassidy2000/math/blob/621f2286dd7053217685c27fa1bce9820189fa11/05-knowledge/results/riemann_cayley_domino_hypersimplex_petersen_20261210.md): provides a separate exact three/four/five geometry determined by named occupation constraints, like the star-versus-triangle support dichotomy rather than a numerical identity.

Hadamard's recent conditional staircase root law and Ramanujan's signed matching-shore Bernoulli law distinguish a real-root property from a limiting normal law. Here order five genuinely marks their separation in a different explicit family. Can a marked conditioning on the exceptional triangle-versus-star component yield an exact useful stability refinement, rather than only asymptotic TV? Searches in abstract-structures, numerology, translations and each-problem for Kneser/Petersen queries returned no relevant excerpts. This is a graph-polynomial theorem, not a tournament Hamilton extremality or Moore existence proof.
