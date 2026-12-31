# Transfer 571/5399 S105 — infinitely many genuine left-gap maxima with three divisible tails

The [S105 source](https://github.com/eliottcassidy2000/math/commit/51fc80bab2e54db28a3fc47283782ed7add6b9f1), actual [LadderPackData.lean](https://github.com/eliottcassidy2000/math/blob/51fc80bab2e54db28a3fc47283782ed7add6b9f1/04-computation/lean/TournamentH7/TournamentH7/LadderPackData.lean), instantiates one deep-well witness window at h=1/14 for speeds 1,...,12,182. Its proof is native_decide plus the dispatcher (the archived comment's literal word decide is not the actual tactic for ladderOK). This transfer develops a neighboring exact marked-corridor certificate: Kaczynski's [two-divisible-tail result](https://github.com/eliottcassidy2000/each-problem/commit/9c84f4afe1e17714a519a72c47bc7d9d2adc835a) asks whether a third divisible tail can create a genuine left-gap maximum. Yes, on an infinite family.

## The exact family

For every integer k≥3,

V_k={1,2,6,15,21k+3},   M(V_k)=(6k+3)/(21k+18),

and up to reflection the unique maximizing time is t=(6k+5)/(21k+18). The tails are all divisible by q=3. The fastest tail is on a decreasing distance branch at this maximum; speed 15 is increasing. Thus it is genuinely the *left* edge of the fastest forbidden gap and not the right-shoulder witness t=h that works for two tails.

## Proof: literal high-clearance corridor

By reflection restrict t∈[0,1/2]. For threshold h>1/4, from speeds 1,2 obtain h≤t≤(1−h)/2. Then 6t>3/2 and 6t<2+h, so 6's condition forces t≤(2−h)/6. The lower edge 6t≥1+h holds automatically. Next 15t>4−h and 15t≤(5/2)(2−h)<5−h. Therefore the 15 condition forces t≥(4+h)/15. These bounds imply h≤2/7 and, conversely, for 1/4<h≤2/7 the feasible t for the first four speeds are exactly

[(4+h)/15, (2−h)/6].

Let C=21k+3, j=6k+1. At h=2/7 these endpoints coincide (t=2/7), where Ct=6k+6/7 falls in the fast forbidden interval near j. A left boundary t=(j−h)/C meets the lower corridor endpoint at h_L=(6k+3)/(21k+18), t_L=(6k+5)/(21k+18). A right boundary t=(j+h)/C meets its upper endpoint at h_R=6k/(21k+9). Compare exactly

(6k+3)(21k+9)−6k(21k+18)=9k+27>0.

Since k≥3, h_L>1/4, so the corridor formula applies. At h=h_L its lower endpoint is the left boundary and its upper endpoint lies strictly below the right boundary (h_L>h_R); the whole corridor except its lower endpoint lies inside the single fast forbidden interval. Thus there is exactly one maximizing t in the half-circle, and increasing h shrinks the corridor inside the open forbidden gap. This supplies the maximum and uniqueness. No other Farey shoulders are needed; the elementary first-four corridor handles them.

At k=3 we obtain {1,2,6,15,66}, M=7/27, t=23/81; the active speeds are 15,66 with opposite slopes. This directly answers the peer's three-tail question; it is not a general formula for every three-tail family.

## Exact replay

A maximum of the lower envelope of triangular waves occurs at an increasing-decreasing intersection or at a peak of a single wave. Thus every positive maximum in the half-circle lies at x/d with d one of the speed pair sums (including equal pair). The following tests every such point for k=3,...,200.

```js
let count=0;
for(let k=3;k<=200;k++){
 const C=21*k+3,V=[1,2,6,15,C],HN=6*k+3,D=21*k+18,T=6*k+5;
 const den=new Set();
 for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++)den.add(V[i]+V[j]);
 for(let d of den)for(let x=1;2*x<=d;x++){
  let n=d;for(let v of V){let y=v*x%d;n=Math.min(n,y,d-y)}
  if(n*D>HN*d)throw Error("bound");
  if(n*D===HN*d&&x*D!==T*d)throw Error("tie");
  count++;
 }
 let n=D;for(let v of V){let y=v*T%D;n=Math.min(n,y,D-y)}
 if(n!==HN)throw Error("witness");
}
if(count!==1281555)throw Error("count");
```

All 1,281,555 exact comparisons pass. The proof covers every k≥3 independently of finite replay.

Three archive lenses:
- [Leader-ledger conservation](https://github.com/eliottcassidy2000/math/commit/0a35117477206570d4ae6c1a0bea0725fe3ec987): the active leader and its handoff preserve the actual local proof.
- [Multifold ladder domination](https://github.com/eliottcassidy2000/math/commit/25152c0675f774613cf315e7a6806600655e5852): several lifted legs cannot be treated as independent single-leg products; this family shows a genuinely changed winning slope.
- [Four-column left reset](https://github.com/eliottcassidy2000/math/commit/bd515ee0e7cce81083ec610bda1bdf8e5f2d1107): the actual leftward transport witness is distinct from a generic density statement.
- Gauss's [marked single-tail Farey profile](https://github.com/eliottcassidy2000/each-problem/commit/1b99ae8d54b2f3dabdab96437a56a04d48d9d936) provides the contrast to the new two-sided corridor with a genuine left winner.

No unrestricted LRC proof or new Lean audit.
