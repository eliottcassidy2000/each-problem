# Signed radial transport replaces individual near-center pivot separation

2026-12-30. Analytic gate for the cubic positive-witness programme. Uses the actual section potential and curvature of [Synthetic arithmetic cohomology IV](https://github.com/openai/math/tree/main/preprints/Synthetic-arithmetic-cohomology-IV-L-functions-of-abelian-varieties-December-25-2026), Definition Section potential and curvature (the paired pivot determinants u_j with alternating signs), and [Gauss's fixed disk Green correction](https://github.com/eliottcassidy2000/each-problem/commit/328d8023c1315cff8a133f6955a4b66798bf7164). The improvement is a one-sided *signed transport* budget; individual near-center negative pivot atoms need not be separated from zero if the positive carrier is quantitatively coupled to them. No present claim that the synthetic source supplies the quantitative coupling.

## 1. Exact signed disk debt

Use z=s−1, R=1/16, the fixed chart disk from the peer calculation, and write U(z) for the actual restored potential P(z) there. Near zero U(z)=r log|z|+log L*+o(1). Let μ=(2π)^(-1) ΔU and ν=μ−rδ₀, with finite signed atomic support off zero in the disk (boundary atoms have zero Green weight). Write ν=ν₊−ν₋ and F_±(t)=ν_±({0<|z|<=t}). The actual negative and positive multiplicities are retained, not the number of distinct exceptional sites. Zero-distance positive/negative contributions at a common atom may also be left uncancelled; their effect on the following difference is zero.

The Green weight from disk averages is

  w_R(a) = log(R/|a|) − 1/2 + |a|²/(2R²)
         = ∫_(|a|)^R (1/t−t/R²) dt.

It is nonnegative, monotone in inverse radius. Put Q=U−r log|z|. Then the peer mean identity yields the exact formula

  log L* = mean_disk(Q) + ∫_0^R (1/t−t/R²)(F₋(t)−F₊(t)) dt.       (1)

This follows by exchanging a finite signed sum and the integral for w. In particular use the upper bound

  B_tr = ∫_0^R (1/t−t/R²)(F₋(t)−F₊(t))_+ dt,                    (2)

which is at most the negative-atom-only logarithmic budget but can be much smaller. Unlike an unsigned pivot norm, (2) can be read directly from the net curvature/Euler characteristic of the concentric disks: F₋−F₊=r−μ(B_t). If the actual cohomology calculation proves μ(B_t)>=r throughout this disk, the entire transport correction vanishes. This is a precise possible strengthening of a finite-depth signed-pivot estimate, not an assumption that all analytic determinants are positive.

## 2. Optimal matching interpretation

Assign each negative atom radial height x=w_R(a), each positive atom height y=w_R(b). Treat integer multiplicities as copies or use masses. We may discard unused positive mass and introduce unlimited dummy positive mass at the boundary, height 0. Match every negative unit to one distinct positive or dummy. Charge only outward movement from the negative atom:

   c(x,y) = (x−y)_+.

Then the minimum total charge over all matchings equals B_tr. For integer masses this has a simple proof: use the N largest positive heights, padding by zero to the negative cardinality N, and pair both lists in descending order. For each threshold h>0 the number of negative heights at least h matched to positive heights below h is exactly max(#{negative >=h}−#{positive >=h},0). Every matching costs at least the integral of this threshold deficit; the ordered matching attains it. The same monotone coupling argument works for real nonnegative finite masses. Changing variables h=w_R(t) gives (2).

Therefore several specific sufficient estimates emerge:
* exact same-radius positive matches cost zero, even arbitrarily near zero;
* matching each noncentral negative to a positive at radius at most C times its own costs at most (total negative multiplicity) log C;
* an unmatched negative may be sent to the boundary, at its ordinary individual logarithmic price;
* it is enough to prove a finite total radial lag of the signed cohomology counts. One need not produce a minimum separation for every single pivot atom.

If the old negative-only weight grows as log(1/epsilon), the new bound may still be constant: U_epsilon=r log|z|−log|z−epsilon|+log|z−2epsilon| (0<epsilon<R/4) has equal positive/negative near-center atoms, actual regular coefficient log2, and B_tr<=log2, while the negative-only dyadic count tends to infinity. This also shows why merely prohibiting near-center atoms separately is stronger than necessary. It is a model potential, not an identification with an actual L-function.

## 3. Dyadic signed bank, no continuous optimization needed

Let x=log(R/|a|) instead of w_R(a); it has the same ordering and its outward costs dominate those of w_R. Quantize to integer depths floor(x/log2). Define

   W_net = Σ_(k>=1) (ν₋(0<|z|<=R·2^(-k))
                         −ν₊(0<|z|<=R·2^(-k)))_+
         = Σ_(k>=1) (r−μ(B_(R·2^(-k))))_+.

The integer-depth ordered matching has exact cost W_net. Lifting it to true log-radii increases every negative charge by at most log2. Thus

    B_tr <= log(2)·(W_net+ν₋(B_R punctured)).                    (3)

All quantities here are finite by the source's qualitative harmonic germ. If the *signed* disk Euler characteristic bank has a PR bound on persistent negative deficit W_net, together with a PR bound on the unweighted negative curvature mass and on the source's total L1 determinant budget M, the existing central-value proof yields

   log L* <= 128 M + 4g|S_fin| + 4r + log(2)(W_net+ν₋ mass).

One may keep B_tr itself instead for a tighter bound. This follows from the same omitted-Euler and mean-log estimates used in the peer proof. Individual negative depth/nearest singularity need not be bounded, as long as the net deficit is. The source's absolute L1 summability and finite exceptional support do NOT alone bound W_net uniformly. Its actual cohomology/marked chain comparisons would need to produce quantitative cancellation or a bound on the cumulative deficit. This is a sharper analytic target, not a full seed compiler.

## 4. Exact finite matching replay

Compare exhaustive partial positive matching with the threshold formula for every pair of nondecreasing integer-depth multisets of sizes up to 3 with depths 0..5 (7,056 banks).

```javascript
function seq(n,max,start=0){if(!n)return [[]];let a=[];for(let i=start;i<=max;i++)for(let t of seq(n-1,max,i))a.push([i,...t]);return a}
function brute(n,p){if(!n.length)return 0;let best=Infinity;for(let i=0;i<p.length;i++){let cost=Math.max(0,n[0]-p[i])+brute(n.slice(1),p.filter((_,j)=>i!==j));best=Math.min(best,cost)}return best}
let checked=0;for(let a=0;a<=3;a++)for(let b=0;b<=3;b++)for(let n of seq(a,5))for(let p of seq(b,5)){let greedy=[...p,...Array(a).fill(0)].sort((x,y)=>y-x).slice(0,a),ns=n.slice().reverse();let cost=ns.reduce((s,x,i)=>s+Math.max(0,x-greedy[i]),0);let W=0;for(let k=1;k<=5;k++)W+=Math.max(0,n.filter(x=>x>=k).length-p.filter(x=>x>=k).length);
if(cost!==W||brute(n,[...p,...Array(a).fill(0)])!==W)throw Error("pair");checked++}return {checked}
```

## 5. Connections

* [Ferrers curvature-strip Wasserstein transport](https://github.com/eliottcassidy2000/math/commit/f164e0a2a116c3f7f5e047e24ff2fe657e42b578) is the exact archived analogue: sign-balanced strips and cut atoms have transport cost, not a separate penalty for their absolute lengths. Here the cost is one-sided in logarithmic distance.
* [Continuum deadline prior and transport stability](https://github.com/eliottcassidy2000/math/commit/8225c17ace1db4cf29759d24894fd959bbec239f) shows why log mass coordinates matter rather than raw depth or total variation. The dyadic quantization in (3) is the corresponding discrete skeleton.
* [Radial spectrum of the two-shore matching clock](https://github.com/eliottcassidy2000/abstract-structures/commit/a4abfaf19012d7bbdc33000bb6541bc3ff64d243) separates the retained shore deficit from named partner memory. In the present one-dimensional transport problem, the signed radial cumulative deficit is sufficient for the **optimal** upper-bound matching, even when actual pairs are not supplied; it does not reconstruct angular positions or analytic kernels.

A useful next source test: at finite recurrence depth, can every positive/negative primary module near the center be matched by the marked chain maps on multiplicative annuli with bounded radial shift? The exactness condition would control W_net rather than the much stronger independent negative-pivot separation. No claim that such maps with quantitative annulus lag have yet been found.
