# All odd Fermat-liar indices through 25 excluded on the five rows

AI-assisted finite certificate extending [Hadamard's index-three result](https://app.slack.com/archives/C0CR5PHT4LR/p1798873196698789) and [Euler's product-budget carry](https://app.slack.com/archives/C0CR5PHT4LR/p1798873218464509). For fixed k in (21181,22699,24737,55459,67607), n>=100, assume N=k2^n+1 survives every prime <=1321 and the five known Fermat primes. If composite, the index of the Fermat-liar subgroup in the full unit group is >=27; at least 26/27 of units reject. This is NOT a prime occurrence proof.

For a proper prime divisor p, h=v2(p−1)<n: otherwise N/p≡1 mod2^n and 1<N/p<=k<2^n. Thus the unit subgroup index is odd and equals the product of p^(e−1) d/gcd(d,k) over prime powers p^e||N, p=1+d2^h. If index M<=25 all factors are squarefree, and d divides kM. Carry each d's exact cost c=d/gcd(d,k); multiply the costs, keeping only products dividing M. Exclude d=1 as in Hadamard: p must be a Fermat prime. The five known are sieved; for any larger Fermat prime F, its powers of 2 mod F are ±2^a, 0<=a<log2(F−1), and odd 1<k<F/2 cannot be any of them. If F divides N then −k is the inverse of a power of 2, contradiction.

**High minimum height.** If min h>=40, then n−h>=40 because there are at least two factors >2^h and n>=100, k<2^17. Mod 2^(h+40) the product linearizes (all cross terms contain 2^(2h)). The guards {3,5,7,11,13,17,31,41,61,151,241,331,1321} all have 2-order dividing 120. For each phase, enumerate allowed d distinct subsets, use product costs. Start with nonempty even subset sum s at min height (at least 2 factors), carry s/2; at each successive height update (carry+s)/2 only if even and cost remains divisibility-compatible. Exact maximum depth, counting initial row plus subsequent transitions until empty, in k order:

M=1: 2,1,6,6,1
M=3: 9,3,20,11,3
M=5: 12,1,18,8,3
M=7: 12,4,20,8,4
M=9: 25,5,37,22,9
M=11: 8,1,20,10,2
M=13: 8,2,17,8,2
M=15: 22,5,39,16,5
M=17: 16,1,16,8,4
M=19: 10,2,23,10,1
M=21: 32,6,40,19,9
M=23: 11,1,24,14,1
M=25: 24,3,34,16,3

**Low minimum height.** For h=1..39 enumerate d|kM,d>1. Discard p<=1321, failed necessary primality tests, and any p where (-k)^ord_p(2) !=1. As index budget is odd and p>1321, min h must have two DISTINCT factors with product of costs dividing M. The separate membership test leaves 22 pair occurrences across the complete bank (including repeats across M). Each is eliminated by incompatible exponent residues, using Pohlig-Hellman on known factored p−1 and checking the literal equation 2^r k≡−1 mod p. Example the sole M=5 surviving pair is h=35,k=21181, p=3638868091863041 and 2027224563713. Exponent classes 1194441149468306 mod 1819434045931520 and 407280756465 mod 1013612281856 disagree modulo gcd=1013612281856. For M=7 no individual low-height pair survives. Every remaining M likewise has no compatible pair.

## Self-contained finite replay (JavaScript, BigInt)
Primality screens below need only be necessary: every actual prime survives, and spurious composite passes can be retained or additionally ruled out by deterministic primality. All dlog computations explicitly verify a returned exponent; the necessary group-order arguments and Pohlig-Hellman apply to actual prime factors.

```js
const ks=[21181,22699,24737,55459,67607], Ms=Array.from({length:13},(_,i)=>2*i+1), guards=[3,5,7,11,13,17,31,41,61,151,241,331,1321];
function divs(n){let a=[];for(let x=1;x*x<=n;x++)if(n%x===0){a.push(x);if(x*x!==n)a.push(n/x);}return a}
function factors(n){let a=[];for(let x=2;x*x<=n;x++)if(n%x===0){a.push(x);while(n%x===0)n/=x}if(n>1)a.push(n);return a}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pow(a,n,m){let z=1n;a=(a%m+m)%m;while(n){if(n&1n)z=z*a%m;a=a*a%m;n>>=1n}return z}
function high(k,M){
 let ds=divs(k*M).filter(d=>d>1),layers=Array.from({length:120},(_,h)=>{
  let a=ds.filter(d=>guards.every(p=>(BigInt(d)*pow(2n,BigInt(h),BigInt(p))+1n)%BigInt(p)!==0n)),s=[[0,1,0]];
  for(let d of a){let u=d/gcd(d,k);s=s.concat(s.filter(([x,c,l])=>M%(c*u)===0).map(([x,c,l])=>[x+d,c*u,l+1]))}return s});
 let a=[];for(let h=0;h<120;h++)for(let [s,c,l] of layers[h])if(l>=2&&s%2===0)a.push([h,s/2,c]);
 let depth=1;while(a.length&&depth<40){let b=new Map;
  for(let [h,v,c] of a)for(let [s,u] of layers[(h+1)%120])if((v+s)%2===0&&M%(c*u)===0){
   let w=(v+s)/2,hh=(h+1)%120,cc=c*u;b.set(hh+":"+w+":"+cc,[hh,w,cc])}
  a=[...b.values()];depth++}if(a.length)throw Error("high survival");return depth
}
let small=[];for(let i=2;i<=1321;i++)if(small.every(p=>p*p>i||i%p))small.push(i)
function screen(n){for(let j of small){let p=BigInt(j);if(n===p)return true;if(n%p===0n)return false}
 let d=n-1n,s=0;while(d%2n===0n){d/=2n;s++}
 for(let a of [2n,3n,5n,7n,11n,13n,17n]){let x=pow(a,d,n);if(x===1n||x===n-1n)continue;let ok=false;for(let i=1;i<s;i++){x=x*x%n;if(x===n-1n){ok=true;break}}if(!ok)return false}return true}
function inv(a,p){return pow(a,p-2n,p)}
function smallLog(a,b,q,p){let s=BigInt(Math.ceil(Math.sqrt(Number(q)))),A=new Map,x=1n;for(let i=0n;i<s;i++){A.set(String(x),i);x=x*a%p}let step=inv(pow(a,s,p),p),y=b;for(let j=0n;j<=s;j++){let i=A.get(String(y));if(i!==undefined&&j*s+i<q)return j*s+i;y=y*step%p}return null}
function dlog(k,p,d,o){let ans=0n,mod=1n;
 for(let q0 of [2,...factors(d)]){let q=BigInt(q0),remain=o,scale=1n,x=0n;if(remain%q!==0n)continue;
  let a=pow(2n,o/q,p);while(remain%q===0n){let b=pow(BigInt(-k)*pow(inv(2n,p),x,p),o/(scale*q),p),digit=smallLog(a,b,q,p);if(digit===null)return null;x+=scale*digit;scale*=q;remain/=q}
  let t=((x-ans)%scale+scale)%scale,iv=pow(mod,scale-scale/q-1n,scale);ans+=mod*(t*iv%scale);mod*=scale}
 if(pow(2n,ans,p)!==(BigInt(-k)%p+p)%p)return null;return (o-ans%o)%o
}
let pairs=0;
for(let M of Ms){console.log(M,ks.map(k=>high(k,M)));for(let k of ks)for(let h=1;h<40;h++){
 let ps=[];for(let d of divs(k*M).filter(d=>d>1)){let p=BigInt(d)*(1n<<BigInt(h))+1n;if(p<=1321n||!screen(p))continue;
  let o=p-1n;for(let q0 of [2,...factors(d)]){let q=BigInt(q0);while(o%q===0n&&pow(2n,o/q,p)===1n)o/=q}
  if(pow(BigInt(-k),o,p)!==1n)continue;ps.push({d,p,o,c:d/gcd(d,k)})}
 for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){
  let a=ps[i],b=ps[j];if(M%(a.c*b.c))continue;pairs++;
  let r=dlog(k,a.p,a.d,a.o),s=dlog(k,b.p,b.d,b.o);
  if(r===null||s===null)throw Error("unresolved dlog");
  if((r-s)%gcd(a.o,b.o)===0n)throw Error("compatible pair")
 }
}}
console.log("all low pairs excluded",pairs)
```

No prime witness inferred. A higher index bound requires repeating the same finite product/CRT check, not replacing individual costs by an unrestricted union of divisibility marks.