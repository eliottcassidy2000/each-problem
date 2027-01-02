# Fermat-liar index through 2047, common dyadic exponent tags

This combines the [all-budget high-height / through-1023 theorem](https://github.com/eliottcassidy2000/each-problem/commit/e90caa4737cf699c64f12a59a038ed50d34069a0) with [Cauchy's common-exponent tag idea](https://github.com/eliottcassidy2000/each-problem/commit/fd2a6e4d7944a3c14c1c6d93d82f806e1c3dde8c). The latter tested bounded prime pairs; here a 12-bit common dyadic tag is retained through the FULL nonlinear product carry and the larger budget is excluded. No prime occurrence is implied.

**Theorem.** For k in 21181,22699,24737,55459,67607, n>=790, N=k*2^n+1 coprime to all primes <=2047 and 65537, if N is composite its Fermat-liar subgroup has index >=2049. Thus at least 2048/2049 (>99.95%) of units reject a Fermat test.

The reduction to squarefree candidate factors p=1+d*2^j, odd d>1, exact local cost f=d/gcd(d,k), and total cost <=M follows from the cited proof. Its independently replayed zero-cost erosion is G=(34,17,39,30,20); for M=2047 the same all-budget high theorem gives cutoffs (351,232,386,329,265). Since N>2^(2h) and N<2^(n+17), n>=790 ensures n-h>386. Thus only smaller minimum heights need be examined.

## Exact common exponent tag

For a prospective factor p passing the necessary order-membership tests, let ord_p(2)=2^s*u, u odd (for false-positive composite candidates stripping powers still computes the order when the base-2 check passed). Every actual factor must satisfy (-k)2^n=1 mod p. Raise to u and put g=2^u, z=(-k)^u; then z*g^n=1. Let G_j=g^(2^j), Z_j=z^(2^j), computed once by successive squarings for j=0,...,s-1. For an actual prime with s>0, G_(s-1)=-1. For i=0,...,min(s,12)-1, assume the lower bits of n have already been determined as r. Then
(z*g^r)^(2^(s-1-i)) = Z_(s-1-i) * product_(j<i, r_j=1) G_(s-1-i+j).
If this is +1, the next bit is zero; if -1 it is one. Any other value is impossible for an actual dividing prime. This gives a necessary n tag mod 2^b without a large discrete-log computation. Only the tag, not the entire order, is retained. Independently checked on 1,968 actual prime/candidate pairs p<5000 against full literal discrete logs.

Represent a residue r mod 2^b by integer t=2^b+r. Two tags merge iff their lower min(b1,b2) bits agree; if so the more specific tag is retained. This is exact because powers of two are nested. When both product residue and common tag are equal, a lesser accumulated cost dominates a larger one. We deliberately do not prune between distinct tags based on cost alone. A nonempty initial subset is preserved separately, including a possible residue equal to 1.

## Complete low-height replay

The usual small-prime sieve, base-2 Fermat/order condition and (-k)^ord=1 are necessary-only filters. At each height merge the new factor tag into the common tag, multiply the exact product modulo 2^512, and require 1 modulo the next power of two. This certificate never claims primality for a retained p and needs no extra named sieve. Since every allowed n>=790, the entire modulus range is legitimate.

| k | high cutoff H | nonempty low starts | max further levels | peak marked states | candidate checks |
|---:|---:|---:|---:|---:|---:|
| 21181 | 351 | 8 | 11 | 72 | 1419250 |
| 22699 | 232 | 5 | 9 | 29 | 472857 |
| 24737 | 386 | 7 | 9 | 151 | 1548855 |
| 55459 | 329 | 7 | 11 | 98 | 1320856 |
| 67607 | 265 | 6 | 4 | 14 | 540408 |

5,302,226 candidate checks, 33 nonempty marked low starts, all die within 11 more levels. Peak 151 product/tag states. Compared with the smaller through-1023 untagged bank (320 nonempty starts), this larger budget becomes tractable after common exponent tagging; they are different budgets, not a controlled same-budget timing claim. The proof does not require an entire untagged through-2047 replay.

```js
const result=(()=>{
const K=[21181,22699,24737,55459,67607],Gs=[34,17,39,30,20],M=2047,T=512,tagBits=12,shift=13n,tagMask=(1n<<shift)-1n;
function gcd(a,b){return b?gcd(b,a%b):a}
function divisors(N){let d=[];for(let i=1;i*i<=N;i++)if(N%i===0){d.push(i);if(i*i<N)d.push(N/i)}return d}
function candidates(k,M){let a=new Set;for(let g of divisors(k))for(let f=1;f<=M;f+=2){let d=g*f;if(d>1&&d/gcd(d,k)<=M)a.add(d)}return [...a]}
function fac(n){let a=[];for(let i=2;i*i<=n;i++)if(n%i===0){a.push(i);while(n%i===0)n/=i}if(n>1)a.push(n);return a}
function pow(a,n,p){a=(a%p+p)%p;let b=1n;while(n){if(n&1n)b=b*a%p;a=a*a%p;n>>=1n}return b}
function tag(k,o,p){let s=0;while((o&1n)===0n){o>>=1n;s++}if(!s)return 1;let G=[pow(2n,o,p)],Z=[pow(BigInt(-k),o,p)];
 for(let j=1;j<s;j++){G.push(G[j-1]*G[j-1]%p);Z.push(Z[j-1]*Z[j-1]%p)}if(G[s-1]!==p-1n)return 0;let bits=[],r=0,b=Math.min(s,tagBits);
 for(let i=0;i<b;i++){let j=s-1-i,z=Z[j];for(let t of bits)z=z*G[j+t]%p;if(z===p-1n){bits.push(i);r+=2**i}else if(z!==1n)return 0}return 2**b+r}
function merge(a,b){let m=2**Math.floor(Math.log2(Math.min(a,b)));return ((a^b)&(m-1))===0?Math.max(a,b):0}
function enc(p,t){return (p<<shift)|BigInt(t)}
function dec(v){return [v>>shift,Number(v&tagMask)]}
function put(A,p,t,c){let key=enc(p,t);if(c<(A.get(key)??Infinity))A.set(key,c)}
const primes=[];for(let p=2;p<=M;p++)if(!primes.some(q=>q*q<=p&&p%q===0))primes.push(p);
const phase=Array.from({length:T},()=>[]);for(let p of primes){let x=1;for(let j=0;j<T;j++){phase[j].push(x);x=x*2%p}}
function low(k,H){let ds=candidates(k,M).map(d=>({d,c:d/gcd(d,k),f:[2,...fac(d)]})),mask=(1n<<BigInt(T))-1n,cache=new Map,checks=0,pass=0,tagPass=0;
 function menu(j){if(cache.has(j))return cache.get(j);let A=new Map;for(let {d,c,f} of ds){checks++;if(primes.some((q,i)=>(d*phase[j][i]+1)%q===0))continue;let p=(BigInt(d)<<BigInt(j))+1n;if(p<=BigInt(M))continue;let o=p-1n;if(pow(2n,o,p)!==1n)continue;for(let q of f)while(o%BigInt(q)===0n&&pow(2n,o/BigInt(q),p)===1n)o/=BigInt(q);if(pow(BigInt(-k),o,p)!==1n)continue;pass++;let t=tag(k,o,p);if(!t)continue;tagPass++;let old=[...A],p0=p&mask;put(A,p0,t,c);for(let [key,b] of old)if(b*c<=M){let [s,u]=dec(key),v=merge(t,u);if(v)put(A,s*p&mask,v,b*c)}}let result=[...A].map(([key,c])=>[...dec(key),c]);cache.set(j,result);return result}
 let max=0,peak=0,total=0,starts=[];for(let h=1;h<H;h++){
  let bmask=(1n<<BigInt(h+1))-1n,S=new Map;for(let [p,t,c] of menu(h))if((p&bmask)===1n)put(S,p,t,c);
  if(S.size)total++;let init=S.size;peak=Math.max(peak,init);
  for(let j=h+1;j<T&&S.size;j++){let Tm=new Map,bmask=(1n<<BigInt(j+1))-1n;for(let [key,b] of S){let [s,u]=dec(key);for(let [p,t,c] of [[1n,1,1],...menu(j)])if(b*c<=M){let v=s*p&mask,z=merge(u,t);if(z&&(v&bmask)===1n)put(Tm,v,z,b*c)}}S=Tm;peak=Math.max(peak,S.size);if(!S.size){max=Math.max(max,j-h);starts.push([h,init,j-h])}}
  if(S.size)throw Error('survivor '+[k,h,peak,checks]);}
 return {k,M,H,T,tagBits,max,peak,initialHeights:total,checks,pass,tagPass,starts};
}
let D=0;while(3**(D+1)<=M)D++;return K.map((k,i)=>low(k,(D+1)*Gs[i]+D*(Math.ceil(Math.log2(k))+2)+Math.floor(Math.log2(M))+1));
})();
console.log(result);
```

The exact block was executed to completion. All modular quantities are BigInt; sieve phase products fit in the exact small integer range, and the finite tag code is bounded by 8191. The high erosion does not need to be recomputed for the new M; the previous exact all-carry proof is used unchanged. This is a certified rejection-rate improvement for the five surviving rows, not a proof that a prime term must occur.
