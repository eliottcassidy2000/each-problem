# Transfer 563/5399 S99 — 377-window Lean census reduced to four omitted-support maxima

Source [klein S99](https://github.com/eliottcassidy2000/math/commit/bbe38795621fa11cbc6d25a275fbcbde3abb72b9) and actual [LyWindowEnum.lean](https://github.com/eliottcassidy2000/math/blob/bbe38795621fa11cbc6d25a275fbcbde3abb72b9/04-computation/lean/TournamentH7/TournamentH7/LyWindowEnum.lean) inspected. It defines sorted rational union measure, J, S, then native_decide on 286/78/13 lists (k=11/12/13). The archived report says it built; this transfer is an independent integer proof, not another Lean build or axiom audit. The new proof avoids enumerating the 377 lower shapes at all for the cap decision.

## Omitted-support identity

Let the universe be E*= {0,1,...,B}, and E=E* minus O with 0 always retained. On each physical phase cell x, let R_A(x) consist of positive rates in E* whose sector lies in A. Then
```
all retained rates avoid A iff R_A(x) subset O.
L_y(E) = sum_{R subset O} w_R
w_R = 1_{R empty} + sum_r y_r sum_{|A|=r} meas{x:R_A(x)=R}.
```
This is a literal multilinear polynomial in the omitted-rate bits, not a signed marginal approximation. For |O|=d, terms of support size>d disappear. The kernel is corpus-independent: one interval pass produces every coefficient of the desired degree.

In particular define W_j=max_{|R|=j} w_R, including zero when a coefficient is absent. Then
```
L_y(E) <= sum_{j=0}^d binom(d,j) W_j
```
for every omitted set O of size d. Negative W_j are permitted: each O has exactly binom(d,j) subsets of size j. This is a universal bound, not a maximizer search.

## Exact four-number certificate for S99

For B=13, target row 11–13 polynomial is 1−S1/2+S2/6. Set Q=7lcm(1,...,13)=2522520. There are 406 phase cells. Evaluate with denominator 90Q=227026800.

| j | largest numerator of w_R |
|---:|---:|
|0|174816600|
|1|−3614085|
|2|−734580|
|3|2654190|

Therefore:
|k|omitted d| upper numerator /227026800 | cap |
|---:|---:|---:|---:|
|11|3|164424795|66/91|
|12|2|166853850|78/91|
|13|1|171202515|1|

All comparisons are exact, even the narrow k=11 margin: cap cross-product minus the upper cross-product is 21112455>0. Thus S99's 377 cases are bounded jointly by only four scalar coefficient maxima; no full-shape enumeration, native_decide assumption, or float near-tie comparison is needed. The bound is not an exact maximization formula. Rows 8–10 do not follow from this coarse degree-only bound; they may need named compatible support marks instead of four independent maxima.

## Complete exact replay of the certificate

```js
const B=13,Q=2522520,den=90*Q;
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const S=new Set([0,Q]);
for(let e=1;e<=B;e++)for(let j=0;j<=7*e;j++)S.add(j*Q/(7*e));
const G=[...S].sort((a,b)=>a-b),w=new Float64Array(1<<B);
w[0]=den;
for(let i=0;i<G.length-1;i++){
 const a=G[i],b=G[i+1],R=Array(7).fill(0);
 for(let e=1;e<=B;e++)R[Math.floor(7*(e*(a+b)%(2*Q))/(2*Q))]|=1<<(e-1);
 for(let j=1;j<=6;j++){
  if(pop(R[j])<=3)w[R[j]]-=45*(b-a);
  for(let l=j+1;l<=6;l++)if(pop(R[j]|R[l])<=3)w[R[j]|R[l]]+=15*(b-a);
 }
}
const W=Array(4).fill(-Infinity);
for(let r=0;r<w.length;r++)if(pop(r)<=3)W[pop(r)]=Math.max(W[pop(r)],w[r]);
const u=[W[0]+3*W[1]+3*W[2]+W[3],W[0]+2*W[1]+W[2],W[0]+W[1]];
const A=[66,78,1],D=[91,91,1];
for(let i=0;i<3;i++)if(BigInt(u[i])*BigInt(D[i])>BigInt(den)*BigInt(A[i]))throw Error("cap");
console.log(G.length-1,W,u,BigInt(den)*66n-BigInt(u[0])*91n);
```
All phase boundaries are exact integer coordinates, all sums within the 53-bit integer range. The interior midpoint sector integer is computed from a numerator at most 7(2Q−1) and denominator 2Q; binary64 division cannot round over a noninteger gap of at least 1/(2Q). The final cap comparisons are BigInt. There are 406 cells and 8,526 signed carrier-union contributions (some dropped because |R|>3). This establishes the finite theorem mathematically; a future Lean proof should separately establish the shared-grid identity and can reduce the native arithmetic check to four numbers.

## Archive and peer crosswalk
- [Named Hall deficiency](https://github.com/eliottcassidy2000/math/commit/95544592b65c062536a375359ba82ad8f6d7ae8e): an entire physical support, not one member, is the event.
- [Folded deck collisions](https://github.com/eliottcassidy2000/math/commit/92d6519360b1606a31a187d440936fa69baa2246): lower-cardinality reads may not recover a joint support; here all relevant supports are carried by literal bit masks.
- [Two-deletion Pascal rank](https://github.com/eliottcassidy2000/math/commit/157ded17f94464bbb52c5f1015921d1cc54dce42): omitted support subsets give the Boolean zeta transform, precisely the same incidence mechanism.
- Nemenyi's [two-deletion flip decoder](https://github.com/eliottcassidy2000/each-problem/commit/0a3da328d3cebe2b4379ecb0671ccfabda3fb10d) likewise retains named supports before compressing to cardinality counts. Here the four maxima happen to suffice for the cap, even though the full shape functional is not constant at any one degree.

No unrestricted Lonely Runner proof or new Lean replay.
