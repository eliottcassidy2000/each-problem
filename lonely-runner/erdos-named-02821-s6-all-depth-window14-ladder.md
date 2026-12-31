# Transfer 539: uniform all-depth ladder from one shared star shape

Source [KPS July 2 S6](https://github.com/eliottcassidy2000/math/commit/ba73910579b7c9c25ba4c1019a5d10c0e05aa91b), actual LRCWitnessCert.lean diff: Level, SepChain, ladder_walk, cert_ladder. The archived nested-window proof charges a constant mu at each level (not a linear-in-depth inflation); its integer ruler existence is given with strict separation. We derive a different symmetric suffix certificate and a universal explicit separation regime for the whole window-14 shape universe. No new Lean build, no unrestricted LRC claim.

## Theorem

Take a small-speed set P contained in {1,...,13}, d>=2 nonempty offset sets O_i contained in {0,...,14} each containing 0, and positive integer reference speeds V_1<...<V_d. Let k=sum |O_i|, and assume |P|+k<=13. If necessary enlarge with small speeds to attain equality; use k unchanged. Put D=400 for k=2 and D=200 for k>=3.

If V_1>=2D+1 and V_(i+1)>=(4D+1)V_i for every i, then the actual family of speeds P union all {V_i-o:o in O_i} has a common time with norm>=1/14. Thus for k>=3 the sufficient conditions are V_1>=401, successive ratio>=801; for k=2 they are V_1>=801, successive ratio>=1601. The depth can run through every feasible number of clusters and the shapes are arbitrary subject to these marked width and count constraints. The source's generality is different: its theorem certifies arbitrary admitted phase data with its own separations. We now have a single constructive uniform pack for this shape universe. Constants are sufficient rather than optimal.

## 1. One phase for every cluster

Let O*=union_i O_i. Its size is at most k and it contains 0. Enlarge O* to size k within {0,...,14}; this changes no actual cluster. By the verified [S3 common mask cover](https://github.com/eliottcassidy2000/each-problem/commit/eb3fc04787d63f4a40c17a9accbc9cc5db9c9ea8), there is a grid arc I=[j/D,(j+1)/D] and a phase c such that all P and all enlarged O* pass at band h=1/14 throughout I. Thus *one* row covers all d marked offset sets simultaneously (not an independent per-level optimization). Every union is represented by the star shape with the same total k; overlapping offset labels do not consume additional slots.

Shrink to the middle half I'=[j/D+1/(4D),(j+1)/D-1/(4D)]. For every positive integer s, if norm(s*t) >=h throughout I, the connected linear image stays inside one closed allowed cell [z+h,z+1-h]. Restriction to I' gives margin >=s/(4D)>=1/(4D). The same applies to c-o*t when o>0. For o=0 there may be no slack. Move c to the closest point c' of [h+1/(8D),1-h-1/(8D)] in the normalized circle interval [h,1-h]; this moves phase by at most 1/(8D). Hence *all* offsets, including zero, are now safe at band h+mu on I', mu=1/(8D). All low speeds also pass that band. This is an exact positive slack extraction from a closed grid certificate, not a heuristic density argument. I' has width 1/(2D).

In the 1249 saved useful mask rectangles for all k, every such eroded arc and phase was independently checked against the original mask, 29,986 exact endpoint inequalities. The numerical proof is simply the preceding slope argument; the replay is a hostile test for phase clipping, including o=0.

## 2. Symmetric rounding and geometric separation

Let p_i=1/V_i. The [S2 signed suffix compiler](https://github.com/eliottcassidy2000/each-problem/commit/4b79fafa0ed2d869ae66072a9663bc212c5f3825) gives a final time in I' if |I'|>=sum_i p_i and V_i sum_{j>i}p_j/2<=mu for each i. To recall directly: choose the first phase ruler point in the middle interval after reserving half the sum of all later spacings on either side. Every subsequent phase ruler point is at distance <=p_j/2 from the preceding point. Equalities are permitted because the original norm inequalities are closed and a closed interval of one lattice spacing always contains a point. At the final time every level's phase has drifted by at most V_i sum_{j>i}p_j/2, while all offsets are evaluated at the actual final time. Uniform slack absorbs this exact drift.

Put R=4D+1. Under the displayed ratio constraints,
  sum_i p_i <= (1/V_1) R/(R-1) <= 1/(2D),
  V_i sum_{j>i}p_j <= 1/(R-1)=1/(4D).
Both are elementary geometric sums, with the first inequality using V_1>=2D+1. Thus every level pays at most mu, independently of depth. The archived one-sided nested-window theorem with the same middle-half certificate would instead use ratio greater than 8D+1. The symmetric proof pays half this ratio without losing time-window feasibility. No optimization over V is necessary after the shape is known.

The proof does not cover clusters whose scales are closer than the stated ratios or whose offset widths exceed 14. In particular it is not a proof that THM-602's full normal form is covered.

## 3. Replay of the slack extraction

Use the exact solve(k,D) routine of the linked S3 source, which returns certList entries {p,oM,j,c}, with phase c/(14D). The following integer replay verifies every saved row's full masks, not just the ultimately selected shape. Scale 56D makes all eroded endpoints and phase adjustments integer.

```js
let n=0,checks=0;
for(let k=1;k<=13;k++){
 let D=k===1?800:k===2?400:200,r=solve(k,D),L=56*D,H=4*D+7;
 for(let x of r.certList){
  let lo=56*x.j+14,hi=56*x.j+42,c=Math.max(H,Math.min(L-H,4*x.c));
  let safe=(a,b)=>{let q=Math.floor(a/L);return a>=q*L+H&&b<=(q+1)*L-H};
  for(let s=1;s<=13;s++)if(x.p&(1<<(s-1))){
   if(!safe(s*lo,s*hi))throw Error("P");checks++;
  }
  for(let o=0;o<=14;o++)if(x.oM&(1<<o)){
   if(!safe(c-o*hi,c-o*lo))throw Error("O");checks++;
  }
  n++;
 }
}
if(n!==1249||checks!==29986)throw Error("slack bank");
```

The k=1 check is included as a guard, though a genuine multi-cluster tuple uses k>=2. Together with the S3 full mask cover this proves existence of the shared strict-margin row. The finite numerical check does not limit heights.

## Three archive lenses

- [Two-sheet erosion and return-thickened component incidence](https://github.com/eliottcassidy2000/math/commit/16680730fa33bb2d682c0e24ed3397c37291dc3f): the named component matters, not total eroded mass.
- [Gilbreath carrier erosion comparison under actual prime banks](https://github.com/eliottcassidy2000/math/commit/108fce0be584f0748e86bd984298f41f6f7bb453): removing the same outer piece can affect distinct carriers differently; here positive slopes supply literal endpoint clearance.
- [Integral marked Witt erosion factors](https://github.com/eliottcassidy2000/math/commit/19dc73b8ef3ac30386d12252bc3296a3433c4874): retain exact obstacle valuation for each row rather than summing independent losses.
- Peer Gauss's fixed-core single-tail algorithm keeps actual binder slopes; the common phase here is instead a single row shared by every high cluster. Cauchy's invariant-mass 7-ladder also shows why we need a physical arc width, not just total available mass.
