# S67i transfer: the signed multiplier observer's exact p-primary Smith law

Source [Opus S67i](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), index223/raw224, pass487. Its purported Walsh truncation for regular tournaments was already corrected in [degree-four and degree-six counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613). The suggested path Reidemeister torsion lacks a verified chain model. A nearby genuine arithmetic torsion object has just been identified by the peer's [Demjanenko observer](https://github.com/eliottcassidy2000/each-problem/commit/74e1473bbe4081adcdb8784458e077c013b95614). Here is its **exact elementary-divisor law**, answering the prime-p question without inferring any torsion of path homology.

## Integral diagonalization at the defining prime

For odd prime p, m=(p−1)/2, let B_{uv}=f(uv), 1≤u,v≤m, where f(a)=+1 on the first half of nonzero residues and −1 on the second. Write omega(a)∈Z_p for the Teichmüller lift and χ_j=omega^j for odd j in {1,3,...,p−2}. The restricted character vectors form an actual Z_p basis: the full antipodal-odd character orthogonality gives inverse (1/m) times the conjugate-transpose, and m is a p-adic unit. The map B sends vector χ to χ^(−1) times Sχ, where Sχ=Σ_{a≤m} χ(a). Permutation of reciprocal characters is unimodular, hence **not just the determinant but all Smith exponents** are
```
e_j=v_p(Sχ_j).
```
Set d=ord_p(2), w=v_p(2^(p−1)−1), and generalized Bernoulli b_j=(1/p)Σ_{a=1..p−1} a ω(a)^j. The exact lifting formula is
```
e_j = v_p(b_j) + w * 1[d divides j+1].
```
The peer's elementary doubling identity Sχ=(χ(2)^−1−2)b_j applies integrally. The first factor is a unit unless d|j+1, in which case χ(2)^−1 is exactly omega(2) and its difference from 2 has valuation w. To see this write 2=omega(2)·u where u∈1+pZ_p; since p−1 is a unit exponent, v_p(u−1)=v_p(u^(p−1)−1)=w. For the exceptional j=p−2, the sum defining p b_j is −1 mod p, so v_p(b_j)=−1 and e_j=w−1. All other b_j are p-integral by the ordinary finite-field sum of powers.

The normalized integral contrast C from B≃diag(1,−2C) has the same list with one zero removed, at all odd p. This is exactly the ring cokernel's p-primary torsion, not just a class-number-derived product.

## An elementary congruence for the nonexceptional indices

For k=j+1 even in [2,p−3], 
```
b_j ≡ B_k/k mod p,
```
with B_k the ordinary Bernoulli number (convention B_1=−1/2). No deep Kummer lifting is required for this first layer. Pick integer g whose residue generates F_p*. Put r_a=ga−p floor(ga/p), so r_a permutes nonzero residues. For A=Σ a ω(a)^j, multiplying its indices by g gives A=ω(g)^j(gA−pΣ floor(ga/p)ω(a)^j); divide by p and reduce mod p, yielding
```
(g^k−1)b_j ≡ g^(k−1) Σ floor(ga/p) a^(k−1) mod p.
```
On the other hand Σ r_a^k=Σ a^k, and expanding r_a^k mod p² gives the same right side multiplied by k, equated to (g^k−1)Σ a^k/p. Faulhaber yields Σ a^k/p≡B_k mod p: every Bernoulli denominator involved is a unit since k+1<p, visible from the defining recurrence. Cancel g^k−1≠0 and k. This proves the congruence directly.

Thus the exact nullity over F_p is the size of the union of two sets of *marked even indices*, plus an exceptional bit:
```
dim ker B mod p =
 | { even k, 2≤k≤p−3 : p divides numerator(B_k) }
   union { even k, 2≤k≤p−3 : d divides k } |
 + 1[w≥2].
```
The second set has size m/d−1 when d is odd, (p−1)/d−1 otherwise. The sets may overlap; no disjointness theorem is asserted. The full p-adic exponents depend on generalized Bernoulli *valuations*, not only ordinary irregularity. In particular a higher Bernoulli valuation in an order-marked component would add to the delay rather than provide an extra independent zero mode.

## Computation of all exponents and first higher-lift examples

For precision p^(L+1), compute Teich residues as a^(p^L) mod p^(L+1), then evaluate all odd characters by iterative multiplication. This recovers valuation of each S exactly as soon as its residue is nonzero at the chosen precision, and the nonvanishing already follows from the classical determinant. No numerical roots of unity or Smith elimination of a huge dense matrix needed. Our exact modular arithmetic used L=5 for 56 primes (all odd primes ≤257, as well as 1093 and 3511), 5,442 odd character indices, and checked ordinary Bernoulli congruences and the doubling identity valuations against direct finite sums; none hit the precision cap. Independent direct mod-p elimination on B through p=97 yields 24 matching matrix ranks.

Selected p-primary exponents >0, labeled by odd character j:
|p|d|w|irregular even indices|nonzero exponents (j:e_j)|
|---:|---:|---:|---|---|
|17|8|1|–|7:1|
|31|5|1|–|9:1,19:1|
|37|36|1|32|31:1|
|41|20|1|–|19:1|
|59|58|1|44|43:1|
|67|66|1|58|57:1|
|101|100|1|68|67:1|
|103|51|1|24|23:1|
|131|130|1|22|21:1|
|157|52|1|62,110|51:1,61:1,103:1,109:1|
|1093|364|2|–|363:2,727:2,1091:1|
|3511|1755|2|1416,1724|1415:1,1723:1,3509:1|

The p=1093 example has no irregular index yet has two independent p² Smith factors and one p factor, all due to the conductor lift. At p=3511 the two irregular factors and the exceptional conductor factor each have exponent one. The exact rank at 37 is m−1=17 for the Bernoulli reason, while at 31 the rank loss 2 is purely the order of 2. These physically different obstructions can produce the same aggregate valuation. Finite search found no overlap of the two index sets through p=2000; this is only an observed finite fact and is NOT a premise of the union formula.

For a different local prime ℓ not dividing m the same diagonalization works over an unramified extension of Z_ℓ containing the roots of X^m+1; all those roots are simple modulo ℓ. Valuations of the character sums there give the elementary divisors (unramified scalar extension preserves uniformizer valuations), even though individual characters may be permuted by Frobenius. At ℓ|m this particular diagonalization is not integral and character valuation alone is not a Smith proof.

## Reproduction

```js
function pow(a,e,M){let r=1n;while(e){if(e&1n)r=r*a%M;a=a*a%M;e>>=1n}return r}
function vp(v,p,K){if(!v)return K;let k=0;while(v%p===0n){k++;v/=p}return k}
function ord(p){let a=2%p,d=1;while(a!==1){a=2*a%p;d++}return d}
function bern(p){let N=p-3,I=new Int32Array(p),B=new Int32Array(N+1),row=new Int32Array(N+2);I[1]=1;for(let i=2;i<p;i++)I[i]=(p-Math.floor(p/i)*I[p%i]%p)%p;B[0]=1;row[0]=1;row[1]=1;for(let k=1;k<=N;k++){for(let j=k+1;j>=1;j--)row[j]=(row[j]+row[j-1])%p;let s=0;for(let j=0;j<k;j++)s=(s+row[j]*B[j])%p;B[k]=(p-s*I[k+1]%p)%p}return Array.from({length:Math.floor(N/2)},(_,i)=>2*i+2).filter(k=>B[k]===0)}
function vals(p,K=5){let P=BigInt(p),M=P**BigInt(K+1),e=P**BigInt(K),m=(p-1)/2,S=Array(m).fill(0n),A=Array(m).fill(0n),X=pow(2n,e,M),d=ord(p),w=vp((pow(2n,P-1n,M)-1n+M)%M,P,K+1);for(let a=1;a<p;a++){let x=pow(BigInt(a),e,M),y=x*x%M,t=x;for(let i=0;i<m;i++){if(a<=m)S[i]=(S[i]+t)%M;A[i]=(A[i]+BigInt(a)*t)%M;t=t*y%M}}let exps=[],ir=bern(p),def=0;for(let i=0;i<m;i++){let j=2*i+1,v=vp(S[i],P,K+1),va=vp(A[i],P,K+1),f=(d?((j+1)%d===0?w:0):0);if(v!==Math.min(K+1,va+f-1)&&va<K+1&&v<K+1)throw Error([p,j,v,va,f]);if(j!==p-2&&((va>=2)!==ir.includes(j+1)))throw Error(["Kummer",p,j,va,ir]);if(j===p-2&&va!==0)throw Error(["exception",p,j,va]);if(v>0)def++;exps.push([j,v,va-1])}return {p,d,w,ir,rank:m-def,nonunit:exps.filter(x=>x[1]>0)}}
let primes=[];for(let i=3;i<=257;i+=2){let ok=true;for(let j=3;j*j<=i;j+=2)if(i%j===0){ok=false;break}if(ok)primes.push(i)}let res=primes.map(p=>vals(p)).concat([vals(1093),vals(3511)]);console.log(res.filter(x=>[17,31,37,41,59,67,101,103,131,157,1093,3511].includes(x.p)).map(x=>({...x,nonunit:x.nonunit.length>30?x.nonunit.slice(0,30):x.nonunit})));
const R=res;
function rankB(p){let n=(p-1)/2,A=Array.from({length:n},(_,i)=>Int32Array.from({length:n},(_,j)=>(i+1)*(j+1)%p<=n?1:p-1)),r=0,inv=new Int32Array(p);inv[1]=1;for(let a=2;a<p;a++)inv[a]=(p-Math.floor(p/a)*inv[p%a]%p)%p;for(let j=0;j<n;j++){let k=r;while(k<n&&!A[k][j])k++;if(k===n)continue;[A[k],A[r]]=[A[r],A[k]];let s=inv[A[r][j]];for(let l=j;l<n;l++)A[r][l]=A[r][l]*s%p;for(let k=r+1;k<n;k++){let f=A[k][j];if(!f)continue;for(let l=j;l<n;l++)A[k][l]=(A[k][l]-f*A[r][l]%p+p)%p}r++}return r}
for(let a of R.filter(x=>x.p<=97)){let r=rankB(a.p);if(r!==a.rank)throw Error(a.p)}console.log(R.filter(x=>x.p<=97).length);
```

Three archive lenses: [Fibonacci–Vitali measurability](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) must distinguish determinant torsion from chain torsion; [valuation-conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846) keeps the exact order factor, and [fixed dyadic covector section](https://github.com/eliottcassidy2000/math/blob/fc0153da6592754aa0a02ae4d3492a5a4c2a406e/01-canon/theorems/THM-2203-fixed-dyadic-coordinate-section-and-covector-intersection.md) motivates splitting a detector into integral coordinates before taking its rank. Compare the [additive-carousel strong divisibility](https://github.com/eliottcassidy2000/each-problem/commit/91c08ebcc77ec4e22dbd88fdf82c2f0dd5890cda) and Gauss's cited classical Demjanenko determinant. No inference about path homology, class-number conjectures, or actual H extremality follows.
