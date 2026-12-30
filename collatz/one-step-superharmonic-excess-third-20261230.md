# Positive one-step weight gives the universal one-third terminal excess exponent

Extends the [nine-step block norm](https://github.com/eliottcassidy2000/each-problem/commit/6d302a05e9b072eb55f29da03d8f0b24991825e8) and [recursive prefix](https://github.com/eliottcassidy2000/each-problem/commit/8feac52b7cce5b471e47c37fdde6e01f1a000f98).

**Theorem.** Uniformly over odd integer p≥3, both signs, depth r and terminal y, the weighted excess tail satisfies Σ_{j≥J}2^{-j}B_j(r,y)=O(2^{-J/3}). This is not deterministic Collatz descent.

For p=3 remove sign by y↦s y. Set t=17/25, N=3^8. There is a positive integer weight w on unit residues mod N (zero otherwise) satisfying
Σ_{k≥1:2^k y≡1 mod3} t^(k−1)w((2^k y−1)/3 mod N)≤(273/250)w(y mod N).
It suffices to check y mod 3N. The following constructs a candidate by numerical iteration then certifies every inequality with exact upward rounding of the infinite geometric tail. The floating step is not trusted.
```js
const t=.68,N=3**8,M=3*N,K=64;
const ww=Array.from({length:K},(_,i)=>t**i),bank=Array.from({length:N},()=>[]);
for(let y=1;y<M;y++)if(y%3){
 let u=y,R=[];
 for(let k=0;k<K;k++){u=2*u%M;if(u%3===1&&((u-1)/3)%3)R.push([(u-1)/3,ww[k]])}
 bank[y%N].push(R)
}
let w=Array.from({length:N},(_,i)=>i%3?1:0);
for(let it=0;it<180;it++){
 let v=Array(N).fill(0),mx=Math.max(...w);
 for(let i=1;i<N;i++)if(i%3){
  let ma=0;for(let R of bank[i]){let s=0;for(let [j,x] of R)s+=x*w[j];ma=Math.max(ma,s)}
  v[i]=ma+t**K/(1-t)*mx
 }
 let norm=Math.max(...v);for(let i=1;i<N;i++)if(i%3)v[i]/=norm;w=v
}
w=w.map(x=>BigInt(Math.round(x*1e9)));
const S=1n<<60n,ceil=(a,b)=>(a+b-1n)/b;
const W=Array.from({length:K},(_,k)=>ceil(S*68n**BigInt(k),100n**BigInt(k)));
const tail=ceil(S*68n**BigInt(K)*100n,100n**BigInt(K)*32n);
const mx=w.reduce((a,b)=>a>b?a:b);
let checks=0;
for(let y=1;y<M;y++)if(y%3){
 let u=y,sum=tail*mx;
 for(let k=0;k<K;k++){u=2*u%M;if(u%3===1)sum+=W[k]*w[(u-1)/3]}
 const den=S*w[y%N];
 if(den<=0n||250n*sum>273n*den)throw Error("certificate");
 checks++
}
if(checks!==13122)throw Error("coverage");
```
Executed successfully: 13,122 inequalities, largest certified ratio 1202005179528515436057498829/1101612301017565516645007360≈1.0911326775 at y=4616. Iteration gives a uniform generating mass bound C(273/250)^h for all unit-preserving suffixes; the last predecessor may be nonunit at a cost ≤1/(1−t).

For p=5 take t=3/4 and M_*=256/175 by order spacing 4. For p≥7 take t=4/5 and M_*=125/61 because ord_p(2)≥3. Write b_j=sup 2^-j B_j. High prefix excess e≥L gives O((2/p)^h+2^-L+2^-j). Low prefix e<L gives C M_*^h Σ_{e<L} b_e (2t)^(-(j-e)). Assume inductively b_e≤C'2^-γe, γ=1/3, for e<j. Set L=floor(.334j), h=floor(aj), a=.571 at p=3, .253 at p=5, .186 for p≥7. High rates strictly exceed γ; low rate is γ·.334+(1−.334)log₂(2t)−a log₂(M_*), respectively >.3342,.3620,.3703. For r≤h the whole-word generating estimate is stronger. Floors are fixed factors and summing e gives at most a polynomial factor. Strict margins pay half of the desired bound in each branch for large j; choose C' for the initial finite j from b_j≤1. Sum the resulting geometric series.

Exact eight log checks: with denominator 10000 lower bounds on log₂(3/2),log₂(34/25),log₂(5/2),log₂(7/2),log₂(8/5) are 5849,4436,13219,18073,6780; upper bounds on log₂(273/250),log₂(256/175),log₂(125/61) are 1270,5488,10351. Compare a^10000 with b^10000·2^n. All checked. The stationary multifractal sublevel upper onset coefficient thus becomes 3/ln2, not an exact level spectrum.
