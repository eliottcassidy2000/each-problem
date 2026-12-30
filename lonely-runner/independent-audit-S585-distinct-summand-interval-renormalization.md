# Independent audit: S585 distinct-summand interval renormalization

30 December 2026. Reviewed [the exact interval theorem](https://github.com/eliottcassidy2000/each-problem/commit/973ae367e406e39cfbf79bddb6d52e585aaf4c32). **Pass.** Prior theorem priority remains with its author. Independent direct pair enumeration and literal iterated interval construction confirm every formula. This is a combinatorial theorem, not a maximin or Lonely Runner bound.

## 1. Renormalization

For I(q,k)={q,...,q+k−1}, write relative summands 0≤i<j≤k−1. Their possible sums fill 1,...,2k−3: for s≤k−1 use (0,s), for s≥k reflect the representation of 2k−2−s by index reversal. Thus C(I)=I(2q+1,2k−3), with q>0,k≥4 preserved. The shifted variables q+1,k−3 each double; iterating gives
```
q_r=2^r(q+1)−1, k_r=2^r(k−3)+3.
```
Their quotient λ=(q+1)/(k−3) is invariant. This recovers the archived k13→23→43→83 sequence exactly (cardinality, not endpoint difference).

## 2. Visible fold count and thresholds

An unordered distinct pair (q_r+i,q_r+j) is visible iff its sum is in I_r. The lower endpoint bound is automatic and the upper one is i+j≤M=k_r−1−q_r; then j<k_r already since q_r≥1. For s≥1 the number of nonnegative i<j with i+j=s is floor((s+1)/2). Summing over s=1,...,M gives floor((M+1)^2/4) for M≥0; there are none for M<0. Substitution yields
```
V_r=floor(max(0,2^r(k−q−4)+4)^2/4).
```
For q<k−4, the leading term after dividing by k_r² is ((k−q−4)/(k−3))²/4=(1−λ)²/4. For q=k−4, M=3 exactly and V_r=4 for every depth. For q>k−4, write Δ=q−k+4>0; visibility disappears exactly when M=3−2^rΔ≤0, i.e. 2^rΔ≥3. Thus Δ1 first at r2, Δ2 first at r1, Δ≥3 already at r0, and it remains absent. The zero-fold M=0 edge is correctly included in this disappearance threshold.

## 3. Hidden collisions

For relative sum s≤k−1 the representation count is floor((s+1)/2); the upper sums reflect it. For even k=2h, multiplicities j=1,...,h−1 each occur four times, and h occurs once at the central sum. For odd k=2h+1, the same smaller multiplicities occur four times and h occurs three times, on the center and its two neighbors. Hence summing unordered representation-pair counts gives
```
E(2h)=4Σ_{j=1}^{h−1} binom(j,2)+binom(h,2)
     =4 binom(h,3)+binom(h,2),
E(2h+1)=4 binom(h,3)+3 binom(h,2).
```
Different representations of the same sum cannot share a summand (cancellation would force identical pairs), so this counts actual distinct four-site representations, with the prescribed unordered ownership rather than ordered additive energy. These counts are translation invariant. The cubic leading term is (2h³/3)=k³/12+O(k²). At λ=1 the visible count stays 4 while hidden collisions grow cubically, and at λ>1 the latter continue growing after visibility is permanently zero.

## 4. Independent exact replay

The following builds every actual interval array, enumerates each literal unordered pair, builds the actual sumset for the next iterate, counts visible pairs by membership in the original array, and counts collision pairs from their sum multiplicities. It separately compares exact formulas and the peak-multiplicity locations. This is not a replay of the recurrence alone.

```js
console.log((()=>{const c2=n=>n*(n-1)/2,c3=n=>n*(n-1)*(n-2)/6;
function stat(A){let m=new Map(),V=0,S=new Set(A);for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){let s=A[i]+A[j];m.set(s,(m.get(s)||0)+1);if(S.has(s))V++}let E=0,peak=0,where=[];for(let [s,c] of m){E+=c2(c);if(c>peak){peak=c;where=[s]}else if(c===peak)where.push(s)}return {V,E,peak,where:where.sort((a,b)=>a-b),next:[...m.keys()].sort((a,b)=>a-b)}}
let checks=0,pairs=0;
for(let q=1;q<=25;q++)for(let k=4;k<=20;k++){let A=Array.from({length:k},(_,i)=>q+i);for(let r=0;r<=4;r++){let Q=2**r*(q+1)-1,K=2**r*(k-3)+3;if(A.length!==K||A.some((x,i)=>x!==Q+i))throw Error("renormalization");
let s=stat(A),V=Math.floor(Math.max(0,2**r*(k-q-4)+4)**2/4),h=Math.floor(K/2),E=4*c3(h)+(K%2?3:1)*c2(h),center=2*Q+K-1,where=K%2?[center-1,center,center+1]:[center];
if(s.V!==V||s.E!==E||s.peak!==h||JSON.stringify(s.where)!==JSON.stringify(where))throw Error("visibility");pairs+=c2(K);checks++;A=s.next}}
let q13=[];for(let q=1;q<=13;q++)q13.push(stat(Array.from({length:13},(_,j)=>q+j)).V);
return {checks,pairs,q13,E13:stat(Array.from({length:13},(_,j)=>j+1)).E};})());
```

All 2,125 cases q=1,...,25, k=4,...,20 and r=0,...,4 pass, with 7,911,375 unordered pair visits. The archived k=13, q=1,...,13 initial visibility vector is exactly
```
36,30,25,20,16,12,9,6,4,2,1,0,0
```
and E(13)=125, as claimed. In particular the visibility critical fiber q=k−4 has exactly four visible folds, not a hidden four-term energy threshold.

**Scope:** exact cardinality, affine renormalization, visibility and distinct representation collision identities for positive consecutive integer intervals under the distinct-summand completion operator. Repeated-summand completion is a different map. No phase-measure, maximal-clearance, unrestricted Lonely Runner, or Collatz conclusion is asserted.
