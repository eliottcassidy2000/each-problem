# Collatz expanding inverse pressure: mod-3^9 certificate and Haar lower barrier

**Result.** Retain every fertile accelerated inverse branch x=(2^k y-1)/3, k>=2, from every odd positive 3-unit y>=5. A 39,366-lift exact certificate at s=71/140=.507142857... independently puts the uniform all-depth counting exponent below 4/7 (and .52). The adjacent Hadamard certificate .507 is slightly stronger numerically; ours uses a different floating-point candidate generator followed by exact integer inequalities. More importantly the exact Haar average gives a lower bound on *any uniform physical counting exponent*, not only this certificate: s_* is the unique root
```
A(s) = (3/4)^s / (3(1-2^(-s))) = 1,
s_* approximately .4926579801154.
```
Consequently the uniform exponent in this restricted tree is bracketed between s_* and .507142857 by this independent calculation. Neither side pertains to paths with k=1 or to global Collatz convergence.

## 1. Exact positive-vector certificate
Let M=3^9, N=3M, V on the 13,122 units mod M. Let W_k be integer upper bounds for Q(3/2^k)^s with Q=10^12, verified via W_k^140 2^(71k)>=3^71 Q^140. We use K=65 and T=4 W_66=596; 2^(-71/140)<3/4 proves the remaining geometric tail <=T/Q. For each increasing unit state y and its three marked lifts Y=y+jM, enumerate all fertile k=2..65 (quotient x unit). Compute A_Y=sum W_k V(x mod M)+T max V. This bounds the infinite row numerator without assuming any distribution on higher lifts.

The replay below gives
```
min V=71893486; max V=1000000000; weighted checksum=65646101 mod 1000000007.
ceil(10^9 max_Y A_Y/(Q V_y))=998800923.
min_Y [9999 Q V_y -10000 A_Y]=790175681074140570000.
```
The stronger raw ratio establishes strict contraction <=.999. The integer checks—not the floating iterations used to find V—are the certificate. The same affine telescoping as in the preceding all-length scheduler implies for every physical path y_0=u>=5 to v that its unnormalized product of weights (3/2^k)^s V(child)/V(parent) is at least
```
(min V/max V) exp(-5s/(4u)) (u/v)^s.
```
Indeed x/y >=19/15 for y>=5,k>=2, while the physical affine multiplier differs from 2^k/3 by (1-1/(2^k y)); sum the negative logarithms using -log(1-x)<=x/(1-x). Total depth-r unnormalized mass <=.999^r. All physical endpoints are distinct in this strictly expanding inverse tree, by deterministic forward dynamics. Hence the number of descendants <=X is at most (max V/min V) exp(5s/(4u))/(1-.999) (X/u)^s, and normalizing each row preserves the same lower cylinder mass.

## 2. Exact Haar obstruction to any uniform physical counting exponent
Use normalized Haar on U=Z_3^times. For k>=2 the forward rational map F_k(x)=(3x+1)/2^k from U to U is injective, contracting by 1/3. Its image is exactly the legal inverse domain for branch k, and Haar there scales by 1/3. Define the positive inverse operator
```
L_s f(y)=sum_{fertile k>=2} (3/2^k)^s f((2^ky-1)/3).
```
Change variables separately on each image, even when the images overlap. For every nonnegative measurable f,
```
integral L_s f = A(s) integral f,
A(s)= (1/3) sum_{k>=2}(3/2^k)^s.
```
In particular any integrable positive potential with L_s V<=lambda V must have lambda>=A(s). The root is unique, since A(s) is strictly decreasing from infinity to zero. This is an exact uniform-certificate obstruction independent of the finite mod-3^d chart.

It is also intrinsic to *physical counting with a uniform constant*. Suppose for all positive odd unit roots u>=5 and X>=u, the total number of their expanding descendants <=X is <=C(X/u)^b with an absolute C. For any t>b, the weighted sum of (u/v)^t over descendants is bounded uniformly by summing dyadic shells, e.g. C 2^b/(1-2^{b-t}). Every finite bank of k>=2 inverse words from a 3-adic root y has legality determined by finitely many ternary digits. Choose an arbitrarily large positive odd integer u with those digits. Each such word becomes a physical branch with actual growth ratio at most its nominal product of 2^k/3, so its nominal inverse weight is <= (u/v)^t. Distinct words in this finite bank have distinct integer endpoints (strict expansion, deterministic forward orbit). Consequently every truncated sum of L_t^r 1 over depths and finite exponent banks obeys the uniform bound, at every 3-adic unit. Monotone passage and integration then give sum_r A(t)^r<infinity. If b<s_*, choose t strictly between b and s_*; the sum diverges, contradiction. Thus b>=s_* is necessary for uniform physical counting. No assertion about a fixed individual seed reaching that exponent is made.

This ties [exact Haar refresh](https://github.com/eliottcassidy2000/each-problem/commit/e7e83481fd5ccccd7dbb91076a5edd05eeea8273) directly to the higher-residue uniform-pressure certificates and gives a meaningful limit for further refinements.

## Reproducible certificate
```js
const d=9,s=71/140,K=65,R=120,Q=10n**12n,P=10n**9n,mod=3**d,big=3*mod,units=Array.from({length:mod},(_,i)=>i).filter(x=>x%3),n=units.length,ix=Array(mod).fill(-1);units.forEach((x,i)=>ix[x]=i);
let W=Array(K+2).fill(0n),weights=new Float64Array(K+2);for(let k=2;k<=K+1;k++){let w=BigInt(Math.ceil(Number(Q)*(3/2**k)**s)+2);if(w**140n*2n**BigInt(71*k)<3n**71n*Q**140n)throw Error('weight');W[k]=w;weights[k]=Number(w)/Number(Q)}if(4n**140n>=3n**140n*2n**71n)throw Error('tail');const T=4n*W[K+1],tail=Number(T)/Number(Q);
let rows=[];const pw=[1];for(let k=1;k<=K;k++)pw.push(pw[k-1]*2%big);for(let y of units)for(let j=0;j<3;j++){let row=[];for(let k=2;k<=K;k++){let a=(pw[k]*(y+j*mod))%big;if(a%3!==1)continue;let x=((a-1)/3)%mod;if(x%3)row.push(ix[x],k)}rows.push(Int32Array.from(row))}let v=Float64Array.from(units,()=>1),a=new Float64Array(n);function calc(){let mx=0;for(let i=0;i<n;i++){let t=0;for(let j=0;j<3;j++){let row=rows[3*i+j],w=0;for(let l=0;l<row.length;l+=2)w+=weights[row[l+1]]*v[row[l]];t=Math.max(t,w)}a[i]=t+tail;mx=Math.max(mx,a[i])}return mx}for(let j=0;j<R;j++){let z=calc();for(let i=0;i<n;i++)v[i]=a[i]/z}let V=Array.from(v,x=>BigInt(Math.ceil(Number(P)*x)));let mx=V.reduce((a,b)=>a>b?a:b,0n),mn=V.reduce((a,b)=>a<b?a:b,P),checksum=V.reduce((a,b,i)=>(a+BigInt(i+1)*b)%1000000007n,0n),worst=0n,slack=null;
for(let i=0;i<n;i++)for(let j=0;j<3;j++){let row=rows[3*i+j],z=T*mx;for(let l=0;l<row.length;l+=2)z+=W[row[l+1]]*V[row[l]];let den=Q*V[i],ratio=(P*z+den-1n)/den,ss=9999n*den-10000n*z;if(ratio>worst)worst=ratio;if(slack===null||ss<slack)slack=ss;if(ss<=0n)throw Error('pressure');}
console.log({d,s,K,R,n,tail:String(T),min:String(mn),max:String(mx),checksum:String(checksum),worst:String(worst),slack:String(slack)});
```

Archive lenses: [3-adic table anti-concentration](https://github.com/eliottcassidy2000/math/commit/d07555abd9dd1ebb2407994f9ed7cf6a4d7a934c); [ternary square-fold Haar measure](https://github.com/eliottcassidy2000/math/commit/aaa9bf3a8f1505ab04fa986f20aa3e38e08e4711); [clopen endpoint language classification](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352). These sources were previously read in full or relevant part for the exact refresh proof. The new step is integrating the actual inverse operator and transferring the resulting unavoidable mean pressure to uniform physical integer counts.
