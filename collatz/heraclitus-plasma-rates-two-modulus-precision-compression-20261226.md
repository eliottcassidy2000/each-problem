# Plasma rates.cpp: two-modulus depth-16 certificate with a smaller fixed-point row

Actual pinned [rates.cpp](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/checks/rates.cpp) (all 154 lines) and its already-read [check_rates.py](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/checks/check_rates.py). The C++ routine uses lower integer masses at scale 10^23, radix-three modular transforms, and three CRT moduli. The Python wrapper reconstructs cyclic correlations and a normalized contrast moment. This note proves a safe compression and independently replays the small depth; the actual depth-16 row remains inherited, not recomputed.

Use the seminorm T from the [sharp missing-mass tariff](https://github.com/eliottcassidy2000/each-problem/commit/6cbf07f912eda7b0f1130a79e83ef7bc6e27bf64), with d=3^14, n=3d at depth16 and K=d^(47/71)<26411. The reported row a has integer mass M=73042271030916448094045, aggregate deficit D=2947907304, and normalized contrast T(C_a)<24/125=.192 by the source certificate.

Round each entry of the existing lower row DOWN by dividing by 10^7, making scale 10^16. Restoring units, mass loss δ≤3d(10^7−1)=143489055651093. Let b be the normalized rounded row, and ε=δ/M. Then a=(1−ε)b+εc for a probability distribution c. Expanding the correlations and applying the seminorm triangle inequality as in the earlier error tariff yields
    T(C_b) ≤ [T(C_a)+(2ε−ε²)K]/(1−ε)².
Exact integer comparison with the reported source M gives T(C_b)<.192104. The total missing mass for the compressed row is at most D+δ, so the same upward tariff from b to the true row is <.000104. Therefore the total is <.192208<77/400=.1925, retaining the source threshold even at seven fewer fixed-point digits.

This reduced integer row has squared total ≤10^32, less than the product of the first two source CRT moduli (~1.329×10^36), so the third modular transform is mathematically unnecessary *for a new certificate at this lower precision*. There is also room for the wrapper's explicit rounding: rounding the normalized contrast square upward by 2^−96 changes its square root by at most 2^−48; the subsequent rounding of the 71/24 power at scale 2^142 also changes that root-norm by at most 2^−48 (142·24/71=48). Minkowski gives total T inflation at most 2d/2^48<4·10^−8, still within the .000292 gap. This is an exact robustness transfer from the inherited finite table, not a claim to have actually executed its compressed depth16 replacement.

Independent depth-7 replay below uses the literal 64-geometric-gap recursion, diverts only the residue 2 row on the last step, divides by 10^7, and applies an independent radix-three algorithm with two source moduli. Every one of the 729 CRT reconstructed correlations agrees with direct multiplication. Integer row data: deficit 1109500644, mass 73042271030917729544127, compressed mass 7304227103091423. This confirms the indexing and the proposed CRT reduction at small depth.

## Replay (JavaScript)

```js
const SCALE=10n**23n,DEN=10n**15n,P=630929753571457n,Q=369070246428542n;
function row(depth){let a=[SCALE],total=0n;for(let d=1;d<=depth;d++){let n=a.length,m=3*n,b=Array(d===depth?n:m).fill(0n);total=0n;for(let i=0;i<n;i++){let z=1+3*i,weight=a[i]*P/DEN;for(let g=1;g<=64&&weight;g++){z=(z+(z%2)*m)/2;total+=weight;if(d<depth)b[z]+=weight;else if(z%3===2)b[(z-2)/3]+=weight;weight=weight*Q/DEN}}a=b;}return[a,SCALE-total]}
const p1=1152921505870819351n,p2=1152921507420501307n;
let pow=(x,a,p)=>{let z=1n;while(a){if(a&1n)z=z*x%p;a>>=1n;x=x*x%p}return z},gcd=(a,b)=>b?gcd(b,a%b):a;
function root(p,n){for(let j=2n;j<128n;j++){let w=pow(j,(p-1n)/BigInt(n),p);if(pow(w,BigInt(n),p)===1n&&gcd(pow(w,BigInt(n/3),p)+p-1n,p)===1n)return w}throw Error("root")}
function transform(x,p,w){if(x.length===1)return x;let n=x.length,m=n/3,parts=[];for(let j=0;j<3;j++)parts.push(transform(Array.from({length:m},(_,i)=>x[3*i+j]),p,w*w%p*w%p));let y=Array(n),rho=pow(w,BigInt(m),p),z=1n;for(let i=0;i<m;i++){let a=parts[0][i],b=parts[1][i]*z%p,c=parts[2][i]*z%p*z%p;let r=1n;for(let j=0;j<3;j++){y[i+j*m]=(a+b*r+c*r%p*r)%p;r=r*rho%p;}z=z*w%p;}return y}
function corr(a,p){let n=a.length,w=root(p,n),x=transform(a.map(x=>x%p),p,w),y=x.map((x,i)=>x*0n);y=x.map((v,i)=>v*x[(n-i)%n]%p);let z=transform(y,p,pow(w,BigInt(n-1),p)),inv=p-(p-1n)/BigInt(n);return z.map(x=>x*inv%p)}
function inv(a,b){let x=1n,y=0n,m=b;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}return (x%m+m)%m}
let [a,def]=row(7),b=a.map(x=>x/10000000n),mass=a.reduce((x,y)=>x+y,0n),bm=b.reduce((x,y)=>x+y,0n),A=corr(b,p1),B=corr(b,p2),I=inv(p1,p2),max=0n;
for(let h=0;h<b.length;h++){let z=A[h]+p1*(((B[h]-A[h])*I%p2+p2)%p2),r=b.reduce((s,v,i)=>s+v*b[(i+h)%b.length],0n);if(z!==r)throw Error("corr");if(z>max)max=z;}
console.log({depth:7,def:String(def),mass:String(mass),compressed:String(bm),n:b.length,correlations:b.length,max:String(max)});
let d=3n**14n,n=3n*d,M=73042271030916448094045n,delta=n*(10000000n-1n),def16=2947907304n,K=26411n,den=M-delta;
// rounded norm ≤ (.192+2Kδ/M)/(1−δ/M)^2 < .192104
if(!((24n*M+250n*K*delta)*M*1000000n<192104n*125n*den*den))throw Error("rounded");
// full error ≤ .000104, strict total < .192208
if(!(2n*K*(delta+def16)*1000000n<104n*den&&192208n*400n<77n*1000000n&&p1*p2>10n**32n))throw Error("total");
console.log("depth16 rational budget verified, not recomputed");

if(!(2n*(3n**14n)*100000000n<4n*(2n**48n)))throw Error("rounding budget");
```

No statement about arbitrary depth or unrestricted Collatz follows. The next actual source checker is rise_value.py.
