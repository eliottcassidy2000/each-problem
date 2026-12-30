# Polar-slice incompleteness survives full W(E6); diagonal Kummer strata

2026-12-30. Supplemental cubic-solubility session. The first result promotes Hadamard's proper polar-slice counterexample to the actual rank-one full-line-monodromy core; the second independently computes the classical diagonal cohomology classification and connects it to the explicit skew decoder. Neither produces a uniform point height.

## 1. Full line monodromy with a prescribed rational point

Let U be the projective parameter space of smooth cubic surfaces in P^3. The geometric monodromy of its 27-line cover is W(E6), the classical Klein–Jordan/Harris theorem (see Huybrechts, *The Geometry of Cubic Hypersurfaces*, §1.4, https://www.math.uni-bonn.de/people/huybrech/Notes.pdf and the modern proof in Shimada, https://home.hiroshima-u.ac.jp/ichiro-shimada/preprints/WE8/paperWE8Ver4/ZariskiMultipleWE8.pdf). Let I={(F,p):F(p)=0} over U. Its generic fiber is a smooth geometrically integral cubic surface, so Qbar(U) is relatively algebraically closed in Qbar(I). More directly the pullback of the connected geometric Galois line-cover to I is geometrically integral: it is the universal smooth geometrically integral surface pulled back to the integral Galois cover. Thus the pulled-back line cover still has full W(E6).

Fix p0=(1:1:1:1). Over the dense affine chart of P^3 containing p0 there is an algebraic family of projective linear changes carrying p0 to each p: choose a vector-space basis with first vector representing p0 and replace the first column by p, normalized to have first coordinate 1 in that basis. Consequently this open part of I is isomorphic to the product of the chart and U_p0, the open linear system of smooth cubics through p0. This isomorphism carries the line cover to the product with the line cover of U_p0. Since the cover over I is geometrically connected, so is that over U_p0. Therefore the line splitting field over the rational coefficient space with p0 fixed has geometric Galois group W(E6); in particular arithmetic group W(E6). Pulling to the affine coefficient cone changes the function field by one free parameter and retains the same group.

This is a family-level proof, not an assumption that a particular rational cubic found by search has generic monodromy.

## 2. Join with the proper polar counterexample

The finite rank-two direction scheme of the positive polar gate (https://github.com/eliottcassidy2000/each-problem/commit/3722327bdd3ded3bb02b20431aa2dcbf4eb506b0) has degree ten generically, with two factor orders per rank-two direction. As independently proposed by Hadamard, on the affine 19-dimensional coefficient space through p0 the direction incidence is geometrically irreducible over v≠p0: for a fixed v≠p0 the linear map F↦D_vF from cubics through p0 onto all quadrics is surjective, since its unrestricted kernel includes cubics in the quotient by v nonzero at p0. The inverse image of the irreducible rank-at-most-two symmetric cone is locally an affine bundle. The exceptional fiber v=p0 has smaller dimension: the image quadrics have Q(p0)=0, a nontrivial hyperplane on the rank-at-most-two cone, and the preimage has dimension 16, versus 19 for the main incidence. Hence it is not dominant. Clebsch's smooth cubic through a marked rational point provides a proper reduced ten-direction fiber, as checked in the cited gate. This proves generic irreducibility of the finite ten-direction scheme.

The concrete local open used by Hadamard is a 7-adic neighborhood of
 F0=x0^3+x0 x1^2+7x2^3+49x3^3+x1 x2 x3-59x1^3.
It contains p0. At a singular point x1 must be nonzero, normalize to 1. The first derivative gives x0^2=-1/3; multiplying the two derivatives in x2,x3 gives x2 x3=0 or 1/3087. The x1 derivative then gives x0 rational, impossible, proving smoothness. At v=e0 the polar is 3x0^2+x1^2, split in Q7 since -3 is a square there. The rank-two radical has basis e2,e3. The three derivatives with respect to v1,v2,v3 restricted to the radical give x2 x3,21x2^2,147x3^2, a basis; this is precisely transversality to the rank-two cone. The local implicit function theorem supplies a 7-adic rank-two direction for all sufficiently nearby cubics. Its marked plane P(Q7 v + rad D_v F) varies locally and the central slice x0^3+7x2^3+49x3^3 is insoluble by distinct term valuations mod 3. Insolubility persists by projective compactness; split factors likewise persist by the simple-root condition.

Now take the compositum of the Galois closures of the generic ten-direction field and the 27-line field on the coefficient chart through p0. This is a single finite extension, and Hilbert irreducibility with weak approximation supplies rational coefficients inside the above nonempty Q7-open preserving both groups (choose full-degree specialization of the compositum, after avoiding the branch locus). Therefore there exists a smooth cubic F/Q with F(p0)=0, full W(E6) line group, no rank-one polar direction, and irreducible degree-ten rank-two direction field L having a place above 7 with completion Q7 and insoluble canonical polar slice. The factors are split at that place, so every closed factor-pair field above the degree-ten direction scheme has a Q7 place with that same bad slice. Thus every canonical slice in the finite proper 20-slot gate fails, even though F has the fixed rational point p0.

By https://github.com/eliottcassidy2000/each-problem/commit/c343e718253cee1384241d85474f5b76e33eb342 the full Sylow-three action of W(E6) has invariant rank one and H^1(P,Pic)=0. This counterexample lies in precisely the cohomologically trivial hard branch of our conditional local decision. It is an existence proof with no explicit small-height specialization, and rules out only completeness of the stated polar gate, not any coefficient-sensitive moving chart, the general PR problem, or BSD.

## 3. Separate exact diagonal classification

For the diagonal surface sum a_i x_i^3=0 with nonzero rational a_i, put b_i=a_i/a0. Over Q(zeta3) the line field is obtained by adjoining real cube roots of b_i, i=1,2,3; the 27 lines have equations y_i+zeta^u y_j=y_k+zeta^v y_l=0 in normalized Fermat coordinates y_i=b_i^(1/3)x_i. The line equations recover individual pair cube roots and zeta, so this is exactly the splitting field. The 3-part P is the row space in F3^3 of vectors (v_p(b1),v_p(b2),v_p(b3)) mod3. Indeed rational ratios are cubes in Q(zeta3) iff they are rational cubes (norm or coprime degree), and Kummer theory identifies the automorphism subgroup with the annihilator of relations among these three cube classes. Complex conjugation sends (u,v) to (-u,-v) when the roots b_i are real, while a Kummer element t=(0,t1,t2,t3) shifts (u,v) by (t_i-t_j,t_k-t_l), up to a harmless simultaneous sign convention. Thus G=P semidirect C2.

Independent exact census of the 28 subspaces of F3^3, using actual line incidences and the integral Smith method rather than only orbit counts:

|P order|Pic^P rank|H^1(P,Pic)|Pic^G rank|H^1(G,Pic)|count|
|---:|---:|---|---:|---|---:|
|1|7|0|4|0|1|
|3|5|0|3|0|3|
|3|3|0|2|0|6|
|3|1|(Z/3)^2|1|Z/3|4|
|9|3|0|2|0|3|
|9|1|Z/3|1|Z/3|10|
|27|1|Z/3|1|Z/3|1|

The primitive marked criterion is a cube cross-ratio: Pic^G rank>1 iff one of a0*a1/(a2*a3), a0*a2/(a1*a3), a0*a3/(a1*a2) is a rational cube. This is also equivalent to vanishing of both cohomology groups in the table. This independently recovers the classical diagonal Brauer classification (Colliot-Thélène–Kanevsky–Sansuc, and Uematsu, https://arxiv.org/abs/1412.0087), with the full actual marked subgroup census added for the present compiler. In particular *no diagonal cubic* lies in the cohomologically trivial rank-one Sylow branch.

For a direct geometric decoder suppose a0*a1/(a2*a3) is a cube. Over Q(zeta3), each of the two pairings (02)(13) and (03)(12) has Kummer-invariant sum u+v. The three lines of one fixed sum are skew because both exponents differ. Across these two pairings the lines meet exactly when the sums agree, by substituting the four line equations. Hence take sum zero in the first pairing and sum one in the second: a stable skew sextuple over Q(zeta3). Contraction gives the previously compiled Severi–Brauer plane branch and coprime degree-two descent, unconditionally executable for that class. The other two cross-ratios are just coordinate permutations.

For the two soluble axis-bank counterexamples recently checked, (3,-9,2,4) has cross-ratio -27/8=(-3/2)^3, so it falls in the rank-three P decoder despite all four axis slices failing. The larger (1,3802505,-1778406,-2024100) has Kummer row rank three (primes 108643,23,13 already give unit coordinate rows), hence belongs to the rank-one diagonal class with H^1(G,Pic)=Z/3. The full-W result in §2 goes further by placing incompleteness in the zero-cohomology rank-one core.

The exact enumeration: use the three pairings and 27 exponent labels, compute line incidences by rank over F7 with zeta=2. This field test is exact for these particular homogeneous two-coordinate relations: intersections reduce to consistency of a graph's multiplicative ratios; products of roots of unity and signs are preserved injectively in F7. Match six pairwise skew lines to the exceptional basis of the blowup, then identify other lines by their incidence subsets; verify all 351 pair incidences. Stack g-I for each subgroup's generators and conjugation. The torsion of the cokernel gives H^1, as proved in the preceding cyclic-three note. Standalone replay:

```js
const L=[];
for(let i=0;i<6;i++){let v=Array(7).fill(0);v[i+1]=1;L.push(v)}
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let v=Array(7).fill(0);v[0]=1;v[i+1]=v[j+1]=-1;L.push(v)}
for(let i=0;i<6;i++){let v=Array(7).fill(-1);v[0]=2;v[i+1]=0;L.push(v)}
const ix=new Map(L.map((v,i)=>[v.join(","),i]));

function smith(A){
 A=A.map(r=>r.slice());let m=A.length,n=A[0]?.length||0,k=0, out=[];
 while(k<m&&k<n){
  let p=-1,q=-1;for(let i=k;i<m;i++)for(let j=k;j<n;j++)if(A[i][j]!==0n&&(p<0||abs(A[i][j])<abs(A[p][q]))){p=i;q=j}
  if(p<0)break;
  [A[k],A[p]]=[A[p],A[k]];for(let i=0;i<m;i++)[A[i][k],A[i][q]]=[A[i][q],A[i][k]];
  while(true){
   let changed=false;
   for(let i=k+1;i<m;i++)if(A[i][k]){let t=A[i][k]/A[k][k];for(let j=k;j<n;j++)A[i][j]-=t*A[k][j];if(A[i][k]){[A[k],A[i]]=[A[i],A[k]];changed=true;break}}
   if(changed)continue;
   for(let j=k+1;j<n;j++)if(A[k][j]){let t=A[k][j]/A[k][k];for(let i=k;i<m;i++)A[i][j]-=t*A[i][k];if(A[k][j]){for(let i=0;i<m;i++)[A[i][j],A[i][k]]=[A[i][k],A[i][j]];changed=true;break}}
   if(changed)continue;
   let r=-1;for(let i=k+1;i<m&&r<0;i++)for(let j=k+1;j<n;j++)if(A[i][j]%A[k][k]){r=i;break}
   if(r<0)break;
   for(let j=k;j<n;j++)A[k][j]+=A[r][j];
  }
  out.push(abs(A[k][k]));k++;
 }
 return out;
}
const abs=x=>x<0n?-x:x;

const parts=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]], labels=[];
for(let h=0;h<3;h++)for(let u=0;u<3;u++)for(let v=0;v<3;v++)labels.push([h,u,v]);
const mod=(x,p)=>((x%p)+p)%p;
function eq([h,u,v]){return parts[h].map(([i,j],a)=>{let row=[0,0,0,0];row[i]=1;row[j]=2**(a?v:u);return row})}
function rank(A){A=A.map(r=>r.slice());let k=0;for(let j=0;j<4;j++){let i=A.findIndex((r,i)=>i>=k&&r[j]);if(i<0)continue;[A[k],A[i]]=[A[i],A[k]];let t=[1,2,3,4,5,6].find(t=>mod(t*A[k][j],7)===1);A[k]=A[k].map(x=>mod(x*t,7));for(let i=k+1;i<A.length;i++){let t=A[i][j];A[i]=A[i].map((v,j)=>mod(v-t*A[k][j],7))}k++}return k}
const adj=labels.map((a,i)=>labels.map((b,j)=>i!==j&&rank([...eq(a),...eq(b)])<4)), Ldot=(a,b)=>a[0]*b[0]-a.slice(1).reduce((z,x,i)=>z+x*b[i+1],0);
let E;
function find(A,i){if(A.length===6){E=A;return true}for(let j=i;j<27;j++)if(A.every(x=>!adj[x][j])&&find(A.concat(j),j+1))return true}
find([],0);
const map=labels.map((a,i)=>{if(E.includes(i))return E.indexOf(i);let A=E.map(j=>+adj[i][j]).join("");let j=L.findIndex((l,j)=>j>=6&&E.map((_,i)=>+(Ldot(l,L[i])===1)).join("")===A);if(j<0)throw Error("line mark");return j});
if(new Set(map).size!==27||adj.some((r,i)=>r.some((v,j)=>i!==j&&v!==(Ldot(L[map[i]],L[map[j]])===1))))throw Error("incidence");
const pre=Array.from({length:27},(_,j)=>map.indexOf(j));
const vec=t=>[0,t%3,Math.floor(t/3)%3,Math.floor(t/9)%3], enc=x=>mod(x[1],3)+3*mod(x[2],3)+9*mod(x[3],3);
function action(t){const x=vec(t);return pre.map(i=>{const [h,u,v]=labels[i],[[a,b],[c,d]]=parts[h];return map[9*h+3*mod(u+x[a]-x[b],3)+mod(v+x[c]-x[d],3)]})}
const M=Array.from({length:27},(_,t)=>{const g=action(t),cols=[L[g[6]].map((v,i)=>v+L[g[0]][i]+L[g[1]][i]),...Array.from({length:6},(_,i)=>L[g[i]])];return Array.from({length:7},(_,i)=>cols.map((v,j)=>BigInt(v[i]-(i===j?1:0))))});
const conj=pre.map(i=>{const [h,u,v]=labels[i];return map[9*h+3*mod(-u,3)+mod(-v,3)]});const cc=[L[conj[6]].map((v,i)=>v+L[conj[0]][i]+L[conj[1]][i]),...Array.from({length:6},(_,i)=>L[conj[i]])];const CM=Array.from({length:7},(_,i)=>cc.map((v,j)=>BigInt(v[i]-(i===j?1:0))));
const S=[{a:[0],gens:[]}],SS=new Set(["0"]);
for(let i=0;i<S.length;i++)for(let t=1;t<27;t++)if(!S[i].a.includes(t)){const a=[...new Set(S[i].a.flatMap(u=>[0,1,2].map(k=>enc(vec(u).map((v,j)=>v+k*vec(t)[j])))))].sort((a,b)=>a-b);if(!SS.has(a.join(","))){SS.add(a.join(","));S.push({a,gens:S[i].gens.concat(t)})}}
const hist={},rows=[];
for(const G of S){const D=smith(G.gens.flatMap(g=>M[g])),rank=7-D.length,tor=D.filter(x=>x!==1n).map(String),dg=smith([...G.gens.flatMap(g=>M[g]),...CM]), rah=7-dg.length, tg=dg.filter(x=>x!==1n).map(String), t=[G.a.length,rank,tor.join(".")||"0",rah,tg.join(".")||"0"].join(" ");hist[t]=(hist[t]||0)+1;rows.push({a:G.a,gens:G.gens,rank,tor,rah,tg})}
for(const r of rows){const gate=[[1,-1,-1],[-1,1,-1],[-1,-1,1]].some(v=>r.a.every(t=>(v[0]*(t%3)+v[1]*(Math.floor(t/3)%3)+v[2]*(Math.floor(t/9)%3))%3===0));if(gate!==(r.rah>1)||gate!==(r.tor.length===0)||gate!==(r.tg.length===0))throw Error("gate")}if(rows.length!==28)throw Error("count");console.log(hist,E,map);

```
