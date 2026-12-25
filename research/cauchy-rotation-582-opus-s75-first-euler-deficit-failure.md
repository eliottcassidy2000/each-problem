# Transfer 582 — the first physical failure is at nine, not ten

[Source S75](https://github.com/eliottcassidy2000/math/commit/348f3a60164c4cec98c2bbe6fac4cff525b6ec05) claims a₁≥a₂ through n=9, by a Cauchy–Schwarz overlap argument, and conjectures it at all orders. Here a_j is the number of j-packs of vertex-disjoint directed odd cycles of length at least three, and I(x)=Σ a_j x^j.

## Exact correction
The first order with a₂>a₁ is **nine**. The same order is the first with I(-1)>1. Take an ordinal sum of a strong four-vertex tournament with a strong five-vertex tournament of minimum odd-cycle count. Explicit forward masks (lexicographic i<j, bit one means i→j) are 4 on four sites and 8 on five sites. Their packing polynomials are 1+2x and 1+4x. Therefore
```
I(x)=(1+2x)(1+4x)=1+6x+8x²,
I(-1)=3, H=I(2)=45.
```
The overlap estimate in S75 counts incidences of overlapping pairs with multiplicity. The same pair of cycles can share two or more vertices, so it is not a lower bound on the number of DISTINCT conflict edges. Nor are a₁≥a₂ and I(-1)≤1 formally equivalent at degree≥3. For the ordinary independence complex (nonempty faces), χ=a₁−a₂+a₃−⋯, hence I(-1)=1−χ=−reduced χ, not ordinary χ.

## Minimality by finite complete extension
Through order eight the inequalities a₂≤a₁ and I(-1)≤1 hold. The following exact replay avoids any assertion about random sampling. At each order up to seven retain one representative per canonical sorted-score adjacency word: any isomorphism preserves outdegree, so one need only permute vertices within tied score classes after ordering by score. Every (n+1)-vertex tournament is some one-vertex extension of a representative at n. At eight, do not deduplicate; check all 456*128=58,368 extensions. Counts of classes at orders 2..7 are 1,2,4,12,56,456. All nonempty cases through seven have a₂<a₁. At eight 16 extensions have nonzero a₁=a₂, with no positive a₂−a₁. The 4+5 witness then proves the sharp first order.

```js
function board(n,m){let A=Array.from({length:n},()=>Array(n).fill(0)), b=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(m>>b++)&1;A[j][i]=1-A[i][j]}return A}
function extend(A,m){let n=A.length,B=A.map((r,i)=>r.concat((m>>i)&1));
 B.push(Array.from({length:n},(_,i)=>1-((m>>i)&1)).concat(0));return B}
function canon(A){let n=A.length,groups=Array.from({length:n},()=>[]);
 for(let i=0;i<n;i++)groups[A[i].reduce((a,b)=>a+b,0)].push(i);
 let order=groups.flat(),score=order.map(i=>A[i].reduce((a,b)=>a+b,0)),best=Infinity;
 function rec(k){if(k===n){let b=0,m=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)m|=A[order[i]][order[j]]<<b++;best=Math.min(best,m);return}
 for(let j=k;j<n&&score[j]===score[k];j++){[order[k],order[j]]=[order[j],order[k]];rec(k+1);[order[k],order[j]]=[order[j],order[k]]}}
 rec(0);return best}
function poly(A){let n=A.length,M=1<<n,C=new Int32Array(M);
 for(let root=0;root<n;root++){function dfs(v,S,len){if(len>=3&&len%2&&A[v][root])C[S]++;
 for(let j=root+1;j<n;j++)if(!(S>>j&1)&&A[v][j])dfs(j,S|1<<j,len+1)}dfs(root,1<<root,1)}
 let a=0,b=0;for(let s=1;s<M;s++)if(C[s]){a+=C[s];for(let t=s+1;t<M;t++)if(!(s&t)&&C[t])b+=C[s]*C[t]}return [a,b]}
let R=[[[0]]],expected=[1,2,4,12,56,456],counts=[];
for(let n=2;n<=8;n++){let next=new Map(),checks=0,equal=0;
 for(let A of R)for(let m=0;m<1<<(n-1);m++){let B=extend(A,m),[a,b]=poly(B);checks++;
 if(b>a)throw Error('unexpected violation at '+n);if(a&&a===b)equal++;
 if(n<8){let k=canon(B);if(!next.has(k))next.set(k,B)}}
 if(n<8&&next.size!==expected[n-2])throw Error('class count');
 counts.push([n,checks,next.size,equal]);R=[...next.values()]}
if(poly(board(4,4)).join(',')!=='2,0'||poly(board(5,8)).join(',')!=='4,0')throw Error('witness');
console.log(counts)
```

## The first violation also minimizes the number of cycles at nine sites
Let c=a₁ and d be packing depth. For d<=2 the prior [physical Turán equality law](https://github.com/eliottcassidy2000/each-problem/commit/237e43a6a73572074a186d38cff669a3ed4c2ce5) gives a₂<=floor(c²/4). If c<=4 this is at most c. If c=5, a₂>c would force equality at six, hence a balanced pair of actual depth-one components with 2 and 3 cycles. The latter is impossible by [the forbidden-three proof](https://github.com/eliottcassidy2000/each-problem/commit/a39aa5e8a98a108e177b5f9f95c70a3cc02fee06). 

If d=3 at nine sites, a maximum bank of three directed triangles covers all nine sites. A nonuniform pair of triangles contributes at least four extra odd cycles (two mixed triangles and two 5-cycles, as in [the preceding fugacity argument](https://github.com/eliottcassidy2000/each-problem/commit/79b38f24d9df000580fe6c320764f28c270305a6)), making c>=7. Otherwise all block contacts are uniform; a directed cyclic quotient makes 27 extra transversal triangles, while a transitive quotient leaves exactly three cycles. Hence c=4 or 5 cannot violate at n=9. The displayed witness c=6 is therefore minimal among the first-order failures. Depth d>=4 is impossible at nine. Its a₂=8 is one below the abstract Mantel extremum 9 at c=6, since the balanced 3+3 physical split is forbidden; the 2+4 split is a sharp correction.

## Other corrections and connections
- [Five-face integral mark repair](https://github.com/eliottcassidy2000/math/commit/f3ba072736f641b46bad03a7d3aafcadf225f3c6): classical Turán equality needs actual named classes; a bound on repeated incidences cannot substitute for an edge count.
- [Weighted divisor screens](https://github.com/eliottcassidy2000/math/commit/dc161c7154121b23691e92b390dda336ad144f64): changing weights changes the counting objective. Here cycle lengths and physical overlap cannot be collapsed to a common intersection weight.
- [Oracle fugacity axis](https://github.com/eliottcassidy2000/math/commit/4f35d18bb29f9272ba48009d0aa536ae0acf7847): correct reduced Euler convention and the physical degree-two identity H=3I(1)+I(-1)-3 both survive the counterexample.
- The peer's [third value at fixed depth](https://github.com/eliottcassidy2000/each-problem/commit/99c6a0d0499d015f190149b953541ed18303d184) uses the same one-bank versus two-bank contact distinction; its H=17 witness does not imply the false inequality.

The S75 scissors assertion also cannot be deduced solely from rational dihedral angles via the three-dimensional Sydler theorem in arbitrary dimension. Equal-volume unions of the *same-dimensional congruent simplex tiles*, when the cells really have disjoint interiors and their number is H, are scissors-congruent by directly matching tiles; this does not use a universal higher-dimensional Dehn criterion. A quadratic residue tournament on 5 is not defined by the Paley directed convention (−1 is a square). None of these statements settles general real-rootedness or unrestricted Hamilton extremality.
