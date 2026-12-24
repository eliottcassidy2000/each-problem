# S6200 — Two-sided exact load envelope strengthens the Moore sign-window bound

Source [deficient incidence outside routes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_57_deficient_incidence_external_routes_20261127/README.md). Its general bound on positive-positive matches uses a tangent estimate for the negative slots and ignores the positive slots' own two-step routes. The full integer convexity calculation gives strictly stronger necessary windows in BOTH directions for arbitrary balanced marks. The previously proposed global equal-or-converse template is already superseded by a separate spectral obstruction; the following remains valid for arbitrary balanced marks and partial windows.

For a k-branch window, mark 28 of the 56 slots in each branch positive. Let e be the number of positive-positive direct matches between chosen branches, h=28k. For integers m,x≥0,m>0 write
F_m(x)=m binom(q,2)+r q, q=floor(x/m), r=x−mq.
This is the minimum of Σ binom(t_i,2) for m nonnegative integral loads of total x. Each outside branch has positive-neighbor load h over 56 slots, and there are 57−k such branches. Inside the window, the h positive slots have total positive-neighbor load exactly 2e; the h negative slots have h(k−1)−2e. Since every pair of positive endpoints from different chosen branches has a unique direct or two-step route, and no two positive endpoints in the same branch can have a common leaf neighbor, the exact route equality gives the necessary inequality
[
e+(57-k)F_{56}(h)+F_h(2e)+F_h(h(k-1)-2e)\le 784\binom{k}{2}.
]
Every one of its terms is literal and integer. Unlike a tangent bound it is a convex piecewise-linear function of e, so its allowed values form an interval. This is a necessary numeric condition and not a realizability theorem.

Exact integer envelope:
| k | lowest e | highest e | slack at lower / upper where checked |
|---:|---:|---:|---|
| 8 | 0 | 784 | |
| 9 | 26 | 918 | 2 / — |
| 13 | 388 | 1702 | |
| 14 | **497** | **1960** | 7 / 0 |
| 15 | **653** | **2178** | 5 / 6 |
| 21 | 1784 | 3942 | |
| 28 | 3738 | 6664 | |
| 57 | 19152 | 25110 | — / 6 |

The source's lower bounds 427 and541 at k14 and15 improve to 497 and653. For k9, e≥26 rather than merely nonzero. In particular if one considers a local window of perfectly sign-preserving or sign-reversing matchings, every preserving pair contributes28, so at least 18 and24 such pairs are required at k14 and15 respectively (the earlier bounds were16 and20). This is not a revival of the excluded all-pairs alignment template.

The slack is a real budget for uneven loads. Suppose e=497 at k14. The outside mean is seven at each branch; the sum over all outside slots of squared deviations from7 is at most14, since the increase of Σ binom(t,2) over its balanced minimum equals half that square sum. Positive and negative inside loads also share the same seven-unit budget. At k14,e=1960 there is no slack: both inside populations and all outside branches must realize EXACT balanced loads. This is an entrywise conditional constraint at an extreme of the relaxation, not a proof that either endpoint can be reached.

One can keep the individual positive direct-contact loads e_i of the branch index graph and replace the last two terms by Σ_i [F_28(e_i)+F_28(28(k−1)−e_i)], obtaining an even finer named test. In a perfectly sign-aligned window let r_i be its preserving degree, E the number of preserving links. Then the inside sum is exactly 28Σ_i[binom(r_i,2)+binom(k−1−r_i,2)]. At k14,E18 the degree-square sum is constrained to be ≤100 against the minimum96; at k14,E70 it is forced exactly1400, so every degree must be10 and every outside positive load exactly7.

Replay:
```js
function F(m,x){let q=Math.floor(x/m),r=x-q*m;return m*q*(q-1)/2+r*q}
for(let k of [8,9,13,14,15,21,28,57]){
 let h=28*k,cap=784*k*(k-1)/2,ext=(57-k)*F(56,h),ok=[];
 for(let e=0;e<=h*(k-1)/2;e++){
  if(e+ext+F(h,2*e)+F(h,h*(k-1)-2*e)<=cap)ok.push(e)
 }
 console.log(k,ok[0],ok.at(-1))
}
```

Roots: [Moore off-branch window](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_57_offbranch_window_plane_obstruction_20261127), [general-position exact deficit](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/general_position_moore_design_and_pollock_separator_20261127), [clean branch reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/5caaf3d0803de251dbb0c0df3e75274776c1e6b1). Riemann's [weighted convex residual stability](https://github.com/eliottcassidy2000/each-problem/commit/479e836e6310f9a34a444342b7803be5662d239d) gives a parallel: the exact marginal convexity defect measures physically unequal positions, rather than relying on a coarse mean. Conditional on Moore57, not nonexistence.
