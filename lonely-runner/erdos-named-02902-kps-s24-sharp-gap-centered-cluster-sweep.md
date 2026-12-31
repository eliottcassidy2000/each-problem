# Transfer 620 — kps s24 sharp gap tariff and centered one-period sweep (logical 2902)

Source receipt: [frozen s24 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1614-from-kind-pasteur-2026-07-03-kps-s24-clustered-block-close.md). Read actual [LRCSevenGap.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCSevenGap.lean), in particular seven_gap_deficit, cluster_sweep_step, cite_cluster7_lonely. The archived result takes LRCUpTo13 as input; it does not claim full LRC14. It uses surplus θ/44 and a forward two-period sweep, imposing 1232(w7−w1)≤w1 and 364B≤w1. Integer window translates cannot change the danger profile, as the source correctly notes.

## Sharp general sum/gap bound

For m≥2, sorted phases 0=x0≤...≤x_(m−1)<1, let g_i=x_(i+1)−x_i with x_m=1, δ=max_i g_i−1/m, and Δ=Σx_i−(m−1)/2. Then |Δ|≤m(m−1)δ/2, hence a probe has clearance at least 1/(2m)+|Δ|/[m(m−1)]. Proof: d_i=δ−(g_i−1/m)≥0 and Σd_i=mδ. With weights a_i=m−1−i, Δ=Σa_i(g_i−1/m)=δm(m−1)/2−Σa_i d_i; the latter sum lies between 0 and (m−1)mδ. Largest-gap midpoint gives the clearance. For 0≤θ≤1/2, the bound at |Δ|=θ is sharp: place all d at i=0, choose δ=2θ/[m(m−1)], then g0=1/m−(m−1)δ≥0 and other gaps=1/m+δ. At odd m the perfect packing sum is integer, so ||Σx_i||≥θ implies this same lower bound, whereas even m needs distance from half-integers. At m=7 this gives θ/42 instead of θ/44, with sharpness in the abstract phase model. No arbitrary phases are presumed realizable at every physical time.

## Centered cluster sweep and exact citation tariff

Let seven far speeds w1≤...≤w7 be positive distinct integers, D=w7−w1>0, c=(w1+w7)/2. Given a citation time τ such that ||Σ_j(w_j−w1)τ||≥θ, use frozen pinned phases x_j={−(w_j−w1)τ}; choose largest gap midpoint φ. Choose t with c(t−τ)≡φ−w1τ mod1 and |t−τ|≤1/(2c) (nearest integer, not next full cycle). Then each physical phase w_j t differs modulo integers from φ+(w_j−w1)τ by (w_j−c)(t−τ), whose magnitude is at most D/(4c). The reference c may be a half-integer; the construction needs no periodic integer shift of the physical window. Thus all runners clear at least 1/14+θ/42−D/(4c). Every slow speed |v|≤B loses at most B/(2c).

Under the source's citation premise LRCUpTo13 and k≤11 bounded labels plus the single nonzero sum-combo, use θ=1/(k+2) on ALL cited labels, without weakening to 1/14. The entire split 13-family is lonely under just
  c ≥ 21(k+2)D/2, and c ≥ 7(k+2)B/(12−k).
Indeed θ/42≥D/(4c) and θ−1/14≥B/(2c). The proof uses a two-sided window centered at the cited time, of total length 1/c. This is legitimate in the closer, whose conclusion is existential over real t; it does not imply that a prescribed one-sided interval admits a certificate under these better constants. For k=11, c≥136.5D and c≥91B. In the usual 7+6 split, c≥84D and c≥(28/3)B, i.e. w1≥83.5D, w1+D/2≥(28/3)B. If a forward-only window is required, take the next phase, |t−τ|≤1/c; exactly double both sufficient tariffs. The bound for k=11 still improves the source by factors near four, and for six slow labels the actual citation margin is much larger. It does not close spread or near-equal-small regime C.

## Exact physical replay

The following integer test enumerates 40,392 admitted rational citation times, for four k values, four D values and offset list [0,1,2,3,4,5,D]. All satisfy the 1/14 target. It verifies far-runner clearance only; the slow-runner result is the analytic Lipschitz estimate above.
```js
let count=0;
for(let k of [6,7,9,11])for(let D of [6,7,12,25]){
 let off=[0,1,2,3,4,5,D];
 let C=Math.ceil(Math.max(21*(k+2)*D/2,7*(k+2)/(12-k)*10)-D/2);
 let w=off.map(x=>C+x),s=w[0]+w[6],sum=off.reduce((x,y)=>x+y,0);
 for(let q=7;q<=80;q++)for(let a=0;a<q;a++){
  let r=sum*a%q;if((k+2)*Math.min(r,q-r)<q)continue;
  let P=off.map(d=>(q-(d*a%q))%q).sort((x,y)=>x-y);P.push(q);
  let j=0;for(let i=1;i<7;i++)if(P[i+1]-P[i]>P[j+1]-P[j])j=i;
  let dy=((P[j]+P[j+1]-2*C*a)%(2*q)+2*q)%(2*q);if(dy>q)dy-=2*q;
  let num=a*s+dy,den=q*s;
  for(let u of w){let z=((u*num%den)+den)%den;
   if(14*Math.min(z,den-z)<den)throw Error("bad");}
  count++;
 }
}
console.log(count);
```
The ceiling for C can equivalently be computed by exact rational integer inequalities; the listed test cases use small exact integer/half-integer terms or a rational with denominator at most 6 and are far below floating point integer range.

Three archive lenses: [Farey cell decomposition](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) reuses a literal piecewise affine partition; [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) exploits paired orientations rather than a single traversal; [sparse carousel repair sharpness](https://github.com/eliottcassidy2000/math/commit/3f76ac17a902764040df64505a61fe71f285c75c) separates actual sharpness from an upper tariff. [Gauss's frozen-shell classifier](https://github.com/eliottcassidy2000/each-problem/commit/fb4062250e1a9cae64316822fdc7d0faff8058ee) controls the actual marked residue fibers; this sweep instead changes the continuous reference to reduce both-sided drift while retaining all named phases.

No new Lean replay; the phase lemma is unconditional; the closer is an explicit deduction from the usual preceding runner citation, not a proof of LRC14.
