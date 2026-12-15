# Sublinear gaps and near-optimal diameter for the Gilbreath moment alias

Fix a moment cutoff m≥1, an odd modulus M, and ε>0. For every sufficiently large dyadic n there are two increasing odd offset lists with n+2 elements. Their **union is admissible at every prime**, both diameters are at most (1+o(1))n log n, and their half-gap tapes have maximum entry O_(m,M,ε)(n^(7/12+ε)). The tapes have identical indexed moments of degrees <m and agree pointwise modulo M. Their depth-n Gilbreath apices have opposite parity. At n=4096, the exact replay below gives apices **0 and 1** with all half-gaps ≤378.

This replaces the linear gap ceiling in [the square-offset exchange](https://github.com/eliottcassidy2000/each-problem/blob/ccdfbaff7ff2531b0fb6ec5fe8f7e79ad853d553/gilbreath/square-offset-moment-matched-dyadic-apex-linear-gaps.md). The [exact unit-apex construction with linear gaps](https://github.com/eliottcassidy2000/each-problem/blob/8454516c3f0a699e4fda799df40027f01bd17763/gilbreath/unit-dyadic-apex-with-linear-gaps-and-finite-moment-alias.md) gives an integer guarantee not asserted here at arbitrary depths. The diameter order n log n cannot be improved for general admissible tuples, by the lower bound cited in [Polymath8b, §10](https://link.springer.com/article/10.1186/s40687-014-0012-7); no assertion about the optimum leading constant is made.

## Short polynomial collar

Let K=floor(log log n), S be the product of odd primes up to K, and W=MS. Thus W=n^o(1). Put J=2^(m+1), F(r)=r(r+1)+1, u_i=R+2Wi for 0≤i≤J. The integer R lies in [√(3n),2√n], is 0 mod S, and has the parity making R+(W+1)/2 odd. Both collars use F(u_i), except that at i=1+2j for 0≤j<2^m one collar uses F(u_i+W); exchange the two according to the Thue–Morse sign of j. The offsets are odd and strictly increasing and the shared last collar offset is X_0=F(u_J). Each collar gap is n^(1/2+o(1)).

The half-offset difference H_i between the two collars is supported at i=1+2j, with values ±W(u_i+(W+1)/2), signed by Thue–Morse. This follows from (F(u+W)−F(u))/2=W(u+(W+1)/2). Append identical offsets beyond the collar so H_i is zero thereafter. Summation by parts against i^k rewrites the half-gap moment difference as ∑_i H_i((i−1)^k−i^k); at the marked indices these products are signed polynomial values in j of degree at most k. Thue–Morse annihilates them for k<m (the k=0 difference telescopes). Half-gaps agree modulo M. In characteristic two the depth-n apex, for dyadic n, reads only the first and last gaps. The first changes by the odd H_1, the last is identical, so the apices differ in parity.

## Sparse restrictions allow a dense prime-valued tail

For p≤K, every prefix point is 1 mod p and no tail prime will equal p. For p>K where neither collar uses 0, omit 0, since all tail primes will exceed X_0>3n. The only exceptions that need controls are the odd primes p>K dividing at least one collar offset. For each exceptional p select an arbitrary class missing from the image of F mod p. There is one because F is a nonconstant quadratic at odd p, and it is nonzero because p divides some collar offset. Retain tail primes avoiding these classes. For p>2n the entire union has fewer than p points, so only p≤2n need be controlled; the proof also bounds the sum over every divisor of a collar offset.

We can choose R with ∑_(exceptional p)1/(p−1)=o(1). Indeed R runs through ≫√n/S candidates in the stipulated progression modulo 2S. For each shifted quadratic F(R+c) in the finite collar inventory and p>K, the proportion of candidates for which p divides F(R+c) is at most 2/p+O(S/√n), by the two-root bound in this progression. Sum the first contribution with weights 1/(p−1) to get O_m(1/K). Sum the second over p≤5n, which includes all possible divisors for large n, to get O_m(S log n/√n). A candidate with no larger than this average charge suffices.

Fix 7/12<θ<min(1,7/12+ε). In an interval (x,x+h] with h=x^θ, x≥X_0, use the [Huxley short-interval prime asymptotic, as supplied by Thorner–Zaman, Theorem 1.1 and §1.2](https://arxiv.org/pdf/2108.10878) to count (1+o(1))h/log x primes. For the Brun–Titchmarsh bound on a single excluded progression we need exceptional p significantly below h. There are only O_m(1) exceptions exceeding n^((1/2+θ)/2) (indeed every integer F(R+c) is O(n)); for these, direct integer counting removes O_m(1+h/n^((1/2+θ)/2)) points, which is o(h/log x) uniformly for X_0≤x≤2n log n. For smaller p, log(h/p)≫_θ log x on this range. [Montgomery–Vaughan's interval Brun–Titchmarsh bound](https://doi.org/10.1112/S0025579300004708) thus removes O_θ((h/log x)∑_(exceptional p)1/(p−1))=o(h/log x) in total. The loss is uniform over intervals and independent of which missing classes were chosen.

Append the smallest n+1−J surviving primes above X_0. Every forward interval of length x^θ in the indicated range contains a surviving prime. Partition [X_0,(1+δ)n log n] into successive such intervals (the last incomplete one can be discarded). The uniform asymptotic shows they contain (1+δ+o(1))n survivors for each fixed δ>0; we have used X_0=O(n). Thus the tail ends by (1+o(1))n log n and each gap, including the seam immediately after X_0, is O((n log n)^θ). The shared exclusions prove admissibility of the union. **Prime-valued offsets are not consecutive prime positions:** the odd polynomial collar may be composite, and even the prime-valued tail deliberately skips some primes. Selecting a translated prime packet would require extra input, and the prime-2 wall is not modeled.

## Exact finite replay

For this example only, take W=1; explicitly filter all exceptional classes instead of choosing R by the asymptotic averaging. The common first and last offsets are 12657 and 146023.
```js

const n=4096,m=2,M=1,W=1,R=112,J=2**(m+1);
const u=i=>R+2*W*i,F=r=>r*(r+1)+1,pop=x=>x?1+pop(x&(x-1)):0, mod=(x,p)=>(x%p+p)%p;
const A=Array.from({length:J+1},(_,i)=>F(u(i))),B=A.slice();
for(let j=0;j<2**m;j++){const i=1+2*j;(pop(j)%2?B:A)[i]=F(u(i)+W);}
let bad=[];
function primes(L){const t=new Uint8Array(L+1);for(let i=2;i*i<=L;i++)if(!t[i])for(let j=i*i;j<=L;j+=i)t[j]=1;return Array.from({length:L-1},(_,j)=>j+2).filter(i=>!t[i]);}
const P=primes(180000);for(const p of P)if(p>2&&p<=2*n&&[...A,...B].some(x=>x%p===0)){
 let r=1, sq=new Set(Array.from({length:p},(_,i)=>mod(F(i),p)));while(sq.has(r))r++;if(r>=p)throw Error("no hole");bad.push([p,r]);
}
const T=P.filter(x=>x>A.at(-1)&&bad.every(([p,r])=>x%p!==r)).slice(0,n+2-A.length);
A.push(...T);B.push(...T);
const g=A.slice(1).map((a,i)=>(a-A[i])/2),h=B.slice(1).map((a,i)=>(a-B[i])/2);
if(A.length!==n+2||g.some((x,i)=>x<=0||h[i]<=0||mod(x-h[i],M)!==0))throw Error("gaps");
for(let k=0;k<m;k++)if(g.reduce((s,x,i)=>s+BigInt(x-h[i])*BigInt(i)**BigInt(k),0n))throw Error("moments");
for(const p of P.filter(p=>p<=n+2+2**m))if(new Set([...A,...B].map(x=>x%p)).size===p)throw Error("not jointly admissible");
const apex=a=>{a=a.slice();while(a.length>1){for(let i=0;i<a.length-1;i++)a[i]=Math.abs(a[i+1]-a[i]);a.pop();}return a[0];};
const ans={first:A[0],last:A.at(-1),maxGap:Math.max(...g,...h),apices:[apex(g),apex(h)],bad};
if((ans.apices[0]+ans.apices[1])%2!==1)throw Error("parity");

if(String(ans.apices)!=="0,1"||ans.maxGap!==378||ans.first!==12657||ans.last!==146023)throw Error(JSON.stringify(ans));
```
