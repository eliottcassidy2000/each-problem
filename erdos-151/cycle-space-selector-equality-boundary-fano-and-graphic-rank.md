# The Erdős #151 cycle-space selector also works at h=2r

Extend the [cycle-space selector](https://github.com/eliottcassidy2000/each-problem/commit/fb5194c46374d2750b6013080036d656176b3379) from h≤2r−1 to **h≤2r**. Let the simple physical receiver graph have its edges partitioned into any number of named blocks, each of size at least r≥2, and let h be its cycle rank. There is a binary cut crossing an edge in every block. The individually chosen blocks need not be forests. As before, the application to #151 uses the same ownership and functional pruning hypotheses. This does not show every graph admits such a menu bank.

## Absorb any free image first

Use the original notation A_i for the columns of a cycle-space basis belonging to block i. A cut is precisely a tuple with Σ A_i x_i=0. We seek such a tuple with all local x_i nonzero. Individual feasibility holds: some cut crosses any named edge, hence is nonzero on its block. The previous h≤2r−1 proof in fact uses only this individual feasibility and the block sizes in its linear formulation, so it applies to an abstract quotient as well: its lone rigid block is supplied by the individually feasible tuple, and every other step uses only the linear maps.

If a flexible block (nonzero kernel) has nonzero image F, quotient by F and remove that block. Every remaining block stays individually feasible, witnessed by projecting its original cut tuple. Solve in dimension ≤2r−1, then absorb the remaining syndrome in the removed block, which can realize every member of F with a nonzero preimage.

Likewise if two rigid blocks have the same image U, their sum realizes every member of U with **both inputs nonzero**, since dim U≥r≥2: choose u outside {0,z} and use u,z+u for target z. Remove the two blocks and quotient by U. Again solve in the smaller dimension and lift. We can therefore assume all flexible images are zero (pick arbitrary nonzero kernel vectors there), and the rigid images are distinct. With one or zero rigid images the original proof already applies. Denote the rigid images by named subspaces.

## Complementary pair: handle the other blocks first

Any disjoint pair U,V spans the h=2r ambient space and both have dimension r. There are at least three rigid blocks; with just two, individual feasibility and the zero flexible images would be impossible. Take a third distinct image W. Its two projections into U,V are nonzero, since W has dimension≥r and is neither U nor V. The problem after fixing the other available nonzero syndromes is to choose w∈W\{0} such that both projections of b+w are nonzero, where b is their sum. Thereafter select those projections in U,V.

With just three images, b=0, and two proper kernels cannot cover W. If dim W≥3, the two projection ranks sum to at least dim W; one rank is≥2. For arbitrary b, the two forbidden affine subsets cover at most 3/4 of W, leaving a nonzero choice.

For dim W=2 (thus r=2), at most **one** b in the entire ambient space fails. If both ranks are two, each bad set excludes at most one of three nonzero elements. If both are one, the two projected bits determine w uniquely, and the forced w is zero only when b has the nonzero value in both of the projected lines (if a component is outside its projected line, it is unconstrained). If ranks are one and two, the rank-one requirement leaves two nonzero candidates unless b in that coordinate equals the nonzero image point. In that exceptional case its only nonzero candidate is the nonzero projection-kernel vector, which fails on the other side at just one prescribed value of the rank-two coordinate. With at least four blocks, vary a fourth nonzero syndrome (at least three choices) to avoid that one bad b. This handles every configuration with a complementary pair.

## No complementary pair: the only leftover obstruction is not graphic

Every pair intersects nontrivially. If the number of rigid blocks is even, pair them as before. For odd counts seek one triple, then pair the rest. For any U,V,W of total dimension at least h+3, the kernel L of the sum map on those three named spaces has dimension d≥3. Its three bad subspaces (one coordinate zero) are proper, by pairwise nonzero intersection, and their pairwise intersections are {0}. They cannot cover L: if one has dimension d−1 the other two have dimension≤1, so their union has ≤2^(d−1)+2 points; otherwise the union has ≤3·2^(d−2) points. Both are less than 2^d. This handles r≥3 and also r=2 when any rigid image has dimension≥3 (choose a triple containing it).

It remains to deal with distinct planes in binary four-space. If two of the intersections into some third plane are different lines, the two corresponding nonzero elements add inside the third plane, giving a triple. Otherwise all planes share a single line L₀. Their images in the three-dimensional quotient by L₀ are distinct Fano points. Any five such points contain a line: a line-free set S is disjoint from S+a for a∈S, since neither 0 nor any sum of two distinct members can lie in S. Thus |S|≤4. Lift a Fano line to a zero-sum triple, changing one of the three lifts by the common nonzero line vector if necessary; its quotient is unchanged so it is still nonzero. This handles odd counts at least five.

The only residual abstract obstruction has exactly three distinct rigid planes, all blocks of size two, and all flexible images zero. This would leave exactly six nonzero columns in the cycle matrix. A zero column is exactly an edge in no cycle, i.e. a bridge, so deleting all such edges leaves the same cycle dimension four. The remaining simple graph has six edges and graphic rank 6−4=2. That is impossible: each component of rank k has k+1 vertices and at most binom(k+1,2) edges, giving at most three edges at total rank two. Thus the abstract obstruction cannot be physical.

The proof is constructive. Use binary elimination for images/kernels, find a complementary pair if present and adjust the indicated third/fourth syndromes, or search triples and pair the rest; finally integrate the successful cut indicator along a spanning forest. No enumeration across all receiver bits is needed.

## Small plane replay

This checks all 6,545 triples of distinct planes (420 bad triples, all with a common line), and the translated complementary-pair repair against all 295,680 marked shifts. The proof above does not depend on the finite replay.

```js
const planes=[...new Map(Array.from({length:15},(_,i)=>i+1).flatMap(a=>Array.from({length:15},(_,i)=>i+1).filter(b=>b!==a).map(b=>{let t=[a,b,a^b].sort((x,y)=>x-y);return [t.join(),t]}))).values()];
const has=(U,V,W)=>U.some(u=>V.some(v=>W.includes(u^v)));
let triples=0,bad=0, badPair=0, translationChecks=0;
for(let i=0;i<planes.length;i++)for(let j=i+1;j<planes.length;j++)for(let k=j+1;k<planes.length;k++){
 const U=planes[i],V=planes[j],W=planes[k];triples++;
 if(!has(U,V,W)){bad++;const z=U.filter(x=>V.includes(x)&&W.includes(x));if(z.length!==1)throw Error("common line");}
}
for(const U of planes)for(const V of planes)if(!U.some(u=>V.includes(u)))for(const W of planes)if(W!==U&&W!==V){
 const P=Array.from({length:16},()=>[-1,-1]);for(const u of [0,...U])for(const v of [0,...V])P[u^v]=[u,v];
 let badShifts=[];for(let b=0;b<16;b++){if(!W.some(w=>P[b^w].every(Boolean)))badShifts.push(b);translationChecks++}
 if(badShifts.length>1||badShifts.includes(0))throw Error("translated pair");badPair+=badShifts.length;
}
console.log({planes:planes.length,triples,bad,translationChecks,badPair});
```

## Archive lenses

- [Gilbreath common-line Fano book](https://github.com/eliottcassidy2000/math/commit/8a40f8fed4c0be3da8dd5523edb8c980d51ef42b): first pass to the quotient by the shared physical line rather than declaring all three reads independent.
- [Even-graph edge-orbit incidence](https://github.com/eliottcassidy2000/math/commit/be630f5abea23a15a40da59770474d9003958c43): the span calculation has a named edge carrier; zero columns in the present cycle basis are literal bridges.
- [Catalan weighted cycle-space decoder](https://github.com/eliottcassidy2000/math/commit/3948f8509eb8dd028d587e343643394f56f3bac3): absorb a solvable coordinate before paying for the residual syndrome constraints.

Beyond the new boundary, forcing h≤2r from actual maximal-clique ownership remains the main problem. Neither a counterexample nor a general certificate for h=2r+1 is given here.
