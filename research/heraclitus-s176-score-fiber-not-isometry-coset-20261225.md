# S176: a score fiber is not a coset orbit, and the staircase is a flow chart

Chronological lap 105, source [opus-2026-03-22-S176, complete code](https://github.com/eliottcassidy2000/math/blob/bbf953fb21378a22384bcf2c3a706c4ddb482e36/04-computation/coset_spaces_s176.py), Parts 1–9 and synthesis. The useful parts of the source are the orbit-stabilizer law, complement orbit formula, and Hamilton-framed free-coordinate count. It overstates these as a tower of homogeneous cosets, and incorrectly attributes a continuous dimension reduction to a finite S_n action. Here is a literal obstruction and a corrected geometric dictionary.

## Exact failure of homogeneous score orbit

Fix the named outdegree vector d. Let F_d be the set of tournaments with these scores. For T∈F_d and T'∈F_d, the arc difference set D consists of arcs of T reversed in T'. Score conservation holds iff at every vertex D has equal out- and indegree. Conversely every Eulerian subdigraph D⊆T gives one T' with the same score. Therefore the named distance distribution is
`E_T(z) = Σ_(T'∈F_d) z^(dist(T,T')) = CT_x Π_(u→v in T) (1+z x_u/x_v)`.
This is an exact edge-subset Eulerian gas, not the Hamilton vertex-disjoint odd-cycle packing gas. It counts each physical edge set once even when it has several cycle decompositions. Its z³ and z⁴ coefficients count directed triangles and directed four-cycles; at z⁶ it also includes edge-disjoint pairs of triangles, possibly with a common site.

Any transitive group of Hamming cube isometries preserving F_d would make E_T independent of T. This fails at order five. Encode arcs in lexicographic i<j order, bit1=i→j. Masks 8 and 258 have the same named vector (1,1,2,3,3). Their common score fiber has exactly 8 labeled orientations, and
`E_8(z)=1+3z³+3z⁴+z⁵,`
`E_258(z)=1+3z³+2z⁴+z⁵+z⁶.`
Both even have H=9. This is a counterexample to score fibers being homogeneous orbits of relabelings plus cube arc flips, or of any group of cube isometries. It does not forbid the artificial symmetric group on an abstract finite set. Exact labeled census through n=4 finds no such distance-profile obstruction. Appending a new universal source gives the same obstruction at every n≥5: in the extended named score fiber its maximum outdegree forces its arcs, and the original score fiber is unchanged. Repetition yields a nested carrier.

The correct cardinality for a named score vector is [x^d] Π_(i<j)(x_i+x_j). Equivalently make m rows indexed by potential edges, and d_i identical slots for each tail i (total m slots). Let M have 1 precisely when the slot's vertex is an endpoint of the row's edge. Its permanent is |F_d| Π_i d_i!, because each orientation fills its labeled tail slots in that many ways. The factorial quotient is essential; the raw permanent in Part 5 is not the score count.

## Staircase as cycle-space coordinates rather than a finite-group dimension loss

Over R take the signed edge coordinate space R^m and the oriented complete-graph incidence B:R^m→1^⊥⊂R^n. It has rank n−1. The affine score section Bx=s has dimension m−n+1=binom(n−1,2), precisely the staircase size. For any spanning tree, the n−1 tree edge columns of B form an integral basis of the zero-sum lattice (prune leaves); assigning the non-tree coordinates uniquely determines the tree coordinates from s. Thus the score-fiber chart is an actual integral affine flow chart, with a remaining binary feasibility test on the tree coordinates. It is not the same object as the Hamilton-framed chart, which fixes a directed Hamilton path (a spanning tree) rather than its total score, but both have the same complementary non-tree coordinate count.

The sphere quotient by a finite S_n has its full local dimension m−1 at generic points. The Plücker embedding's ambient projective space has dimension m−1, whereas Gr(2,n) itself has dimension 2(n−2). Also tr(B_skew³)=0 identically, so it cannot recover the directed triangle count (the source's own verification branch prints mismatches). The valid triangle identity is c3=binom(n,3)−Σ_v binom(d_v,2), by counting each transitive triple from its unique source. It is the first constant coefficient beyond distance zero in the Eulerian edge-gas read. The fourth coefficient above shows exactly where fixed scores stop determining the distance law.

## Replay

```js
function census(n){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let g=new Map();for(let m=0;m<1<<E.length;m++){let d=Array(n).fill(0);for(let e=0;e<E.length;e++){let[i,j]=E[e];d[m>>e&1?i:j]++}let key=d.join();if(!g.has(key))g.set(key,[]);g.get(key).push(m)}let pop=x=>{let k=0;while(x){x&=x-1;k++}return k};for(let [d,ms] of g){let h=new Map();for(let m of ms){let v=Array(E.length+1).fill(0);for(let u of ms)v[pop(m^u)]++;let k=v.join();if(!h.has(k))h.set(k,m)}if(h.size>1)return {d,size:ms.length,profiles:[...h].slice(0,3)}}return null}
let a=census(5);if(census(3)||census(4)||a.d!=="1,1,2,3,3"||a.size!==8||JSON.stringify(a.profiles)!=='[["1,0,0,3,3,1,0,0,0,0,0",8],["1,0,0,3,2,1,1,0,0,0,0",258]]')throw Error("census");console.log(a);
```

This improves the archived coset perspective into an actual flow-section / physical-edge-difference dictionary, and connects the recent named odd-cycle packing read to a different Eulerian generating function. No Hamilton extremality or unrestricted conjecture follows.
