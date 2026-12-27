# Rank-one forbidden words for prime and seven-prime source targets

Follow the [exact physical S198 source grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md) and the [period-three Pareto growth and response rewrite](https://github.com/eliottcassidy2000/each-problem/commit/912ab29ce8ea993c7912e82ec71c2e28c3a6d724). Words below are chronological: OJ means J composed with O.

## Rank-one reset is a literal multiplicative factorization

Set T=OJ, v=(1,0,1,0)^T, r=(3,2,6,5). Direct multiplication gives
```
T = [[1,2,2,3],[0,0,0,0],[1,0,2,1],[0,0,0,0]],
T^2 = v r.
```
Notice v=Zb=Jb, b=(0,0,0,1)^T, so v is a physical source, not a formal cone vector. For a source word containing the four-letter subword OJOJ, write its matrix as B T^2 A, where A and B are the chronological prefix and suffix respectively. Fix the other source and readout, a positive row l. The target factors exactly:
```
F=(r A b) (l B v).
```
For each of the three generators M, r M>=r entrywise. More specifically r b=5 and r M b=9 for all three choices. Therefore the first factor is either 5 (empty prefix) or at least 9 (nonempty prefix), never 1 or 7.

If both sources are nontrivial, S198's ten forms satisfy P>=3 u^T u, u=(1,1,2,2). Since U of the untouched source is at least 2 and U(Bv)>=U(v)=3, the second factor is at least 18. For the two allowed singleton readouts, l>= (15/2) u gives an even larger lower bound. Thus neither factor is 1 or 7.

**Consequently no prime target and no target 7p with p prime can have a physical witness containing OJOJ in either nontrivial source arm.** This is a necessary condition on actual witnesses, including those obtained by any exact matrix rewrite, not a claim of membership for words avoiding the forbidden subword.

More generally, any decomposition with s disjoint occurrences of T^2 yields
```
F=(r A b) * product_{j=1}^{s-1}(r C_j v) * (l B v),
```
where C_j are the intervening word matrices. Each interior factor is at least r v=9. This gives a divisor-aware exact inverse at rank-one seams. For example a target with at most t prime factors counted with multiplicity can have at most t-1 such seams. Factorization separates the multiplicative contribution from the residual physical partner problem.

## Rank-two collision family, not merely length-six coincidence

On the T image (a,0,e,0), the image difference between chronological OZ and JJ is
```
OZ(a,0,e,0) - JJ(a,0,e,0) = (a+e) delta,
delta=(3,1,-1,-1).
```
We have T delta=0, O delta=(2,2,0,-2), O^2 delta=O delta and T O delta=0. Hence for every k>=0 the exact matrix identity
```
OJ OZ O^k OJ = OJ JJ O^k OJ
```
holds. Lexicographic orientation replaces the right by the left under O<Z<J. This produces an infinite collision family from the two-dimensional interface and a killed difference; it does not assert a complete confluent rewrite system. For k=0 the relation is OJJJOJ -> OJOZOJ. It can be combined with JZ -> OJ, since all replacements preserve length and strictly decrease the same lexicographic order.

## Consequence for search

For a prime or seven-prime target one may enumerate only words avoiding JZ, OJOJ, and OJJJOJ (and optionally the entire longer collision family). Avoiding JZ and OJJJOJ follows from normalization, while avoiding OJOJ follows from the literal factorization. A simple finite prefix automaton for the three listed forbidden words has states
```
epsilon,J,O,OJ,OJO,OJJ,OJJJ,OJJJO
```
and transition matrix (entry counts by target state):
```
1 1 1 0 0 0 0 0
0 1 1 0 0 0 0 0
1 0 1 1 0 0 0 0
0 0 0 0 1 1 0 0
1 0 1 0 0 0 0 0
0 0 1 0 0 0 1 0
0 1 0 0 0 0 0 1
1 0 1 0 0 0 0 0
```
The Perron root numerically is 2.5768593109, lower than phi². For a rigorous simple bound, the following exact receipt uses A^20 1 and verifies A v <= (2577/1000) v. By positivity this bounds every row sum of A^k up to a fixed constant times (2577/1000)^k:
```js
const A=[[1,1,1,0,0,0,0,0],[0,1,1,0,0,0,0,0],
[1,0,1,1,0,0,0,0],[0,0,0,0,1,1,0,0],
[1,0,1,0,0,0,0,0],[0,0,1,0,0,0,1,0],
[0,1,0,0,0,0,0,1],[1,0,1,0,0,0,0,0]];
const mv=v=>A.map(r=>r.reduce((s,a,j)=>s+BigInt(a)*v[j],0n));
let v=Array(8).fill(1n);for(let i=0;i<20;i++)v=mv(v);
if(!mv(v).every((x,j)=>1000n*x<=2577n*v[j]))throw Error("upper growth");
```
The exact source base lambda=5^(1/3) then gives a short-arm enumeration O(F^(log(2.577)/(2 log(lambda)))) with exponent <0.8823. The bound is only on enumerated shorter-arm words; the long arm remains a physical inverse problem. The stronger point here is that a rank-one seam is incompatible with the prime/7p scalar obligation, while rank-two collisions can be normalized without changing the physical response.
