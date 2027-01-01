# Two-ended survival order under random thinning: exact crossover

Chronological source: opus:2026-06-20:S1, [session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52725-L52753) and [actual reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/the-survival-basis-breaks-the-moment-non-separability.md). The source's two-ended squeeze was verified on its bounded binding rows, not proved for arbitrary runner clusters. This note concerns the exact abstract thinning operator, not a claim of independent physical runner phases.

Let X,Y counts on 0,...,B satisfy D_j=P(X>=j)-P(Y>=j), D_1<=0 and D_j>=0 for j>=2. The original functional U4=1-G1+G5+4G6 is aligned by this sign condition.

## Independent Bernoulli thinning

Given count j retain each of the j marks independently with chance q. Let D'_b be the thinned survival difference. Abel summation of the binomial tail gives
D'_b = sum_{j=b}^B D_j q^b binom(j-1,b-1)(1-q)^(j-b).
Indeed adding the jth mark increases the chance of at least b exactly when it succeeds and the previous j-1 have b-1 successes. Every upper tail b>=2 remains ordered. At b=1,
D'_1/q = D_1 + sum_{j>=2} D_j (1-q)^(j-1) for q>0.
The polynomial is nondecreasing in z=1-q, strictly increasing on (0,1) if at least one upper difference is positive. Thus the original two-ended squeeze survives for all q iff sum_j D_j=E[X]-E[Y]<=0. If D_1<0 and sum_j D_j>0, exactly one crossover q* in (0,1) occurs; D'_1<=0 iff q>=q*. If D_1=0, and an upper difference is positive, all 0<q<1 violate the lower-tail direction. q=0 produces all-zero counts. Degenerate all-zero difference preserves equality.

Example X=0 or 3 with probability 1/2 each and Y=0,1 with probabilities 1/4,3/4. D_1=-1/4, D_2=D_3=1/2. The unique threshold is q*=(3-sqrt(3))/2. This exact model shows why random masking can destroy the source's favorable covered mass despite preserving its high tails.

## Fixed-size uniformly random thinning

If the count j is the size of any subset of B marked sites and an independently uniform k-subset is selected, the number retained is hypergeometric. The same coupling, adding one named site, gives
D'_b = (1/binom(B,k)) sum_{j=b}^B D_j binom(j-1,b-1) binom(B-j,k-b).
Hence b>=2 survives as before. For b=1 and k>=1,
(B/k) D'_1 = D_1 + sum_{j>=2} D_j binom(B-j,k-1)/binom(B-1,k-1).
Every ratio is nonincreasing as k grows: it is the probability that k-1 uniformly sampled sites avoid a fixed set of j-1 excluded sites. Thus the allowed k form a terminal interval (possibly all). All k>=1 work iff sum D_j<=0 by checking k=1; k=B always works. This retains the full named mask law without treating a physical deterministic residual as a uniform independent set. No claim that real LRC contexts implement this thinning.

## Replay

Exhaust all pairs of probability numerators summing to 3 with supports 0..B, B=2..6. For all 2840 pairs satisfying the squeeze, compare direct thinned mass with the Abel formulas for every k and q=1/5,...,4/5. 110225 exact integer equalities, including upper-tail signs.

```js
function C(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function vec(B,M){let a=[];function rec(v,t){if(v.length===B){a.push([...v,t]);return}for(let j=0;j<=t;j++)rec([...v,j],t-j)}rec([],M);return a}
function G(v){return v.map((_,i)=>v.slice(i).reduce((a,b)=>a+b,0))}
let banks=0,checks=0;
for(let B=2;B<=6;B++){let P=vec(B,3);for(let x of P)for(let y of P){
let X=G(x),Y=G(y),D=X.map((v,i)=>v-Y[i]);
if(D[1]>0||D.slice(2).some(x=>x<0))continue;banks++;
for(let k=1;k<=B;k++)for(let b=1;b<=k;b++){
let v=0n;for(let j=0;j<=B;j++)for(let t=b;t<=k;t++)v+=BigInt(x[j]-y[j])*C(j,t)*C(B-j,k-t);
let d=0n;for(let j=1;j<=B;j++)d+=BigInt(D[j])*C(j-1,b-1)*C(B-j,k-b);
if(v!==d||b>1&&v<0n)throw Error("hypergeom");checks++}
for(let q=1;q<5;q++)for(let b=1;b<=B;b++){
let v=0n,d=0n;for(let j=0;j<=B;j++)for(let t=b;t<=j;t++)v+=BigInt(x[j]-y[j])*C(j,t)*BigInt(q)**BigInt(t)*BigInt(5-q)**BigInt(j-t)*5n**BigInt(B-j);
for(let j=b;j<=B;j++)d+=BigInt(D[j])*C(j-1,b-1)*BigInt(q)**BigInt(b)*BigInt(5-q)**BigInt(j-b)*5n**BigInt(B-j);
if(v!==d||b>1&&v<0n)throw Error("binomial");checks++}}}
console.log({banks,checks});
```

Archive lenses: [circular overlap two regimes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11331-L11338), [packet/fixed-margin versus scalar guardrails](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47723-L47730), [deletion-residue rank and single-core image gaps](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60222-L60229). The explicit crossover rather than only a scalar mean is the mark preserved here. The two-step HN averaging and the peer phase-conditioned comb analysis likewise distinguish independently averaged from actual physical arrangements.
