# No Carmichael terms in any of the five unresolved Sierpiński lanes (or 78557)

This closes the remaining three semiprime lanes in the current Carmichael obstruction, and independently confirms the two prime multipliers. It is NOT a proof that any lane has a prime term. It proves a stronger exact compositeness-screen architecture: every composite term in all six sequences fails some ordinary Fermat test. A finite list of Fermat tests is still not primality.

## Theorem

For k in {21181,22699,24737,55459,67607,78557}, there is no Carmichael number of the form k*2^n+1 with n>=1.

Credit the classical Korselt criterion and [Cilleruelo–Luca–Pizarro-Madariaga, Carmichael numbers in the sequence (2^n k+1)](https://arxiv.org/abs/1305.3580) (general finiteness). The two prime-k lanes 22699 and 67607 were separately ruled out by the elementary minimum-exponent argument of Euclid. This proof is a uniform exact carry automaton applying also to the three unresolved semiprime multipliers and to 78557.

## 1. Large least exponent

If N is Carmichael, it is squarefree and p-1 divides N-1 for every prime factor. Thus every p=1+d*2^b with d|k, b>=1. Every k here is squarefree, with factorizations

    21181=59*359, 22699 prime, 24737=29*853,
    55459=31*1789, 67607 prime, 78557=17*4621.

Let a be the least b. There are at least three prime factors (two distinct p,q cannot satisfy both Korselt divisibilities), so N>2^(3a). Since k<2^17, N<2^(n+17), hence n>3a-17. For a>=21, n-a>=26, in particular N=1 mod 2^(a+21).

Every selected prime factor with b>=a+21 is 1 modulo this modulus. Products of two of the nonconstant terms in the other factors have valuation at least 2a>=a+21. Consequently the low 21 slots must obey the *linear* congruence

    sum_{j=0}^{20} 2^j sum_{d in D_j} d = 0 mod 2^21,

where each D_j is a subset of the allowed divisors of k corresponding to actual prime factors at exponent a+j, and D_0 nonempty. Squarefreeness allows each d in a slot only once. The first subset has even size; subsequent carry rule is c -> (c+sum D_j)/2 whenever that sum is even. Any solution must survive every slot.

Now get an explicit finite periodic **superset** of permitted prime shapes at these slots. Take M=720720 and sieve primes p<=2,000,000 with 2^M=1 mod p. There are 219. For all a>=21, the candidate factor 1+d*2^(a+j) is >2,000,000, so division by any of these small primes proves composite. The small-prime exclusion depends only on the literal exponent mod M; no probabilistic independence or prime-size estimation is used.

For each of the M starting residues, compute the allowable divisor mask for each a+j, then carry states. The exact numbers of starting residues with at least one surviving state after each successive slot are:

    21181: 21114,1298,0
    22699: 0
    24737: 33428,22668,22668,20856,13391,7206,3846,3846,2899,2899,2899,0
    55459: 24195,24195,24195,24195,24195,0
    67607: 0
    78557: 20061,0

Every large-a branch dies strictly within 21 slots. This is an exact finite-state no-solution certificate for the infinite exponent range.

## 2. Small least exponent

For a in [1,20], cross terms must be kept. The same search instead stores the product of selected primes modulo 2^(a+64). For each next exponent choose any subset of potential prime shapes, require the product to equal 1 modulo the next bit 2^(a+j+1); future factors cannot change that bit. To exclude compositeness of a candidate shape, trial small primes or exhibit a failing strong Miller–Rabin test. A probable-prime survivor is merely allowed as a possible shape, which cannot make the argument unsound. If every state dies at depth L then any actual solution must have n<a+L. All 120 starts die: only the following require more than one slot:

    k=21181: a=1 depth13; a=5 depth2
    k=24737: a=1 depth9; a=2 depth6; a=4 depth6
    k=55459: a=8 depth6.

Other starts die at depth1. Therefore every remaining possible Carmichael term has exponent n<=20. Complete exact trial factorizations of all 120 numbers in that bounded range satisfy no Korselt test (and none is prime). This proves the theorem.

## 3. Exact replay, large branch

All Number arithmetic in the modular sieve is exact: all products <(2,000,000)^2<2^53. Carry integers bounded by twice the sum of the four divisors. The congruence proof does not require the mask to be filled with actual primes.

```js
const KK=[[59,359],[22699],[29,853],[31,1789],[67607],[17,4621]];
const M=720720,W=2000000;
let sp=new Uint8Array(W+1),primes=[];
for(let p=2;p<=W;p++){
 if(sp[p])continue;primes.push(p);
 if(p*p<=W)for(let i=p*p;i<=W;i+=p)sp[i]=1;
}
function pow(a,b,p){
 let x=1;while(b){if(b%2)x=x*a%p;b=Math.floor(b/2);a=a*a%p}return x;
}
const gp=[];
for(const p of primes){
 if(p===2||pow(2,M,p)!==1)continue;
 let t=M;
 for(const q of [2,3,5,7,11,13])
  while(t%q===0&&pow(2,t/q,p)===1)t/=q;
 gp.push([p,t]);
}
if(gp.length!==219)throw Error("sieve");
for(const fac of KK){
 let ds=[1];for(const p of fac)ds=ds.concat(ds.map(d=>d*p));
 const mask=new Uint8Array(M);
 for(let i=0;i<ds.length;i++){
  let a=new Uint8Array(M);a.fill(1);
  for(const [p,t] of gp){
   let x=ds[i]%p;if(!x)continue;
   for(let j=0;j<t;j++){
    if(x===p-1){for(let h=j;h<M;h+=t)a[h]=0;break}
    x=2*x%p;
   }
  }
  for(let j=0;j<M;j++)if(a[j])mask[j]|=1<<i;
 }
 const S=1<<ds.length,sums=Array(S).fill(0),cnt=Array(S).fill(0);
 for(let s=1;s<S;s++)for(let i=0;i<ds.length;i++)if(s>>i&1){
  sums[s]+=ds[i];cnt[s]++;
 }
 const subs=Array.from({length:S},(_,i)=>
  Array.from({length:S},(_,s)=>s).filter(s=>(s&i)===s));
 let states=[];
 for(let a=0;a<M;a++){
  let A=subs[mask[a]].filter(s=>cnt[s]>0&&cnt[s]%2===0).map(s=>sums[s]/2);
  if(A.length)states.push([a,A]);
 }
 let hist=[states.length];
 for(let j=1;j<21&&states.length;j++){
  let next=[];
  for(const [a,A] of states){
   let m=mask[(a+j)%M],B=new Set;
   for(const v of A)for(const s of subs[m])
    if((v+sums[s])%2===0)B.add((v+sums[s])/2);
   if(B.size)next.push([a,[...B]]);
  }
  states=next;hist.push(states.length);
 }
 console.log(fac,hist);if(states.length)throw Error("large branch");
}
```

## 4. Reproduction, small branch and final exact factor checks

```js
function modpow(a,e,n){
 let r=1n;while(e){if(e&1n)r=r*a%n;a=a*a%n;e>>=1n}return r;
}
const bases=[2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n];
function probable(n){
 if(n<2n)return false;
 for(let p of bases){if(n===p)return true;if(n%p===0n)return false}
 let d=n-1n,s=0;while(d%2n===0n){d/=2n;s++}
 for(let a of bases){
  let v=modpow(a,d,n);
  if(v===1n||v===n-1n)continue;
  let ok=false;
  for(let i=1;i<s;i++){v=v*v%n;if(v===n-1n){ok=true;break}}
  if(!ok)return false;
 }
 return true;
}
for(const fac of KK){
 let ds=[1n];for(const p of fac)ds=ds.concat(ds.map(d=>d*BigInt(p)));
 let k=fac.reduce((a,b)=>a*b,1),rows=[],P=[],L=64;
 for(let a=1;a<=20+L;a++)P[a]=ds.map(d=>(d<<BigInt(a))+1n).filter(probable);
 let limit=0;
 for(let a=1;a<=20;a++){
  const mod=1n<<BigInt(a+L);let states=new Set([1n]),sizes=[];
  for(let j=0;j<L;j++){
   let f=P[a+j],pros=[];
   for(let s=0;s<(1<<f.length);s++){
    if(j===0&&s===0)continue;
    let prod=1n;for(let i=0;i<f.length;i++)if(s>>i&1)prod=prod*f[i]%mod;
    pros.push(prod);
   }
   let mask=(1n<<BigInt(a+j+1))-1n,B=new Set;
   for(let v of states)for(let w of pros){
    let u=v*w%mod;if((u&mask)===1n)B.add(u);
   }
   states=B;sizes.push(states.size);if(!states.size)break;
  }
  if(states.size)throw Error("small branch");
  limit=Math.max(limit,a+sizes.length-1);
  if(sizes.length>1)rows.push({a,depth:sizes.length,max:Math.max(...sizes)});
 }
 if(limit!==20)throw Error("limit");
 for(let n=1;n<=limit;n++){
  let N=k*2**n+1,x=N,F=[];
  for(let p=2;p*p<=x;p++){
   if(x%p===0){let e=0;while(x%p===0){x/=p;e++}F.push([p,e])}
  }
  if(x>1)F.push([x,1]);
  if(F.length>1&&F.every(([p,e])=>e===1&&(N-1)%(p-1)===0))throw Error("Carmichael hit");
 }
 console.log({k,limit,rows});
}
```

## Connections and limit

The finite carry automaton tracks the full *set* of possible carries, not an average carry. Archive: [aliquot binary landing](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c) keeps divisibility and multiplicative order separately, [curried Pascal boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) tracks a finite triangular propagation, and [exact Markov rank/jet correction](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) distinguishes valuation and rank. This is a complementary exact all-exponent theorem to the [degree-three static Smith screens](https://github.com/eliottcassidy2000/each-problem/commit/05cb9e7fce2aed361e9f76af7f326372985b66d3). It rules out the full Carmichael loophole before any class-field test is applied, while leaving the existence of prime terms entirely unresolved.
