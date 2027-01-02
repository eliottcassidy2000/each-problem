# Transfer 2592 — calibration-fiber census for the C27 unital splice

Actual S140 [code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_c27_unital_block_lift_codex_s140.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_c27_unital_block_lift_codex_s140.out), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-c27-unital-block-lift-codex-s140.md), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48117). The original calibrated labeling exhibits a disjoint AP/GW-petal product and a near/K33-linked chain, but explicitly admits noncanonical labeling. We quantify exactly how much of that structure is forced by the anchor, and exhibit an extra third-order ambiguity within the calibrated fiber.

## The calibration and the result

Fix a block A of the actual Hermitian 2-(28,4,1) unital over GF(9), a marked point h of A and fix the other three labels on A. Name h=H12 and A={AP,GW,H12,D3}. For the new label D9 choose any point w outside A, set N=block(h,w). For petal10 choose an ordered pair H10,D7 whose completion P is disjoint from A. Likewise choose an ordered pair H13,D1 whose completion Q is disjoint from A and distinct from P. The five labels outside A (w,H10,D7,H13,D1) must be distinct. This imposes the anchor and disjoint-petal conditions from the archived search, but does **not** impose its specially chosen N–P intersection.

For every one of the 252 marked anchor flags (A,h), there are exactly 2,160,000 such partial calibrations; each has the same 19! extensions to all remaining point labels. The full three-block intersection profile has the following exact histogram per flag. Here each bit records a nonempty intersection; any two distinct blocks share at most one point.

| N∩P | N∩Q | P∩Q | all three | partial calibrations |
|---:|---:|---:|---:|---:|
|0|0|0|0|331776|
|0|0|1|0|295488|
|0|1|0|0|285120|
|0|1|1|0|266112|
|1|0|0|0|285120|
|1|0|1|0|266112|
|1|1|0|0|221184|
|1|1|1|0|88128|
|1|1|1|1|120960|

In particular the AP/GW-vs-petal10 splice is disjoint by assumption in this calibration class, but the near/K33-vs-petal10 splice is linked only in fraction 284/625 of the admissible calibrations. It shares specifically the label D9 in fraction 23/250. No link of that kind is forced by the unital axioms alone. Even if all three off-anchor blocks pairwise intersect, they can be concurrent (one shared physical point) or form a triangle of three separate shared points. Conditional on the pairwise all-intersected read the concurrent fraction is 70/121. This is a named higher-order ambiguity surviving the entire pairwise intersection chart.

## Counting method

For a fixed A,h there are 8 other blocks N through h, and 3 choices w∈N outside A, as every point is on 9 blocks. There are exactly 63−1−4·8=30 available disjoint petal blocks.

Before the second petal is chosen, 15 of those 30 P meet N (each of its three outside points lies on 5 blocks disjoint from A, and no such block contains two points of N). The other 15 are disjoint. For fixed w, five P contain w; they have 3·2 choices of H10,D7. The other ten intersecting P have 4·3 choices, as do the 15 disjoint P. Thus without the second petal constraint the fraction linked is 150/(150+180)=5/11, and the fraction linked specifically at w is 30/330=1/11. The second petal produces the nontrivial bias recorded above.

For the full count, fix w,N and ordered distinct P,Q from the 30 disjoint blocks. Put p=|P\{w}| and q=|Q\{w}|. There are p(p−1)q(q−1) ordered choices ignoring collisions between petal labels. If P,Q intersect at a surviving point x≠w, precisely 4(p−1)(q−1) of these use x in both labelled pairs (two choices for its position in each, and arbitrary other member). If they are disjoint or meet only at w, there is no such collision. Hence the exact multiplicity is

    p(p−1)q(q−1) − 4(p−1)(q−1)·1[(P∩Q)\{w}≠∅].

This uses pair uniqueness, not an independence heuristic. Sum over the 24 choices w and 30·29 ordered petal blocks. There are 20,880 structural tuples per flag, 5,261,760 over all 252 flags. The table is identical at every flag. An independent literal recursion over all distinct ordered labels for a named flag confirms all nine counts, 2,160,000 assignments.

## Replay

Take the archived source's actual build_unital() (not a random balanced design) to obtain array B of 63 four-point sets, numbered 0,…,27. For example its own Python function yields JSON with:
```python
import json
from lrc14_c27_unital_block_lift_codex_s140 import build_unital
_,blocks,_,_=build_unital()
print(json.dumps([list(b) for b in blocks]))
```
Then the following integer-bitmask routine checks every flag. No floating-point geometry or sampled calibration.

```javascript
const ms=B.map(a=>a.reduce((s,v)=>s|(1<<v),0));
let ref=null,markRef=null,checks=0;
const canon=k=>JSON.stringify(Object.entries(k).sort());
for(let ai=0;ai<63;ai++){
 let A=ms[ai],outside=ms.map((b,i)=>[b,i]).filter(([b])=>!(b&A));
 for(let h of B[ai]){
  let K={},M={},tot=0;
  for(let ni=0;ni<63;ni++){
   let N=ms[ni];if(ni===ai||!(N&(1<<h)))continue;
   for(let w of B[ni]){if(w===h)continue;let bit=1<<w;
    for(let [P,pi] of outside)for(let [Q,qi] of outside){
     if(pi===qi)continue;
     let bp=!!(P&bit),bq=!!(Q&bit),p=4-Number(bp),q=4-Number(bq);
     let pn=!!(P&N),qn=!!(Q&N),pq=!!(P&Q),tr=!!(P&Q&N);
     let z=p*(p-1)*q*(q-1)-((P&Q&~bit)?4*(p-1)*(q-1):0);
     let k=[+pn,+qn,+pq,+tr].join(""),n=[+pn,+bp,+qn,+bq].join("");
     K[k]=(K[k]||0)+z;M[n]=(M[n]||0)+z;tot+=z;checks++;
    }
   }
  }
  if(tot!==2160000)throw Error("total");
  if(ref===null){ref=canon(K);markRef=canon(M)}
  else if(canon(K)!==ref||canon(M)!==markRef)throw Error("flag");
 }
}
if(checks!==5261760)throw Error("checks");
console.log(ref,markRef);
```

As an independent check (separate direct-loop replay at flag0), enumerate ordered distinct point pairs in each of P,Q, reject assignments if they reuse w or each other, and increment one count per literal five-label assignment. It agrees exactly.

Three archive lenses: [hidden-cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [shifted incidence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The peer's Petersen/F16 frame seam likewise distinguishes a literal common-site mark from a scalar adjacency read. Our table shows a concrete failure of the pairwise-only splice observer even after AP/GW calibration. No physical runner state-lift follows from counting unital labelings.
