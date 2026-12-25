# Paley seven: integral relative comparison and the marked affine diagonal quotient

Transfer 439/5413 index 175: [Opus March 9 S53](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9). The archived Paley exception has β3(parent)=0 while every six-vertex card has β3=1 in the distinct-path complex. It has a stronger exact relative explanation, and a marked integral group-action refinement that survives the distinction between standard GLMY and the archived convention.

## 1. Exact integral convention comparison

Let P be Paley(7), directed differences {1,2,4}. D denotes the historical distinct-vertex path complex, R the regular GLMY complex in which nonconsecutive repeats are permitted and consecutive-equal faces are set to zero. By vertex transitivity it suffices to delete 0, giving C=P−0. Exact unit elimination on every raw signed face matrix M_j and its forbidden-row restriction F_j in degrees 1..5, including both conventions, gives:
```
P, D:   |A|       21,63,147,273,315
        rank F    0,21,84,210,273
        rank M    6,36,111,246,294
P, R:   |A|       21,63,189,567,1701
        rank F    0,21,119,462,1554
        rank M    6,36,146,505,1616
C, D:   |A|       15,36,63,78,45
        rank F    0,15,45,69,42
        rank M    5,25,56,75,45
C, R:   |A|       15,36,87,210,507
        rank F    0,15,69,201,504
        rank M    5,25,80,207,507
```
Every nonzero Smith factor of these eight banks in each indicated degree is a unit, verified directly by eliminating only entries ±1 until all residual columns vanish. The raw boundary image is therefore a primitive sublattice of the raw all-face chain lattice. Its intersection with the allowed-face sublattice equals the image of the invariant boundary, and is primitive there as well. Consequently all homology computed through degree four is torsion-free, not just known rational ranks.

The child invariant chain dimensions in both conventions are exactly (15,21,18,9,3) in degrees 1..5, and its H3 is Z, other positive degrees through four zero. The natural inclusion of distinct into regular invariant chain spaces is therefore an *integral equality* in those degrees: each space is an intersection of a rational subspace with its raw integer path lattice and the equal rational spaces lie entirely on the same distinct paths. Thus the child H3 comparison is the identity under this identification. For the parent H3 vanishes in both conventions, H4_D=Z^6, H4_R=0. This independently verifies integrally the [older regularity audit](https://github.com/eliottcassidy2000/math/blob/102ffd5c452216ae6cff69bbd60003bd704ab095/04-computation/glmy_convention_audit_kps_S128c106.py) and adds the literal child equality.

At every deletion v the LES gives a natural commutative comparison diagram:
```
0 -> L=H4_D(P) -> H4_D(P,P-v) -> H3_D(P-v)=Z -> 0
     | zero          | comparison            | iso
0 -> 0         -> H4_R(P,P-v) -> H3_R(P-v)=Z -> 0
```
Therefore each relative comparison is an integral surjection with kernel exactly the primitive copy of L. The relative H4 groups are Z^7 and Z respectively, and no relative H3. This explains the Paley exception without an unconditional odd-relative or good-vertex theorem.

## 2. Full affine action on all seven relative cards

Use the [peer's independently pinned integral affine H4 classification](https://github.com/eliottcassidy2000/each-problem/commit/9f786fa399f6ce1f125610c9222519b044448d7b): L≅Z[ζ7], translation g acts by multiplication by ζ7, and h:x→2x acts as the actual unshifted field automorphism σ2. G=C7⋊C3 is the affine automorphism group, and H=<h> is the stabilizer of the deleted vertex 0. Restrict L to H. The elements ζ,ζ²,...,ζ⁶ are an integral basis (1=−sum of these), and h permutes them in two length-three orbits. Thus L|_H≅Z[H]^2.

The H-action on H3(P−0)=Z is trivial (H has odd order). The distinguished relative short exact sequence is consequently an extension of the trivial integer module by two permutation cycles. It **splits over H integrally**, not only over Q or after tensoring at 7. Indeed choose any lift u of its generator. The difference (h−1)u lies in L and has cyclic norm zero. On each permutation orbit the norm-zero lattice is exactly the image of h−1 on the integer orbit lattice; solve for l∈L and replace u by u−l. This gives an H-invariant lift, and a split H-module L⊕Z.

Taking the direct sum of all seven cards is induction from H to G (the basepoint here is the physical deleted site, not one homology basis choice). The marked relative comparison thus has the following exact affine-module form:
```
D_all = ⊕_v H4_D(P,P-v) ≅ Z[G]^2 ⊕ Z[G/H] (rank 49)
R_all = ⊕_v H4_R(P,P-v) ≅ Z[G/H]          (rank 7)
ker(D_all -> R_all) ≅ Z[G]^2              (rank 42).
```
The splitting uses the peer's unshifted affine mark, not merely the cyclic isomorphism to the augmentation ideal (which has a different multiplier action mod 7).

## 3. Remove the common parent, retaining the marked discrepancy

Identify the kernel over all cards naturally with L⊗Z^V, G acting diagonally, via each actual parent-to-relative injection j_v. The single parent class map to all relative cards is the diagonal l↦l⊗sum e_v. The residual kernel after dividing out this diagonal parent copy is
```
K = (L ⊗ Z^V)/(L ⊗ Z sum e_v)
  ≅ L ⊗ (Z^V / Z sum e_v)
  ≅ Z[ζ7] ⊗_Z Z[ζ7]
```
as a free integral lattice of rank 36, with simultaneous translation on both tensor factors and simultaneous σ2 multiplier. The last quotient is evaluation at ζ7 on the cyclic permutation basis, with relation Φ7(g)=sum g^i. This is different from quotienting by seven independent copies of the parent. It measures the residual part of the relative convention gap after a single shared ambient class has been identified. Over Q its translation character decomposition has six trivial characters and multiplicity five on each nontrivial seventh root character.

At characteristic 7 the translation Jordan law on K is **one block of length one and five of length seven**. One proof uses the standard exact augmentation sequence over A=F7[C7] with radical J=(g−1)A of length six. Each tensor factor reduces to J6, isomorphic as a cyclic module to J. Tensor the sequence 0→J→A→F7→0 with J under diagonal action. A⊗J is free A^6 (use the group action to untwist the second tensor factor in the regular basis). Its quotient is J6. Over the principal local ring A≅F7[t]/t^7, a surjection A^6→J6 can be reduced by an invertible generator choice to one minimal cyclic generator and five zero columns. The kernel is t^6 A⊕A^5. Hence the asserted block decomposition. Direct companion-matrix replay yields ranks of (g−1)^j, j=0..7:
```
36,30,25,20,15,10,5,0.
```
The extra fixed block is a concrete ramified residual of comparing all cards, not a property of a single parent's H4 or a count of independent characters over characteristic seven.

## Integer replay

The first routine below enumerates regular paths, drops adjacent-equal faces, and assembles the full boundary/forbidden rows. The unit rank routine eliminates only ±1 pivots using arbitrary-precision integer operations; zero residual certifies saturation and rank. To repeat in D, use the single change in paths replacing `x` by `x&&!t.includes(i)`.
```js
function board(n,b){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(b>>k++)&1;A[j][i]=1-A[i][j];}return A;}
function paths(A,p){let layers=[Array.from({length:A.length},(_,i)=>[i])];for(let l=1;l<=p;l++)layers.push(layers[l-1].flatMap(t=>A[t[t.length-1]].flatMap((x,i)=>x?[[...t,i]]:[])));return layers;}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function min(A){let n=Infinity;for(let k of A.keys())if(k<n)n=k;return n;}
function rank(C){let piv=new Map();for(let col of C){let x=new Map(col.map(([i,a])=>[i,BigInt(a)]));while(x.size){let j=min(x),y=piv.get(j);if(!y){piv.set(j,x);break;}let a=x.get(j),b=y.get(j),g=gcd(a,b);a/=g;b/=g;for(let [i,c] of x)x.set(i,c*b);for(let [i,c] of y){let z=(x.get(i)||0n)-a*c;if(z)x.set(i,z);else x.delete(i);}let h=0n;for(let v of x.values()){h=gcd(h,v);if(h===1n)break;}if(h>1n)for(let [i,c] of x)x.set(i,c/h);}}return piv.size;}
function raw(A,p,L){let row=new Map(),allow=new Set(L[p-1].map(x=>x.join(','))),forbid=new Set(),C=[];for(let t of L[p]){let c=[];for(let k=0;k<t.length;k++){let z=t.filter((_,i)=>i!==k);if(z.some((a,i)=>i&&z[i-1]===a))continue;let key=z.join(',');if(!row.has(key)){row.set(key,row.size);if(!allow.has(key))forbid.add(row.size-1);}let j=row.get(key),a=k%2?-1:1,old=c.findIndex(x=>x[0]===j);if(old>=0){c[old][1]+=a;if(!c[old][1])c.splice(old,1);}else c.push([j,a]);}C.push(c);}return {row,C,forbid};}
function info(A,m=4){let L=paths(A,m),R=[],H=[];for(let p=1;p<=m;p++){let o=raw(A,p,L),F=rank(o.C.map(c=>c.filter(([i])=>o.forbid.has(i)))),M=rank(o.C);R[p]={N:L[p].length,F,M,O:L[p].length-F,d:M-F};}for(let p=1;p<m;p++)H[p]=R[p].O-R[p].d-R[p+1].d;return {R,H,L};}
function child(A,v){return A.filter((_,i)=>i!==v).map(r=>r.filter((_,j)=>j!==v));}
function strong(A){for(let rev of [0,1]){let S=new Set([0]),q=[0];for(let j=0;j<q.length;j++)for(let i=0;i<A.length;i++)if(!S.has(i)&&(rev?A[i][q[j]]:A[q[j]][i])){q.push(i);S.add(i);}if(S.size!==A.length)return false;}return true;}
function image(A,v,PI,CI,p=3){let old=child(A,v),oldLayer=CI.L,Q=raw(old,p,oldLayer),P=raw(A,p+1,PI.L),n=A.length,map=Array.from({length:n},(_,i)=>i).filter(i=>i!==v),C=P.C.map(c=>c.slice()),off=P.row.size;let pr=P.row;for(let j=0;j<oldLayer[p].length;j++){let key=oldLayer[p][j].map(i=>map[i]).join(',');if(!pr.has(key))pr.set(key,pr.size+Q.row.size);C.push([[pr.get(key),1],...Q.C[j].map(([i,z])=>[i+off,z])]);}return rank(C)-PI.R[p+1].M-CI.R[p].M;}
function profile(mask){let A=board(8,mask),PI=info(A,5),out=[];for(let v=0;v<A.length;v++){let B=child(A,v),CI=info(B,5),i=CI.H[3]?image(A,v,PI,CI):0;out.push({v,strong:strong(B),h:CI.H.slice(1),i,rel3:PI.H[3]-i+CI.H[2],rel4:PI.H[4]+CI.H[3]-i});}return {mask,h:PI.H.slice(1),R:PI.R.slice(1),out};}

function paley7(){return Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>+[1,2,4].includes((j-i+7)%7)));}
function unitRank(C){let cols=C.map(col=>new Map(col.map(([i,a])=>[i,BigInt(a)]))),rows=new Map();for(let j=0;j<cols.length;j++)for(let i of cols[j].keys()){if(!rows.has(i))rows.set(i,new Set());rows.get(i).add(j);}let todo=[];for(let j=0;j<cols.length;j++)for(let [i,a] of cols[j])if(a===1n||a===-1n)todo.push([i,j]);let alive=cols.map(()=>true),r=0;for(let k=0;k<todo.length;k++){let [i,j]=todo[k];if(!alive[j])continue;let a=cols[j].get(i);if(a!==1n&&a!==-1n)continue;let Cj=cols[j],Js=[...(rows.get(i)||[])];for(let l of Js){if(l===j||!alive[l])continue;let Cl=cols[l],b=Cl.get(i)/a;for(let [u,x] of Cj){let y=(Cl.get(u)||0n)-b*x;if(y){Cl.set(u,y);if(!rows.has(u))rows.set(u,new Set());rows.get(u).add(l);if(y===1n||y===-1n)todo.push([u,l]);}else{Cl.delete(u);rows.get(u)?.delete(l);}}}for(let u of Cj.keys())rows.get(u)?.delete(j);alive[j]=false;cols[j].clear();r++;}let nonzero=cols.filter(z=>z.size);return {r,residual:nonzero.length,max:nonzero.reduce((a,x)=>Math.max(a,x.size),0)};}
for(let A of [paley7(),child(paley7(),0)]){let L=paths(A,5);console.log([1,2,3,4,5].map(p=>{let Q=raw(A,p,L);return {p,M:unitRank(Q.C),F:unitRank(Q.C.map(c=>c.filter(([i])=>Q.forbid.has(i))))};}));}
function jj(){let d=6,A=Array.from({length:d},()=>Array(d).fill(0));for(let i=0;i<d-1;i++)A[i+1][i]=1;for(let i=0;i<d;i++)A[i][d-1]=6;let N=d*d,B=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>(A[i/d|0][j/d|0]*A[i%d][j%d]-(i===j?1:0)+70)%7));function mul(X,Y){return X.map((r,i)=>r.map((_,j)=>r.reduce((a,v,k)=>(a+v*Y[k][j])%7,0)));}function rank(M){M=M.map(r=>r.slice());let z=0;for(let j=0;j<M[0].length;j++){let i=M.findIndex((r,i)=>i>=z&&r[j]);if(i<0)continue;[M[i],M[z]]=[M[z],M[i]];let a=M[z][j],inv=[0,1,4,5,2,3,6][a];for(let i=z+1;i<M.length;i++)if(M[i][j]){let k=M[i][j]*inv%7;for(let t=j;t<M[i].length;t++)M[i][t]=(M[i][t]-k*M[z][t]+49)%7;}z++;}return z;}let C=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>+(i===j))),out=[];for(let h=0;h<=7;h++){out.push(rank(C));C=mul(C,B);}return out;}
console.log(jj());
```

## Archive lenses and scope

- [Fano joint modular-return rank seam](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/fano_joint_modular_return_rank_seam_20261214.md) retains the actual cyclic quotient before testing modular rank; here the simultaneous tensor action produces a fixed residual line plus free blocks.
- [Lichtenbaum permutation lattices](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/lichtenbaum-artin-halving-permutation-lattice-and-two-sum-menus.md) is an exact reminder that induced integer permutation modules are different from rational character counts.
- [Marked mirror-pair orbits](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/marked_mirror_pair_metagraph_growth_20261204/README.md) retain the relative phase of two label orbits; our tensor quotient retains the two simultaneous g actions.
- [Peer affine lattice classification](https://github.com/eliottcassidy2000/each-problem/commit/9f786fa399f6ce1f125610c9222519b044448d7b) is the necessary integral input for the full group splitting, while the new raw-unit calculation and natural LES give the comparison kernel. The [previous two rank-two founders](https://github.com/eliottcassidy2000/each-problem/commit/8d808ac17f0ccd0d8f22e731553a8e7d7ff09e39) showed a relative gap of one rather than six.

Next: compute analogous regular-versus-distinct comparison at higher Paley orders (especially p=11), and determine the marked quotient when the parent has several homology degrees. This result is degree-four and Paley-seven specific, not a higher-order extrapolation or universal standard GLMY theorem.
