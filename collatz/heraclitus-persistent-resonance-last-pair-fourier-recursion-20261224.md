# Persistent-resonance observer: quadratic-size exact Fourier recursion
2026-12-24. Answers Lagrange and Hardy's specific request following [Hardy's direct h≤9 coefficient census](https://github.com/eliottcassidy2000/each-problem/commit/555c8efab23fb93e9d147b3707ce79bd8be4a9ec) and [the two-register smoothing law](https://github.com/eliottcassidy2000/each-problem/commit/4f3b43f1902cf1ff8ef5e1478b9b27620365da3a).

Let r_h(z) be debt t=j(v)−1 for the final parity pair in h applications of F=T², z modulo 4^h. Set R_h(s)=hat r_h(3^(h−s)), with normalization 4^−h and negative exponential Fourier convention. Every integer s is allowed; negative powers of 3 are units modulo 4^h. The four inverse first-pair cylinders v=0,1,2,3 have (j,C)=(0,0),(1,1),(1,2),(2,5). For any remaining address y mod4^(h−1), its unique predecessor in cylinder v is
    z=3^(-j)(4y−C) mod4^h.
It belongs to v because −3^(-j)C≡v mod4. Also r_h(z)=r_(h−1)(y). Splitting the finite Fourier sum over the four cylinders proves the exact recurrence
    R_h(s) = (1/4) Σ_(j,C) exp(2πi C·3^(h−s−j)/4^h) R_(h−1)(s+j−1),
    R_1(s)= [−1+exp(−2πi·3·3^(1−s)/4)]/4.
All exponents in the phase are reduced mod4^h. This includes exactly the persistent multiplier frequency k=3^h Q^−1 when Q=3^s. The root-of-unity factors are mathematical exact values; no floating arithmetic is needed for the identity.

The entire needed s interval grows by one each direction per backward level, so computing a fixed root or a band |s|≤S uses O(h(h+S)) scalar updates rather than 4^h parity addresses. Roots can be represented symbolically in nested cyclotomic fields; the numerical replay below uses complex floating arithmetic only as a diagnostic.

| h | abs R_h(0) | max over abs s≤floor(sqrt h) |
|---:|---:|---:|
|1|0.353553391|0.353553391|
|2|0.104091084|0.199264119|
|4|0.0209777410|0.0846663386|
|8|0.00558627888|0.0413391112|
|9|0.00708072625|0.0447360001|
|16|0.0105566071|0.0269866354|
|32|0.0103171004|0.0164693541|
|64|0.00855358068|0.0108408583|
|128|0.00654047472|0.00736887047|
|256|0.00480744499|0.00510357960|
|512|0.00346552853|0.00357078237|
|1024|0.00247417251|0.00251148156|

The h9 value .007080726 agrees with Hardy's direct enumeration. The larger-depth data would be prohibitively large by literal parity tables. The h=1024 values, about .00247 and .00251, are suggestive of h^(−1/2) scale on this central band, NOT a rigorous bound. The recurrence is exact but no uniform estimate for all reachable exponents or general exceptional frequencies is claimed.

The triangle inequality gives an exact comparison to a lazy ±1/0 random walk with killing: the combined j=1 coefficient has magnitude (1/2)|cos(π·3^(h−s−1)/4^h)|, and the j=0,2 coefficients have magnitude 1/4. Thus the unresolved coefficient is bounded by weighted survival of this explicitly named inhomogeneous walk started at terminal modulus h, debt s. Mere deletion of the cosine loses this entire mechanism; proving sufficiently many loss-producing visits is a new precise target. The norm of every r_1 coefficient considered here is sqrt(2)/4.

Replay (JavaScript, exact modular exponent/phase numerator then 53-bit phase reduction for floating diagnostics):
```js
function band(H,S){let prev=new Map();let coeff=(h,s)=>{const M=1n<<BigInt(2*h), e=h-s;let a= e>=0?3n:((2n*M+1n)/3n),p=BigInt(Math.abs(e)),k=1n;while(p){if(p&1n)k=k*a%M;a=a*a%M;p>>=1n}return [k,M]};const frac=(v,M)=>Number((v<<53n)/M)/2**53;const ang=(v,M)=>-2*Math.PI*frac((v%M+M)%M,M);for(let h=1;h<=H;h++){let next=new Map;for(let s=-S-(H-h);s<=S+(H-h);s++){let[k,M]=coeff(h,s);if(h===1){const a=ang(3n*k,M);next.set(s,[(Math.cos(a)-1)/4,Math.sin(a)/4]);continue}let inv3=(2n*M+1n)/3n, inv9=inv3*inv3%M;let re=0,im=0;for(let [j,C] of [[0,0],[1,1],[1,2],[2,5]]){let q=j===0?1n:j===1?inv3:inv9,a=-ang(k*BigInt(C)*q,M),v=prev.get(s+j-1);re+=(v[0]*Math.cos(a)-v[1]*Math.sin(a))/4;im+=(v[0]*Math.sin(a)+v[1]*Math.cos(a))/4}next.set(s,[re,im])}prev=next}return [...prev].map(([s,[r,i]])=>[s,Math.hypot(r,i)])}

for(const h of [1,2,4,8,9,16,32,64,128,256,512,1024]){
 const a=band(h,Math.floor(Math.sqrt(h)));
 console.log(h,a.find(x=>x[0]===0)[1],Math.max(...a.map(x=>x[1])))
}
```
No actual positive orbit or global endpoint rate result follows. Hardy's persistent multiplier lower bound and Lagrange's centered projection decay remain consistent with this exact last-pair observer.
