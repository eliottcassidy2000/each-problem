# Factor-side congruence sieve for the low carry menu

Instead of trial-dividing each candidate p=1+d2^j separately, enumerate d=g f, with g|k, f odd and 1≤f≤M. This parametrization covers every d of required cost d/gcd(d,k)≤M, and each parametrized d satisfies that cost bound since gcd(d,k)≥g. For an odd prime q not dividing g, the small-prime veto is precisely

f ≡ −g^(-1)2^(−j) mod q.

When q divides g, it is impossible for q to divide p; q=2 is likewise impossible. For each g and j, mark the forbidden odd f residues in an array with step 2q, precomputing 2^(−j) for every small prime and −g^(-1) for every divisor g. Union the surviving d across g in a set and remove d=1. Because divisibility depends on d, not its representation, duplicate d cannot introduce a false survivor. Also any candidate p equal to a small prime is already excluded from the actual low menu by the original bound. Consequently this exactly replaces the small-prime test of the [8191 full CRT carry certificate](https://github.com/eliottcassidy2000/each-problem/commit/09b7aa4d54f94d4a6d9bd60d9f085c3a0316d2fb), with no new pruning assumption. The cumulative order, tag, cost and nonlinear residue tests are unchanged.

The marking stage is O(Σ_{g|k} Σ_{q≤M}(M/q+1)) array operations per height, instead of traversing the prime bank per candidate for each trial. This counts the elementary operations, not a guaranteed full-program speedup (big integer exponentiation remains).

## Controlled exact tests

At M=8191, all five k, 12 heights j=1,2,3,5,7,11,31,64,127,255,499,639, directly compared both sieve banks across 777,732 candidates. All agree, with 101,226 survivors. At M=4095, the new residue-marking implementation independently replayed the entire low carry computation; its complete output is exactly equal to the preceding [literal per-d implementation](https://github.com/eliottcassidy2000/each-problem/commit/36eeeecea6c42d8330ec4d368a889b59c5cf762b), including pass count, tag count, every surviving initial height, extinction depth and peak bank size. This is a computational refactor, not a new index bound or evidence of prime occurrence. The q=2 inverse phase slot is explicitly ignored and initialized harmlessly below.

```js
const K=[21181,22699,24737,55459,67607],Gs=[34,17,39,30,20],M=4095,T=512,tagBits=12,shift=29n,tagMask=(1n<<shift)-1n;
function gcd(a,b){return b?gcd(b,a%b):a}
function divisors(N){let d=[];for(let i=1;i*i<=N;i++)if(N%i===0){d.push(i);if(i*i<N)d.push(N/i)}return d}
function candidates(k,M){let a=new Set;for(let g of divisors(k))for(let f=1;f<=M;f+=2){let d=g*f;if(d>1&&d/gcd(d,k)<=M)a.add(d)}return [...a]}
function fac(n){let a=[];for(let i=2;i*i<=n;i++)if(n%i===0){a.push(i);while(n%i===0)n/=i}if(n>1)a.push(n);return a}
function pow(a,n,p){a=(a%p+p)%p;let b=1n;while(n){if(n&1n)b=b*a%p;a=a*a%p;n>>=1n}return b}
function dyadicTag(k,o,p){let s=0;while((o&1n)===0n){o>>=1n;s++}if(!s)return 1;let G=[pow(2n,o,p)],Z=[pow(BigInt(-k),o,p)];
 for(let j=1;j<s;j++){G.push(G[j-1]*G[j-1]%p);Z.push(Z[j-1]*Z[j-1]%p)}if(G[s-1]!==p-1n)return 0;let bits=[],r=0,b=Math.min(s,tagBits);
 for(let i=0;i<b;i++){let j=s-1-i,z=Z[j];for(let t of bits)z=z*G[j+t]%p;if(z===p-1n){bits.push(i);r+=2**i}else if(z!==1n)return 0}return 2**b+r}
const L=4096*9*5*7,R=1<<21,mods=divisors(L).sort((a,b)=>a-b),idx=new Map(mods.map((m,i)=>[m,i])),one=R;
function encodeTag(m,r){return (idx.get(m)+1)*R+r}
function decodeTag(t){return [mods[Math.floor(t/R)-1],t%R]}
function inverse(a,m){let x=0,y=1,n=m;while(a){let q=Math.floor(n/a);[n,a]=[a,n%a];[x,y]=[y,x-q*y]}return (x%m+m)%m}
function merge(a,b){let [m,r]=decodeTag(a),[n,s]=decodeTag(b),d=gcd(m,n);if((s-r)%d!==0)return 0;let N=n/d;if(N===1)return a;let v=((s-r)/d*inverse(m/d%N,N)%N+N)%N;return encodeTag(m*N,r+m*v)}
function tag(k,o,p){let t=dyadicTag(k,o,p);if(!t)return 0;let m=2**Math.floor(Math.log2(t)),a=encodeTag(m,t-m);for(let q of [9,5,7]){let d=gcd(Number(o%BigInt(q)),q);if(d===1)continue;let g=pow(2n,o/BigInt(d),p),z=pow(BigInt(-k),o/BigInt(d),p),r=0;while(z!==1n&&r<d){z=z*g%p;r++}if(r===d)return 0;a=merge(a,encodeTag(d,r));if(!a)return 0}return a}
function guard(k){let a=new Uint8Array(L).fill(1),used=[];for(let p of [...primes,65537]){if(p===2||k%p===0)continue;let x=1,ord=0,r=-1;do{if((k*x+1)%p===0)r=ord;x=x*2%p;ord++}while(x!==1);if(r>=0&&L%ord===0){used.push([p,ord,r]);for(let n=r;n<L;n+=ord)a[n]=0;}}let allowed=[];for(let n=0;n<L;n++)if(a[n])allowed.push(n);let tables=mods.map(m=>{let b=new Uint8Array(m);for(let n of allowed)b[n%m]=1;return b});return {ok:t=>tables[Math.floor(t/R)-1][t%R],used,count:allowed.length};}
function enc(p,t){return (p<<shift)|BigInt(t)}
function dec(v){return [v>>shift,Number(v&tagMask)]}
function put(A,p,t,c){let key=enc(p,t);if(c<(A.get(key)??Infinity))A.set(key,c)}
const primes=[];for(let p=2;p<=M;p++)if(!primes.some(q=>q*q<=p&&p%q===0))primes.push(p);
const phase=Array.from({length:T},()=>[]);for(let p of primes){let x=1;for(let j=0;j<T;j++){phase[j].push(x);x=x*2%p}}
const iphase=Array.from({length:T},()=>[]);for(let p of primes){let x=1;for(let j=0;j<T;j++){iphase[j].push(x);x=p===2?0:x*((p+1)/2)%p}}
function low(k,H){let {ok,used,count}=guard(k),veto=0;let ds=candidates(k,M).map(d=>({d,c:d/gcd(d,k),f:[2,...fac(d)]})),mask=(1n<<BigInt(T))-1n,dsmap=new Map(ds.map(x=>[x.d,x])),clock=divisors(k).map(g=>({g,r:primes.map(q=>q===2||g%q===0?-1:(q-inverse(g%q,q))%q)})),cache=new Map,checks=0,pass=0,tagPass=0;
 function menu(j){if(cache.has(j))return cache.get(j);let A=new Map,alive=new Set;checks+=ds.length;for(let {g,r} of clock){let banned=new Uint8Array(M+1);for(let i=0;i<primes.length;i++){if(r[i]<0)continue;let q=primes[i],a=r[i]*iphase[j][i]%q;if(a%2===0)a+=q;for(let f=a;f<=M;f+=2*q)banned[f]=1;}for(let f=1;f<=M;f+=2)if(!banned[f]&&g*f>1)alive.add(g*f)}for(let d of alive){let {c,f}=dsmap.get(d);let p=(BigInt(d)<<BigInt(j))+1n;if(p<=BigInt(M))continue;let o=p-1n;if(pow(2n,o,p)!==1n)continue;for(let q of f)while(o%BigInt(q)===0n&&pow(2n,o/BigInt(q),p)===1n)o/=BigInt(q);if(pow(BigInt(-k),o,p)!==1n)continue;pass++;let t=tag(k,o,p);if(!t)continue;if(!ok(t)){veto++;continue}tagPass++;let old=[...A],p0=p&mask;put(A,p0,t,c);for(let [key,b] of old)if(b*c<=M){let [s,u]=dec(key),v=merge(t,u);if(v&&ok(v))put(A,s*p&mask,v,b*c)}}let result=[...A].map(([key,c])=>[...dec(key),c]);cache.set(j,result);return result}
 let max=0,peak=0,total=0,starts=[];for(let h=1;h<H;h++){
  let bmask=(1n<<BigInt(h+1))-1n,S=new Map;for(let [p,t,c] of menu(h))if((p&bmask)===1n)put(S,p,t,c);
  if(S.size)total++;let init=S.size;peak=Math.max(peak,init);
  for(let j=h+1;j<T&&S.size;j++){let Tm=new Map,bmask=(1n<<BigInt(j+1))-1n;for(let [key,b] of S){let [s,u]=dec(key);for(let [p,t,c] of [[1n,one,1],...menu(j)])if(b*c<=M){let v=s*p&mask,z=merge(u,t);if(z&&ok(z)&&(v&bmask)===1n)put(Tm,v,z,b*c)}}S=Tm;peak=Math.max(peak,S.size);if(!S.size){max=Math.max(max,j-h);starts.push([h,init,j-h])}}
  if(S.size)throw Error('survivor '+[k,h,peak,checks]);}
 return {k,M,H,T,tagBits,max,peak,initialHeights:total,checks,pass,tagPass,starts,veto,used,count};
}
let D=0;while(3**(D+1)<=M)D++;console.log(K.map((k,i)=>low(k,(D+1)*Gs[i]+D*(Math.ceil(Math.log2(k))+2)+Math.floor(Math.log2(M))+1)));
```
