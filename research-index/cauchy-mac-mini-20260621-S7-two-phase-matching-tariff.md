# Mac-mini S7: all-height even scaffold with two or three odd perturbations

Read the actual [S7 obstruction commit](https://github.com/eliottcassidy2000/math/commit/350ff7176f2540a3e32a96ab0b017f36296c16cf) and its [recorded results](https://github.com/eliottcassidy2000/math/blob/350ff7176f2540a3e32a96ab0b017f36296c16cf/05-knowledge/results/lrc14_threadA_slackfloor_verdict_macmini_0621s7.out). This source already found all four span-18 genuine-wide counterexamples to the Q floor, including the exact same witness independently recovered in [the preceding S26-wf8 audit](https://github.com/eliottcassidy2000/each-problem/commit/1031c7a95d95aa6242d2eedd2daf224ce98325ec). Credit the archival priority. The new exact span-20 bank has three more Q-floor counterexamples, contrary to interpreting the source's failed random hunt as a larger-span exclusion. All remain below the actual cap. The new proof below closes the two/three odd-perturbation family at k=12 without any height restriction.

## Two-phase allocation lemma

Use the seven-sector cover mass P. Let E=2B union O, where B is an integer anchored subset of {0,...,14} and O consists of r distinct positive odd integers. On x=2t in [0,2) the base phases depend only on y=x mod 1. Let M(y) be the exact set of missing base sectors, m=|M|. Each odd runner has phases differing by 1/2 between the two blocks. Thus its two sector labels differ by 3 or 4 modulo 7; these are exactly the edges of the seven-cycle C on sectors, in step-3 order.

For a missing set M, consider the bipartite graph with two copies M0,M1 of M, edges between labels adjacent in C. Let nu(M) be its matching number. To cover all M in both blocks with r odd runners, assign one runner to each of the 2m site-block requirements (choosing arbitrarily when a site is multiply covered). A runner assigned twice must yield a bipartite edge, and such doubly assigned runners form a matching on the marked requirements. At least 2m-nu(M) runners are therefore necessary. Conversely, in the relaxed model where each runner can independently choose any ordered adjacent sector labels, use a maximum matching then fill unmatched requirements one at a time, choosing any adjacent label on the other side. This proves the exact minimum 2m-nu(M) in that relaxed two-block allocation model.

Because 0 is already occupied by the anchor, the induced graph C[M] is a union of paths. Its bipartite doubled graph splits into two copies of each path. A path of length l in vertices has matching number floor(l/2). Therefore
```
nu(M)=sum_paths 2 floor(l/2)=m-o(M),
minimum both-block runner budget = m+o(M),
```
where o(M) counts odd-cardinality path components (isolates count). On an empty missing set the budget is zero. Thus the pointwise average of the two full-cover indicators is at most W_r(M), where
```
W_r(M) = 0   if m>r,
         1/2 if m<=r<m+o(M),
         1   if m+o(M)<=r.
```
No actual independence is assumed: this is an upper bound allowing all legal half-turn pairs independently. If one block alone covers M, r>=m is necessary. In the relaxed model it is sufficient, so the displayed tariff is optimal within that model, not necessarily attainable by physical odd speeds.

For r=2 this reduces to h0+h1 + total mass of missing pairs adjacent in C + half the mass of missing pairs nonadjacent in C. For r=3 there is in addition half of every missing-triple mass, since a proper induced three-site subset has at least one odd path component. These named pair/triple marks, rather than only the size of a missing set, are the distinguishing read.

## All-height even-scaffold theorem at k=12

Integrate W_r(M(y)) across the base's breakpoint grid. Over every anchored B subset [0,14] with |B|=12-r, exact maxima of this upper envelope are:

|r|bases|max envelope|one maximizing B|gap below cap=6/7|
|---:|---:|---:|---|---:|
|2|2002|7937/9555|0,1,5,6,7,9,10,12,13,14|253/9555|
|3|3003|1843/2205|0,1,3,5,6,7,9,10,14|47/2205|

The result is unconditional on the odd outsider heights, and includes all four span-18 archival counterexamples, the 3-odd witness included. In particular the dedicated even-scaffold binding family is safe without the false Q floor or a detuning estimate. This does not prove all genuinely wide boards have an anchored even scaffold, or settle the later sector-to-loneliness implication.

Other rows of the same relaxed envelope do not certify their cap: e.g. k=11,r=2 reaches 671/840>66/91, and k=11,r=3 reaches 13891/17640>66/91. This is a limitation of the pointwise allocation model, not a physical counterexample. The actual phase curve would need further restrictions.

## Exact replay

The 128 masks were separately checked by a literal augmenting-path bipartite matcher, agreeing with the odd-component formula. The following independent grid code computes the complete r=2,3 base bank for k=12 directly.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
const D=7*Array.from({length:14},(_,i)=>i+1).reduce((a,b)=>a/gcd(a,b)*b,1),R=D/7,S=1<<14;
const pop=new Uint8Array(S),U=new Uint8Array(S),Xset=new Set([0,D]),cost=new Uint8Array(128);
for(let a=1;a<S;a++)pop[a]=pop[a>>1]+(a&1);
for(let M=0;M<128;M++){
 let m=pop[M],o=0;
 if(M===127)cost[M]=7;
 else{
  for(let j=0;j<7;j++){
   const i=3*j%7,prev=3*((j+6)%7)%7;
   if((M>>i&1)&&!(M>>prev&1)){
    let l=0;for(let k=j;M>>(3*(k%7)%7)&1;k++)l++;
    o+=l%2;
   }
  }cost[M]=m+o;
 }
}
for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)Xset.add(j*D/(7*e));
const X=[...Xset].sort((a,b)=>a-b),W=new Float64Array(S);
for(let i=0;i+1<X.length;i++){
 let m=X[i]+X[i+1],mask=Array.from({length:15},(_,e)=>1<<Math.floor(((e*m)%(2*D))/(2*R))),w=X[i+1]-X[i];
 U[0]=1;
 for(let a=1;a<S;a++){let b=a&-a;U[a]=U[a^b]|mask[1+Math.log2(b)]}
 for(let a=0;a<S;a++){
  let r=11-pop[a];if(r!==2&&r!==3)continue;
  let miss=127^U[a],h=pop[miss];if(h>r)continue;
  W[a]+=(cost[miss]<=r?2:1)*w;
 }
}
let st={};
for(let a=0;a<S;a++){
 let r=11-pop[a];if(r!==2&&r!==3)continue;
 let s=st[r]??={N:0,n:0};s.n++;if(W[a]>s.N){s.N=W[a];s.a=a}
}
for(let s of Object.values(st)){
 let d=gcd(s.N,2*D);s.p=s.N/d;s.q=2*D/d;
 s.B=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>s.a>>(e-1)&1)];
}
console.log(st);
```

All phase-cell lengths and products in this code are exact integers. The tariff depends on a common half-turn matched pair, not an iid approximation. It is a graph-theoretic higher-order consequence of the actual phase orbit.

## Archive connections

[Guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md) uses named guards rather than a total carry; here the two marked copies permit matching. [Archived arc-count moment obstruction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21517-L21527) warns the unmarked coverage count loses phase structure. [Archived exact cap values](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43831-L43841) maintain the real cap separate from an arbitrarily chosen floor. [Archived forced-direction Bezout construction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30711-L30721) uses a truly realizable interval direction; our matching converse is instead only for the independent-label relaxation, and physical realization would require an additional phase constraint. 
