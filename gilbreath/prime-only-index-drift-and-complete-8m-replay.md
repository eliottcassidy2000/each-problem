# Gilbreath: exact prime-only alternative index drift and the permanent-skip obstruction

Complements the [completed three-prototype finite row174 guard optimization](https://github.com/eliottcassidy2000/each-problem/commit/d193fd4b0ee5477bbb0a92bf92babe0a7bb0a6da). Instead of optimizing a finite small-prime cover, require every cumulative endpoint to be an actual prime, but still allow any positive half-gap in its original parity and dyadic ceiling bucket. In particular do not pin the final prime.

## 1. Exact deterministic drift

Write 3=p[0]<p[1]<... for the odd primes. For an alternative prime-only tape starting at 3, let j_i be the index of the alternative endpoint after i half-gaps. Its true endpoint index is i. Then j_{i+1}>j_i; consequently j_i−i is nonnegative and nondecreasing. Any branch that ever skips a prime can NEVER rejoin the actual path (even if some physical absolute-difference states later agree). If a later physical index i is pinned, j_i=i, then every earlier prime endpoint is forced.

This is an exact finite-state recursion on the ordered prime list:
```
J_0={0}
J_(i+1)={k>j : j in J_i, (p[k]−p[j])/2 has the same parity
                         and dyadic ceiling as (p[i+1]−p[i])/2}.
```
No state can reach an index <i. Prime validity here is exact trial/sieve primality, not a fixed finite composite guard.

## 2. Infinite theorem: no bounded nonzero index drift

Suppose an alternative prime-only tape is infinite and j_i−i remains bounded. It is nondecreasing, so eventually it equals a constant d. If d>0, matching half-gap parity forces g_(i+d)≡g_i mod2 eventually. The actual prime-gap parity word would then be eventually periodic with period d.

This is impossible: [Shiu, *Strings of congruent primes*, JLMS 61 (2000), 359–373](https://doi.org/10.1112/S0024610799007863) proves arbitrarily long strings of consecutive primes in any reduced residue class, including 1 modulo 4. Such strings yield arbitrarily long zero blocks in the half-gap parity word g_i mod2. An eventual periodic word containing arbitrarily long zero blocks must eventually be identically zero. That in turn forces all sufficiently late primes to be in one residue class modulo4, contrary to Dirichlet's theorem (or Shiu for each of 1 and 3). Thus d=0 and no skip ever occurred. Every hypothetical genuinely different infinite prime-only tape has UNBOUNDED missed-prime count; in particular it cannot remain at uniformly bounded physical displacement since p[j_i]−p[i]>=2(j_i−i). This is a true infinite consequence of the physical prime ordering, but does not exclude an unbounded-drift alternative, and by itself does not prove infinite Gilbreath.

## 3. Complete prime-only prefix replay, no endpoint pin

Through N=8,388,608 half-gaps (p[N]=148948157), exact forward recursion finds:
```
1,120,822 first-skip transitions
9,684,305 total transitions before merging
7,310,898 pinned prefixes
1,077,710 nonpinned prefixes
maximum 9 index states / maximum offset 15 skipped prime indices
maximum age of a live divergent branch: 8 gaps
final index state: {8,388,608} (the genuine prime only)
```
The maximum age is attained at i=641244 (zero-based gap index) to i+8. Prime endpoints on the actual and alternative 8-gap branches:
```
9622681 9622747 9622783 9622801 9622807 9622813 9622817 9622853 9622871
9622681 9622807 9622871 9622897 9622903 9622909 9622913 9622957 9622979
```
The half-gaps are (33,18,9,3,3,2,18,9) and (63,32,13,3,3,2,22,11); all coordinate buckets and parities match. An age-nine continuation of any divergent branch does not survive anywhere in this finite scan. The age state retains the earliest departure among all histories arriving at a given alternate prime index; this is exact because continuation depends only on the index and current original gap. The nonzero-offset state histogram by maximum age 1..8 summed across all prefixes is (1120822,137056,25898,4433,702,115,21,3), not a count of complete alternative tapes.

Reproducible JavaScript (run in Node or an equivalent JS evaluator with at least 256 MB heap). The prime sieve includes 2000 extra odd primes beyond the terminal index, far more than the observed offset 15 and maximum admissible half-gap, and the code asserts no boundary is reached.
```js
const N=1<<23,limit=150000000;
let b=new Uint8Array((limit+1)>>1);
for(let p=3;p*p<limit;p+=2)
 if(!b[p>>1])for(let j=(p*p)>>1;j<b.length;j+=p)b[j]=1;
let P=new Uint32Array(N+2000),n=0;
for(let p=3;n<P.length&&p<limit;p+=2)if(!b[p>>1])P[n++]=p;
if(n!==P.length)throw Error("sieve");
let cur=new Map([[0,-1]]), tr=0, births=0,pins=0,maxAge=0,maxStates=1,maxSkip=0;
let hist=new Array(30).fill(0);
for(let i=0;i<N;i++){
 let g=(P[i+1]-P[i])/2,U=g===1?1:2**Math.ceil(Math.log2(g)),L=g===1?1:U/2+1,next=new Map();
 for(let [j,b0] of cur){
  if(P[P.length-1]<=P[j]+2*U)throw Error("prime array exhausted");
  for(let k=j+1;P[k]<=P[j]+2*U;k++){
   let h=(P[k]-P[j])/2;
   if(h<L||h%2!==g%2)continue;
   tr++;
   let birth=j===i&&k>i+1?i:b0;
   if(j===i&&k>i+1)births++;
   if(!next.has(k)||birth<next.get(k))next.set(k,birth);
  }
 }
 cur=next;
 if(!cur.has(i+1))throw Error("actual path absent");
 maxStates=Math.max(maxStates,cur.size);
 if(cur.size===1)pins++;
 for(let [j,b0] of cur)if(j>i+1){
  let age=i+1-b0;
  maxAge=Math.max(maxAge,age);maxSkip=Math.max(maxSkip,j-i-1);
  hist[age]++;
 }
}
console.log({lastPrime:P[N],tr,births,pins,maxAge,maxStates,maxSkip,hist:hist.slice(1,maxAge+1),final:[...cur.keys()]});
```

This isolates a different obligation from the finite guard-bank optimization: the prime-only relaxation already has exact forward synchronization on most physical slots, and any hypothetical infinite obstruction must escape to unbounded index drift. The finite age-eight result cannot be extrapolated. The genuinely open target is an unconditional proof that every attempted skip branch eventually dies (or an actual alternative prime tape); and even that alone is not a proof of the binary-row or apex condition for the actual prime gap tape.