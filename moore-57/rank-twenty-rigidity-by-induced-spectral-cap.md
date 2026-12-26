# Conditional Moore-57 rank-twenty rigidity via the induced spectral cap

**Theorem.** If A,B are two degree-57 Moore graph adjacencies on the same 3250 named vertices and rank(B−A)≤20, then A and B are relabelings moving at most that rank many vertices. Thus a nonisomorphic pair must differ in rank at least 22. Existence of the graph remains open.

Use the [rank-eighteen shortcut-root proof](https://github.com/eliottcassidy2000/each-problem/commit/9c6701173710004ec94a3190cc9884b4ebf81e31). In that notation c counts peeled centers; the residual principal difference has rank q and nonzero-row set T of size t; r is the rank of the span of rows supported on at most four coordinates. The physical lower bound on mean degree in A[T], when the nonzero rows are distinct, is 57−2c−U, with the same signed-root envelope U as in that proof.

The new upper bound uses the spectrum of the **original** A. The Moore identity A²+A−56I=J gives nonprincipal eigenvalues 7 and −8. Split 1_T=(t/3250)1+f with f perpendicular to 1. Then
```
t·mean-degree(A[T]) = 1_T^T A 1_T
  ≤ 57t²/3250 + 7(t−t²/3250);
mean-degree(A[T]) ≤ 7+t/65.
```
In the large-t envelope this beats the previous girth-only cap. In fact it alone closes all 156382 signed-root envelopes at total rank ≤20, with strict margin >3/10 (worst at q=7,c=13,r=3,t=34). Exact integer replay:
```js
let checks=0;
for(let q=5;q<=20;q++)for(let c=0;c<=20-q;c++)for(let r=0;r<=q;r++){
 let L=q*(q-1)-Math.ceil(q/2);
 let T=Math.min(2*q*q-Math.ceil(q/2),4*r+2*(q-r)**2,L+Math.floor((q+1)**2/2)+r*(r+1));
 for(let t=q;t<=T;t++){
  let s=Math.max(0,t-L-Math.floor(q*q/2)-r*(r+1));
  let S=Math.min(2*t+L-s+q*c,q*(t+c));
  let rn=0,rd=1;
  for(let j=1;j<=q;j++){
   let k=Math.min(t,2*j*j,j*(j-1)+Math.floor((j+1)**2/2)+r*(r+1));
   if(k*rd>rn*j){rn=k;rd=j}
  }
  let un=S*rn,ud=2*rd*t;
  for(let [a,b] of [[t+c,2],[q*(q+1),2]])if(a*ud<un*b){un=a;ud=b}
  let dn=(57-2*c)*ud-un;
  if(10*65*dn <= (10*(455+t)+3*65)*ud)throw Error([q,c,r,t]);
  checks++;
 }
}
if(checks!==156382)throw Error(checks);
```
All products are exact integers below 2^53. There is no extra assumption about which envelopes are realizable.

The earlier repeated-row peeling is rank-parametric: if the repeated-row coupling has rank a, it removes at least 2a of residual rank and charges at most 2a new centers. Thus q+c≤20 persists. The distinct-row contradiction forces a peel whenever q≥5. At q≤4 the earlier cover estimate gives a total cover of size at most c+2q+2q²≤20+q+2q²≤56. The old private-bank lemma includes size 56, giving at least two private outside witnesses per center and relabeling with at most rank(B−A) moved vertices. Finally (A+8I)/15 and (B+8I)/15 on 1-perp are equal-rank projections, so their difference has even rank. The next nonisomorphic rank is therefore at least 22. Rank 22 is not closed, and the same coarse cover at q=4 could then reach 58.

### Archive connections
- [Exact blocking cost versus simultaneous coverage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3360-L3373): a single global charge can improve what separate pair charges leave open.
- [Hunter tree versus min-plus cycle dual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9150-L9163): the named row certificate gives a lower bound and the physical subset indicator an upper bound on exactly the same induced mean.
- [Paley analytic observer versus modular echo](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55240-L55247): the decisive spectrum comes from the actual adjacency operator, not the signed-pivot observer.
