# S324: named pair overlaps cannot determine tightness, even at every common threshold

Sources: [Klein S324](https://github.com/eliottcassidy2000/math/commit/19d0621d7bc59fe6b0ea9df837c3ccebec14217a) and [closeout](https://github.com/eliottcassidy2000/math/commit/113a48c28c44b8ed9b8d5490f80ab5c83cbf33fd). S324 exhibited higher danger variance away from tightness. Its inference from one scalar variance to all pairwise invariants was not justified: the sum of overlaps need not determine their matrix. Here is an exact collision of the entire *named* overlap matrix, valid at every common threshold simultaneously, proving the narrower precise impossibility.

## Reciprocal integer board theorem

For distinct positive integers v_1,...,v_n put L=lcm(v_i) and w_i=L/v_i. For any common threshold δ∈[0,1/2], write D_a(δ)={t∈R/Z:||at||<δ}. For every named i,j,

μ(D_{v_i}(δ)∩D_{v_j}(δ)) = μ(D_{w_i}(δ)∩D_{w_j}(δ)).

Indeed if g=gcd(v_i,v_j), the reduced pair v_i/g,v_j/g is swapped by the reciprocal operation, up to a common integer scalar L/lcm(v_i,v_j). Multiplication by a common nonzero integer preserves Haar measure and swapping the two equally-thresholded events does not change their intersection. All diagonal entries are also equal. Thus all variance curves, pairwise overlap matrices and all derived spectral statistics of these matrices agree exactly (not merely the total sum). This does not say the pair process with independently differing thresholds or time-shifted observations agrees.

For v_i=i, 1≤i≤n, the actual loneliness maximum is 1/(n+1): the evenly spaced phase t=1/(n+1) gives the lower bound; any n+1 circle points 0,t,...,nt have an adjacent gap ≤1/(n+1) by averaging. In the reciprocal board pick a prime p∈(n/2,n] (Bertrand for n≥3, including n=3), so p≥3 and v=p is the sole multiple of p in the original list. Each w_i except w_p has valuation exactly 1 at p, and w_p is a unit mod p². Choose a modulo p² with a w_p congruent to (p²−1)/2. This a is a unit, and every other a w_i has distance at least p from zero mod p². The exceptional distance (p²−1)/2 also exceeds p. Hence max_t min_i ||w_i t|| ≥1/p>1/(n+1). Both boards are primitive since gcd(L/v_i)=1. This gives a family of genuine pairwise-identical but differently tight integer speed boards for every n≥3, though the reciprocal height may be enormous and the boards need not both meet any extra covering restriction.

At n=13, L=360360, the reciprocal board is 360360, 180180, 120120, 90090, 72072, 60060, 51480, 45045, 40040, 36036, 32760, 30030, 27720. At t=3/25 its distances in units of 1/25 are 5,10,10,5,9,5,10,10,5,8,5,10,10, giving ≥1/5 versus the AP's 1/14. Every named pair overlap matches for every δ. The first three named sites already reveal why: {1,2,3} versus proportional to {6,3,2} (divide by 60060). At δ=1/14, the original triple intersection has length 2δ/3=1/21; the reciprocal one has length 2δ/6=1/42. For the original D_1 forces a neighborhood of zero with no wrapping under 2 or 3. For the reciprocal D_2 permits the zero or half-turn neighborhood, D_3 excludes the half-turn one, and D_6 then cuts to the smaller neighborhood because 6·δ/2<1/2. These 21 and 42 are exact reciprocals of a *marked* third-order read, not numerical coincidence.

## Prime 53: an independent folded-grid collision

For C of size 13 in the group U of 26 signed classes, |C∩aC|=|C^c∩aC^c| for every a, by inclusion-exclusion. Translating C^c by 2 preserves this autocorrelation, and since 2 is a nonsquare mod53 (53≡5 mod8), it also restores C's original QR count. Thus C and 2C^c have identical full pair autocorrelations and character occupancy, but possibly different named triple contact counts at target 1/14. Using the [S323 exact contact census](https://github.com/eliottcassidy2000/each-problem/commit/2c94bc5829bf8b3a91cbfc6dc3c9a1c358831d04), an exhaustive complement scan finds 123032 no-witness complements whose translated complement has a witness; maximum of the partner good count is five.

One maximizing pair:
C={1, 2, 5, 6, 7, 8, 9, 13, 14, 15, 16, 18, 19}, D={1, 3, 5, 6, 7, 8, 9, 11, 13, 19, 20, 22, 24}.
Both have seven QR sites. Full named translate-pair autocorrelations for a=1,...,26 are (13,5,7,4,5,6,7,10,6,5,8,5,4,7,7,5,6,7,7,10,5,5,6,8,6,5). The histogram of intersections of {a,2a,3a} with C is (5,3,18,0), and with D is (0,18,3,5), bins 0,1,2,3. Exactly zero versus five good multipliers, even though every two-point named contact and both first two intersection moments agree. The physical speed sets are the complements; this assertion concerns only the p=53 grid. The continuous theorem above independently supplies a global max distinction without pretending that this grid census gives the whole continuous max.

The pairwise collision resembles the [peer's all-fixed-order blocker overlap collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798260088388409), but uses exact reciprocal ratios in continuous measure and half-complement symmetry in the finite grid. Related old [reciprocal four-channel kernel](https://github.com/eliottcassidy2000/math/blob/82d086e6d81b7e407aa0efe726d0be42725f5c4e/05-knowledge/results/reciprocal_four_channel_kernel_20261004.md), [involution atlas](https://github.com/eliottcassidy2000/math/commit/5a7737a16569e8c4186856f9c4eaa1651b231a77), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183). No unrestricted LRC proof, and the additional primitive compact covering branch remains open.

## Reproducible finite collision
```js
const p=53,m=26,can=x=>Math.min(x%p,p-x%p),full=(1<<26)-1;
let E=Array.from({length:m},(_,a)=>[1,2,3].reduce((z,j)=>z|(1<<(can((a+1)*j)-1)),0));
let best=-1,bestx=0,counts=0;
for(let x=(1<<13)-1;x<(1<<26);){let a=0,b=0;for(let e of E){a+=((x&e)===e);b+=((x&e)===0)}if(a===0&&b>0){counts++;if(b>best){best=b;bestx=x}}let lo=x&-x,y=x+lo;x=y|(((x^y)>>>2)/lo|0)}
if(best!==5||counts!==123032)throw Error([best,counts]);
const shift=(x,a)=>{let y=0;for(let i=0;i<m;i++)if(x&(1<<i))y|=1<<(can(a*(i+1))-1);return y};
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const Y=shift(full^bestx,2);
for(let a=1;a<=m;a++)if(pop(bestx&shift(bestx,a))!==pop(Y&shift(Y,a)))throw Error(a);
```
