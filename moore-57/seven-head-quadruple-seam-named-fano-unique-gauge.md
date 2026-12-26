# Seven-head size-14 (4,1,1) chart: every quadruple seam is one named Fano double-cover

Conditional on the seven-head equitable chart and size-14 cells in [eight-/seven-head quotient classification](https://github.com/eliottcassidy2000/each-problem/commit/c8558be68004b3f1d2d1dac8e02130b09ef4dc8a). The previously closed odd (3,3) cycles are distinct. Here X and Y are two adjacent independent 14-cells with weight four, two physical vertices in each of seven named branches. Every vertex has one edge to each other branch in the merged-head leaf cover. The new result is a complete local quadruple-seam classification, not an unrestricted Moore-57 contradiction.

Let N be the 14x14 binary contact matrix. Each row and column has four ones. Every fixed x has 4*3=12 distinct length-two neighbors in its own cell via the four-seam (no C4), and none can be its same-branch mate (which already shares its head). Hence those are exactly all 12 other-branch sites. Writing P for the block diagonal matrix with seven J_2 blocks,
NN^T=N^TN=4I+J-P.
Associativity and regularity imply PN=NP. Thus each 2x2 block of N has equal row and column sums. Because there is at most one neighbor per opposite branch, every block is zero or a permutation matrix. In particular the weight-four contact is fully coherent, although the remaining unit seams need not be.

Write D_ab=1 for a nonzero block. Restricting to branch-constant vectors gives D D^T=D^T D=2I+2J, with row/column sums 4 and diagonal zero. The complement F=J-D has row/column sums 3, F F^T=F^T F=2I+J, and diagonal one. This is a Fano plane incidence matrix with a named incident point-line perfect matching. On branch-difference vectors signed permutation bits give W W^T=W^T W=4I on the support D.

## Named Fano and sign classification

All order-two projective planes are isomorphic: pick noncollinear points a,b,c; the three side lines determine distinct additional points d,e,f; remaining seventh point g is forced, and pair uniqueness then determines all remaining lines. Thus F can be put into the cyclic model F_ij=1 iff j−i∈{0,1,3} mod7 by independent row and column relabelings. Equal physical branch names require the diagonal to be an incident perfect matching; there are exactly 24 such matchings in this cyclic model. Enumerate all 7! permutations p with F_i,p(i)=1, then compare F_i,p(j) under all 7! simultaneous permutations. All 24 give ONE simultaneous isomorphism type, represented by p=identity. The left-over two branch directions from X are thus the circulant steps {1,3}; from Y the reverse {-1,-3}. In particular there are no mutual residual branch arcs across a quadruple pair. This is stronger than independent relabeling of the Fano plane.

For each pair of distinct branch rows there are two shared nonzero block columns. Their signs must have opposite products, or the corresponding physical 4-cycle would close. This supplies 21 XOR equations on the 28 sign bits. In the cyclic model exact elimination has rank 15, no inconsistency, with representative mask 4285493 in lexicographic nonzero entry order. The homogeneous kernel has dimension 13. The row and column swaps supply a 13-dimensional subspace (14 switches with only simultaneous all-switch trivial, since the support bipartite graph is connected). Thus **every valid sign lift is one gauge orbit**. There are exactly 8192 physical sign assignments for a fixed labeling, all relabelings of one lift. Conversely this Gram condition guarantees no C4 in the seam; it does not check the surrounding unit seams.

Exact replay:
```js
const n=7,Z=[0,1,3],F=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+Z.includes((j-i+n)%n)));
function perms(a){let out=[];function f(k){if(k===a.length){out.push(a.slice());return}for(let i=k;i<a.length;i++){[a[k],a[i]]=[a[i],a[k]];f(k+1);[a[k],a[i]]=[a[i],a[k]]}}f(0);return out}
let P=perms([0,1,2,3,4,5,6]),M=P.filter(p=>p.every((v,i)=>F[i][v])),key=p=>Math.min(...P.map(q=>{let v=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j)v=2*v+F[q[i]][p[q[j]]];return v}));
if(M.length!==24||new Set(M.map(key)).size!==1)throw Error("diagonal class");
let E=[],id=F.map(r=>r.map(()=>-1));for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(!F[i][j]){id[i][j]=E.length;E.push([i,j])}
let eq=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let c=[0,1,2,3,4,5,6].filter(k=>id[i][k]>=0&&id[j][k]>=0),x=0;if(c.length!==2)throw Error("shared");for(let r of [i,j])for(let k of c)x^=1<<id[r][k];eq.push(x)}
let B=new Map;for(let x of eq){let b=1;while(x){let k=x&-x;if(!B.has(k)){B.set(k,[x,b]);break}let [y,c]=B.get(k);x^=y;b^=c}if(!x&&b)throw Error("sign obstruction")}
if(B.size!==15)throw Error("rank");
for(let x of eq){let z=x&4285493,p=0;while(z){z&=z-1;p^=1}if(p!==1)throw Error("witness")}
```

Next: glue these unique local quadruple seams via the two unit matchings per cell. The residual branch orientations are a constrained circulant, not unconstrained arbitrary pairs. The matching labels must be retained across units. Odd triple-cycle exclusions cannot simply be applied to this different chart.
