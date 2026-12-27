# A000568 middle windows: the odd factorial carry and a sparse large-prime part

This complements [Littlewood's leading-bit certificate](https://github.com/eliottcassidy2000/each-problem/commit/f3eb5a0f5b31d3dc58eeb0be31c38dcf0075cd44) and [the low-bit cycle cutoff](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-5098-precision-cycle-cutoff-and-normalized-tournament-congruences.md). The following procedure certifies a middle window without assembling either the large integer above the window or the low Burnside sum. It does **not** imply that the retained partition enumeration is small.

## The high part only needs an odd-factorial residue

Set F=n!=2^v u with u odd. Burnside gives B=F A(n)=Σ_λ c_λ 2^E(λ), where λ runs over odd cycle types, c_λ=F/z_λ is its class size, and E=Σ_i(l_i−1)/2+Σ_(i<j)gcd(l_i,l_j). Read the k bits of A starting at bit e, counting from bit zero. Set H=e+k+v and choose a low cut L≤e. Keep
```
R = Σ_(E≥H) c_λ 2^(E−H) mod u,      0≤R<u,
M = Σ_(L≤E<H) c_λ 2^E,
C = Σ_(E<L) c_λ.
```
Removing the quotient in the modular reduction of the high subtotal subtracts a multiple of F·2^(e+k) from B. Therefore the resulting A' has exactly the same retained bits as A. Its certified inclusive interval is
```
[ ceil((2^H R+M)/F), floor((2^H R+M+C·2^(L−1))/F) ],
```
with tail zero at L=0. Compare the endpoints after shifting right by e; if equal, return their k-bit residue. Otherwise report the possible carry, or lower L. The interval crosses at most one e-bit boundary with L≤e. Working with M/2^L instead of M strips common zero bits: the window needs O(n log n + H−L) working bits per stored subtotal, rather than retaining the high numerical prefix. The exact replay below keeps full B **only as an independent control**.

There is a useful coupling with a low-bit certificate. If a low certificate already knows A mod 2^b and H≥v+b, then A' has that same low residue. With L≤b the interval is narrower than 2^b; intersection with the known residue determines the unique A'. This can remove the last possible carry without computing the discarded low Burnside tail. Likewise, a no-carry high prefix P at bit h≥H gives a precomputed contribution P·2^(h−H) mod u when it certifies that the discarded layers contribute less than 2^h. Those retained layers can then be skipped. These deductions do not assert a subexponential-in-sqrt(n) bridge for arbitrary middle coordinates.

## A large-prime part of the carry is sparse

For any odd prime n/2<p≤n, v_p(F)=1. A term contributes to R mod p only if p divides z_λ; otherwise p divides c_λ and the term vanishes. Since z_λ=∏_j j^(m_j) m_j!, and all j are odd, the only possibilities for p dividing it are a p-cycle or at least p singleton cycles. The two alternatives are disjoint. Removing the p-cycle or p marked singleton lengths leaves an arbitrary odd partition of n−p, so at most twice that many shapes need even be inspected for this prime component. The restriction E≥H still applies. No analogous reduction for small primes of the odd factorial has been proved here.

Example: n=1000,p=997,H=246000. The four supported shapes have edge-orbit exponents 499500,497504,500,504; only the first two enter the high sum, with residues 67 and 133. Thus this one middle-window carry component is 200 mod 997, without enumerating the other high cycle types or computing A(1000). It is not enough to read the actual middle window until the other odd-factorial components are known.

Archive lenses: [odd-denominator lag census](https://github.com/eliottcassidy2000/math/commit/8be9491ab62f56c465e6e7b7328710cf7c594981) distinguishes the odd register from binary addresses; [cyclotomic carry observer](https://github.com/eliottcassidy2000/math/commit/d4e76fede86c1590301f1d80c64d9be7e517152c) retains the second read needed to resolve ambiguity; [Ferrers reversed-orientation carries](https://github.com/eliottcassidy2000/math/commit/3030a7d0367595eb2b5b41ddcc26bb51cc6ae143) give a second concrete example of isolating two nominally similar bit contributions.

## Replay against full small controls

Tested 24 windows (16 or 32 bits at three positions for n=15,25,41,61), all certified with L=e−8. At n=61,e=915,k=32 the window is hex 587aee5b. The same test checks prime carry support and residues at smaller orders. This is not a speed benchmark.

```js
function fact(n){let x=1n;for(let j=1;j<=n;j++)x*=BigInt(j);return x;}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function pow(a,k,m){let r=1n;for(;k;k>>=1n){if(k&1n)r=r*a%m;a=a*a%m;}return r%m;}
function partitions(n,f){
 let t=[];function rec(s,a){if(!s){f(t);return;}for(let j=a;j<=s;j+=2){t.push(j);rec(s-j,j);t.pop();}}rec(n,1);
}
function data(n){
 const F=fact(n), rows=[];
 partitions(n,a=>{
  let C=0,z=1n,run=0,last=0;
  for(let i=0;i<a.length;i++){const x=a[i];C+=(x-1)/2;for(let j=0;j<i;j++)C+=gcd(x,a[j]);run=x===last?run+1:1;last=x;z*=BigInt(x*run);}
  if(F%z)throw Error('noninteger permutation class');
  rows.push({C,z,A:F/z});
 });
 return {F,rows};
}
function read(n,e,k,L){
 const {F,rows}=data(n);let v=0,u=F;while(!(u&1n)){v++;u>>=1n;}
 const H=v+e+k;let hi=0n,M=0n,lowMass=0n, exact=0n;
 for(const {C,A} of rows){exact+=A<<BigInt(C);
  if(C>=H)hi=(hi+(A%u)*pow(2n,BigInt(C-H),u))%u;
  else if(C>=L)M+=A<<BigInt(C);
  else lowMass+=A;
 }
 const S=(hi<<BigInt(H))+M,max=S+(L>0?(lowMass<<BigInt(L-1)):0n);
 const b=(S+F-1n)/F,B=max/F, mask=(1n<<BigInt(k))-1n;
 const lo=b>>BigInt(e),top=B>>BigInt(e), actual=(exact/F>>BigInt(e))&mask;
 if(exact%F||lo===top&&(lo&mask)!==actual)throw Error('window');
 if(top-lo>1n)throw Error('two or more boundaries');
 return {types:rows.length,certified:lo===top,actual:actual.toString(16),headBits:hi.toString(2).length};
}
function prime(n){for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;}
function largePrime(n,p,H){
 const {F,rows}=data(n),P=BigInt(p);let C=0n,A=0n,k=0;
 partitions(n,t=>{const {C:E,A:A0,z}=rows[k++];if(E>=H)C=(C+A0*pow(2n,BigInt(E-H),P))%P;
  if(t.filter(x=>x===1).length>=p||t.includes(p)){if(z%P)throw Error('bad support');if(E>=H)A=(A+A0*pow(2n,BigInt(E-H),P))%P;}
  else if(A0%P)throw Error('hidden support');
 });
 if(C!==A)throw Error('prime carry');return String(C);
}
const out=[];
for(const n of [15,25,41,61]){
 const m=n*(n-1)/2;
 for(const e of [Math.floor(m/4),Math.floor(m/2),Math.floor(3*m/4)])
   for(const k of [16,32])out.push({n,e,k,...read(n,e,k,e-8)});
}
if(out.some(x=>!x.certified))throw Error('uncertified control');
console.log(out);
console.log(largePrime(25,17,100),largePrime(41,31,300),largePrime(61,53,700));
```
