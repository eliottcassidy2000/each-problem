# Fermat-liar index at least 303 on all five remaining Sierpiński rows

AI-assisted exact extension and independent execution of the [through-101 polynomial-product bank](https://github.com/eliottcassidy2000/each-problem/commit/37fb34bea8f55ad18a6528cadbb8e077465adc9f). Distinct from the quarter-height fence, the newer all-budget high-minimum theorem, and the [through-159 replay](https://github.com/eliottcassidy2000/each-problem/commit/8c6036ebcfed028e814db02f3472a19c4319564a).

**Theorem.** For k in {21181,22699,24737,55459,67607}, n>=320, suppose N=k*2^n+1 is composite and coprime to all primes <=301 and the five known Fermat primes. Its ordinary Fermat-liar subgroup of units has index >=303. Thus at least 302/303 (>99.6699%) of uniformly selected units reject. No extra named sieve, primality acceptance claim, missing prime witness, or assumptions about independent prescribed bases.

The group index is I=prod_(p^e||N) p^(e-1)(p-1)/gcd(p-1,N-1), since the odd-prime-power unit group is cyclic and p does not divide N-1. For proper prime factors p we have v2(p-1)<n: otherwise the nontrivial cofactor is 1 mod 2^n and <=k<2^n. Thus I is odd. If I=m<=301, repeated factors are impossible (p>301), and writing p=1+d2^j gives q=d/gcd(d,k) dividing m, d|mk, and the product of all costs q equals m. The d=1 lane is eliminated by the known Fermat-prime sieve: any further Fermat prime F>2k has 2-power residues +/-2^b with 0<=b<log2(F-1), whereas odd 1<k<F/2 is neither a power of two nor the negative of one modulo F.

Let h=min j. Two factors give 2^(2h)<N<2^(n+17), so n>=320 implies n-h>=150. Only process heights h,...,h+149; each exact prefix product must be 1 mod 2^(j+1) after processing height j, since the unprocessed factors have larger height. Retain a separate cumulative cost dividing m. If h>=150, all quadratic and higher terms vanish mod 2^(h+150); the exact necessary product rule linearizes into the same 120-phase sum/carry automaton as the source, with 150 instead of 100 positions. The guard primes all have orders dividing 120 and are strictly below these high candidates. In low h=1,...,149, use the literal product of candidate factors modulo 2^(h+150), not linearized carries. Small primes <=301 and products divisible by a guard other than the candidate itself are removed; no claim that the survivor p is prime is used. Every real minimum factorization would supply a nonempty starting subset and a legal path in these relaxed finite banks.

**Replay result:** all 151 odd budgets m=1,...,301, all five k, all 120 high phases, and all 149 low initial heights have zero survivors. 90,600 high phase rows and 112,495 literal low-height product rows. This independently rechecks the earlier 101-range and strengthens the finite uniform bound. A higher count of tested indices does not assert an actual prime occurrence.

```javascript

const ks=[21181,22699,24737,55459,67607];const gcd=(a,b)=>b?gcd(b,a%b):a;function divisors(n){let a=[];for(let i=1;i*i<=n;i++)if(n%i===0){a.push(i);if(i*i!==n)a.push(n/i)}return a.sort((a,b)=>a-b)}
const guards=[3,5,7,11,13,17,31,41,61,151,241,331,1321];
function pow2(j,p){let r=1,b=2;for(;j;j=Math.floor(j/2),b=b*b%p)if(j%2)r=r*b%p;return r}
function bank(k,m,period=120){return Array.from({length:period},(_,j)=>{let arr=divisors(k*m).filter(d=>d>1&&guards.every(p=>(d%p*pow2(j,p)+1)%p!==0)).map(d=>[d,d/gcd(d,k)]);let out=[[0,1]];for(let [d,q] of arr){let extra=[];for(let [s,c] of out)if(m%(c*q)===0)extra.push([s+d,c*q]);out.push(...extra)}return out})}
function test(k,m,W){let b=bank(k,m),surv=0,initial=0,max=0,hs=[];for(let h=0;h<120;h++){let states=new Set(b[h].filter(([s,q])=>s&&s%2===0).map(([s,q])=>`${s/2},${q}`));if(states.size)initial++;for(let j=1;j<W&&states.size;j++){let next=new Set;for(let state of states){let [c,q]=state.split(",").map(Number);for(let [s,p] of b[(h+j)%120])if(m%(p*q)===0&&(c+s)%2===0)next.add(`${(c+s)/2},${p*q}`)}states=next;}if(states.size){surv++;max=Math.max(max,states.size);hs.push(h)}}return {initial,surv,max,hs}}


function exactBank(k,m,j){let v=1n<<BigInt(j);let arr=divisors(k*m).filter(d=>d>1).map(d=>[BigInt(d)*v+1n,d/gcd(d,k)]).filter(([p,q])=>guards.every(g=>p===BigInt(g)||p%BigInt(g)!==0n)&&p>301n);let out=[[1n,1]];for(let [p,q] of arr){let more=[];for(let [a,c] of out)if(m%(c*q)===0)more.push([a*p,c*q]);out.push(...more)}return out}
function exactSmall(k,m,W=80){let b=Array.from({length:2*W},(_,j)=>j?exactBank(k,m,j):[]),hs=[];for(let h=1;h<W;h++){let mod=1n<<BigInt(h+W);let ss=b[h].filter(([p,q])=>p>1n&&p%(1n<<BigInt(h+1))===1n).map(([p,q])=>[p%mod,q]);for(let j=h+1;j<h+W&&ss.length;j++){let next=new Map,mask=(1n<<BigInt(j+1))-1n;for(let [p,q] of ss)for(let [a,c] of b[j])if(m%(q*c)===0){let z=(p*a)%mod;if((z&mask)===1n)next.set(z+","+q*c,[z,q*c])}ss=[...next.values()]}if(ss.length)hs.push([h,ss.length]);}return hs}


let highFailures=[],lowFailures=[];
for(let m=1;m<=301;m+=2)for(let k of ks){
    let a=test(k,m,150); if(a.surv)highFailures.push([m,k,a.surv,a.hs]);
    let b=exactSmall(k,m,150); if(b.length)lowFailures.push([m,k,b]);
}
console.log({highFailures,lowFailures});  // both arrays empty
```
The actual independent run evaluated all high phases first, then all low products; both empty. The two computations are independent. A new arbitrary fixed-m high-minimum theorem can speed the first branch, but we keep the full literal replay to avoid assuming it and explicitly close low-height factors. The remaining obstacle is producing one prime for each of the five k, not further reducing the false-acceptance subgroup.
