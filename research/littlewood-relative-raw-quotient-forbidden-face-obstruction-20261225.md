# Old-forbidden-face obstruction: relative invariance does not commute with quotient

Transfer 440/5413 index 176: [Opus March 9 S54](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) analyzes the single old face of a path introduced through v. We give the exact obstruction to discarding old faces before imposing invariance, plus the earliest false relative-H3 answers. The historical distinct convention and standard GLMY regular convention are tested separately.

## Exact obstruction complex

Let Y=T−v, Λ(Y) the full ambient regular chain complex (including forbidden paths), A(Y) the allowed path span, and Ω=A∩∂^(-1)A. In the distinct convention the allowed set requires all labels distinct; in R only consecutive distinctness. Split raw allowed paths into old (avoid v) and new (contain v). Define hatΩ to be the invariant paths of the *raw ambient quotient* by old faces: new allowed coefficient vectors with vanishing new forbidden boundary rows, differential given by the new-face projection. This is a chain complex, but is generally not Ω(T)/Ω(Y).

Define the old obstruction ambient complex D_q(Y)=Λ_q(Y)/(A_q(Y)+∂A_(q+1)(Y)). The denominator is a subcomplex. For z∈hatΩ_p let O(z) be the old part of ∂z in D_(p−1)(Y). Since ∂²=0 we have d_old O(z)=−O(d_new z); with the shifted sign it is a chain map. Its image E in the shifted old quotient is a complex. Exactly
```
0 -> Ω(T)/Ω(Y) -> hatΩ -> E -> 0.
```
Indeed O(z)=0 iff the old forbidden part of ∂z can be canceled by the boundary of an old allowed chain w, iff z+w∈Ω(T). Any two such corrections differ by Ω(Y). This is integral and uses actual forbidden rows, not a pseudo-inverse. Projecting through-v coordinates **after** computing Ω(T) remains legitimate.

Let F_p,M_p be the full forbidden/all raw boundary matrices, F_p^old the child's forbidden matrix, and Fhat_p,Mhat_p the restrictions to new allowed columns and new forbidden/all new rows. Let K_p be the parent matrix restricted to all forbidden rows together with all new allowed rows. With N_p new allowed columns, over a field:
```
dim true_rel_p = N_p - rank F_p + rank F_p^old
rank d_true,p  = rank K_p - rank F_p
dim hat_rel_p  = N_p - rank Fhat_p
rank d_hat,p   = rank Mhat_p - rank Fhat_p
dim E_p       = rank F_p - rank F_p^old - rank Fhat_p.
```
The first line subtracts the child's invariant dimension. The second computes rank of the new-allowed projection restricted to ker F_p; old invariant chains project to zero. The next two use only the new constraints. These formulas directly compute relative homology from raw ranks, without any adjacent Betti vanishing premise or numerical cycle basis.

At degree two there is a literal free basis for E_2: each arc b→a of Y whose only cyclic triangle in T is b→a→v→b. An allowed path a→v→b has no forbidden new face, and its old face a→b is forbidden iff b→a. In degree two the child forbidden matrix has at most one forbidden face in each column, so that basis face can be canceled iff there is an old site c with a→c→b. The uncancelable faces are exactly the private completing triangles at v. This calculation applies in both conventions.

## Earliest wrong relative H3 answers

Enumerate all relabeling orbits through order six and all marked vertices, weighting each representative by its labeled orbit size. Exact arbitrary-precision ranks give the following counts of rooted labeled pairs (true beta3rel, hat beta3rel):
```
D n=4: (0,0) 256
D n=5: (0,0) 5040, (0,1) 80
D n=6: (0,0) 188928, (0,1) 5760, (1,0) 480, (1,1) 1440
R n=4: (0,0) 256
R n=5: (0,0) 5120
R n=6: (0,0) 194688, (1,0) 1920.
```
Thus naive relative D already *invents* H3 in 80 rooted five-site boards, and starts missing genuine classes at order six. In R it misses all 1,920 rooted six-site H3rel classes. Strong mask 40 at order five, root 0, is a distinct false positive; strong mask 1332 at order six, root 0, is a standard false negative. Mask convention is one bit per lexicographically ordered unordered pair, 1 means increasing arc.

Minimal C3 control (both conventions): E_2=Z and genuine H1rel=Z, but naive H1rel=0 because the spurious new 2-path caps it. This is not just a high-degree artifact.

## Named relative maps at the frontier

For the prime strong mask 9052360 from [the exact convention comparison](https://github.com/eliottcassidy2000/each-problem/commit/8d808ac17f0ccd0d8f22e731553a8e7d7ff09e39), direct raw ranks give:
```
D v=1: true H3=1, hat H3=1; E dimensions 1..5 = 0,0,0,0,0
D v=0: true H3=2, hat H3=0; E dimensions 1..5 = 0,2,17,53,61
R v=1: true H3=0, hat H3=0; E dimensions 1..5 = 0,0,0,2,7
R v=0: true H3=1, hat H3=0; E dimensions 1..5 = 0,2,23,108,278
```
All hat H4 in this table vanish. At v=0 the long exact sequence of the obstruction complex identifies H4(E) with genuine H3rel, ranks two and one respectively.

At Paley7 deleting 0, genuine relative H4 is seven in D and one in R; naive hat H4 is seven in D and **zero** in R. E dimensions are (0,0,3,12,9) in D and (0,0,3,21,66) in R. Agreement on one convention's homology dimensions at a root does not validate the shortcut. At the earlier isomorphic-card witness mask 113955830, D v=1 gives true (H3,H4)=(1,1) but hat=(0,1); v=4 has both zero. This confirms the correct LES inclusion ranks by a separate direct relative computation.

## Exact replay

Use these distinct-path functions; to replay standard R, allow nonconsecutive repeats by replacing the paths condition `x&&!t.includes(i)` by `x`, and skip consecutive-equal faces and combine identical face coefficients in `raw` as in [transfer 438](https://github.com/eliottcassidy2000/each-problem/commit/8d808ac17f0ccd0d8f22e731553a8e7d7ff09e39). Rank calculations use arbitrary-precision integers and gcd content normalization, not an estimate over finite fields. The orbit census needs degrees only through four for H3rel; the named examples run through five.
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

function quot(A,v,m=5){let L=paths(A,m),a=info(A,m),b=info(child(A,v),m),P=[];for(let p=1;p<=m;p++){let Q=raw(A,p,L),fresh=new Set([...Q.row].filter(([k])=>k.split(',').map(Number).includes(v)).map(([k,i])=>i)),indices=L[p].map((x,i)=>x.includes(v)?i:-1).filter(i=>i>=0),cols=indices.map(i=>Q.C[i]),Fhat=rank(cols.map(c=>c.filter(([i])=>fresh.has(i)&&Q.forbid.has(i)))),Mhat=rank(cols.map(c=>c.filter(([i])=>fresh.has(i)))),stack=rank(Q.C.map(c=>c.filter(([i])=>fresh.has(i)||Q.forbid.has(i)))),F=a.R[p].F,oldF=b.R[p].F;P[p]={N:indices.length,Fhat,Mhat,stack,F,oldF,hat:indices.length-Fhat,true:indices.length-F+oldF,hatd:Mhat-Fhat,d:stack-F};}let B=[];for(let p=1;p<m;p++)B[p]={hat:P[p].hat-P[p].hatd-P[p+1].hatd,true:P[p].true-P[p].d-P[p+1].d,obsDim:P[p].hat-P[p].true};return {P:P.slice(1),B:B.slice(1)};}

function perms(L){if(!L.length)return [[]];return L.flatMap((x,i)=>perms(L.filter((_,j)=>i!==j)).map(p=>[x,...p]));}
function encode(A,P){let b=0,j=0;for(let i=0;i<P.length;i++)for(let k=i+1;k<P.length;k++)b|=A[P[i]][P[k]]<<j++;return b;}
function scan(n){let P=perms(Array.from({length:n},(_,i)=>i)),D=new Set(),H={},W={},bad=0;for(let b=0;b<1<<(n*(n-1)/2);b++){if(D.has(b))continue;let A=board(n,b),O=new Set(P.map(p=>encode(A,p)));for(let x of O)D.add(x);for(let v=0;v<n;v++){let z=quot(A,v,4),k=z.B[2].true+','+z.B[2].hat;H[k]=(H[k]||0)+O.size;if(!W[k])W[k]={b,v,strong:strong(A),z:z.B};}}return {n,H,W};}
function paley7(){return Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>+[1,2,4].includes((j-i+7)%7)));}
console.log([4,5,6].map(scan));
console.log(quot(paley7(),0));
console.log([0,1].map(v=>quot(board(8,9052360),v)));
```

## Archive lenses

- [Relative exactness code](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/04-computation/relative_exactness.py) actually computes Ω(T) before projecting; it is that step which the naive through-v bank cannot replace.
- [Residue calculus feedback loop](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/07-reflections/residue-calculus-feedback-loop.md) separates a projected invariant from the lost quotient-boundary flow.
- [Fixed-edge integral quotient map](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/cauchy_chanpak_fixed_edge_integral_quotient_map_20261213.md) keeps the actual cofiber, rather than substituting a projected rank.
- [Peer twin-edge prism](https://github.com/eliottcassidy2000/each-problem/commit/52f9682a0f14412747df50071ee7b142013b20bd) is a concrete true lifting repair. The [Paley affine relative comparison](https://github.com/eliottcassidy2000/each-problem/commit/8fb27e7a25d9ad82d59bc3b22506547a1009022c) shows the degree-four map the naive R construction misses.

Next: decide when E is acyclic, and test whether raw standard-relative H3 is always zero or only vanishes in the low-order census. No universal standard relative bound or H2 vanishing is asserted.
