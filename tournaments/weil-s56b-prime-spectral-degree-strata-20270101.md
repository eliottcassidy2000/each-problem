# S56b: exact prime circulant spectral-degree strata and energy gap

Source: [archive receipt](https://github.com/eliottcassidy2000/math/commit/bc68787fc9eac6ea82999fa5f75de9dcc485fc52), which tests spectral determination and flatness in small prime orders. Compare [two-color cyclotomic apex](https://github.com/eliottcassidy2000/each-problem/commit/7ec05442b0339f17712486c382aa9ae6398fadd2). The following is an exact restricted theorem, not a general Hamilton maximization principle.

Let p be an odd prime, p−1=2^a b with b odd, G=F_p^×, and S a skew half-set (one of each antipodal pair). Put s(0)=0 and s(t)=+1 on S, −1 on −S, and F_k=Σ s(t)ζ^(kt), ζ a primitive pth root. F_k is purely imaginary and equals twice the nonconstant adjacency eigenvalue plus 1. Let K={u∈G:uS=S}. Then K has odd order d dividing b since −1 cannot preserve S. 

**Exact degree.** The number of distinct squared magnitudes |F_k|² for k≠0 is r=(p−1)/(2d), and each occurs precisely 2d times. Moreover the degree over Q of any single squared magnitude is r. Proof: equality of squares implies F_k=±F_l. Every rational relation of length p at ζ is a multiple of 1+X+...+X^(p−1), by the prime cyclotomic minimal polynomial. The zero constant term of the difference makes this multiple zero, so equality of the two signed sequences follows. Consequently k/l∈±K, precisely the Galois stabilizer of the squared magnitude. The same argument across two different skew sets proves that one exact shared nontrivial squared magnitude implies that they are multiplicatively equivalent, up to negation (itself a multiplier). In particular the full adjacency spectra determine the circulant tournament up to isomorphism at prime order; this proof is not valid for composite order. The Galois argument explains why a purely imaginary eigenvalue sign alone suffices to turn a scalar equality into a global chart equality.

**Census.** For each d|b the number of labeled skew sets whose stabilizer contains the order-d subgroup is 2^[(p−1)/(2d)], by freely selecting one coset from each opposite pair of cosets. Inverting on divisors gives the count with EXACT stabilizer d,
N_d=Σ_{d|e|b} μ(e/d) 2^[(p−1)/(2e)].
Each such multiplicative orbit has size (p−1)/d, so N_d d/(p−1) is the number of orbits of that spectral degree. In particular minimum degree is 2^(a−1); there are 2^[2^(a−1)] sets attaining it. A prime p whose p−1 is a power of 2 has maximal degree (p−1)/2 on every skew set. Degree one exactly when p≡3 mod4 and S is QR or NQR, since then the subgroup of order (p−1)/2 is unique. Degree two at p≡5 mod8 gives exactly four choices, the adjacent quartic coset pairs; this is one multiplicative orbit. No claim that such minimum degree minimizes Hamilton count or spectral spread.

**Energy floor (different observer).** Write C_j=Σ_i s(i)s(i+j). For nonzero j, C_j=4|S∩(S+j)|−p+2: expand s=2 1_S−1+1_{0}, using disjoint antipodal sets. Also C_0=p−1 and Σ_j C_j=0. If p≡1 mod4 then C_j+1≡2 mod4 and hence E=Σ_{j≠0}(C_j+1)^2≥4(p−1), with equality iff every C_j∈{−3,1}. The discrete Fourier transform of C is |F_k|². The comparison vector p−1 at zero, −1 otherwise has Fourier values 0 at zero and p elsewhere. Hence Σ_{k≠0}(|F_k|²−p)²=pE. The energy need not be determined by algebraic degree alone; at p=17 all spectra have degree eight but exact energy minimum is 128 rather than the lower bound 64. At p=5,13,29 the lower floor is attained by precisely four sets in each exhaustive scan; this does not imply a general prime family.

## Exact replay

No floating comparison: square the signed polynomial in the cyclic group ring; equality of coefficient arrays under multiplication is equivalent to equality at ζ because the constant term is the same. (Its sign is opposite to the squared magnitude, irrelevant to equality.) Enumerate all skew words and compute their stabilizer, spectral degree, and autocorrelation energy.

```js
function census(p){
let m=(p-1)/2,hist={},orbits=new Set(),counts=0;
for(let b=0;b<2**m;b++){
 let s=Array(p).fill(0);for(let i=1;i<=m;i++){s[i]=((b>>(i-1))&1)?1:-1;s[p-i]=-s[i]}
 let stab=0,keys=new Set(),canon=Infinity;
 let f=Array(p).fill(0);for(let i=0;i<p;i++)for(let j=0;j<p;j++)f[(i+j)%p]+=s[i]*s[j];
 for(let k=1;k<p;k++){
  let same=true,code=0,pol=[];for(let i=1;i<p;i++){if(s[(k*i)%p]!==s[i])same=false;pol.push(f[(k*i)%p]);if(i<=m&&s[(k*i)%p]>0)code+=2**(i-1)}
  stab+=+same;keys.add(pol.join(','));canon=Math.min(canon,code)
 }
 let r=keys.size;if(r*2*stab!==p-1)throw Error('degree');counts++;hist[r]=(hist[r]||0)+1;orbits.add(canon);
}
 return {p,counts,hist,orbits:orbits.size}
}
for(let p of [3,5,7,11,13,17,19,23,29,31])console.log(census(p))
function energy(p){
let m=(p-1)/2,min=Infinity,count=0,levels={};
for(let b=0;b<2**m;b++){
 let s=Array(p).fill(0);for(let i=1;i<=m;i++){s[i]=((b>>(i-1))&1)?1:-1;s[p-i]=-s[i]}
 let E=0;for(let j=1;j<p;j++){let r=0;for(let i=0;i<p;i++)r+=s[i]*s[(i+j)%p];E+=(r+1)**2}
 if(E<min){min=E;count=0}if(E===min)count++;
}
return [p,min,count];
}
for(let p of [3,5,7,11,13,17,19,23,29,31])console.log(energy(p))
```

Census: [{"p":3,"counts":2,"hist":{"1":2},"orbits":1},{"p":5,"counts":4,"hist":{"2":4},"orbits":1},{"p":7,"counts":8,"hist":{"1":2,"3":6},"orbits":2},{"p":11,"counts":32,"hist":{"1":2,"5":30},"orbits":4},{"p":13,"counts":64,"hist":{"2":4,"6":60},"orbits":6},{"p":17,"counts":256,"hist":{"8":256},"orbits":16},{"p":19,"counts":512,"hist":{"1":2,"3":6,"9":504},"orbits":30},{"p":23,"counts":2048,"hist":{"1":2,"11":2046},"orbits":94},{"p":29,"counts":16384,"hist":{"2":4,"14":16380},"orbits":586},{"p":31,"counts":32768,"hist":{"1":2,"3":6,"5":30,"15":32730},"orbits":1096}]

Energy (p,min,count): [[3,0,2],[5,16,4],[7,0,2],[11,0,2],[13,48,4],[17,128,16],[19,0,2],[23,0,2],[29,112,4],[31,0,2]]

The old finite correlation between flatness and H does not establish global maximization. Compare the earlier regular cospectral flip with different theta weights: outside prime circulant charts the cyclotomic one-polynomial rigidity is absent. The actual q29 apex sign remains open.