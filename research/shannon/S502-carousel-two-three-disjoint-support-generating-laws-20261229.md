# S502: exact two- and three-support packing compiler on the carousel

[Archived S59b](https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00) extrapolated the wrong pair-support slope and investigated disjoint supports; [previous corrected slope proof](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) gives binom(m−2,k−3). Here we count *all* ordered disjoint k,l supports and k,l,r supports in the carousel of order n=2m+1, not the number of different directed cycles on each support.

Each set of size ≥2 is either a cyclic support or transitive: it is transitive iff it has one clockwise gap >m, equivalently lies inside the next m positions from its unique initial vertex. Otherwise every consecutive marked gap is ≤m and the increasing cyclic order gives a directed Hamilton cycle. Thus the bad count is B_k=n binom(m,k−1). All variables below mark independently named sets (order matters); divide factorials for equal sizes if unordered packs are desired.

## Two bad sets
Fix first root 0, second root d (1≤d≤m), the second root belongs to the first chart so remove it; the first is not in the second chart. The free sites have d−1 first-only, d second-only and m−d shared. Put A=1+x, B=1+y, C=1+x+y. The contribution excluding the roots is A^(d−1) B^d C^(m−d); opposite order gives A^d B^(d−1) C^(m−d). Multiplying by xy for the roots and summing over d and translations gives
`Bad2(x,y)=n (A+B)[(AB)^m−C^m]`
since AB−C=xy. Coefficient x^k y^l is the ordered number of disjoint bad sets for k,l≥2. In particular with F(k,l)=binom(m,k)binom(m,l)−binom(m,k)binom(m−k,l) (zero multinomial outside range), it equals n(2F(k,l)+F(k−1,l)+F(k,l−1)).

Hence the cyclic-support ordered pair count is
`D(k,l)=binom(n,k)binom(n−k,l)−B_k binom(n−k,l)−B_l binom(n−l,k)+[x^k y^l]Bad2.`
For m=5, k=l=5 this gives 2244 ordered =1122 unordered support pairs. The weighted directed-cycle count is a different statistic.

## Three bad sets
Use A_I=1+sum_{i in I} x_i, and h_j(u,v,w)=Σ_{a+b+c=j}u^a v^b w^c (h_j=0 if j<0). The three root positions are either cyclic or transitive.

Cyclic roots have gaps a,b,c≤m summing n; put x=m−a,y=m−b,z=m−c, sum m−1 (here x,y,z are gap integers, distinguished from marks x_i). For clockwise colors 1,2,3 the gap a consists of z sites shared by charts 1,3 and y sites in chart1 only, with both endpoints excluded. Cyclically the total free-site polynomial is (A12 A3)^x (A23 A1)^y (A13 A2)^z. Sum all possible gaps, multiply n translations and the two different cyclic color orders. No triple chart intersection occurs.

Transitive roots have unique earliest color i, followed by j and k with gaps a,b≥1 and a+b≤m. On the nonwrapping interval the site multiplicities are a−1 only i, b−1 shared ij, m−a−b shared ijk, a shared jk, b only k. Thus factor A_jk A_k times (A_i A_jk)^(a−1)(A_ij A_k)^(b−1) A_ijk^(m−a−b). Sum the six root orders, n translations and all gaps. Together the triple-bad polynomial is
```
Bad3 = n x1 x2 x3 [
  2 h_(m−1)(A12 A3,A23 A1,A13 A2)
  + Σ_(i,j,k)∈S3 A_jk A_k h_(m−2)(A_i A_jk,A_ij A_k,A123)
].
```
Its x1^k x2^l x3^r coefficient counts all ordered disjoint bad support triples. To obtain cyclic-support triples, start with multinomial n!/(k!l!r!(n−k−l−r)!), subtract the counts with a specified one bad (B_k times the ordered unconstrained choices of the other two), add the specified two-bad counts from Bad2 times the free remaining binomial, then subtract the Bad3 coefficient. Thus no Held–Karp or support enumeration is needed for any sizes. Root tournament type is the necessary extra register in the 2→3 transition.

Exact replay: enumerate disjoint subset masks and classify by the unique large gap. Pair coefficient check at all k,l≥2 through n=15:
```json
{"checks":203,"results":[{"n":3,"d33":0,"bc33":0},{"n":5,"d33":0,"d35":0,"d55":0,"bc33":0},{"n":7,"d33":28,"d35":0,"d55":0,"bc33":56},{"n":9,"d33":240,"d35":180,"d55":0,"bc33":720},{"n":11,"d33":1100,"d35":2860,"d55":2244,"bc33":4180},{"n":13,"d33":3640,"d35":20202,"d55":53508,"bc33":16120},{"n":15,"d33":9800,"d35":94080,"d55":527436,"bc33":48300}]}
```
Triple bad polynomial checked all k,l,r≥2 through n=11:
```json
{"checks":80,"result":[{"n":3,"B222":0,"B333":0},{"n":5,"B222":0,"B333":0},{"n":7,"B222":630,"B333":0},{"n":9,"B222":7560,"B333":468},{"n":11,"B222":41580,"B333":28512}]}
```

Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [complete homogeneous seam clock](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), [three-coordinate named support](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2). The [peer's mixed CRT variance split](https://github.com/eliottcassidy2000/each-problem/commit/607241b759e2be81e5b688d601859709471cd578) is a parallel: separate sums fail to encode a joint interaction. This exact two/three regime change is analogous to the tangent-anchor 3→5 discussion only in the need for an additional structural register; no planar Jacobian or Chan–Pak resolution follows.
