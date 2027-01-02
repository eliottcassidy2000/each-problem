# Index at least 103: Fermat rejection for all five surviving coefficients

AI-assisted exact finite-state extension of the shared Korselt carry certificate. This excludes small Fermat-liar indices, not prime occurrence. Unlike the high-height Proth test, this concerns the ordinary Fermat test on every composite candidate surviving a simple initial sieve.

**Theorem.** For k in {21181,22699,24737,55459,67607}, n>=220, let N=k 2^n+1 be composite and coprime to every prime <=101 and all five known Fermat primes. The set H={a in (Z/N)^*: a^(N-1)=1} has index at least 103, so a uniformly chosen unit rejects with probability at least 102/103 (>99.029%). No independence model or GRH. This is a test conditional on compositeness, not a claim a term is prime. It does not certify an actual prime by repeated Fermat passes.

**Reduction.** For p^e||N, the odd-prime-power group is cyclic, so the liar index equals product p^(e-1)(p-1)/gcd(p-1,N-1). There cannot be a proper prime factor with v2(p-1)>=n: then p=1 mod 2^n and N/p=1 mod 2^n, but 1<N/p<=k<2^n. Thus each ratio as well as the p-power factor is odd, and the whole index I is odd. If I=m<=101, no prime repeats because p>101. For each p=1+d 2^j, its marked odd contribution is q=d/gcd(d,k); q|m, d|km, and the product of q across all factors equals m. We keep product divisibility rather than requiring equality in a truncated prefix, a valid necessary condition.

The d=1 branch is impossible: prime 1+2^j is Fermat, and the five known Fermat primes have been sieved. A later Fermat prime F has F>2k, and its 2-powers modulo F are +/-2^a, 0<=a<j (ord_F(2)=2j). The odd integer k strictly between 1 and F/2 cannot be such a residue. Hence d>1.

Let h be minimum factor height. Since N has at least two factors, 2^(2h)<N<2^(n+17). This with n>=220 implies n>=h+100 (if h<=120 immediate; if h>120 use n-h>h-17). Consider only heights h through h+99, and require partial product congruent to 1 mod 2^(j+1) at each processed height j; any later factors are 1 modulo that power. The initial subset at h is nonempty. For h>=100, all quadratic product terms vanish modulo 2^(h+100), so only sum of selected d 2^j matters. Initial carry is half the nonempty even sum of d; subsequent carry c->(c+s)/2 whenever c+s even. Every subset has separate q-product cost, allowed only if accumulated product divides m. All large p are greater than guards {3,5,7,11,13,17,31,41,61,151,241,331,1321}, all verified prime with 2^120=1 mod p. Thus allowed subsets repeat in height modulo 120.

For h=1,...,99 do NOT use linearization: enumerate the same marked subsets with actual BigInt prime-candidate products, keeping product modulo 2^(h+100), updating the exact necessary congruences. Reject p<=101 or p divisible by a guard other than itself; no need to assert the remaining candidates are prime. Nonempty initial subset and all prefix costs remain marked. This exact low-height automaton is independent of order-finding and includes all multiple carry terms.

**Exact replay.** All 51 odd m in [1,101], all five k, all 120 large-height phases (30,600 rows) and all 99 literal smaller heights (25,245 rows) have no surviving state through the 100-position scan. Thus no possible index <=101, proving the theorem. All arithmetic in the low branch is exact BigInt, and the large branch uses only integers well within the safe JS range (d<=6,828,307; subset sums bounded by divisor sum, guard modular multiplications <2^22). The sieves are necessary conditions, never assertions that the candidate factors are prime. The following literal JS core reproduces the two zero-failure tables; in a normal JS host replace text by console.log.

```javascript

const ks=[21181,22699,24737,55459,67607];const gcd=(a,b)=>b?gcd(b,a%b):a;function divisors(n){let a=[];for(let i=1;i*i<=n;i++)if(n%i===0){a.push(i);if(i*i!==n)a.push(n/i)}return a.sort((a,b)=>a-b)}
const guards=[3,5,7,11,13,17,31,41,61,151,241,331,1321];
function pow2(j,p){let r=1,b=2;for(;j;j=Math.floor(j/2),b=b*b%p)if(j%2)r=r*b%p;return r}
function bank(k,m,period=120){return Array.from({length:period},(_,j)=>{let arr=divisors(k*m).filter(d=>d>1&&guards.every(p=>(d%p*pow2(j,p)+1)%p!==0)).map(d=>[d,d/gcd(d,k)]);let out=[[0,1]];for(let [d,q] of arr){let extra=[];for(let [s,c] of out)if(m%(c*q)===0)extra.push([s+d,c*q]);out.push(...extra)}return out})}
function test(k,m,W){let b=bank(k,m),surv=0,initial=0,max=0,hs=[];for(let h=0;h<120;h++){let states=new Set(b[h].filter(([s,q])=>s&&s%2===0).map(([s,q])=>`${s/2},${q}`));if(states.size)initial++;for(let j=1;j<W&&states.size;j++){let next=new Set;for(let state of states){let [c,q]=state.split(",").map(Number);for(let [s,p] of b[(h+j)%120])if(m%(p*q)===0&&(c+s)%2===0)next.add(`${(c+s)/2},${p*q}`)}states=next;}if(states.size){surv++;max=Math.max(max,states.size);hs.push(h)}}return {initial,surv,max,hs}}


function exactBank(k,m,j){let v=1n<<BigInt(j);let arr=divisors(k*m).filter(d=>d>1).map(d=>[BigInt(d)*v+1n,d/gcd(d,k)]).filter(([p,q])=>guards.every(g=>p===BigInt(g)||p%BigInt(g)!==0n)&&p>101n);let out=[[1n,1]];for(let [p,q] of arr){let more=[];for(let [a,c] of out)if(m%(c*q)===0)more.push([a*p,c*q]);out.push(...more)}return out}
function exactSmall(k,m,W=80){let b=Array.from({length:2*W},(_,j)=>j?exactBank(k,m,j):[]),hs=[];for(let h=1;h<W;h++){let mod=1n<<BigInt(h+W);let ss=b[h].filter(([p,q])=>p>1n&&p%(1n<<BigInt(h+1))===1n).map(([p,q])=>[p%mod,q]);for(let j=h+1;j<h+W&&ss.length;j++){let next=new Map,mask=(1n<<BigInt(j+1))-1n;for(let [p,q] of ss)for(let [a,c] of b[j])if(m%(q*c)===0){let z=(p*a)%mod;if((z&mask)===1n)next.set(z+","+q*c,[z,q*c])}ss=[...next.values()]}if(ss.length)hs.push([h,ss.length]);}return hs}

let highFailures=[],lowFailures=[];
for(let m=1;m<=101;m+=2) for(let k of ks){
  let a=test(k,m,100);if(a.surv)highFailures.push([m,k,a.surv]);
  let b=exactSmall(k,m,100);if(b.length)lowFailures.push([m,k,b]);
}
text({highFailures,lowFailures});
```

Note p=1+d2^j is retained when equal to a guard in the small branch: the guard cannot remove an actual prime. The condition N coprime to the five Fermat primes excludes d=1 including F4=65537, which is smaller than the last multiplier. This is stronger than an index-3-only result and does not require the corrected Cassini ladder. Actual prime witnesses for the five k remain missing.