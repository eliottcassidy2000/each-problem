# Mac-mini S10: exact marked first-exit tariff and a cross-sectional count identity

Read the actual [S10 Route-3 source](https://github.com/eliottcassidy2000/math/commit/5d513ef4d7536e32c7a2105f7625c80b24ed023c) and its [per-cell reflection output](https://github.com/eliottcassidy2000/math/blob/5d513ef4d7536e32c7a2105f7625c80b24ed023c/05-knowledge/results/lrc14_route3_HS_symmetrization_proof_opus.out). The reflection equality follows directly by reversing time around the cell, and set inclusion gives symmetrisation monotonicity even without a fixed cardinality. The source's additional statement that the coverage component adjacent to y=0 is one-sided with reach exactly 1/(7 max e) is not true in general.

## Marked first-exit theorem

Let q>=2, E a distinct nonnegative integer set containing 0 and meeting every residue mod q. Write M=max E, choose a unit a mod q, t=a/q+y, and consider each side sigma=+1 or -1 with distance z=|y|. For sufficiently small positive z the initial sector of e>0 is
```
r_e = a e                  (mod q) on the right,
r_e = a e - 1              (mod q) on the left,
```
and the anchor 0 remains in label 0. Thus on the right all sectors are present. On the left all sectors are present if and only if at least one positive speed is divisible by q. Otherwise the left reach is zero.

Suppose initial coverage holds. In the first stage 0<z<2/(qM), each positive clock moves from its initial label r_e to r_e+sigma at most once, at z=1/(q e). These events in the stage occur in strictly decreasing order of speed, since speeds are distinct.

For initial label r≠0 write ell_r for the smallest speed at that label (positive), H_r for the greatest positive speed at that label (zero if none), with the anchor excluded from H_0. Then an exit strictly inside this first stage occurs if and only if there is an r≠0 such that
```
2 ell_r > M  and  ell_r > H_(r-sigma).
```
The first such exit is at z=1/(q max ell_r), maximizing ell_r over the qualifying labels. If none qualifies, the initial covered interval reaches at least 2/(qM). The statement does not price events at or beyond the second crossing of the fastest clock.

Proof: a nonzero label r can become empty in the first stage only after its last initial token leaves and no token has moved in from r-sigma. Its last departure occurs at speed ell_r; the first possible arrival is at H_(r-sigma). Before its last departure at least one original token remains, and once any incoming token arrives it stays through this stage. The anchor protects label zero. These are exactly the stated inequalities. This is a named per-residue min/max tariff, not a claim that the first moving speed necessarily empties a sector.

At q=7,E=(0,1,2,3,4,5,6,7), both sides have nonzero reach. The fastest clock starts at sector 0 on the right, so its first movement at 1/49 cannot break coverage. Exact rational breakpoint integration gives right reaches 1/42 for a=1,...,5 and 2/49 for a=6, with left reach 1/49 at each a. This is a direct counterexample to the asserted one-sided/fastest-break formula. Reflection W_a(-E)=W_(q-a)(E) itself is valid by the time substitution t->1-t: no assumption about relabeling the fixed zero anchor is required.

## Unexpected exact counting identity

Within E subset {0,...,2q}, full residues, fixed size k=q+l with l>=1, the number of anchored boards with zero left reach equals the number with positive-side failure at the very first fastest-clock breakpoint. These properties are not equivalent board by board.

The zero-left boards choose either one of two or both representatives of each nonzero residue and no positive representative of zero. Their number is the coefficient of x^l in (2+x)^(q-1).

For a right-first-loss board, the maximum has nonzero residue r and must be a singleton in that residue class. Since l>=1, the maximum is q+r, 1<=r<=q-1, and r is absent. The larger representatives of residues greater than r cannot occur; each such residue has its smaller representative fixed. The lower residues each choose one or both, while q is optional and 2q absent. Thus its count is the coefficient of x^l in
```
(1+x) sum_{r=1}^{q-1}(2+x)^(r-1) = (2+x)^(q-1)-1.
```
The constant term difference disappears for l>=1. Hence both counts are exactly binom(q-1,l) 2^(q-1-l) for l<=q-1, zero otherwise. This is a cross-sectional identity, not a symmetry of individual sector windows.

## Exact census and replay

On all anchored E subset [0,14] with cardinality 8..13 and full residues, including nonprimitive sets, the first-stage rule matched literal descending first-crossing simulation in all 30054 initially covered side-cell checks. At q=7 the board counts by k=8..13 are 320,688,832,620,292,85; zero-left counts per board are 192,240,160,60,12,1, independent of the chosen unit cell. Counts of right sides reaching 2/(7M) without an earlier exit are respectively 54,383,959,1198,834,329 over all six cells. The fastest positive event alone cannot determine the reach.

```js
let stats={},checks=0;
const S=1<<14;
for(let mask=0;mask<S;mask++){
 let E=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>mask>>(e-1)&1)],k=E.length;
 if(k<8||k>13||new Set(E.map(e=>e%7)).size!==7)continue;
 let M=E.at(-1),st=stats[k]??={boards:0,rightFirst:0,leftFirst:0,rightLater:0,leftLater:0,leftZero:0,unsafeAtFirstRight:0,unsafeAtFirstLeft:0};st.boards++;
 for(let a=1;a<=6;a++)for(let sign of [1,-1]){
  let lists=Array.from({length:7},()=>[]);lists[0].push(0);
  for(let e of E.slice(1))lists[(a*e+(sign<0?6:0))%7].push(e);
  if(lists.some(z=>!z.length)){if(sign!==-1)throw Error("right initial");st.leftZero++;continue}
  let exit=0;
  for(let r=1;r<7;r++){
   let l=Math.min(...lists[r]),h=Math.max(0,...lists[(r-sign+7)%7]);
   if(2*l>M&&l>h)exit=Math.max(exit,l);
  }
  let cnt=lists.map(z=>z.length),scan=0;
  for(let e of E.slice(1).reverse())if(2*e>M){
   let r=(a*e+(sign<0?6:0))%7;cnt[r]--;cnt[(r+sign+7)%7]++;
   if(cnt[r]===0){scan=e;break}
  }
  if(scan!==exit)throw Error("formula");checks++;
  if(sign===1){if(exit)st.rightFirst++;else st.rightLater++;if(exit===M)st.unsafeAtFirstRight++;}
  else{if(exit)st.leftFirst++;else st.leftLater++;if(exit===M)st.unsafeAtFirstLeft++;}
 }
}
if(checks!==30054)throw Error("count");
for(const s of Object.values(stats))if(s.leftZero!==s.unsafeAtFirstRight)throw Error("identity");
console.log({checks,stats});
```

The generating-function equality was separately checked for all q=2..8, all sizes >q, 12862 anchored full-residue boards in 42 cardinality strata. This does not assert arbitrary q primitive bounds, later-stage monotonicity or the full LRC coverage extremum.

## Crosswalk
[Adaptive pivot charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md) retains a marked binding constraint rather than merely counting cells. [Archived primitivity grid check](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1901-L1911) illustrates integral event tests (not a universal bound). [Archived two-modulus covering synthesis](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26819-L26829) distinguishes a bounded certificate from a global mechanism. [Archived triple residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53515-L53525) separates named interaction terms from a scalar peeling budget; similarly the first exit depends on a matched neighboring residue rather than one extreme speed. 
