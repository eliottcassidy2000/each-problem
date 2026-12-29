# Common depth five: every unit source class is universally two-step Collatz-reachable

Extend the exact [mixed prime-power criterion](https://github.com/eliottcassidy2000/each-problem/commit/9c840c756a0f4deee03df37a0c39ff58f1ec1c8c) and [safe graph conductor Fourier theorem](https://github.com/eliottcassidy2000/each-problem/commit/15e748e4eb4a6d695e2cfb5223b551d3709c0f3f).

**Theorem.** Suppose q≥5 prime, 2 generates the units modulo q^f, e≥1, and h=min(v3(q−1),e+1)=5. Then every positive odd 3-unit target has a positive odd two-step ordinary accelerated Collatz ancestor in the class a mod 3^e q^f iff q∤(3a+1). If the ancestor must itself be a 3-unit, impose 3∤a as before. **There are no exceptional primes, nor exceptional adjusted coset classes, at common depth five.** This is a complete all-prime classification at that depth, not a statement about higher h or the convergence of any class.

## Analytic cutoff

Put D=486,E=162. The exact safe Fourier bound gives q−5>D C_5 sqrt(q) as a sufficient condition; here
```
C_5=4sqrt(3)+4/3+4sqrt(3)/27+4/81+1/(81sqrt(3))<8.575.
```
The strict rational bounds sqrt(3)<1.732051 and 1/sqrt(3)<0.577351 suffice for the inequality. If q>17,373,000, then q−D C_5 sqrt(q)>5, since (D·8.575)^2<17,367,640, and q−sqrt(q·17,367,640)≥(q−17,367,640)/2. Thus every adjusted coset class works beyond the stated cutoff.

## Fast exact census of all remaining prime banks

The previous criterion lets a meeting w∈F_q\{0,1} populate one cell of the D×E coset matrix R. For each target coset i, define the E-bit word
```
V_i = OR_(k=0..E−1) rotate_E( R_row[i+L(k)], k).
```
Then bit j is set iff the exact condition has a safe meeting for that i,j. Universal classes are exactly the intersection of all D row words. Once every row is full, scanning further w cannot invalidate any meeting, so a positive certificate can stop early. If not full, scan every w through q−1 and take the literal intersection; no partial unfilled bank is used to declare failure.

A second acceleration uses additivity of the discrete coset log: if w=pv, log2(w) mod D = log2(p)+log2(v) mod D. Compute the power-coset log only at prime w using a D-element root table, and derive composite logs by factoring off the least prime. This preserves every literal R cell and eliminates repeated modular exponentiation at composite inputs. Bitset rows are BigInts, not floating masks. All modular products at the bound are below 2^53, so the integer JS operations are exact.

**Exact census:** 2,046 primes with D|q−1 and primitive root2 up to 17,373,000; largest 17,368,669. Every one of their 486×162 requested marks was certified covered, using in aggregate 16,848,898 scanned w values. The largest scan was 16,383. There were zero exceptions. This and the analytic fence close h=5. Prime-power lifting and extra precision beyond the common digit depth use the same exact CRT proof; the divisible-by-q target is already separately covered when A is a unit.

## Reproducible replay
```js
const H=5,D=486,E=162,lim=17373000;
function sieve(n){let a=new Uint8Array(n+1);a.fill(1,2);for(let i=2;i*i<=n;i++)if(a[i])for(let j=i*i;j<=n;j+=i)a[j]=0;return a}
function pow(a,k,p){let r=1;for(;k;k=Math.floor(k/2),a=a*a%p)if(k%2)r=r*a%p;return r}
const primes=sieve(lim),small=[];for(let i=2;i*i<=lim;i++)if(primes[i])small.push(i);
const spf=new Uint32Array(200001);for(let i=2;i<spf.length;i++)if(!spf[i])for(let j=i;j<spf.length;j+=i)if(!spf[j])spf[j]=i;
function least(w){if(w<spf.length)return spf[w];for(let p of small){if(p*p>w)break;if(w%p===0)return p}return w}
function primitive(q){let m=q-1,z=m;for(let p of small){if(p*p>z)break;if(z%p===0){if(pow(2,m/p,q)===1)return false;while(z%p===0)z/=p}}return z===1||pow(2,m/z,q)!==1}
let mod=3**(H+1),ps=[1];for(let j=1;j<D;j++)ps[j]=ps[j-1]*2%mod;let logs=new Map(ps.map((x,i)=>[x,i])),L=[];for(let k=0;k<E;k++)L.push(logs.get((1+3*(ps[(D-k)%D]%3**H))%mod));
const MASK=(1n<<BigInt(E))-1n,sh=Array.from({length:E},(_,k)=>BigInt(k)),rsh=sh.map(k=>BigInt(E)-k),bits=sh.map(k=>1n<<k);
function inspect(rows,full){let inter=MASK;
 for(let i=0;i<D;i++){
  let v=0n;for(let k=0;k<E&&v!==MASK;k++){let row=rows[(i+L[k])%D];v|=((row<<sh[k])|(row>>rsh[k]))&MASK}
  if(!full&&v!==MASK)return false;
  inter&=v;if(full&&inter===0n)break;
 }return full?inter:true}
let cnt=0,exc=[],scans=0,maxScan=0,largest=0;
for(let q=D+1;q<=lim;q+=D){
 if(!primes[q]||!primitive(q))continue;cnt++;largest=q;
 let m=q-1,gD=pow(2,m/D,q),ld=new Map(),xx=1;
 for(let i=0;i<D;i++){ld.set(xx,i);xx=xx*gD%q}
 let rows=Array(D).fill(0n),cls=[-1,0],w=1,done=false,checkAt=Math.min(q-1,512);
 while(w<q-1&&!done){
  let end=checkAt;while(w<end){
   w++;let p=least(w);
   let log=p===w?ld.get(pow(w,m/D,q)):(cls[p]+cls[w/p])%D;
   cls.push(log);rows[log]|=bits[cls[w-1]%E];
  }
  if(w===q-1){
   let passMask=inspect(rows,true);
   if(passMask!==MASK){let missing=[];for(let j=0;j<E;j++)if(!(passMask&bits[j]))missing.push(j);exc.push({q,missing})}
   done=true;
  }else if(inspect(rows,false))done=true;
  else checkAt=Math.min(q-1,checkAt*2);
 }
 scans+=w-1;maxScan=Math.max(maxScan,w-1);
}
console.log({cnt,largest,scans,maxScan,exc});
// {cnt:2046, largest:17368669, scans:16848898, maxScan:16383, exc:[]}
```

Hence at common depth five the two-step progression equivalence has no character-class defects other than the unavoidable q-unit condition. The exact Fourier fence plus bitset rotation is a reusable algorithm at higher h, although the current integer arithmetic and memory configuration should not be extrapolated to moduli above its exact arithmetic range. No finiteness assertion on the total exceptional primes across all h is made.
