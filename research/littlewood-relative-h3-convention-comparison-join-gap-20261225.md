# Relative H3 at the two rank-two founders: one convention-specific class, amplified exponentially by joins

Transfer 438/5413 index 174: [Opus March 9 S52](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6). THM-110/111 rely on an odd relative rank bound and a good-vertex refinement. Both the parent rank and the relative gap need careful convention control: the historical distinct-vertex complex is not the standard regular GLMY complex. We now compare both chain conventions on the same prime strong pair and on its actual deletion maps, without assuming H2=0 universally.

## 1. Exact direct comparison

Take the [rank-two flip pair](https://github.com/eliottcassidy2000/each-problem/commit/da11efd8a3483cb9f0b3ff53be3262b0309fcb45) with lex pair masks A=9052360,B=9054408 on labels 0..7. They are strong, prime, self-converse; the sole arc changed is 6→1 to 1→6. Let D mean the allowed-path complex requiring all vertices distinct; let R mean regular GLMY allowing nonconsecutive repeats and dropping only consecutive-equal faces in the boundary.

Independent exact arbitrary-precision integer rank replay gives these actual Omega dimensions and differential ranks (over Q):
|board, convention|Omega1..5|d1..5 ranks|β1..4|
|---|---|---|---|
|A,D|28,63,99,102,76|7,21,42,55,47|0,0,2,0|
|B,D|28,64,104,112,84|7,21,43,59,53|0,0,2,0|
|A,R|28,63,105,141,190|7,21,42,62,79|0,0,1,0|
|B,R|28,64,110,151,200|7,21,43,66,85|0,0,1,0|

In **both** conventions all eight children are strong and have H1=H2=H4=0. Only v=1,6 have nonzero child H3, of rank one. Both inclusions at these marks have rank one; the other six have zero source. In the distinct convention the joint span of the two surviving child images has **rank one**, not two, on each of A,B. Hence they coincide as a line.

The raw comparison inclusion D(T)→R(T) has rank one on H3 of both parents. Moreover composing either distinct child inclusion (v=1,6) with this comparison still has rank one. Thus the comparison is an isomorphism on the surviving deletion-image line. The extra distinct-path direction belongs to a one-dimensional comparison kernel. There is a canonical direct sum at the rational vector-space level: the common surviving deletion line and the convention-kernel line. Neither arbitrary choices of a numerical singular vector nor dimensions alone show this; the marked stack computations below do.

With the actual verified H2(child)=0, the LES yields the exact relative ranks:
```
v                  0 1 2 3 4 5 6 7
dim H3_D(T,T-v)    2 1 2 2 2 2 1 2
dim H3_R(T,T-v)    1 0 1 1 1 1 0 1
dim H4             0 0 0 0 0 0 0 0 (both conventions)
```
For every v the relative comparison H3_D→H3_R is surjective with a one-dimensional kernel by the commuting diagram and quotient description. No universal H2 vanishing is used.

The strong isomorphic-card witness [mask 113955830](https://github.com/eliottcassidy2000/each-problem/commit/f15d210fce063e67c6e99d18fed4a1671aa394d2) has a different fate: standard parent H3=0 (Omega1..5=28,63,106,144,176 and d1..5=7,21,42,64,80), whereas distinct parent H3=1. All three child H3 classes at v=0,1,4 survive as abstract standard child groups, but all standard inclusions vanish. Thus the earlier differing inclusion ranks on the isomorphic children T−1 and T−4 are not a standard-regular witness. In standard convention relative H4 has rank one on **all three** marks 0,1,4, and H3rel is zero on every mark. This is an additional independent caution against interpreting a distinct-complex calculation as GLMY.

## 2. Exact exponential relative comparison in unbounded odd degrees

Use the [ordered-join tensor identity](https://github.com/eliottcassidy2000/each-problem/commit/4d462b204f5f95ac67666fb5ed855049e97d3b43). Its proof works for both path conventions separately: every path of the ordered join has one run in each factor, and a forbidden face arises entirely within the affected run. Dropping a consecutive repeat in R also occurs entirely within one factor. Thus over Q the augmented chain tensor identification is natural under restriction to vertex subsets. In particular for a marked deletion in the first factor the relative chain complex is the tensor of that factor's relative complex and the reduced augmented chains of the other factors, shifted by m−1 for m factors. This follows by taking the quotient of the tensor by the tensor of the included child (vector spaces over Q), not by assuming exactness of a nonnatural rank formula.

For m≥1 let J_m be the ordered join of m copies of A, and v the vertex labeled 0 in the first copy. The parent and this relative factor have no homology below degree three (reduced absolute H0=0, and lower relative vanishes by the exact sequence). Therefore at the first possible homological degree 4m−1, the only Künneth summand is the product of the degree-three homology factors. Exactly
```
dim H_(4m−1),D(J_m,J_m-v)=2^m,
dim H_(4m−1),R(J_m,J_m-v)=1.
```
The comparison is their tensor product, so has rank one and kernel dimension 2^m−1. The same comparison ranks hold for absolute reduced H_(4m−1) on J_m. Thus the archived odd-relative Boolean bound fails by an exponentially growing amount in the distinct convention, with an explicit convention gap on the very same tournament and deletion at each m. The m=1 counterexample is prime and strong; the larger ordered joins have dominance cuts. This construction does **not** demonstrate unbounded fixed-degree H3 or a counterexample to the Boolean H3 assertion in standard GLMY. The distinction is essential.

## 3. Raw stack replay

The following exact replay forms full and forbidden signed boundary matrices. Rank uses gcd-normalized arbitrary-precision sparse elimination. For the cross-convention inclusion and the joint deletion bank append the embedded cycle candidates and a separate lower block for each candidate factor's M3, as in the [marked rank formula](https://github.com/eliottcassidy2000/each-problem/commit/7637cd77a10b42898812b6f1afa7111927e1d50d). Subtract the rank of parent M4 and all lower M3 blocks. The lower projection kernel consists exactly of parent boundaries and the embedded true cycles. This gives the map rank without arbitrary cycle-basis choices.

```js
function board(n,b){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(b>>k++)&1;A[j][i]=1-A[i][j];}return A;}
function paths(A,p){let layers=[Array.from({length:A.length},(_,i)=>[i])];for(let l=1;l<=p;l++)layers.push(layers[l-1].flatMap(t=>A[t[t.length-1]].flatMap((x,i)=>x&&!t.includes(i)?[[...t,i]]:[])));return layers;}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function min(A){let n=Infinity;for(let k of A.keys())if(k<n)n=k;return n;}
function rank(C){let piv=new Map();for(let col of C){let x=new Map(col.map(([i,a])=>[i,BigInt(a)]));while(x.size){let j=min(x),y=piv.get(j);if(!y){piv.set(j,x);break;}let a=x.get(j),b=y.get(j),g=gcd(a,b);a/=g;b/=g;for(let [i,c] of x)x.set(i,c*b);for(let [i,c] of y){let z=(x.get(i)||0n)-a*c;if(z)x.set(i,z);else x.delete(i);}let h=0n;for(let v of x.values()){h=gcd(h,v);if(h===1n)break;}if(h>1n)for(let [i,c] of x)x.set(i,c/h);}}return piv.size;}
function raw(A,p,L){let row=new Map(),allow=new Set(L[p-1].map(x=>x.join(','))),forbid=new Set(),C=[];for(let t of L[p]){let c=[];for(let k=0;k<t.length;k++){let key=t.filter((_,i)=>i!==k).join(',');if(!row.has(key)){row.set(key,row.size);if(!allow.has(key))forbid.add(row.size-1);}c.push([row.get(key),k%2?-1:1]);}C.push(c);}return {row,C,forbid};}
function info(A,m=4){let L=paths(A,m),R=[],H=[];for(let p=1;p<=m;p++){let o=raw(A,p,L),F=rank(o.C.map(c=>c.filter(([i])=>o.forbid.has(i)))),M=rank(o.C);R[p]={N:L[p].length,F,M,O:L[p].length-F,d:M-F};}for(let p=1;p<m;p++)H[p]=R[p].O-R[p].d-R[p+1].d;return {R,H,L};}
function child(A,v){return A.filter((_,i)=>i!==v).map(r=>r.filter((_,j)=>j!==v));}
function strong(A){for(let rev of [0,1]){let S=new Set([0]),q=[0];for(let j=0;j<q.length;j++)for(let i=0;i<A.length;i++)if(!S.has(i)&&(rev?A[i][q[j]]:A[q[j]][i])){q.push(i);S.add(i);}if(S.size!==A.length)return false;}return true;}
function image(A,v,PI,CI,p=3){let old=child(A,v),oldLayer=CI.L,Q=raw(old,p,oldLayer),P=raw(A,p+1,PI.L),n=A.length,map=Array.from({length:n},(_,i)=>i).filter(i=>i!==v),C=P.C.map(c=>c.slice()),off=P.row.size;let pr=P.row;for(let j=0;j<oldLayer[p].length;j++){let key=oldLayer[p][j].map(i=>map[i]).join(',');if(!pr.has(key))pr.set(key,pr.size+Q.row.size);C.push([[pr.get(key),1],...Q.C[j].map(([i,z])=>[i+off,z])]);}return rank(C)-PI.R[p+1].M-CI.R[p].M;}
function profile(mask){let A=board(8,mask),PI=info(A,5),out=[];for(let v=0;v<A.length;v++){let B=child(A,v),CI=info(B,5),i=CI.H[3]?image(A,v,PI,CI):0;out.push({v,strong:strong(B),h:CI.H.slice(1),i,rel3:PI.H[3]-i+CI.H[2],rel4:PI.H[4]+CI.H[3]-i});}return {mask,h:PI.H.slice(1),R:PI.R.slice(1),out};}

function images(A,V,PI,p=3){let P=raw(A,p+1,PI.L),C=P.C.map(c=>c.slice()),pr=P.row,off=P.row.size,den=PI.R[p+1].M;let old=V.map(v=>{let B=child(A,v),CI=info(B,p+1),Q=raw(B,p,CI.L),map=Array.from({length:A.length},(_,i)=>i).filter(i=>i!==v);return {CI,Q,map};});let lower=old.reduce((a,b)=>a+b.Q.row.size,0),extra=0;for(let {CI,Q,map} of old){den+=CI.R[p].M;for(let j=0;j<CI.L[p].length;j++){let key=CI.L[p][j].map(i=>map[i]).join(',');if(!pr.has(key))pr.set(key,P.row.size+lower+extra++);C.push([[pr.get(key),1],...Q.C[j].map(([i,z])=>[i+off,z])]);}off+=Q.row.size;}return rank(C)-den;}

console.log([9052360,9054408,113955830].map(profile));
console.log([9052360,9054408].map(mask=>{let A=board(8,mask);return images(A,[1,6],info(A,5));}));
```

For R use the same code in a separate interpreter scope, making these precise replacements in the two functions:
```js
// In paths: x&&!t.includes(i) -> x
// In raw, replace key construction and c.push by:
let z=t.filter((_,i)=>i!==k);
if(z.some((a,i)=>i&&z[i-1]===a))continue;
let key=z.join(',');
// ... same row-index and forbidden-row code, then:
let j=row.get(key),a=k%2?-1:1,old=c.findIndex(x=>x[0]===j);
if(old>=0){c[old][1]+=a;if(!c[old][1])c.splice(old,1);}
else c.push([j,a]);
```
Run the same profiles. To compare D and R in one scope, preserve the distinct paths/raw/info functions and name the three regular ones pathsReg/rawReg/infoReg (also rename calls between them). Then:
```js
function cross(A,v=null){let PI=infoReg(A,4),B=v===null?A:child(A,v),CI=info(B,4),P=rawReg(A,4,PI.L),Q=raw(B,3,CI.L),map=Array.from({length:A.length},(_,i)=>i).filter(i=>i!==v),C=P.C.map(c=>c.slice()),off=P.row.size,extra=0;
for(let j=0;j<CI.L[3].length;j++){let key=CI.L[3][j].map(i=>map[i]).join(',');if(!P.row.has(key))P.row.set(key,off+Q.row.size+extra++);C.push([[P.row.get(key),1],...Q.C[j].map(([i,z])=>[i+off,z])]);}return rank(C)-PI.R[4].M-CI.R[3].M;}

console.log([9052360,9054408].map(mask=>({mask,cross:[null,1,6].map(v=>cross(board(8,mask),v))})));
```
The output for each mask is [1,1,1], accounting for the ambient comparison and the two inherited child images. The two-column joint bank outputs [1,1] across the two parents. The R replay uses no finite-field inference.

## Archive lenses

- [Historical regular-vs-distinct convention audit](https://github.com/eliottcassidy2000/math/blob/102ffd5c452216ae6cff69bbd60003bd704ab095/04-computation/glmy_convention_audit_kps_S128c106.py) identifies the first divergence at length three; the marked comparison locates precisely the surviving and lost line in these founders.
- [Marked integral join splitting](https://github.com/eliottcassidy2000/math/blob/102ffd5c452216ae6cff69bbd60003bd704ab095/research/hardy-crypto-note-041-marked-carousel-integral-join-split.md) preserves augmented degrees and is a useful model for retaining the deletion factor before tensoring.
- [Prime-cycle norm filtration](https://github.com/eliottcassidy2000/math/blob/102ffd5c452216ae6cff69bbd60003bd704ab095/05-knowledge/results/prime_cycle_surfaces_20261207/HOMOLOGY.md) similarly separates homology rank from the actual map and its kernel.
- [Peer old-image twin-edge prism](https://github.com/eliottcassidy2000/each-problem/commit/52f9682a0f14412747df50071ee7b142013b20bd) and [one-contact failure](https://github.com/eliottcassidy2000/each-problem/commit/7481225dd2fc9a1f832bfec0eadf781f6f98046e) are natural comparisons: one must control the image of an inclusion, not just Betti numbers on each side.

Next: locate a genuine standard-regular odd-relative counterexample or develop a different standard proof; look for a strongification of the exponentially growing *distinct* convention gap using a literal return seam. The relative bound at fixed degree 3 in R is not settled by this note.
