# S614: degree-four apex lane closes by exact rational Gram constraints

Source [S614 actual scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/unit_distance_n22_tournament_lrc_s614.py). The [Alexeev–Mixon–Parshall paper v2](https://arxiv.org/abs/2412.11914) supplies u(21)=57 and the five extremal graph6 cores. The later [Artificial Wasteland computer-assisted report](https://artwaste.land/strata/the-sixty-first-distance/) reports the full u(22)=60 result and excludes degree-four apices via forbidden-subgraph checking. We have not independently replayed that entire 61-edge enumeration. Here is a separate elementary exact certificate of its degree-four lane, using no forbidden-graph database.

A hypothetical 22-site 61-edge unit-distance graph has minimum degree >=4 by the 21-site bound. If a degree-four vertex exists its deletion leaves one of the five 57-edge cores. For each core enumerate all binom(21,4)=5985 subsets of neighbors. First reject if any degree of the extension falls below four; a pair among the selected neighbors may have at most one common old neighbor, and an old vertex may be adjacent to at most two of the selected neighbors (two distinct planar points have at most two common unit neighbors). The graph induced by apex neighbors must be a disjoint union of paths because their points lie on the unit circle around the apex, and adjacency along that circle changes angle by ±π/3. A cycle would need all six points of a regular hexagon, impossible with only four. Here we use the full unit-distance graph, in which every unit pair is an edge.

## Exact linear and quadratic closure

For every pair i,j with two common neighbors k,l, all four points are distinct and form a parallelogram, so X_i+X_j=X_k+X_l. This follows from the two intersections of equal-radius circles about i,j being reflected about their midpoint, with their midpoint equal to that of i,j. Collect every such row into a rational linear system, row-reduce by integer elimination and gcd normalization. Write each vertex X_i as a common-scale integer linear combination of free vector coordinates. Equality of vertex vectors is forbidden. Equality up to sign of an edge difference with a nonedge difference forces an extra unit pair and is also forbidden.

For each edge with quotient vector v, require v^T G v=1, with a single symmetric Gram matrix G (absorbing the common scale). These are *linear* equations in its entries, with integer coefficients v_i² and 2v_i v_j. Reject an inconsistent augmented system or a nonedge whose quadratic equality is implied by these equations. Finally derive the inner product between any two edge vectors from the same reduced system, when uniquely determined. An absolute dot product >1 contradicts Cauchy–Schwarz for unit vectors. All checks are exact over Q. The code also contains a rank-three Gram determinant test, not needed in this census.

## Complete degree-four ledger

| core | degree pass | common-neighbor pass | circle pass | collision | forced extra vector | inconsistent Gram | forced extra Gram | Cauchy–Schwarz | remaining |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 |5985|99|81|27|0|54|0|0|0|
| 2 |1140|75|75|63|5|6|1|0|0|
| 3 |1140|75|75|54|9|8|0|4|0|
| 4 |1140|96|96|78|14|3|1|0|0|
| 5 |1140|105|105|84|10|8|2|1|0|

The final five cases have literal forced dot products ±5/2 between two unit edges. With the new vertex numbered 21 (zero-based):

- core 3, S=(0,2,4,15), edges (0,21),(2,21): −5/2.
- core 3, S=(0,2,5,16), same edges: −5/2.
- core 3, S=(0,4,11,15), edges (4,5),(11,21): +5/2.
- core 3, S=(0,5,10,16), edges (4,5),(10,21): −5/2.
- core 5, S=(0,6,8,13), edges (0,10),(4,15): +5/2.

Thus the 29,925 named subsets of five cores leave none after these exact elementary gates. This independently proves that any hypothetical 61-edge 22-site graph must have minimum degree five, conditional only on AMP's established 21-site extremal census. It is not the complete min-degree-five exclusion, and is separate from the independent project's reported full answer.

Three archival lenses: [named overlap versus actual incidence](https://github.com/eliottcassidy2000/math/commit/e5611cc73178d08b2b36c875d840ee0a8a37c7a5), [integral reflected Smith profiles](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005), [signed tetrahedral move](https://github.com/eliottcassidy2000/math/commit/fd19c608c597ccddd4aa51786f5af5a8a87ee5fc). The common principle is the fixed marked quotient before measuring norms, as in the [prime-panel signed-capacity quotient](https://github.com/eliottcassidy2000/each-problem/commit/12a26c2ae74dc85fc435ac4a936183b3906659b3). Here the additional geometric obstruction is positive semidefiniteness of a Gram matrix, not a scalar spectrum.

## BigInt replay

```js
const raw=["Tsc@IGC@GD?R?S?Wd@A_CK@HG@VM??PRKOUZ","TCKx?D?OI?OMCBSA_L?ApA_gEA\\EG?PBSCPV","TCTWACAG@@CDKC?e?QgQA@OMOq]F??OUcCEj","TCS`?H??XIZ?K_Co`CG@JO[?EOSCpGOTSCE\\","T??_`OhSCSYA@I?c?OyWBEa@c?SIU?Aa[?el"];
function decode(s){let n=s.charCodeAt(0)-63,A=Array.from({length:n},()=>Array(n).fill(0)),p=0,E=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++){A[i][j]=A[j][i]=((s.charCodeAt(1+Math.floor(p/6))-63)>>(5-p%6))&1;E+=A[i][j];p++;}if(E!==57)throw Error(E);return A;}
function run(s){let A=decode(s),n=A.length,deg=A.map(r=>r.reduce((a,b)=>a+b,0)),total=0,dpass=0,cp=0,path=0,sets=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){let S=[i,j,k,l];total++;if(deg.some((d,v)=>d+(S.includes(v)?1:0)<4))continue;dpass++;if(A.some(r=>S.reduce((s,v)=>s+r[v],0)>2))continue;if(S.some((x,a)=>S.slice(a+1).some(y=>A[x].reduce((s,v,z)=>s+v*A[y][z],0)>1)))continue;cp++;let d=S.map(v=>S.reduce((s,w)=>s+A[v][w],0));if(d.some(x=>x>2)||S.some((v,a)=>S.slice(a+1).some((w,b)=>A[v][w]&&S.slice(a+b+2).some(z=>A[v][z]&&A[w][z]))))continue;if(d.every(x=>x===2))continue;path++;sets.push(S);}
return {deg,total,dpass,cp,path,sets};}

function closure(A,S){
 let n=A.length+1,B=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i<n-1&&j<n-1?A[i][j]:i===j?0:((i===n-1&&S.includes(j))||(j===n-1&&S.includes(i))?1:0)));
 let basis=Array(n).fill(null);
 function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
 function add(row){for(let k=0;k<n;k++)if(row[k]){let v=basis[k];if(!v){let g=row.reduce(gcd,0n);basis[k]=row.map(x=>x/g);return;}let d=row[k],e=v[k];for(let j=k;j<n;j++)row[j]=e*row[j]-d*v[j];let g=row.reduce(gcd,0n);if(g>1n)row=row.map(x=>x/g);}}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let c=[];for(let k=0;k<n;k++)if(B[i][k]&&B[j][k])c.push(k);if(c.length>2)throw Error("K23");if(c.length===2){let r=Array(n).fill(0n);r[i]=r[j]=1n;r[c[0]]=r[c[1]]=-1n;add(r);}}
 let f=[];for(let i=0;i<n;i++)if(!basis[i])f.push(i);let P=Array.from({length:n},()=>Array(f.length).fill(0n));f.forEach((v,j)=>P[v][j]=1n);
 for(let i=n-1;i>=0;i--)if(basis[i]){let r=basis[i],v=P[i].slice();for(let j=i+1;j<n;j++)if(r[j])for(let k=0;k<f.length;k++)v[k]-=r[j]*P[j][k];for(let j=i+1;j<n;j++)P[j]=P[j].map(x=>x*r[i]);P[i]=v;}
 let keys=P.map(x=>x.join(","));if(new Set(keys).size<n)return "collision";
 let E=new Set(),N=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=P[i].map((x,k)=>x-P[j][k]);let a=v.join(","),b=v.map(x=>-x).join(","),key=a<b?a:b;if(B[i][j])E.add(key);else N.push(key);}
 // previous expression adds E for edges, pushes N for nonedges.
 if(N.some(k=>E.has(k)))return "extra";
 
 let F=f.length,dim=F*(F+1)/2,gb=Array(dim+1).fill(null);
 function reduce(r,ins){for(let k=0;k<=dim;k++)if(r[k]){if(!gb[k]){if(ins)gb[k]=r.map(x=>x/gcd(r.reduce(gcd,0n),0n));return k;}let a=r[k],b=gb[k][k];for(let j=k;j<=dim;j++)r[j]=b*r[j]-a*gb[k][j];let g=r.reduce(gcd,0n);if(g>1n)r=r.map(x=>x/g);}return -1;}
 function gram(i,j){let v=P[i].map((x,k)=>x-P[j][k]),r=[];for(let a=0;a<F;a++)for(let b=a;b<F;b++)r.push(v[a]*v[b]*(a===b?1n:2n));r.push(1n);return r;}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(B[i][j]&&reduce(gram(i,j),true)===dim)return "gram_inconsistent";
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(!B[i][j]&&reduce(gram(i,j),false)===-1)return "gram_extra";
 
 function val(r){r=r.slice();r[dim]=0n;let M=1n;for(let k=0;k<dim;k++)if(r[k]){if(!gb[k])return null;let a=r[k],b=gb[k][k];M*=b;for(let j=k;j<=dim;j++)r[j]=b*r[j]-a*gb[k][j];}let x=-r[dim],g=gcd(x,M);if(M<0n){x=-x;M=-M;}return [x/g,M/g];}
 function inner(i,j,k,l){let x=P[i].map((v,h)=>v-P[j][h]),y=P[k].map((v,h)=>v-P[l][h]),r=[];for(let a=0;a<F;a++)for(let b=a;b<F;b++)r.push(a===b?x[a]*y[b]:x[a]*y[b]+x[b]*y[a]);r.push(0n);return val(r);}
 let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(B[i][j])edges.push([i,j]);let dots=edges.map(([i,j])=>edges.map(([k,l])=>inner(i,j,k,l)));
 for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++){let x=dots[i][j];if(x&&x[0]*x[0]>x[1]*x[1])return "cauchy";}function bad(a,b,c){if(!a||!b||!c)return false;let D=a[1]*b[1]*c[1],x=a[0]*b[1]*c[1],y=b[0]*a[1]*c[1],z=c[0]*a[1]*b[1];return D**3n+2n*x*y*z-D*(x*x+y*y+z*z)!==0n;}
 for(let i=0;i<edges.length;i++)for(let j=i+1;j<edges.length;j++)for(let k=j+1;k<edges.length;k++)if(bad(dots[i][j],dots[i][k],dots[j][k]))return "rank3";
 return "survive";
}
console.log(raw.map(s=>{let a=run(s),A=decode(s),h={};for(let S of a.sets){let k=closure(A,S);h[k]=(h[k]??0)+1;}return {path:a.path,h};}));
```
