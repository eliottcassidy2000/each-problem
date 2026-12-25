# Paley 11 has torsion-free distinct-vertex path homology

This answers the [short residual certificate question](https://github.com/eliottcassidy2000/each-problem/commit/74416ed001d35ab44c224a6b0826e8d1244f63f3). The existing [characteristic-11 replay](https://github.com/eliottcassidy2000/each-problem/commit/99c3107a2e70219c287097d7cdf09fdfebd0b740) rules out 11-primary torsion. To certify every other prime at once, work over Z[1/11] and its cyclotomic extension rather than searching for a sufficiently large product of modular primes. The whole remaining proof needs just **ten** non-monomial pivots, all with absolute norms 11 or 121, and literal zero residuals. In the distinct-vertex convention the integral groups are Z in degree zero, Z^5 in degree five, Z^15 in degree six, and zero in every other degree.

## What is certified

Once 11 is inverted, the translation group ring splits as
```
Z[1/11][g]/(g^11−1) = Z[1/11] × Z[1/11,g]/(1+g+...+g^10).
```
Indeed the two factors g−1 and Phi_11(g) are comaximal there, with resultant 11. The forbidden-path constraints are repeated root-normalized integer blocks, and unit elimination gives exactly the previously certified Omega dimensions [1,5,20,70,205,460,700,690,450,180,30] per root. A permitted face with root shift h carries its signed coefficient times g^h through the same operations. Thus the surviving columns really are boundary coordinates on an integral free Omega basis. Their target ambient allowed-path space can be used for rank because Omega embeds as a split submodule by the same unit eliminations on its forbidden block.

At the trivial character almost every pivot is ±1; on the cyclotomic sheet almost every pivot is ±g^h. For the remaining pivots we compute the determinant of multiplication by the proposed entry on the ten-dimensional integral basis (1,g,...,g^9). Absolute determinant 11^a makes that entry a unit after inverting 11, by the adjugate identity. The residual implementation uses cross-multiplication with that unit, so no division by a nonunit occurs. The certified degrees are:
```
degree                       1  2  3  4   5   6   7   8   9  10
trivial monomial pivots      0  4 15 54 150 305 390 300 150  30
trivial extra pivots         0  1  0  1   0   0   0   0   0   0
cyclotomic monomial pivots   0  4 15 53 150 305 390 300 150  30
cyclotomic extra pivots      1  0  1  1   1   4   0   0   0   0
```
The two extra trivial entries are +11 and −11. Cyclotomic norm list by degree: d1,d3,d4,d5 each [11], d6 [11,11,121,11]. After these ten entries all residual columns are zero. Unit pivots and exact residual zeros commute with reduction at every prime p≠11, even when Phi_11 does not split over F_p. Each cyclotomic pivot contributes ten to the F_p dimension, since the scalar ring retains rank ten over F_p. This gives the same Betti vector over every field with p≠11 as over Q. At p=11 use the already certified ramified calculation (no cyclotomic splitting is used there). The universal coefficient formula for free chain groups excludes all p-primary torsion when the Betti vector is unchanged. No massive minor bound, heuristic rank comparison, or assertion about repeated-vertex path homology is used.

## Exact replay (JavaScript)

The integer forbidden phase checks the safe integer range for its accumulations; all subsequent coefficient and multiplication-norm arithmetic is BigInt. The column numbers of residual pivots depend on the displayed deterministic elimination order, not on an abstract preferred basis.

```js
function paleyRows(k){
const allowed=[1,3,4,5,9], edge=new Set(allowed), p=[];function rec(a,mask){if(a.length===k+1){p.push(a);return;}let v=a.at(-1);for(let d of allowed){let w=(v+d)%11;if(!(mask>>w&1))rec([...a,w],mask|(1<<w));}}rec([0],1);const encode=a=>a.reduce((s,x)=>11*s+x,0);const forb=new Map(),per=new Map(),incs=[],F=[],A=[];
for(let c=0;c<p.length;c++){let f=new Map(),a=new Map();for(let j=0;j<=k;j++){let face=p[c].filter((_,i)=>i!==j),h=face[0],v=encode(face.map(x=>(x-h+11)%11)),sign=j&1?-1:1,ok=j===0||j===k||edge.has((p[c][j+1]-p[c][j-1]+11)%11);
if(ok){if(!per.has(v))per.set(v,per.size);a.set(11*per.get(v)+h,sign);}
else{if(!forb.has(v)){forb.set(v,forb.size);incs.push(new Set());}const r=forb.get(v);f.set(r,sign);incs[r].add(c);}}
F.push(f);A.push(a);}
const Q=F.map((_,i)=>i),dead=new Uint8Array(F.length);
function add(m,r,v){let d=(m.get(r)||0)+v;if(!Number.isSafeInteger(v)||!Number.isSafeInteger(d))throw Error('integer overflow');if(d)m.set(r,d);else m.delete(r);return d;}
let piv=0;
for(let j=0;j<Q.length;j++){const c=Q[j];if(dead[c])continue;let rr=-1,ss=Infinity,vv=0;for(const [r,v] of F[c])if(Math.abs(v)===1&&incs[r].size<ss){rr=r;ss=incs[r].size;vv=v;if(ss===1)break;}if(rr<0)continue;
dead[c]=1;piv++;
for(const d of [...incs[rr]]){if(c===d)continue;let q=-(F[d].get(rr)||0)*vv;for(const [r,v] of F[c]){let u=add(F[d],r,q*v);if(u)incs[r].add(d);else incs[r].delete(d);}for(const [r,v] of A[c])add(A[d],r,q*v);Q.push(d);}
for(const r of F[c].keys())incs[r].delete(c);
}
let a=[],res=0;for(let i=0;i<F.length;i++)if(!dead[i]){a.push([...A[i]]);res+=F[i].size;}return {piv,cols:a,rows:per.size,res};
}
function cycRank(A,mode){
const n=mode==="trivial"?1:11;
const I=Array.from({length:A.rows},()=>new Set()), cols=[],Q=[];
function pa(c,r,j,v){let p=c.get(r);if(!p){p=Array(n).fill(0n);c.set(r,p);}p[j]+=v;}
function norm(p){if(n===11&&p[10]!==0n){let d=p[10];for(let j=0;j<11;j++)p[j]-=d;}return p.some(x=>x!==0n);}
function mon(p){
let ref=(n===11&&p.slice(0,10).every(x=>x===p[0]) && (p[0]===1n||p[0]===-1n));if(ref)return [1,(-p[0])];let ix=-1;for(let j=0;j<n;j++){if(p[j]===0n)continue;if(ix!==-1 ||(p[j]!==1n&&p[j]!==-1n))return null;ix=j;}if(ix<0)return null;return [(n-ix)%n,p[ix]];
}
for(let c=0;c<A.cols.length;c++){let m=new Map();for(const [x,v] of A.cols[c])pa(m,Math.floor(x/11),x%n,BigInt(v));for(const [r,p] of m)if(norm(p))I[r].add(c);else m.delete(r);cols.push(m);Q.push(c);}
const dead=new Uint8Array(cols.length);let piv=0;
for(let j=0;j<Q.length;j++){const c=Q[j];if(dead[c])continue;let rr=-1,ss=Infinity,vv=null;for(const [r,v] of cols[c]){const z=mon(v);if(z&&I[r].size<ss){rr=r;ss=I[r].size;vv=z;if(ss===1)break;}}
if(rr<0)continue;dead[c]=1;piv++;
for(const d of [...I[rr]]){if(d===c)continue;const q=cols[d].get(rr).map((v,j,src)=>-vv[1]*src[(j-vv[0]+n)%n]);for(const [r,p] of cols[c]){let f=cols[d].get(r)||Array(n).fill(0n);for(let i=0;i<n;i++)if(p[i])for(let j=0;j<n;j++)if(q[j])f[(i+j)%n]+=p[i]*q[j];if(norm(f)){cols[d].set(r,f);I[r].add(d);}else{cols[d].delete(r);I[r].delete(d);}}Q.push(d);}
for(const r of cols[c].keys())I[r].delete(c);
}
let residual=cols.filter((m,i)=>!dead[i]).map(x=>[...x].map(([r,p])=>[r,p.map(String)]));return {piv,residual,R:residual.reduce((s,x)=>s+x.length,0)};
}
function cyclonorm(p){const n=10;let a=Array.from({length:n},(_,i)=>Array(n).fill(0n));for(let j=0;j<n;j++){const v=Array(11).fill(0n);for(let k=0;k<11;k++)v[(k+j)%11]=p[k];for(let i=0;i<n;i++)a[i][j]=v[i]-v[10];}let det=1n,den=1n;for(let k=0;k<n-1;k++){let v=k;while(v<n&&a[v][k]===0n)v++;if(v===n)return 0n;if(v!==k){[a[v],a[k]]=[a[k],a[v]];det=-det;}let q=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)a[i][j]=(a[i][j]*q-a[i][k]*a[k][j])/den;den=q;}return det*a[n-1][n-1];}
function is11(d){if(d===0n)return false;if(d<0n)d=-d;while(d%11n===0n)d/=11n;return d===1n;}

function residualCertificate(R,mode,needed){
const n=mode==="trivial"?1:11;
const A=R.residual.map(x=>new Map(x.map(([r,p])=>[r,p.map(BigInt)])));
const zero=p=>!p.some(v=>v!==0n);
function mul(p,q){const r=Array(n).fill(0n);for(let i=0;i<n;i++)if(p[i])for(let j=0;j<n;j++)if(q[j])r[(i+j)%n]+=p[i]*q[j];return r;}
function norm(p){if(n===11&&p[10]!==0n){let v=p[10];for(let j=0;j<n;j++)p[j]-=v;}return p;}
function val(p){return n===1?p[0]:cyclonorm(p);}
let deads=new Set(), piv=[];for(let l=0;l<needed;l++){let picked;
outer:for(let j=0;j<A.length;j++)if(!deads.has(j))for(let [r,p] of A[j]){const det=val(p);if(is11(det)){picked=[j,r,p,det];break outer;}}
if(!picked)return {failed:l,piv};
const [c,r,p,det]=picked;deads.add(c);piv.push([c,r,p.map(String),String(det)]);
for(let d=0;d<A.length;d++){if(deads.has(d)||!A[d].has(r))continue;let q=A[d].get(r),old=A[d],now=new Map();
for(let [i,w] of old){let t=mul(p,w);if(A[c].has(i)){let v=mul(q,A[c].get(i));t=t.map((x,j)=>x-v[j]);}norm(t);if(!zero(t))now.set(i,t);}
for(let [i,w] of A[c])if(!old.has(i)){let t=norm(mul(q,w).map(x=>-x));if(!zero(t))now.set(i,t);}
A[d]=now;
}
}
return {piv,nnz:A.reduce((s,x,i)=>s+(deads.has(i)?0:x.size),0)};
}
const omega=[1,5,20,70,205,460,700,690,450,180,30];
const good={trivial:[0,0,5,15,55,150,305,390,300,150,30],
            cyclotomic:[0,1,4,16,54,151,309,390,300,150,30]};
let extra=0;
for(let k=1;k<=10;k++){
 const a=paleyRows(k);
 if(a.res||a.cols.length!==omega[k])throw Error("forbidden block "+k);
 for(let mode of Object.keys(good)){
  const z=cycRank(a,mode), needed=good[mode][k]-z.piv;
  if(needed<0)throw Error("overrank");
  const c=residualCertificate(z,mode,needed);
  if(c.failed!==undefined||c.nnz!==0)throw Error("nonzero residual "+k+" "+mode);
  extra+=needed;
  console.log(k,mode,z.piv,c.piv.map(x=>x[3]).join(","));
 }
}
if(extra!==10)throw Error("residual-pivot total");

```

Archive lenses: [first-face transport](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) keeps the allowed target map instead of replacing it by the forbidden rank; [mixed cyclotomic nilpotence](https://github.com/eliottcassidy2000/math/commit/3ea6e8cc6a50e0b41292485e6b54cd41e49f6855) separates the ramified layer from characteristic-zero sheets; [joint comparison ideals](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb) warns that separate scalar invariants do not determine an integral residual quotient. Here the unit multipliers and vanishing residuals are the actual certificate.
