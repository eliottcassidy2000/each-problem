# Rank-one Schur chart and the degree-six founder comparison

The adjacency spectrum equals the generalized skew spectrum for tournaments, as in [Wang, Wang and Qiu](https://doi.org/10.1016/j.disc.2022.112918). Here is a direct rank-one Schur chart, not a new spectral-isomorphism claim. It also gives a transitive skew compression of a prescribed size and makes a concrete comparison across the [strong degree-six catalog](https://github.com/eliottcassidy2000/each-problem/commit/1ea9bf8cca0a96a9bc4e2a254c825434a37632e0).

## Normal chart

Let A+A*=ee*−I, with e the all-ones column. In a unitary Schur basis with any prescribed eigenvalue order, write T=U*AU and w=U*e. Then T+T*=ww*−I. Rephase the basis so w_i=sqrt(1+2 Re lambda_i)>=0, including the zero entries. Thus T_ii=lambda_i, T_ij=w_i w_j for i<j, and T_ij=0 for i>j. Both the triangular matrix and the vector are completely specified by the ordered spectrum, including defective cases.

In particular equal spectra give a unitary intertwiner fixing e. For real tournament matrices this gives a real orthogonal intertwiner fixing e without needing a nonsingular walk matrix: write the unitary intertwiner as X+iY and pick a real t with N=X+tY invertible (the determinant polynomial is nonzero at i). Both parts intertwine each matrix and its transpose, and N,N^T fix e. Hence N^T N commutes with the source operator and fixes e. Its positive inverse square root makes Q=N(N^T N)^(-1/2) a real orthogonal intertwiner fixing e. Thus every trace of a word in A,A^T,J and every fully e-framed matrix-product moment is spectrally determined. This does not preserve coordinatewise multiplication, physical subsets, or Hamilton path counts.

## The zero block is an orthogonal transitive compression, not an induced card

Put all m=n−d zero eigenvalues first. Then their leading Schur block is exactly U_m, the strictly upper triangular all-ones matrix, and the cross block is 1_m times the transpose of the remaining d Schur weights. Thus i(A−A^T) has an m-dimensional Hermitian compression i(U_m−U_m^T). Its eigenvalue multiset is {cot((2j−1)pi/(2m)):1<=j<=m}. Indeed, for the skew matrix a vector with eigenvalue lambda has consecutive coordinate ratio (lambda−1)/(lambda+1), and the two end equations require this ratio to have mth power −1. These give m distinct eigenvalues. Cauchy interlacing implies ||A−A^T||>=cot(pi/(2m)) for m>=1, and the empirical CDF of i(A−A^T) differs from the standard Cauchy CDF by at most d/n+1/(2m). The latter uses that the m compression eigenvalues are the exact midpoint quantiles of that law. This is a quantitative low-nonzero-degree spectral statement, not a claim that the m coordinates are vertices in a transitive subtournament.

## Independent computation: every degree-six strong core has an order-six spectral founder

I recomputed the census by growing **all** triangle-budget boards (including nonstrong parents) and filtering strong boards only at the output, so no strong deletion theorem is needed in this replay. The triangle cap c3<=8 and n<=10 for strong d=6 comes from the [all-degree result](https://github.com/eliottcassidy2000/each-problem/commit/e1e36da8bbc069f776117b0644f2b1558d3562bc). Induced deletion never increases c3. Canonicalizing only within sorted score classes is exact because a directed isomorphism preserves scores. Integer Newton identities give the characteristic coefficients. The independent counts agree with the peer's 34,14,7,4,0 counts from orders 6 through 10.

Every one of the d=6 nonzero polynomials at orders 7,8,9 already occurs on a strong 6-tournament. Hence every one of these strong higher-order cores is e-fixing orthogonally similar to a strong 6-tournament padded by ordered singleton SCCs, though clearly not isomorphic to that padding. The two order-nine reduced polynomials have (order-six H, order-nine H) = (37,85) and (43,105), respectively. Singleton padding keeps H unchanged. These are named examples where the entire matrix-product observer is blind, yet the Hamilton count changes.

Upper-triangle score-canonical masks for these pairs are [["1,0,0,-7,-8,-9,-3",[[5248,37],[1160,37]],[[17180925960,85],[8589942818,85]]],["1,0,0,-8,-10,-11,-4",[[9296,43],[3330,43]],[[8657060098,105],[17180393617,105]]]]. Compute H by ordinary subset DP: a path ending at i on S extends to j outside S iff i points to j. The replay below independently checks the spectral founder relation.

```js
const out=(()=>{

function canonical(a,deg){const n=a.length;let order=Array.from({length:n},(_,i)=>i).sort((i,j)=>deg[i]-deg[j]);let best=Infinity;function perm(k){if(k===n){let id=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)id=id*2+(a[order[i]]>>order[j]&1);best=Math.min(best,id);return;}let stop=k;while(stop<n&&deg[order[stop]]===deg[order[k]])stop++;for(let j=k;j<stop;j++){[order[k],order[j]]=[order[j],order[k]];perm(k+1);[order[k],order[j]]=[order[j],order[k]];}}perm(0);return best;}
function strong(a){let n=a.length;for(let src=0;src<n;src++){let st=[src],b=1<<src;while(st.length){let i=st.pop(),p=a[i]&~b;while(p){let k=p&-p;b|=k;p^=k;st.push(31-Math.clz32(k));}}if(b!==((1<<n)-1))return false;}return true;}
function coeff(a){let n=a.length;let c=[1n],t=[0n];let M=a.map((v,i)=>a.map((_,j)=>BigInt(i===j)));for(let k=1;k<=n;k++){let Q=M.map(row=>row.map((_,j)=>row.reduce((s,v,i)=>s+((a[i]>>j&1)?v:0n),0n)));M=Q;t[k]=Q.reduce((s,row,i)=>s+row[i],0n);let z=0n;for(let i=1;i<=k;i++)z-=t[i]*c[k-i];if(z%BigInt(k))throw Error("Newton");c[k]=z/BigInt(k);}return c;}
let R=[[0]], out=[];
for(let n=2;n<=10;n++){let N=new Map();for(let a of R) for(let e=0;e<(1<<(n-1));e++){let b=a.map((v,i)=>v|((1-(e>>i&1))<<(n-1)));b.push(e);let d=b.map(v=>{let k=0;while(v){v&=v-1;k++;}return k;});if(n*(n-1)*(n-2)/6-d.reduce((s,x)=>s+x*(x-1)/2,0)>8)continue;let k=canonical(b,d);if(!N.has(k))N.set(k,b);}R=Array.from(N.values());let rec={n,all:R.length,strong:0,d6:{}}; for(let [id,a] of N)if(strong(a)){rec.strong++;let c=coeff(a),d=c.findLastIndex(x=>x!==0n);if(d===6){let key=c.slice(0,7).join(",");(rec.d6[key]??=[]).push(id);}}out.push(rec);}return out;
})();
const founder=out.find(r=>r.n===6).d6;
const supports=out.filter(r=>r.n>=6).map(r=>Object.values(r.d6).flat().length);
if(supports.join()!=="34,14,7,4,0")throw Error("census");
for(let r of out.filter(r=>r.n>=7))for(let p of Object.keys(r.d6))
  if(!(p in founder))throw Error("new polynomial");
console.log(supports);
```
