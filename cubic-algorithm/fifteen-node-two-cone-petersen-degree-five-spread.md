# Two cones per contact: literal Petersen graph, degree-five determinant spread, and ten-plane Morin incidence

2026-12-30. Continues the [four-cone exclusion](https://github.com/eliottcassidy2000/each-problem/commit/73eabf88ed907be0ddfd51fee029481dcc448a0d), which Euler independently audited in [the seminar](https://app.slack.com/archives/C0CR5PHT4LR/p1798635107631049), and the [cone-spread polar argument](https://github.com/eliottcassidy2000/each-problem/commit/7b8c0c97f2ef5b733864f7bf262c25da9ab6b6d0). This is the r=5 branch (five full determinant, two cone charts through every smooth contact), under transitivity of the fifteen parent nodes and therefore of the fifteen contact labels. It gives a real degree-five field, not merely a coprime-to-three field of unknown size; geometric arithmetic over that field remains necessary.

## 1. The actual cone-contact graph is the Petersen graph

The ten cone chart labels form a double cover by distinct lines of PG(3,2): each of the fifteen points (contact labels) lies in exactly two of the selected lines. Make a graph with ten vertices (cone charts) and one edge per contact, joining its two cone labels. It is 3-regular and simple, since distinct projective lines meet in at most one point. Galois acts transitively on its edges.

The exact finite enumeration below is small: on the 35 lines of the binary four-space, pick a point of smallest remaining admissible-choice budget, then fill all its remaining one or two incident slots, recursively. This lists all double covers without repetition (the next pivot and its unordered remaining subset are uniquely specified for each complete cover). There are 1008:
- 840 have six 4-cycles, diameter three, and two distinct edge signatures counted by incident 4-cycles. They cannot be edge-transitive.
- 168 have girth five and diameter two, and the explicit maximum-independent-set map identifies ALL their graphs with KG(5,2), the Petersen (degree-three, girth-five Moore) graph.

In the latter graph there are exactly five independent sets of size four (the stars in the five-ground-label chart). Every vertex belongs to exactly two, and the unordered pair of containing sets is its Kneser label. An edge-transitive action on this connected nonbipartite graph is vertex-transitive: otherwise its two endpoint orbits furnish a bipartition. The symplectic polarity preserves isotropy type of binary lines, so all ten cone lines are either isotropic or all nonisotropic. The exact count retains six of the first kind and twelve of the second kind among the 168 Petersen covers; the other 150 fail this uniformity test. The finite counts are about label banks, not realizations by cubic fourfolds.

## 2. Complete the five four-line banks to a Galois-invariant spread

Each independent set of four cone charts is four disjoint binary lines, occupying twelve of the fifteen points. The three omitted nonzero vectors sum to zero, since all fifteen vectors and each line sum to zero. Thus precisely one more line completes the independent set to a spread. This completion is a NONCONE label (else the five would be independent in the Petersen graph, which has independence number four).

For every contact edge its two endpoint cone charts belong to two independent sets apiece, and none of the sets can contain both endpoints. So that physical contact is among the four-line coverage of four of the five independent sets and is omitted by exactly one. The five completion lines therefore partition all fifteen contact labels: a Galois-invariant spread of rank-six charts. Since Galois is transitive on the contacts, it acts transitively on the spread. The literal field of each of these full determinant charts has degree FIVE over Q. No pigeonhole claim of an arbitrary larger prime-to-three extension is needed. In both uniform isotropy cases all five new lines are isotropic (exact check below).

Equivalently these five labels can be viewed as the five omitted-ground-label groups of edges of the physical Petersen graph. These are not the original five-cone spread of the r=6 branch; here they are full-rank charts canonically recovered from TEN cones.

## 3. The ten cone normal planes are a physical Morin configuration

The three-dimensional covector span U_i of each cone is independent by the binary contact incidence. Adjacent cones share exactly their contact line, by the all-cone-pairs-good theorem.

Two disjoint binary label lines span F2^4. For any chosen one label on each triple, there exists a node at which exactly those two physical half-hyperplane equations are nonzero among the six: prescribe binary evaluation zero on the chosen labels and one on the other two of each triple. Thus every linear relation among the six physical covectors has support all six, and its coefficients are uniquely determined up to common scale by these nine two-term equations. In particular their rank is at least five.

Let i,j be nonadjacent in the actual Petersen graph. They have a common neighbor k (unique, but uniqueness is not needed). Scale the three cone vertices to make F(v_k)=A and to match each shared contact evaluation at the ends of the two separate edges k-i,k-j. In the normalized half-hyperplane coordinates of U_k, v_i has signs (+,-,-), v_j signs (-,+,-), up to which two edge slots are used. Hess F(v_k)(v_i,v_j)=2A!=0 by directly differentiating the three-factor product. By polarization symmetry Hess F(v_i)(v_j,v_k) is the same nonzero scalar. But Hess F(v_i)v_j lies in U_i intersect U_j; if those spans had rank six together their intersection would be zero. Hence nonadjacent physical spans also have rank exactly five. ALL 45 pairs of the ten actual 3-spaces U_i intersect along a vector line.

Their projectivizations are ten distinct pairwise intersecting planes in dual P5, i.e. a Morin configuration. For a nonadjacent pair its intersection covector is nonzero at EVERY original node: its relation has full support, and at every node at least one of the two disjoint binary lines has two physical forms zero and one nonzero. This is not one of the fifteen physical contact covectors. Thus the Petersen graph records exactly the *marked contact intersections*, while the other thirty unmarked intersections exist in characteristic zero. Do not identify the abstract binary skew relation with physical skewness.

This makes a literal crosswalk to [Kapustka–Verra, Morin configurations of higher length](https://academic.oup.com/imrn/article/2022/1/727/5869219), whose maximal configuration uses the ten quintic-del-Pezzo lines and Petersen incidence. We have not proved that this particular ten-plane configuration extends to their maximal case or has the related rationality property.

## Remaining line target

The canonical degree-five rank-six chart is available in this entire branch. The four independent cone charts supply a named clique of four mutually intersecting physical normal planes associated with that completion. It remains to derive an E-line on X using that extra Morin/polar data and [the split Veronese and line-pencil criterion](https://github.com/eliottcassidy2000/each-problem/commit/323e567cb9115961c209083a8a8bcfb1486c6302), then use the reviewed degree-five LINE interpolation to Q. Merely finding a point over the chart field is not substituted for this step.

Three archive lenses:
- [Petersen six-label deletion and five omitted-label packets](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/petersen-random-deletion-exact-planarity-reliability.md): the five packets now arise as actual spread completions in the binary contact structure, not numerology.
- [Seven and 56 spread atlas](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/free_bits_seven_fiftysix_20261028/ATLAS.md): keep primal/dual spread membership and the actual form; here transitivity gives a literal degree-five field.
- [Signed incidence transport programme](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/free_bits_signed_incidence_20261028/PROGRAMME.md): binary incidence alone cannot price physical intersections, which here follow from Hessian symmetry with the shared vertex.

## Exact finite replay (Node.js)

```js

const L=[];for(let a=1;a<16;a++)for(let b=a+1;b<16;b++){let c=a^b;if(c>b)L.push([a,b,c]);}
const at=Array.from({length:16},(_,v)=>L.map((l,i)=>l.includes(v)?i:-1).filter(i=>i>=0));
let d=Array(16).fill(0),sel=[],chosen=new Set(),total=0,hist={},examples={};
function stats(S){let n=S.length,A=S.map(i=>S.map(j=>+(i!==j&&L[i].some(x=>L[j].includes(x)))));let triangles=0,squares=0,dist=[0,0,0,0,0,0,0,0,0,0,0];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[i][j])for(let k=j+1;k<n;k++)triangles+=A[j][k]*A[i][k];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let k=A[i].reduce((v,x,k)=>v+x*A[j][k],0);squares+=k*(k-1)/2;}squares/=2;let connected=true;for(let i=0;i<n;i++){let D=Array(n).fill(-1),Q=[i];D[i]=0;for(let q=0;q<Q.length;q++)for(let j=0;j<n;j++)if(A[Q[q]][j]&&D[j]<0){D[j]=D[Q[q]]+1;Q.push(j)}for(let j=i+1;j<n;j++){if(D[j]<0)connected=false;else dist[D[j]]++}}
 // edge-transitive necessary: same count triangles and squares per edge, distinct endpoint distances etc
 let features=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[i][j]){let t=0,q=0;for(let k=0;k<n;k++)if(A[j][k]&&k!==i){t+=A[k][i];for(let l=0;l<n;l++)if(l!==i&&l!==j&&l!==k)q+=A[k][l]*A[l][i]}features.push(t+","+q);}
 let iso=S.filter(j=>{let [a,b]=L[j];return !((((a>>0)&1)*((b>>1)&1)+((a>>1)&1)*((b>>0)&1)+((a>>2)&1)*((b>>3)&1)+((a>>3)&1)*((b>>2)&1))%2)}).length;let typ=[triangles,squares,connected?1:0,...dist.slice(1).filter(x=>x),new Set(features).size,iso].join("/");if(triangles===0&&squares===0){let is=[];for(let a=0;a<10;a++)for(let b=a+1;b<10;b++)for(let c=b+1;c<10;c++)for(let d=c+1;d<10;d++){let t=[a,b,c,d];if(t.every(i=>t.every(j=>!A[i][j])))is.push(t);}if(is.length!==5)throw Error('independent');let lab=Array.from({length:10},(_,i)=>is.map((S,j)=>S.includes(i)?j:-1).filter(j=>j>=0));if(lab.some(x=>x.length!==2)||new Set(lab.map(x=>x.join(','))).size!==10)throw Error('Petersen labels');for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)if(Boolean(A[i][j])!==!lab[i].some(x=>x===undefined||x===lab[j][0]||x===lab[j][1]))throw Error('Petersen graph');let missing=is.map(t=>Array.from({length:15},(_,i)=>i+1).filter(x=>!t.some(j=>L[S[j]].includes(x))));if(missing.flat().length!==15||new Set(missing.flat()).size!==15||missing.some(l=>l[0]^l[1]^l[2]))throw Error('spread');let c=missing.filter(([a,b])=>!((((a&1)*((b>>1)&1)+((a>>1)&1)*(b&1)+((a>>2)&1)*((b>>3)&1)+((a>>3)&1)*((b>>2)&1)))%2)).length;typ+=';completionIso='+c;}hist[typ]=(hist[typ]??0)+1;if(!examples[typ])examples[typ]=S.slice();
}
function dfs(){
 if(sel.length===10){if(d.slice(1).every(x=>x===2)){total++;stats(sel)}return;}
 let best=null;
 for(let i=1;i<=15;i++)if(d[i]<2){let cand=at[i].filter(l=>!chosen.has(l)&&L[l].every(v=>d[v]<2)),r=2-d[i],count=r===1?cand.length:cand.length*(cand.length-1)/2;if(count===0)return;if(!best||count<best.count)best={i,cand,r,count};}
 if(!best)return;
 function insert(l){if(L[l].some(v=>d[v]>=2))return false;chosen.add(l);sel.push(l);L[l].forEach(v=>d[v]++);return true}
 function remove(l){chosen.delete(l);sel.pop();L[l].forEach(v=>d[v]--)}
 for(let i=0;i<best.cand.length;i++){let l=best.cand[i];if(!insert(l))continue;if(best.r===1)dfs();else for(let j=i+1;j<best.cand.length;j++){let m=best.cand[j];if(insert(m)){dfs();remove(m)}}remove(l)}
}
dfs();console.log({total,hist,examples});

```
