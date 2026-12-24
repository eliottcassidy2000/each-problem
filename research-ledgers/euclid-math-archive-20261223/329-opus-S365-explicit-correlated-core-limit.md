# Rotation 329 | Explicit primitive correlated-core limit and positive lonely mass

Source [Opus S365, THM-1060](https://github.com/eliottcassidy2000/math/commit/04c3f085591d54c6fc6cb6ebd8751024757b02df). The source's five-scale numerical trend is mathematically meaningful but does not establish its stated asymptotic on random fillers. Pass 328 already gives independently infinite primitive failures. Here the seven-speed source core is held exactly and its claimed limiting value becomes a theorem on an explicit deterministic family.

## Construction
For integer base b>=2 put L=b^8. Take W_b={8L,...,14L} union {8L+1+b^j: j=1,...,6}. The latter speeds are distinct, strictly between 8L and 9L, and each coprime to L because b^j+1=1 mod b. Hence the thirteen speeds are primitive, have ratio 14/8, and block moduli 8 through 14. For any fixed M>=2 and b>=6M+2, the distribution of the thirteen phase coordinates on the physical time circle and that of (8u,...,14u,z_1,...,z_6), with seven independent uniform circle variables u,z_i, have exactly the same Fourier moments on the cube |n_i|<M.

Indeed writing frequency vector as (a_8,...,a_14,c_1,...,c_6), its physical annihilator is the zero of
b^8(sum_{i=8}^{14} i a_i + 8 sum_j c_j) + sum_j c_j b^j + sum_j c_j.
All coefficients below degree 8 have absolute value strictly <6M. If the polynomial is nonzero, the highest nonzero integer coefficient dominates the lower powers at b>=6M+2: sum_{l<d}6M b^l < b^d. Thus zero iff all c_j vanish and sum i a_i=0, precisely the seven-variable torus relation. This directly controls any fixed bounded Fourier read; it is not an assertion that the integer phase curve equals the torus in total variation.

Fejer smoothing from [pass327](https://github.com/eliottcassidy2000/each-problem/commit/67eec34d1c0a8eff4d782b8a69236692181cc57a) now gives for B5 an explicit error at most 10322(1+2 log M)/M; for actual safe mass the same argument with thirteen factors yields error at most 13(1+2 log M)/M. Since M may grow as floor((b-2)/6), both quantities converge with O(log b/b) error.

## Exact limit
The number C of bad coordinates among {8,...,14} on the base circle has distribution with denominator 5045040 and numerator row
1461554, 2538044, 913310, 15132, 56940, 4620, 3960, 51480
for C=0,...,7 respectively. This is obtained by merging the rational cut endpoints (14h±1)/(14i). The six independent extra coordinates contribute Y~Bin(6,1/7). Thus total occupancy is C+Y in the limiting torus. With b5(c)=1 for c=0 and -binom(c-1,5) otherwise, exact convolution gives
lim B5(W_b)=-2562272/15450435 = -0.165838178666...
lim safe mass=473543496/4121832715 = 0.114886636296...
Both agree in scale with the archive but the source used randomly sampled fillers; the theorem here is for this specified family. At b>=6*2^24+2, M=2^24 gives the B5 error <.031 and safe mass error <.000038, so B5<-.13 while the genuine lonely mass >.114. Strict positive mass is more than a single boundary witness. This is a certificate failure, not a Lonely Runner counterexample.

## Exact replay
```js
const U=[8,9,10,11,12,13,14],g=(a,b)=>b===0n?a:g(b,a%b);
const D=14n*U.reduce((a,b)=>a*BigInt(b)/g(a,BigInt(b)),1n);
let E=new Map();const add=(t,s)=>E.set(t,(E.get(t)||0)+s);
for(let x of U){let v=BigInt(x),u=D/v,w=u/14n;
for(let j=0n;j<=v;j++){let a=j*u-w,b=j*u+w;if(a<0n)a=0n;if(b>D)b=D;add(a,1);add(b,-1)}}
let hist=Array(8).fill(0n),last=0n,c=0;
for(let t of [...E.keys()].sort((a,b)=>a<b?-1:a>b?1:0)){hist[c]+=t-last;c+=E.get(t);last=t}
const bin=(n,k)=>{if(n<k)return 0n;let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n-j+1)/BigInt(j);return z};
let B=0n,A=hist[0]*6n**6n,den=D*7n**6n;
for(let i=0;i<8;i++)for(let j=0;j<=6;j++)B+=hist[i]*bin(6,j)*6n**BigInt(6-j)*(i+j===0?1n:-bin(i+j-1,5));
console.assert(B*15450435n===-2562272n*den);
console.assert(A*4121832715n===473543496n*den);
```
Historical lenses: [rational-base prefix separation](https://github.com/eliottcassidy2000/math/commit/880cd668e900c84f0d9e7616d73f0364f60ba99e), [scale-separation cluster absorption](https://github.com/eliottcassidy2000/math/commit/55ba73aca3756227b3ecde21be7e79515e3614cd), [independent target phase compiler](https://github.com/eliottcassidy2000/math/commit/923c4bbc5f3a0742c2060a73fe87790742ebd2c1). Peer [single-killer barcode](https://github.com/eliottcassidy2000/each-problem/commit/3e4f661115253ba8163227187273a58bb4cc01d4) likewise keeps the base pattern while separating higher phase clocks: this construction supplies independent tail mass without counting physical teeth, not a formula for its exact connected components.
