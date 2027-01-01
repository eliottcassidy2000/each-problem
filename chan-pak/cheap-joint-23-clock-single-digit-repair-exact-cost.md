# One-time cheap 23-adic digit repair: exact weighted common-order cost

Starting with [Euler's cheap three-card bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798847234797319) and [one-digit repair proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798847258944229), extend the [scaled relation-lattice method](https://github.com/eliottcassidy2000/each-problem/commit/865a1ccbf6148e95ce52ec52d3fafed8dc773c45) to a nontrivial first-lift defect.

Use g_c=(1+c phi,1+2c) with actual physical costs c1->3,c2->4,c5->5 (directed triangle, strong4, five-site mask12); supplement c4->5 (five-site mask8). Cheap c={1,2,5} generates the full prime-to-23 base but an index23 subgroup H_a of G_a for every a>=2. This follows from principal logarithm columns log(g_c^528)/23 in the unramified quadratic ring and scalar coordinate. Exact reduction mod529 gives respectively (445,168,247),(403,252,83),(260,486,444); determinant ≡483=21*23 mod529. Thus its Smith valuations are (0,0,1), rank2 mod23 and exactly one lost digit. (One computes these via g_c^528 mod23³, then log(1+23v)/23≡v-23v²/2 mod23².) The c4 column (473,27,494) is not in the first-digit plane, so its coset generates G_a/H_a for every a>=2. In particular the repair need NOT cost a whole multiple of528: exactly one ordinary exponent r=0,...,22 of g4 suffices, because its image in the order23 quotient is primitive.

Let K_a=ker(Z³->H_a) of the cheap generators. For a>=2,
K_a=23^(a-2) K_2.
Proof: if e is a full relation, its principal log matrix annihilates e mod23^(a-1); determinant of valuation1 forces e divisible by 23^(a-2) by multiplying by the adjugate. Divide to get the level-two relation, including the base relation because the divisor is prime to528. The converse follows from the log valuation and the base relation. Therefore the weighted cheap-bank diameter scales from precision2 by exactly the same independent residue decomposition as before, now with t=23^(a-2):
D_a=t D_2+12(t-1).
(The sum of cheap card costs is12.)

## Exact cheap diameter at precision2 with only 6072-state Dijkstra

Literal base relations mod529 are
ord(g1)=6072,
g2²=g1^1107,
g5^506=g1^2530.
The HNF chart is 0<=i<6072, 0<=j<2, 0<=k<506 with element g1^i g2^j g5^k; it contains 6072*2*506=6,144,864 distinct elements, the correct index23 cardinal. Compute relations by enumerating powers of g1, then testing g2 powers in that table and g5 powers against the two g2 cosets. This is exact and needs no large group BFS.

Any nonnegative word at chart (i,j,k) has its g2 exponent j+2p, g5 exponent k+506r, and least g1 exponent (i-1107p-2530r) mod6072, for p,r>=0. Thus its minimum cost is 4j+5k plus the directed distance to i in Z/6072 using moves +1,+1107,+2530 with costs 3,8,2530. Exact Dijkstra gives maximum1552 at the unique residue4997 (8 unit steps and191 weight8 steps). Hence D_2=1552+4+5*505=4081, unique chart farthest (4997,1,505); one optimal physical word has exponents (8,383,505). The expensive third wrap is never used in any shortest path tree (cost2530>1552).

Consequently the exact first common order with the cheap alphabet and **at most22 copies of c4** is
D_a+110=4093*23^(a-2)+98, a>=2.
Every target has a unique repair exponent r in [0,22], and its remaining cheap component ranges independently over H_a, so the maximum cheap cost plus maximal repair cost is actually attained. At a=1 use all four cards if desired (Euler's 137 bound); no claim that extra c4 copies cannot reduce the unrestricted optimal diameter. This improves the previous exact three-card compiler's 725*23^(a-1)-14 by allowing a one-time repair, not arbitrary exact H realization.

Replay:
```js
const N=6072,moves=[[1,3],[1107,8],[2530,2530]];
let D=new Int32Array(N).fill(1e9),B=[[0]],prev=new Int32Array(N).fill(-1),pm=new Int8Array(N);
D[0]=0;
for(let d=0;d<B.length;d++)if(B[d])for(let x of B[d])if(D[x]===d){
 for(let i=0;i<3;i++){let [s,c]=moves[i],y=(x+s)%N,nd=d+c;if(nd<D[y]){D[y]=nd;prev[y]=x;pm[y]=i;(B[nd]??=[]).push(y)}}
}
if(Math.max(...D)!==1552||D[4997]!==1552)throw Error("diameter");
```
