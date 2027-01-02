# A geometric chirp product sieve excludes covering periods <=10^18 for 24737

**Status.** A new exact obstruction to finite periodic coverings, not a prime witness and not a proof that 78557 is the least Sierpiński number. Extends the [five-candidate finite period exclusion to 10^10](https://github.com/eliottcassidy2000/each-problem/commit/ed3f49ddbaab8da110c491cea473704f1ac8d103) by 100 million-fold for k=24737. The other four remaining multipliers are not advanced by this certificate.

Let U(n)=24737*2^n+1. If a finite covering family has period M = lcm of the orders of 2 of its primes, then gcd(U(n),2^M-1)>1 for every positive n. We prove that no M<=10^18 satisfies this necessary condition. Four small fully factored witnesses yield an exact divisibility antichain of 36 moduli m; all possible M in the range are multiples of one of these. For any additional witness N, write x=2^m mod N. Then M=m j satisfies it iff gcd(N,x^j-1)>1. We need to evaluate the joint gcd of products of these geometric factors without enumerating j.

## 1. Sublinear geometric factor product modulo an arbitrary odd N

For invertible x mod N and L>=1 put s=floor(sqrt L). Build F(z)=prod_{i=1}^s (1-x^i z). If every denominator (1-x^i), i<=s, is a unit, the coefficients satisfy
```
f_0=1, f_i = -f_(i-1) x^i (1-x^(s-i+1))/(1-x^i).
```
Proof: (1-xz)F(xz)=(1-x^(s+1)z)F(z); compare coefficients of z^i. Batch inversion with one extended-Euclidean inverse of the product of denominators gives every inverse in O(s) ring operations. If the product of denominators is not a unit the routine returns an explicit small-index hit; it does NOT represent that gcd as the full-block gcd. All large blocks in the final certificate below have unit denominators, after removing the known factor.

Take a=x^s. The product of F(a^j), j=0,...,s-1, is the product of (1-x^h) for h=1,...,s². Use the integer identity
```
ij = binom(i+j,2)-binom(i,2)-binom(j,2)
```
to evaluate all F(a^j) by one convolution. In detail, the coefficient at s+j of the product of the arrays
```
A_(s-i)=f_i * a^(-binom(i,2)), i=0,...,s
B_l=a^(binom(l,2)), l=0,...,2s-1
```
is a^(binom(j,2))*F(a^j). The multiplier is a unit, so the gcd of the product of these coefficients with N is the exact gcd of the wanted geometric factor product. Negative powers use inverse of a, legitimate because N odd and x is a power of 2. No roots of unity or division in a nonunit quotient is used.

For exact integer convolution, represent modular coefficients in [0,N), choose a binary packing radix exceeding (s+1)N², pack the two arrays as nonnegative integers, multiply, and extract the digits. There are no carries between convolution coefficients. This reduces all s evaluations to one big integer multiplication, O(s) ring operations and s recovered digits. The final L-s²<2s factors are evaluated directly. With fast integer multiplication the cost is softly O(s) at fixed bit width of N, rather than L separate geometric factors. The mathematical correctness does not depend on the multiplication implementation.

## 2. Actual exclusion certificate at 10^18

Factorizations and exact orders for n=7,31,23,43 are the same as the previous finite-period proof, replayed here. At cutoff 10^18 these give 36 minimal divisibility rays. For N103=24737*2^103+1, extract the trial-certified prime p=2118089 with multiplicity one and exact order ord_p(2)=264761. The residual N103/p is the exact integer
```
118438357964545250760752535673
```
For all 36 rays, the geometric product gcd of the residual with the applicable entire j-range is 1, with unit denominators in every block. The range counts sum to 1,579,081,641,433 visits (counting repeated periods on different rays), but the sum of square-root block widths is only 2,289,094 (largest 1,048,501). Thus any surviving M must be divisible by 264761. Adding this order and discarding values exceeding the cutoff leaves 17 rays.

Use N127=24737*2^127+1 on those 17 rays. The joint gcd is 1 on 16 rays. On the ray m=240832959864 the exact full-block gcd is the single trial-certified prime 13736837, whose order of 2 is 13736836. It follows that M is divisible by lcm(m,13736836)=827070718261587576. Only this one multiple lies at or below the cutoff. Finally the witness U(55)=891244351858111676417 has gcd(2^M-1,U(55))=1, eliminating the last period.

The second stage represents 5,964,171 period visits with 4,439 total square-root block widths. No factors of either residual N at high exponent are assumed prime. Only literal finite modular arithmetic, trial-certified small primes, and full-block gcds are used. Gcd-one blocks are exact certificates that every term is a unit. A gcd greater than one is used to constrain the period only when the entire block product gcd is known to equal one certified prime; a denominator hit alone is not substituted for that result.

## 3. Standalone replay (Node.js / V8 BigInt)

This uses no external CAS. The core routine was additionally compared against literal geometric products on 4,900 small odd composite/prime ring cases (1,944 gcd-one outcomes), matching whether a hit exists in every case. The full 10^18 replay performed the stated blocks exactly.

```js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a}
function mod(x,N){x%=N;return x<0n?x+N:x}
function pow(a,e,N){let r=1n;for(a=mod(a,N);e;e>>=1n,a=a*a%N)if(e&1n)r=r*a%N;return r}
function inv(a,N){let t=0n,u=1n,r=N,s=mod(a,N);while(s){let q=r/s;[r,s]=[s,r-q*s];[t,u]=[u,t-q*u]}if(r!==1n)throw Error("inverse");return mod(t,N)}
function pack(a,w){return BigInt("0x"+a.slice().reverse().map(x=>x.toString(16).padStart(w,"0")).join(""))}
function block(r,N,L){
 if(L===0)return {g:1n,s:0};
 let s=Math.floor(Math.sqrt(L));while((s+1)*(s+1)<=L)s++;while(s*s>L)s--;
 const rp=[1n],ds=[0n],pre=[1n];for(let i=1;i<=s;i++){rp[i]=rp[i-1]*r%N;ds[i]=mod(1n-rp[i],N);pre[i]=pre[i-1]*ds[i]%N}
 let g=gcd(pre[s],N);if(g!==1n)return {g,s,stage:"small-denominator"};
 let z=inv(pre[s],N),di=[];for(let i=s;i>=1;i--){di[i]=z*pre[i-1]%N;z=z*ds[i]%N}
 let f=[1n];for(let i=1;i<=s;i++)f[i]=mod(-f[i-1]*rp[i]%N*ds[s-i+1]%N*di[i],N);
 const a=rp[s],ai=inv(a,N),A=Array(s+1),B=Array(2*s);let w=1n,p=1n;
 for(let i=0;i<=s;i++){A[s-i]=f[i]*w%N;w=w*p%N;p=p*ai%N}
 w=1n;p=1n;for(let i=0;i<2*s;i++){B[i]=w;w=w*p%N;p=p*a%N}
 let bw=Math.ceil((2*N.toString(2).length+Math.ceil(Math.log2(s+1))+1)/4),hex=(pack(A,bw)*pack(B,bw)).toString(16);
 let prod=1n;
 for(let j=0;j<s;j++){let d=hex.length-(s+j)*bw,l=Math.max(0,d-bw);let t=d<=0?0n:BigInt("0x"+hex.slice(l,d));prod=prod*(t%N)%N}
 // remaining j from s²+1 to L
 let x=pow(r,BigInt(s*s),N);for(let j=s*s+1;j<=L;j++){x=x*r%N;prod=prod*mod(1n-x,N)%N}
 return {g:gcd(prod,N),s,stage:"chirp",bw};
}
function brute(r,N,L){let p=1n,x=1n;for(let j=1;j<=L;j++){x=x*r%N;p=p*mod(1n-x,N)%N}return gcd(p,N)}

const B=10n**18n,k=24737n;
const rows=[
 [7,[[907,906],[3491,3490]]],
 [31,[[503,251],[12689,6344],[8323031,4161515]]],
 [23,[[13,12],[97,48],[599,299],[274723,274722]]],
 [43,[[17,8],[3167,1583],[824179,824178],[4903637,4903636]]]
];
function prime(p){if(p<2n)return false;for(let i=2n;i*i<=p;i++)if(p%i===0n)return false;return true}
function distinctFactors(n){let a=[];for(let p=2n;p*p<=n;p++)if(n%p===0n){a.push(p);while(n%p===0n)n/=p}if(n>1n)a.push(n);return a}
function checkOrder(p,d){
 if(!prime(p)||(p-1n)%d!==0n||pow(2n,d,p)!==1n)throw Error("prime/order");
 for(let a of distinctFactors(d))if(pow(2n,d/a,p)===1n)throw Error("order not exact");
}
const lcm=(a,b)=>a/gcd(a,b)*b;
function reduce(A){let z=[...new Set(A)].filter(x=>x<=B).sort((a,b)=>a<b?-1:a>b?1:0),out=[];for(let v of z)if(!out.some(m=>v%m===0n))out.push(v);return out}
let A=[1n];
for(let [n,fs] of rows){
 let v=1n,ds=[];for(let [p0,d0] of fs){let p=BigInt(p0),d=BigInt(d0);checkOrder(p,d);v*=p;ds.push(d)}
 if(v!==k*(1n<<BigInt(n))+1n)throw Error("factor product");
 A=reduce(A.flatMap(m=>ds.map(d=>lcm(m,d))));
}
if(A.length!==36)throw Error("antichain size");
const p1=2118089n,d1=264761n,N103=k*(1n<<103n)+1n;
checkOrder(p1,d1);
if(N103%p1!==0n||(N103/p1)%p1===0n)throw Error("factor multiplicity");
let N=N103/p1,count=0,sqrtWork=0;
for(let m of A){
 let L=Number(B/m),z=block(pow(2n,m,N),N,L);
 if(z.stage!=="chirp"||z.g!==1n)throw Error("residual hit");
 count+=L;sqrtWork+=z.s;
}
if(count!==1579081641433||sqrtWork!==2289094)throw Error("first bank count");
A=reduce(A.map(m=>lcm(m,d1)));
if(A.length!==17)throw Error("second bank count");
N=k*(1n<<127n)+1n;
const p2=13736837n,d2=13736836n;checkOrder(p2,d2);
let C=[],secondCount=0,secondWork=0;
for(let m of A){
 let L=Number(B/m),z=block(pow(2n,m,N),N,L);
 if(z.stage!=="chirp")throw Error("unexpected denominator hit");
 if(z.g!==1n){if(z.g!==p2)throw Error("unexpected factor");C.push(lcm(m,d2))}
 secondCount+=L;secondWork+=z.s;
}
if(secondCount!==5964171||secondWork!==4439)throw Error("second work");
C=reduce(C);
if(C.length!==1||C[0]!==827070718261587576n||B/C[0]!==1n)throw Error("last period");
if(gcd(pow(2n,C[0],k*(1n<<55n)+1n)-1n,k*(1n<<55n)+1n)!==1n)throw Error("last witness");
console.log("PASS: no common covering period <= 10^18 for k=24737");
```

## Scope and next mathematical step

The exact chirp transform generalizes the peer Hadamard's sublinear arithmetic-progression product sieve in a different direction: an order test is a geometric progression, so q-binomial coefficient recursion plus the triangular-exponent convolution supplies the appropriate evaluator. It advances the global **finite-cover period** obstruction rather than the depth count of one dyadic or ternary sibling. It can be reapplied to wider period banks or other k, and also used to discover isolated residual prime factors as above. No finite cutoff excludes all finite covers; no finite cover exclusion alone proves a prime term exists. In particular the other four candidates remain unresolved and even for 24737 the unrestricted prime-existence claim is open.
