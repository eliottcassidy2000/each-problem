# S247: exact adversarial drift budgets for three physical window rails

Archive [S247 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/SYNTHESIS.md), [scale-circle gluing proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/gluing/PROOF.md). Chronological pass 147. Source's actual finite deletion banks are inherited reports, not re-audited here. We sharpen the horizontal arithmetic problem under adversarial accumulated errors, leaving physical transport open.

## All-order robust seams

Suppose three physical bank rails start at positive odd seeds a<b<c<3a and their future base counts satisfy

    h_(i,0)=a_i,
    h_(i,t+1)=3h_(i,t)+epsilon_(i,t),
    |epsilon_(i,t)|<=B_i,

with independently chosen even errors and even nonnegative integer budgets B_i. Each rail is assumed to retain a *full actual* witness window [3h,5h) of odd targets at every rung. Define an ordered robust gluing to mean that for every allowed error schedule the bases occur in the prescribed phase order and the windows have no uncovered odd count from 3a onward.

Write h_(i,t)=3^t a_i+e_(i,t); the exact possible extreme errors are ±B_i(3^t−1)/2, reached by choosing all increments with the same sign. It follows that the three seam conditions for all t are exactly

    5a−3b >= (5B_1+3B_2)/2 = u_1,
    5b−3c >= (5B_2+3B_3)/2 = u_2,
    5c−9a >= (5B_3+9B_1)/2 = u_3.

Indeed the least same-rung margin is 3^t(5a_i−3a_(i+1)−u_i)+u_i. The least wrap margin is 3^t(5c−9a−u_3)+(5B_3+3B_1)/2. Each sign selection is attained independently for a prescribed seam, so the inequalities are necessary and sufficient, including equality. If a limiting coefficient is negative, some finite rung has a strictly negative even margin.

The exact additional conditions for robust phase ordering are

    b−a >= (B_1+B_2)/2,
    c−b >= (B_2+B_3)/2,
    3a−c >= (3B_1+B_3)/2.

The seeds themselves must be strictly ordered. For example the minimum wrap difference is 3^t(3a−c−(3B_1+B_3)/2)+(B_1+B_3)/2, which is strictly positive in the equality case unless all corresponding budgets vanish (then the seed inequality is already strict). These conditions also guarantee positive bases by induction and no backwards gap: intervals have increasing lower and upper endpoints. Since all endpoints are odd, the archive's seam criterion applies exactly. Necessity here is for the declared *ordered* robust gluing, not a claim about arbitrary reordering of perturbed physical rails.

Eliminating b,c gives the sharp continuous envelope

    25u_1+15u_2+9u_3 <=44a
    iff 103B_1+75B_2+45B_3 <=44a.

This is the exact continuous feasibility bound for the seam inequalities alone: take b=(5a−u_1)/3 and c=(5b−u_2)/3. Odd rounding and prescribed ordering still need checking; they are not silently replaced by the continuous envelope.

## Equal-budget optimum at the lowest start

Set B_1=B_2=B_3=B. Then seam debts are 4B,4B,7B and B<=44a/223. For the source's lowest reported a=237 this means B<=46.762..., so the even budget is at most 46. The odd seeds

    (a,b,c)=(237,333,493)

attain B=46: exact margins (186,186,332) exceed required (184,184,322), and order margins (96,160,218) exceed (46,46,92). All seeds lie in the inherited reported window range [237,1023]. Thus any independently signed per-step count error up to 46 suffices numerically for every odd target >=711, **if** a physical window-preserving continuation with that error exists. The original (237,343,495) gives only B=38 (minimum 156/4=39, even B). This is a sharp 8-unit improvement on the old seed triple without moving the initial lower boundary.

## Optimal common budget over the whole reported finite seed range

If 237<=a<b<c<=1023 then wrap implies 9a+7B<=5115. Combine with 223B<=44a:

    2315 B <= 225060,
    B<=97.218... .

Thus no even budget above 96 is possible in the ordered three-rail model. The seeds

    (489,687,1017)

give margins (384,384,684) against required (384,384,672) and order margins (198,330,450) against (96,96,192), attaining B=96. This seed triple is also the earliest feasible lowest seed a for B96: the continuous envelope requires a>=486.545..., hence a>=487 odd. At a=487 the first two maximal odd choices are b<=683 and c<=1009, giving wrap margin at most 662<672. Therefore a=489 is earliest, covering every odd >=1467 conditionally. If a separately certified finite low-count range reaches 1465 this arithmetic start is adequate; no new finite certificate or upward transport is asserted.

## Literal adversarial replay (integer budgets)

```js
const seeds=[[237,343,495,38],[237,333,493,46],[489,687,1017,96]];
let checks=0;
for(const [a,b,c,B] of seeds){
 const s=[a,b,c].map(BigInt),d=BigInt(B);
 let q=1n;
 for(let t=0;t<=100;t++){
  const err=d*(q-1n)/2n,next=d*(3n*q-1n)/2n;
  for(let i=0;i<2;i++){
   // The adverse endpoint choices are attained with constant error signs.
   if(5n*(q*s[i]-err)<3n*(q*s[i+1]+err))throw Error("same seam");
   if(q*s[i]+err>=q*s[i+1]-err)throw Error("order");
   checks+=2;
  }
  if(5n*(q*s[2]-err)<3n*(3n*q*s[0]+next))throw Error("wrap");
  if(q*s[2]+err>=3n*q*s[0]-next)throw Error("wrap order");
  checks+=2;q*=3n;
 }
}
console.log(checks); // 1818
```

The all-order proof uses exact limiting coefficients, not just the finite control.

## Connections and actionable distinction

S247's half-tiling multiplicative scale circle and marked pair-of-pants boundary gluing turn into a three-rail weighted seam budget. S246's lawful reset transport distinguishes a real continuation that pays a multiplier from formal equality; a rail must retain the entire target-specific window bank. S245's primitive Cantor count phase is a hostile example to mistaking arithmetic scaling and gcd for complete windows. The conserved-charge safe-swap lane of S247 could provide a full next window on a perturbed rail; these sharper budgets price the interface defect it could tolerate. The one-wide-rail [3h,9h) model remains critical: positive error 2 makes three missing odd counts at a seam.

No construction of physical rail continuation, all-target selector, or Chan–Pak proof is claimed. The optimization is solely of exact robust arithmetic gluing on the inherited reported seed interval.
