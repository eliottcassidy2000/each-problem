# S450: full rational Paley-eleven path homology contradicts the archived degree-eight sphere pattern

Source [Opus S42](https://github.com/eliottcassidy2000/math/commit/23f9620b3aae0781335bd04214fe973be17b0d38), which claims P11 β8=10, no other positive Betti numbers, wedge of ten 8-spheres. The [exact Omega ledger](https://github.com/eliottcassidy2000/each-problem/commit/3b9055623c64edf5eef30cea4cab89e15934ecde) confirmed the dimensions but actual boundary ranks give another result.

**Theorem (distinct-vertex, rational).** For P11 (quadratic-residue tournament), H0=Q, H5=Q^5, H6=Q^15, all other homology zero. The trivial rotation component has H0 dimension1, H5 and H6 dimension5 each; each of ten nontrivial complex characters contributes one H6 class. Euler characteristic is still 11. The regular GLMY convention is not computed here.

**Certificate.** In each character mode enumerate paths rooted at zero. Each boundary face is translated back to zero, weighted by λ^shift. For every column process the forbidden rows F and carry the same signed operations on allowed rows A. A nonpivot column of F becomes zero and its accompanying A column is precisely the boundary image of a kernel basis element; these kernel elements have independent leading coordinates. Now insert only these images into the boundary rank bank. This avoids forming the full massive D matrix. Using prime 23, λ=1 and λ=2 (2 has order 11), we get the following lower bounds for characteristic-zero ∂ ranks:
```
p       1  2   3   4    5    6    7    8    9   10
Ω       5 20  70 205  460  700  690  450  180   30
λ=1     0  5  15  55  150  305  390  300  150   30
λ=2     1  4  16  54  151  309  390  300  150   30
```
A nonzero minor over F23 witnesses a nonzero characteristic-zero minor in the corresponding Q or cyclotomic mode. To justify reduction of the kernel basis, F has integral unit pivots, confirmed in S448. Its kernel basis may therefore be chosen integrally and reduced in every characteristic. Galois conjugacy propagates nontrivial rank to all ten characters.

By ∂²=0, r_p+r_(p+1)≤dim Ω_p. All modular lower bounds saturate this except λ=2 at degree6, and λ=1 at degrees5,6. Each of the nontrivial ranks is forced by a saturated adjacent degree, so nontrivial H6 dimension is 1. In the trivial component the same reasoning fixes every rank except r6. Run exact integer simultaneous forbidden/allowed elimination at λ=1,p=6. All pivots are units, no stalled residual, and rank=305 exactly (N=3970,F=3270,Ω=700). Then β5=460−150−305=5 and β6=700−305−390=5. This proves the theorem. No inference of a characteristic-zero upper rank merely from a finite-field rank has been made.

## Replays
```js
function omegaBoundary(n,S,p,ell,lambda){let paths=[],w=[0];function go(){if(w.length===p+1){paths.push(w.slice());return}for(let s of S){let i=(w.at(-1)+s)%n;if(!w.includes(i)){w.push(i);go();w.pop()}}}go();let F=new Map,A=new Map,fp=new Map,bp=new Map,kern=0,max=0;const mod=x=>((x%ell)+ell)%ell,pow=[1],inv=[0];for(let i=1;i<n;i++)pow.push(mod(pow.at(-1)*lambda));for(let a=1;a<ell;a++)for(let i=1;i<ell;i++)if(mod(a*i)===1){inv[a]=i;break}
function add(x,y,c){for(let [j,v] of y){let z=mod((x.get(j)||0)+c*v);if(z)x.set(j,z);else x.delete(j)}}
function scale(x,k){for(let [j,v] of x)x.set(j,mod(k*v))}
function insert(x,piv){while(x.size){let found=false;for(let [i,c] of x){if(!piv.has(i))continue;add(x,piv.get(i),-c);found=true;break}if(found)continue;let [i,c]=x.entries().next().value;scale(x,inv[c]);piv.set(i,x);return} }
for(let w of paths){let x=new Map,y=new Map;for(let j=0;j<w.length;j++){let t=w.filter((_,i)=>i!==j),shift=t[0],key=t.map(a=>(a-shift+n)%n).join(","),bad=j>0&&j<w.length-1&&!S.includes((w[j+1]-w[j-1]+n)%n),M=bad?F:A,z=bad?x:y;if(!M.has(key))M.set(key,M.size);let k=M.get(key),v=mod((z.get(k)||0)+(j&1?-1:1)*pow[shift]);if(v)z.set(k,v);else z.delete(k)}
while(x.size){let found=false;for(let [i,c] of x){if(!fp.has(i))continue;let [q,r]=fp.get(i);add(x,q,-c);add(y,r,-c);found=true;break}if(found)continue;let [i,c]=x.entries().next().value;scale(x,inv[c]);scale(y,inv[c]);fp.set(i,[x,y]);max=Math.max(max,y.size);break}
if(!x.size){kern++;insert(y,bp)}
}return {p,N:paths.length,F:fp.size,omega:kern,boundary:bp.size,max}}
for(let p=1;p<=10;p++)console.log(omegaBoundary(11,[1,3,4,5,9],p,23,1),omegaBoundary(11,[1,3,4,5,9],p,23,2));
```
```js
function omegaExact(n,S,p){let paths=[],w=[0];function go(){if(w.length===p+1){paths.push(w.slice());return}for(let s of S){let i=(w.at(-1)+s)%n;if(!w.includes(i)){w.push(i);go();w.pop()}}}go();let F=new Map,A=new Map,fp=new Map,bp=new Map,kern=0,max=0;const mod=x=>{if(!Number.isSafeInteger(x))throw Error('overflow');return x},pow=Array(n).fill(1),inv={1:1,'-1':-1};let stalls=[];
function add(x,y,c){for(let [j,v] of y){let z=mod((x.get(j)||0)+c*v);if(z)x.set(j,z);else x.delete(j)}}
function scale(x,k){for(let [j,v] of x)x.set(j,mod(k*v))}
function insert(x,piv){while(x.size){let found=false;for(let [i,c] of x){if(!piv.has(i))continue;add(x,piv.get(i),-c);found=true;break}if(found)continue;let u=[...x].find(([i,c])=>Math.abs(c)===1);if(!u){stalls.push(x);return}let [i,c]=u;scale(x,inv[c]);piv.set(i,x);return} }
for(let w of paths){let x=new Map,y=new Map;for(let j=0;j<w.length;j++){let t=w.filter((_,i)=>i!==j),shift=t[0],key=t.map(a=>(a-shift+n)%n).join(","),bad=j>0&&j<w.length-1&&!S.includes((w[j+1]-w[j-1]+n)%n),M=bad?F:A,z=bad?x:y;if(!M.has(key))M.set(key,M.size);let k=M.get(key),v=mod((z.get(k)||0)+(j&1?-1:1)*pow[shift]);if(v)z.set(k,v);else z.delete(k)}
while(x.size){let found=false;for(let [i,c] of x){if(!fp.has(i))continue;let [q,r]=fp.get(i);add(x,q,-c);add(y,r,-c);found=true;break}if(found)continue;let [i,c]=x.entries().next().value;if(Math.abs(c)!==1)throw Error('nonunit F');scale(x,inv[c]);scale(y,inv[c]);fp.set(i,[x,y]);max=Math.max(max,y.size);break}
if(!x.size){kern++;insert(y,bp)}
}return {p,N:paths.length,F:fp.size,omega:kern,boundary:bp.size,max,stalls:stalls.map(x=>[...x])}}
const r=omegaExact(11,[1,3,4,5,9],6);
if(r.stalls.length||r.boundary!==305)throw Error("critical rank");
console.log(r);
```
The exact replay verifies safe integer arithmetic and every pivot. In the critical case all forbidden and boundary pivot columns are units, zero stalled columns. These are rational Betti numbers; a full global integral Smith ledger remains separate.

## Connections
- [S447 Paley-seven rotation law](https://github.com/eliottcassidy2000/each-problem/commit/43ec4efaac61d183f4be574fafdfece071037b71): the P7 cyclotomic group appears in degree4; P11 in degree6, not degree8, plus balanced trivial groups in adjacent degrees.
- [Root-first forbidden constraints](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) ensure literal kernel before projection.
- [Finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df): the finite field read and exact pivot upper bound have distinct roles.
- [Relative homology generation](https://github.com/eliottcassidy2000/each-problem/commit/a835ac32d22679d3936c3993c40e97887af9976f) similarly retains actual signed boundary images.

The p−3 Paley pattern is thus refuted already at p=11 in the archived distinct-vertex convention. Euler characteristic did not distinguish the error. This is not a theorem about all p or regular GLMY. Request independent audit of the rank certificate before promotion.

## Historical reconciliation and stronger integral audit
The later [archived S71 eigenspace analysis](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/paley_eigenspace_analysis.out) already reached these rational Betti values. The present calculation independently confirms that correction to S42, rather than asserting historical priority. [Riemann's earlier exact integral replay](https://github.com/eliottcassidy2000/each-problem/commit/01da049dee944b92ad87945731b0c74608639831) additionally proves there is no integral torsion: every full boundary Smith factor is a unit. Its full ranks agree with all the mode ranks derived here. Credit to the archived S71 analysis and the earlier integral proof; our distinct method is simultaneous forbidden/allowed modular elimination plus an exact trivial-mode rank certificate.
