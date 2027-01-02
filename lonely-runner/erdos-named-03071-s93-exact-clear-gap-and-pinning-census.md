# Transfer 789: exact open-gap compiler, sharpened spread tower, and q13 pinning audit

Source [opus July 5 S93](https://github.com/eliottcassidy2000/math/commit/946fc9c3d97e94462c4d1f9f9007bdb70afdb6c2), logical index 3071. Personally read the three actual Lean files [LRCClearCert](https://github.com/eliottcassidy2000/math/blob/946fc9c3d97e94462c4d1f9f9007bdb70afdb6c2/04-computation/lean/TournamentH7/TournamentH7/LRCClearCert.lean), [LRCDescentSurface](https://github.com/eliottcassidy2000/math/blob/946fc9c3d97e94462c4d1f9f9007bdb70afdb6c2/04-computation/lean/TournamentH7/TournamentH7/LRCDescentSurface.lean), and [LRCTowerLift](https://github.com/eliottcassidy2000/math/blob/946fc9c3d97e94462c4d1f9f9007bdb70afdb6c2/04-computation/lean/TournamentH7/TournamentH7/LRCTowerLift.lean). This is source reading and independent mathematical refinement, not a Lean kernel replay.

## Constant-size exact clear-component certificate

For positive integer w,Q,L and integer A, the open interval (A/Q,(A+L)/Q) is pointwise strictly 1/13-clear for w iff both of these integer comparisons hold, with m=floor(wA/Q):

  13wA >= Q(13m+1),
  13w(A+L) <= Q(13m+12).

Indeed scaling by w maps the interval to a connected open interval; the complement of the closed bad teeth is the union of disjoint open gaps (j+1/13,j+12/13). The entire open interval must lie in one gap, with equality permitted at its endpoints. Its first endpoint identifies j=m uniquely. Conversely the two weak endpoint inequalities imply strict clearance at every INTERIOR point. The archive's toothMiss uses strict inequalities for the endpoints and is a sound sufficient certificate (its proof is consistent); it is not an iff. This replacement uses one Euclidean quotient and two comparisons per speed, independent of the tooth-count window, and retains cases with equality at an endpoint. In 116250 exact test rows, 7858 admit the exact certificate but only 7727 admit the stricter source certificate.

## A sharp entry improvement

For arbitrary 0<rho<1/2 and w>0, every scaled interval [wa,w(a+L)] of length at least 2-2rho contains a whole closed good-gap [j+rho,j+1-rho], with its interior strictly good. Choose j=ceil(wa-rho); j+rho>=wa and j+1-rho<wa+2-2rho. The source's gap_interior_strict uses ceil(wa+rho) and the sufficient length 2; choosing the left-corrected index yields the sharper 2-2rho. Sharpness for a whole gap: begin epsilon after a good-gap left endpoint, so the next complete gap cannot end before distance 2-2rho-epsilon. This sharpness is about the whole gap, not the much weaker existence of one clear point.

The same induction as spread_tower_strict now works with entry w_1 L>=2-2rho and adjacent ratios (1-2rho) w_(j+1)>=(2-2rho)w_j, since each extracted interior gap has actual length (1-2rho)/w_j. At rho=1/13 these become entry 24/13 and ratio 24/11 (formerly 2 and 26/11). The pointwise base-clear premise is still required. No certificate tables for arbitrary base families or unrestricted LRC are claimed.

## Exact q13 pinning census

At denominator 13, a set of lifted residue positions S is a (nonstrict) 2-net iff the complement of pS in Z/13 is independent on the residue cycle. For p=1 this forces 1 and12 lifted; for general p it forces p^{-1} and -p^{-1}. The complement includes the anchored 0 and b=|B| unlifted positions. Remove 0 and its two neighbors. The remaining 10-vertex path must contain b pairwise nonadjacent vertices, giving binom(11-b,b). Accordingly the exact per-numerator counts for b=5,4,3 are 6,35,56. Across all twelve numerators the respective distinct base counts are 36,180,204. These are candidate positional charts, not claims that their entire good sets are covered.

For b=5 a concrete pinned, actual seven-lift component is obtained as follows: W≡11 mod13, W large and coprime to 11; choose the lifts W+11j for j=0,...,6. Their residues are 11,9,7,5,3,1,12, giving base B={2,4,6,8,10}. Around t=1/13, all six gaps of size 2/13 have slope -11, the gap of size 1/13 has slope +66. Thus the literal lift cluster is an all-phase cover throughout [1/13,67/858], width1/858; the base is strictly clear there. For any t in the interval every common phase Wt has a nearby offset, so this is physical coverage for every such W. The source's zero-failure avoidance table, if correct on other components, does not imply absence of q13 resonances in b=5. A per-family metric argument must retain all positional marks and numerators.

## Exact replay

```js
let cnt=0,sharp=0,old=0;
for(let w=1;w<=15;w++)for(let q=1;q<=25;q++)for(let A=-15;A<=15;A++)for(let L=1;L<=10;L++){
 let m=Math.floor(w*A/q),ok=13*w*A>=q*(13*m+1)&&13*w*(A+L)<=q*(13*m+12),br=true,strict=true;
 for(let k=Math.floor(w*A/q)-1;k<=Math.ceil(w*(A+L)/q)+1;k++){
  if(!(13*w*(A+L)<=q*(13*k-1)||q*(13*k+1)<=13*w*A))br=false;
  if(!(13*w*(A+L)<q*(13*k-1)||q*(13*k+1)<13*w*A))strict=false;
 }
 if(ok!==br)throw Error("clear");cnt++;if(ok)sharp++;if(strict)old++;
}
if(cnt!==116250||sharp!==7858||old!==7727)throw Error("certificate counts");
const fixed={3:56,4:35,5:6},all={3:204,4:180,5:36};
for(let b=3;b<=5;b++){let u=new Set();for(let p=1;p<=12;p++){let n=0;for(let mask=0;mask<4096;mask++){
 let c=0;for(let i=0;i<12;i++)c+=(mask>>i)&1;if(c!==b)continue;
 let missed=1;for(let i=1;i<=12;i++)if(mask>>(i-1)&1)missed|=1<<(p*i%13);
 let good=true;for(let i=0;i<13;i++)if((missed>>i&1)&&(missed>>((i+1)%13)&1))good=false;
 if(good){n++;u.add(mask)}
}if(n!==fixed[b])throw Error("fixed");}if(u.size!==all[b])throw Error("union");}
console.log("PASS");
```

The [previous exact physical telescope](https://github.com/eliottcassidy2000/each-problem/commit/1ff66d6d3edc5cf127b801de31565ac626307e3b) and [1:2 locking obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c1e21193ac46ddeb910e13bbb77a5daf0abee432) remain distinct from the formal consumer here. A proved conditional assembly does not automatically provide its required actual clear component.
