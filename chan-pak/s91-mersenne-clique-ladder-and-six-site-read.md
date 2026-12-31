# S91: Mersenne/Fermat clique ladder and the next named-code boundary

Source [S91](https://github.com/eliottcassidy2000/math/commit/a3edd35acafad541fe5e3bfab1f8e82563e03080). The archive's 7,21,63 numerology does not prove any unrestricted Hamilton exclusion, and its old extremal limit e is superseded by the later asymptotic distinction. Here are two literal finite or structural consequences of the 2/3/5/7 theme.

## 1. Primitive prime orders force larger strong components

Let H count ordered directed Hamilton paths and Omega be the intersection graph of directed odd simple cycles. Strong components form an ordered sum, so H is the product of their individual H counts. Every strong tournament is vertex-pancyclic (Moon), hence a vertex of a strong s-site component lies on at least floor((s−1)/2) different odd cycles. These constitute a clique. If omega(Omega)<=K, every nontrivial component has s<=2K+2. Consequently each prime factor of H is at most (2K+2)!, independent of how many components occur.

By the classical [Bang–Zsigmondy primitive-divisor theorem](https://www.maths.ed.ac.uk/~chris/papers/n_squared6.pdf), 2^r−1 has a prime divisor of order exactly r for r>=2 except r=6. Such a prime is congruent to1 mod r. Thus if H=2^r−1 or is any multiple of it, then
```
(2K+2)! >= r+1 (r>=2,r!=6).
```
More directly, for any prime divisor p of H some strong component must have s!>=p, and omega>=floor((s−1)/2). Every prime factor of a Fermat number F_j=2^(2^j)+1 has order exactly 2^(j+1), because its square power returns to1 and the intermediate power is −1. Therefore H divisible by F_j forces (2K+2)!>=2^(j+1)+1. K is unbounded along unbounded Fermat indices or Mersenne exponents (if realized). For a Mersenne prime the stronger p=2^r−1 gives K of order at least r/log r; for prime F_j it gives at least order 2^j/j. These are necessary complexity bounds, not existence claims or a proof that there are exactly five Fermat primes.

An elementary exact finite algorithm is available for each bounded K without Zsigmondy: list the prime factors P of all permitted strong-component H counts (there are only finitely many sizes). Set C=prod_(p in P) p^v_p(2^ord_p(2)−1). For any P-smooth 2^r−1, LTE gives its p-valuation <=v_p(2^ord−1)+v_p(r), hence 2^r−1<=Cr. The same upper bound holds for P-smooth 2^r+1, using 2^(ord/2)+1 if the order is even and the plus congruence holds. This provides a finite complete exponent cutoff, not a conjectural growth extrapolation.

In the [already classified omega<=5 class](https://github.com/eliottcassidy2000/each-problem/commit/e226ae373da493531453c14b454a032730f1f819), P={3,5,11,17} and C=2805. For r>=16 both 2^r±1 exceed 2805r, with increasing ratio. Checking r=1,...,15 gives exact H-value intersections:
```
minus: 1,3,15,255 (r=1,2,4,8)
plus: 3,5,9,17,33 (r=1,2,3,4,5)
```
All are attained because the same class realizes the entire monoid 3^a5^b11^c17^d. The minimum positive orders of the respective minus values are 1,3,7,13; of the plus values 3,4,5,6,8, by the minimum-size formula in the prior classification. In particular the only Fermat numbers in this class are 3,5,17; this is a statement about a restricted tournament class, not about prime status of Fermat numbers. The 63 exceptional Mersenne cannot occur at clique<=5. The known [strong triple-Mersenne rails](https://github.com/eliottcassidy2000/each-problem/commit/eb90ac39c3c5d8b54cbe4496e5e0e1ded65f3379) necessarily leave every fixed clique bound as r increases. No unrestricted Chan–Pak claim.

Replay:
```js
for(let k=1;k<=15;k++)for(let sign of [-1n,1n]){let v=2n**BigInt(k)+sign,x=v;for(const p of [3n,5n,11n,17n])while(x%p===0n)x/=p;if(x===1n)console.log(k,sign.toString(),v.toString())}
```

## 2. Exactly 26 named reads at order six, even with repetitions

[Euler's order-five optimum](https://github.com/eliottcassidy2000/each-problem/commit/e722fcb0f3d1df4f37d284c3aeb61865c259a8cf) uses the [S90 signed score/curl distance theorem](https://github.com/eliottcassidy2000/each-problem/commit/7e3f64098cbbd1ae8c03193af6ea733022e15574). Its order-six extension uses a different minimum pattern, a directed octahedron: divide six sites into three pairs, orient all interpair arcs cyclically, and reverse them all between two tournaments while keeping intrapair arcs. The half-difference is an Eulerian orientation of K_{2,2,2}; scores are unchanged, and exactly the eight triples selecting one vertex from each pair have nonzero curls. Such a circulation has 8 changed curls, not the 10 of a single directed triangle on six vertices.

Let s_i and c_T be nonnegative integer repeat multiplicities for all named vertex scores and signed triangle curls. Set S=sum s_i, C=sum c_T, L=S+C. Requiring distance>=6 between all binary tournaments means every single-edge flip and every above octahedral flip must differ in at least six coordinates.

Summing the 15 edge-flip constraints gives 5S+3C>=90. Summing over the 15 perfect matchings (each partitions into three pairs, whose octahedral support is realized by a flip) gives 6C>=90, because each triangle is transversal to exactly 3!=6 pair-matchings. Hence C>=15 and L>=24. Define nonnegative integer edge slack
```
epsilon_ij=s_i+s_j+sum_(T contains ij)c_T−6.
```
Then sum epsilon=5S+3C−90 and the sum of slacks incident to vertex i has parity S, since the incident triangle contributions count twice and 5s_i+sum_(j!=i)s_j=4s_i+S.

If L=24, C=15 and S=9; all slacks are zero, contradicting odd incident parity at every vertex.

If L=25, C can only be 15,16,17.
* C=17,S=8: total slack is one. Its two endpoints have odd incident slack, contradiction.
* C=16,S=9: total slack three and all six incident degrees odd. Each vertex therefore has exactly one incident slack and the slack edges form a perfect matching M. For any matching M, the sum of curl incidences along its paired edges is C−C_transversal(M), since every triangle is either transversal or contains exactly one matched edge. For this slack matching, the edge equalities give that incidence sum 18−S+3=12, so C_transversal(M)=4<6, contradiction.
* C=15,S=10: every matching's transversal weight is exactly six, since their sum is exactly 90 and all are >=6. Then for any matching the curl incidence sum is 9, hence its slack sum is 9−(18−S)=1. Total slack is five, every vertex incident slack is even. Each edge slack is at most one (extend to a matching), and no two slack edges can be disjoint (extend to a matching). A five-edge pairwise-intersecting set in K6 must be a star: any two edges sharing v either all others meet v or the opposite edge forms a triangle, in which case no fourth edge can be added. The star has degree-one leaves, contradicting the even incident parity. This excludes the last case.

Thus L>=26. The complete bank n+binom(n,3)=6+20=26 has distance six by the earlier proof, so it is optimum even allowing repeat multiplicities. This does not settle arbitrary linear or adaptive reads. The six-site octahedral circulation is the new obstruction, physically distinguishing the degree-two/three type of transition rather than just replacing n in the order-five averaging formula.
