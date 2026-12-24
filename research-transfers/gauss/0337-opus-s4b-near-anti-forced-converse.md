# Transfer 337 — complete forced-self-converse classification of one-error anti-permutation templates

Source [Opus March 5 S4b backlog](https://github.com/eliottcassidy2000/math/commit/2123224bafb36fdaf1522b4d72e62df852760d07), notably its self-converse exceptional class question INV-012 and enumeration reference INV-022. We resolve a related exact structural question posed by [Heraclitus's one-error classification](https://github.com/eliottcassidy2000/each-problem/commit/34b431a041a9190aa845e44b0f67a29833dad623). The result classifies which PERMUTATION TYPES force every associated one-error tournament to be self-converse (SC), not how many collapsed class-graph edges are realized.

Given sigma anti-equivariant on every unordered pair except exactly one, the peer's three types are A: one 3-cycle, other cycles 2 mod4; B: two fixed points, other cycles 2 mod4; C: one 0 mod4 cycle, other cycles 2 mod4 and at most one fixed point. Then:
- A forces SC iff no other cycle length is divisible by 3.
- B forces SC iff the total size is at most 4.
- C forces SC iff its exceptional cycle has length exactly 4.
Every other type has a non-SC witness, so realizes a literal collapsed converse edge in the class graph (not necessarily a distinct one for each permutation).

## Forced cases

A: for outside orbit length l=2 mod4, 3 not dividing l, apply sigma^l to the cross arcs with the triple. It fixes the outside vertex, rotates the triple transitively, and preserves all cross signs (l even). Thus the triple is a module. Replace sigma on it by any anti-automorphism of its 3-vertex tournament, leaving sigma outside intact. This is an exact anti-automorphism.

C with exceptional length four: each antipodal pair has equal contacts to every outside vertex (apply sigma^l for an even outside orbit, or sigma² for the optional fixed point). Internally, the four nonantipodal edges alternate signs around the cyclic orbit. Equivalently all even positions dominate all odd positions or vice versa. Each antipodal pair is a two-vertex transitive block. There is an anti-bijection of the four vertices swapping the parity blocks and reversing their internal orders, with the same action on the two blocks as sigma. Use sigma outside and this new anti-bijection inside. The external equalities ensure every arc is now anti-equivariant. This works with all allowed outside cycles and the optional fixed point.

B at size two is immediate; at size four, take sigma=(2 3) on vertices 0,1,2,3, fixing 0,1. All 16 possible assignments satisfy SC: for each of the two fixed vertices choose its sign to vertex 2 (its sign to vertex 3 is opposite), choose the edge 2–3 and the bad edge 0–1. Exhaust the 24 vertex permutations to check anti-isomorphism. This explicit 16-board calculation is included below.

## Non-SC witnesses and enlargement operations

Two small prime (no nontrivial proper modules) bases, represented by outneighbor row masks (bit j means i→j):
A at type (3,6): [448,113,283,131,233,13,428,38,186].
B at type (1,1,2,2): [36,41,2,53,7,20].
Use the cyclically advancing permutation on the consecutive vertex blocks of the indicated lengths. In each case a direct finite check finds exactly one defect, no anti-permutation, and no proper module of size >=2. Reproduction below. In particular A's first possible non-SC type has order 9.

Two enlargement operations preserve the one-error property and non-SC:
1. Replace every vertex of a specified even sigma-cycle of length l=2 mod4 by an odd-sized transitive-under-rotation tournament fiber of size m (take the cyclic interval tournament, or singleton). Use alternating orientations R and R^op along the cycle. The lifted sigma advances to the corresponding vertex of the next fiber, rotating the internal fiber after a full circuit; hence its cycle length is lm. All cross arcs preserve the original anti condition, and all internal arcs are anti-equivariant. The one bad original pair is NOT inflated (apply only to the indicated good even cycles of A and B). If the base is prime with at least three vertices, its fibers are exactly the maximal proper modules in the inflation: the support of any module meeting multiple fibers must be a module of the base; if it meets all fibers but is proper, an omitted vertex's fiber would have to be a universal source/sink of the prime base, impossible. Therefore any anti-isomorphism descends to the non-SC quotient.
2. Adjoin an even cycle of length 2m with odd m as two parity blocks L,R of size m, with L→old→R and L→R. Use a cyclic interval tournament in L and its converse in R. Let sigma advance e_i→o_i→e_(i+1), internally normalizing via the cyclic rotation. All new arcs satisfy anti-equivariance and no new error occurs. In the strongly connected component order of the enlarged tournament L is first and R last (singletons allowed). Any anti-isomorphism must reverse that order and would restrict to one on the full old middle, impossible. Repeat for any additional 2 mod4 cycles.

Thus A with a length divisible by 3 contains a 6m cycle for odd m, which is obtained by inflating the six-cycle of the prime base. Other even cycles are added by operation 2. For B with at least two even cycles apply operation 1 to the two pairs of its prime base, and operation 2 to the rest.

B with exactly one even cycle of length 2m>=6, odd m: use two fixed singleton vertices a,b and equal-size blocks E,O with R and R^op cyclic interval tournaments. Orient b→a, a→E, E→b, b→O, O→a, O→E. Sigma fixes a,b and advances interleaved E,O as above. Only b→a is defective. The centered scores of a,b are -1,+1 and the block vertices have scores -m,+m. Thus any anti must exchange a,b, but their directed-triangle counts are m and m+m² respectively, an impossibility. This covers every remaining B type.

## C with exceptional length 4k>=8: explicit all-order obstruction

On vertices i mod 4k put d=2k, c_1=+1, c_j=-1 (2<=j<d). For 1<=j<d set skew entries S_(i,i+j)=(-1)^i c_j. For the antipodal pairs specify S_(0,d)=-1 and S_(i,i+d)=(-1)^i for 1<=i<d; the reverse entries are negatives. Advancing i by one is anti-equivariant except on pair {0,d}. Let t_i count directed triangles containing i. The unique violated pair when advancing is equivalent to reversing d→0 in the old triple census. For 1<=i<d, the increments t_(i+1)-t_i are -1 at i=1, +1 at each positive even i<=d-2, +1 at i=d-1 and zero at intermediate odd i. Direct verification: compare 0→i and i→d for the original directed triangle, or their reverses for the gained triangle. The corresponding increments on the opposite half are negatives, because the roles of 0,d exchange. At i=0,d the increment is zero because gains and losses over the other vertices cancel pairwise. Hence t_2=t_0-1 is the unique minimum: the first half has one initial decrease then only nonnegative increments, and the second half begins k-1 above t_0, rises by one before decreasing back to t_0.

The centered score of vertex 2 is 5-2k, nonzero (each odd displacement contributes twice its sign, the even displacements cancel, and its antipodal contribution is +1). An anti-isomorphism would have to fix the unique minimum triangle vertex, yet its centered score would then be zero. This is impossible.

If one extra fixed singleton z is prescribed, attach its cross signs by parity, even positions either all beating z or all losing to z. Advancing is still anti-equivariant on these arcs. Every old vertex gains the SAME triangle count: even positions beat exactly two opposite-parity vertices, odd positions beat the complementary d-2, so the increment is d-2 in the first choice and 2 in the reversed choice. The singleton has centered score zero. Choose the parity orientation so the old vertex 2's new centered score (5-2k plus or minus one) is nonzero. Vertex 2 remains the unique minimum among old vertices; z cannot be its anti-image because its score is zero. Thus non-SC persists with the optional fixed point. Add all other even cycles by operation 2.

## Small exact replay

```js
function A(rows){return rows.map((r,i)=>rows.map((_,j)=>i===j?0:(r>>j&1)?1:-1))}
function perms(n){let z=[];function f(p,u){if(p.length===n){z.push(p);return}for(let i=0;i<n;i++)if(!(u>>i&1))f([...p,i],u|1<<i)}f([],0);return z}
function anti(M,p){for(let i=0;i<M.length;i++)for(let j=i+1;j<M.length;j++)if(M[i][j]!==-M[p[i]][p[j]])return false;return true}
function prime(M){let n=M.length;for(let s=1;s<(1<<n)-1;s++)if(s&(s-1)){let i=31-Math.clz32(s&-s),ok=true;
for(let j=0;j<n;j++)if(s>>j&1)for(let k=0;k<n;k++)if(!(s>>k&1)&&M[i][k]!==M[j][k])ok=false;
if(ok)return false}return true}
for(let [rows,p] of [[[448,113,283,131,233,13,428,38,186],[1,2,0,4,5,6,7,8,3]],[[36,41,2,53,7,20],[0,1,3,2,5,4]]]){
 let M=A(rows),n=M.length,err=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(M[i][j]!==-M[p[i]][p[j]])err++;
 if(err!==1||!prime(M)||perms(n).some(q=>anti(M,q)))throw Error("bad base");
}
for(let m=0;m<16;m++){
 let M=Array.from({length:4},()=>Array(4).fill(0)),set=(i,j,s)=>{M[i][j]=s;M[j][i]=-s},b=i=>(m>>i&1)?1:-1;
 set(0,2,b(0));set(0,3,-b(0));set(1,2,b(1));set(1,3,-b(1));set(2,3,b(2));set(0,1,b(3));
 if(!perms(4).some(p=>anti(M,p)))throw Error("B4");
}
```
The two base SC/prime searches and the C pattern at sizes 8,12,...,48 were independently checked before deriving the increment proof; the general classification relies on the displayed constructions and arguments, not extension by finite extrapolation.

## Three randomized archive lenses
[SC blowup score preservation](https://github.com/eliottcassidy2000/math/commit/293bb93a04368a43254c85313df7e45bf325fa74) suggests certifying non-SC through canonical quotient fibers; [multiplicative/additive overdetermination audit](https://github.com/eliottcassidy2000/math/commit/066fd0f9e8762d8196f8eeddd309871e87fd636a) warns that two apparent constraints need not force global rigidity; [tournament scores in II_25,1](https://github.com/eliottcassidy2000/math/commit/ab550229cf07ad93bdf41a9db642427bb9e565b2) retains named centered scores in a geometric register, used here with the unique triangle-count minimum rather than total score moments. No global class-edge census or topology claim follows.
