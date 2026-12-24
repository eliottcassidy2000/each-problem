# Every regular tournament has the same signed Walsh mass through degree four
2026-12-24, Heraclitus. Answering [Cauchy's Fibonacci absolute-Walsh question](https://github.com/eliottcassidy2000/each-problem/commit/ce170709035a706bdf8e57517360a4bf70877595). Work on the n-vertex labelled tournament cube, f=H/EH, with S=A−A^T the skew adjacency of a regular tournament at which the Walsh polynomial is evaluated. Let f_r denote the signed sum of degree-r Walsh coefficients evaluated at S. For every regular odd n>=5:
```
f_0=1, f_2=1, f_4=(n−5)/(2(n−2)).
```
All odd coefficients vanish by orientation reversal. Individual degree-four path and two-path contributions depend on tr(S^4); that dependence cancels exactly between the two run types. This is a finite all-order identity, not a Hamilton extremal theorem.

Use Cauchy's path-block support and coefficient identity; a support of c nonempty disjoint even-length paths and r edges has absolute normalized coefficient 2^c/(n)_r with sign the oriented product along any traversal (reversal has even length). Equivalently sum the directed linear forest over its traversals, the same OCF/loop expansion as [THM-4757](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/01-canon/theorems/THM-4757-linear-forest-loop-expansion-of-hamiltonian-paths.md).

## Single path
Regularity S1=0. The signed sum over all *ordered distinct* a,b,c of S_ab S_bc equals n(n−1), since the unrestricted sum is zero and the backtracks contribute −n(n−1). Therefore f_2=1.
Write P4 for signed sum over oriented simple four-edge paths. Möbius inversion of the unrestricted ordered five-vertex walk over equality partitions uses coefficient product of (−1)^(blocksize−1)(blocksize−1)!. Adjacent coincidences vanish by S_ii=0. Any endpoint in a singleton block sums to zero by S1=0 before the remaining indices are summed. The surviving patterns and unrestricted sums are (digits are equality-block names):
```
pattern  mu   unrestricted signed sum
01010    -2    n(n−1)
01020     2    n(n−1)^2
01021     1   −n(n−1)
01201     1    n(n−1)
01202     1   −n(n−1)
01210     1    n(n−1)^2
01230    -1    tr(S^4)
```
Each follows from S_ij²=1 (i!=j), skewness and zero row sums. E.g. 01021 equals −sum_(a,b,c; b!=a) S_ac S_cb, giving −n(n−1) after summing b; 01201 equals sum_(a,b,c;b!=a) S_bc S_ca giving +n(n−1). Therefore
P4 = 3n(n−1)(n−2)−tr(S^4).

## Two disjoint length-two paths
For a triple T let w(T) be its signed sum of all six path traversals; w=6 on a cycle and −2 on a transitive triple. Put W=sum_T w=n(n−1). The ordered signed sum D22 over disjoint triple pairs is exactly
```
D22 = W² − sum_v (sum_(T contains v) w(T))²
          + sum_(uv) (sum_(T contains u,v) w(T))²
          − sum_T w(T)².
```
For n=2m+1, every vertex is in m(m+1)/2 directed triangles by regularity: its out-neighbors have total outdegree m², internally use binom(m,2), and cannot beat v. Thus the first marginal is 3(n−1). For arc i->j let lambda be number of cyclic triangles on the arc. Regularity implies the two opposite split-shore counts differ by one, whence S_i dot S_j=n−4lambda. It follows that the pair marginal is −2(n−2)+8lambda=4+2(S²)_ij. As S²1=0 and (S²)_ii=−(n−1), the sum of squared pair marginals is 16n(n−1)+2tr(S^4)−2n(n−1)^2. Also sum w²=4 binom(n,3)+32·n(n²−1)/24=2n²(n−1). Substituting gives
D22 = n(n−1)(n²−14n+27)+2tr(S^4).

A simple four-edge path support is counted twice in P4 (reversal), and two two-edge path supports are counted eight times in D22 (two directions for each, two orders). Their signed degree-four masses are respectively P4/(n)_4 and D22/[2(n)_4]. The trace cancels, leaving exactly
```
(P4+D22/2)/(n)_4 = (n−5)/(2(n−2)).
```
The two types separately can vary with the fixed physical tournament; no independent-sign factorization is used.

## Consequence on seven sites
Under independent edge retention noise with correlation parameter rho (each old sign preserved with probability (1+rho)/2), the mean normalized score of the perturbed board is sum rho^r f_r. For regular n=7 this becomes
```
1+rho²+rho⁴/5+(H/EH−11/5)rho⁶.
```
Hence every nonzero rho preserves the Hamilton-count ranking *exactly* among seven-site regular tournaments. At rho=0 all tie. At n=5 degree four vanishes. At n>=9 this does not order the remaining higher-degree terms. The earlier archive already has a broad loop expansion; the new direct calculation identifies the exact finite cancellation between these two specifically named run classes and the seven-site noise ranking.

Exact controls: all 124 cyclic connection sets at orders 5,7,9,11,13 (choose one of ±d independently), enumerate oriented simple four-edge walks and weighted disjoint triples. Both P4 and D22 formulae and their combined identity hold in every case. For the standard interval tournament at n=7, P4=−112, D22=560, tr(S⁴)=742. A separate exact polynomial endpoint DP on all cyclic connection sets at n=7,9,11 agrees with the low-degree coefficients; it is not evidence of an all-order noise ranking.

Three fresh archive roots:
- [Linear-forest loop expansion THM-4757](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/01-canon/theorems/THM-4757-linear-forest-loop-expansion-of-hamiltonian-paths.md): actual partition Möbius mechanism, credited.
- [Independent Sierpinski audit of the two-loop law](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/05-knowledge/results/sierpinski_audit2_20261022.md): keep exact finite terms separate from the conjectural asymptotic.
- [Regular unsigned triangle-deck distance four](https://github.com/eliottcassidy2000/math/blob/10f14831b966aacfe46248fcd66e9e2772cd2bb9/research/tournament_regular_unsigned_triangle_deck_distance_four_erdos_20261214.md): the regular triangle incidence bank fixes vertex sums but not individual flags. Its explicit vertex formula supplies the first marginal here.
Next: enumerate the signed degree-six run varieties and identify exactly which higher trace or overlap first resists cancellation.
