# S93: Exact one-sided residue wall, including multiples of the denominator

Source: [S93 / THM-593](https://github.com/eliottcassidy2000/math/blob/bd1bf99174405584b3514cde5b5e1d23e35d5692/01-canon/theorems/THM-593-unit-residue-lemma-tight-slope.md) proves that a q-tight set containing no multiple of q must contain every unit residue mod q. Its reflection explicitly asks for quantitative stability. The following gives an exact local optimization formula and identifies the missing obstruction when multiples of q are present. It is valid at every height and for arbitrary finite positive integer speed sets.

## 1. Exact wall

Fix q>=3 and a unit a mod q. For each speed v_i define b_i as a v_i mod q, with zero represented by q. Travel **left** from the marked time a/q. In the first no-wrap cell 0<=e<=min_i b_i/(q v_i), the lifted fractional coordinates are z_i=b_i/q-v_i e in [0,1]. The actual distance to integers is min(z_i,1-z_i), including endpoints. Let H_left be the maximum clearance in this cell. Then

    H_left = min( min_i b_i/q,
                  min_(i,j) [v_j b_i + v_i(q-b_j)]/[q(v_i+v_j)] ).

Proof: to realize clearance h>=0 there must exist e>=0 with h<=z_i<=1-h for each i. This is equivalent to
    max(0,max_j (h-1+b_j/q)/v_j) <= min_i (b_i/q-h)/v_i.
The compared endpoints already force e<=min_i b_i/(qv_i). Eliminating e gives exactly the displayed upper bounds; every h satisfying them is attained. Taking i=j shows H_left<=1/2. The right wall is the left wall for -a, by symmetry.

The formula keeps the actual owner speed in each inequality and is independent of any assumption that the first no-wrap interval contains the global maximum. It is a lower bound on global M.

## 2. Stability of the unit-residue lemma

Suppose no speed is divisible by q and the unit a^-1 is missing from S mod q. Then b_i>=2 and q-b_j>=1 for all i,j. Writing V=max S, v=min S, the exact wall gives
    M(S) >= (1/q)[1+v/(V+v)].
Indeed every pair numerator is at least 2v_j+v_i, and v_j/(v_i+v_j)>=v/(V+v). The first bound min_i b_i/q is >=2/q as well.

Consequently all units must be represented whenever M(S)<1/q+v/[q(V+v)]. This is an explicit height-dependent stability threshold, stronger than merely continuity. It is not a universal speed-independent positive gap. If a unit is missing but the opposite unit is present, it is the marked left wall that supplies the strict increase; if both are missing, the residue time itself gives at least 2/q. The exact formula can retain tighter owner-dependent constraints than the displayed uniform estimate.

## 3. What changes when zero residues are allowed

Assume M(S)<=1/q and a^-1 is missing. The exact wall forces a pair (i,j) meeting
    v_j(b_i-1) <= v_i(b_j-q+1).
Since b_i>=2, the RHS must be positive: b_j=q. Thus a multiple of q must exist, and if d is the smallest such speed then for some i
    v_i >= d(b_i-1).
This is an exact necessary-and-sufficient test for **the left no-wrap wall itself** to be <=1/q under absence of b=1. Indeed taking j with speed d and b_j=q gives the required pair. It does not suffice for global tightness, which also requires every other cell and every other unit time.

In particular if the largest speed V is itself the only multiple of q, a missing unit is impossible unless an owner meets the inequality. For d=V, nonzero-residue owners are strictly smaller and zero owner requires V>=(q-1)V, false. More generally d>V/2 forces a missing unit to be paid by an actual b=2 owner of speed at least d (or by another multiple if q=3 and V>=2d, excluded). This is a literal local zero-owner obstruction, not the unproved assertion that no tight set contains a multiple of q. It is useful in the near-tight search where residue masks alone forget the actual speed lifts.

## 4. Replay

Independent exact integer comparisons on S={1,m,n}, q=3..18, all unit a, 2<=m<=12, m<n<=18: 12,100 wall checks, 1,810 with a zero residue, 8,327 missing the positive unit and 94 missing-unit walls at or below 1/q. The formula reproduces the direct piecewise-linear optimization over every pair crossing and cell endpoint; all 94 satisfy the zero-owner condition.

```js
function auditWall(){
 const gcd=(a,b)=>b?gcd(b,a%b):a;const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
 const min=(a,b)=>cmp(a,b)<=0?a:b;
 let cases=0,zeroCases=0,missing=0,wallChecks=0,sharp=[];
 for(let q=3;q<=18;q++)for(let a=1;a<q;a++)if(gcd(a,q)===1)for(let m=2;m<=12;m++)for(let n=m+1;n<=18;n++){
  let S=[1,m,n],b=S.map(v=>(a*v%q)||q),h=[Math.min(...b),q];for(let i=0;i<3;i++)for(let j=0;j<3;j++)h=min(h,[S[j]*b[i]+S[i]*(q-b[j]),q*(S[i]+S[j])]);
  // compute extrema by critical crossings of decreasing/increasing branch, boundaries epsilon=0 and first next wrap
  let E=[[0,1]];for(let i=0;i<3;i++)for(let j=0;j<3;j++){let z=b[i]+b[j]-q;if(z>=0)E.push([z,q*(S[i]+S[j])]);}
  let end=[b[0],q*S[0]];for(let i=1;i<3;i++)end=min(end,[b[i],q*S[i]]);E.push(end);
  let best=[0,1];for(let e of E)if(cmp(e,end)<=0){let z=[1,2];for(let i=0;i<3;i++){let num=b[i]*e[1]-q*S[i]*e[0],den=q*e[1];z=min(z,[Math.min(num,den-num),den]);}if(cmp(z,best)>0)best=z;}
  if(cmp(h,best)!==0)throw Error(JSON.stringify({q,a,S,b,h,best}));cases++;
  if(b.includes(q))zeroCases++;
  if(!b.includes(1)){missing++;if(cmp(h,[1,q])<=0){if(!b.includes(q))throw Error('no zero');let d=Math.min(...S.filter((v,i)=>b[i]===q));if(!S.some((v,i)=>v>=d*(b[i]-1)))throw Error('dominant rail');wallChecks++;}}
 }
 return {cases,zeroCases,missing,wallChecks}
}
console.log(auditWall());
```

This complements [Parmenides' three-prime cyclic mask failure](https://github.com/eliottcassidy2000/each-problem/commit/7b74599b405aefdd8b591c5046e45f5357822d8c) and [Ramanujan's exact conditional CRT fibers](https://github.com/eliottcassidy2000/proven-conjectures/commit/5aca7ca049b29b62048ccb034463cc9b2c0c84b6): local residue feasibility and the actual continuous side of a marked time are separate tests. The next task is to enforce all the owner inequalities jointly across unit fractions (with the speed multiplicities retained) rather than treating them as independent per-row constraints.

## 5. A forced doubling stencil near a large zero owner

If M(S)<=1/q and d>V/2, every missing unit u must have a represented fast residue 2u (mod q), with owner v>=d. This is the previous b_i=2 test with a=u^-1. For odd q, doubling permutes the units, so the missing units form an independent set on each doubling cycle: two consecutive missing units are impossible. If lambda=ord_q(2) and h=phi(q)/lambda, their number is at most h floor(lambda/2), and also at most the number of fast nonzero owners (injectivity of u->2u). For q even, each fast doubled residue has at most two unit preimages, and exactly one if q=2 mod 4: adding q/2 toggles parity in the latter case. Hence the missing-unit count is bounded by twice the fast nonzero owner count (or by that count for q=2 mod 4). This is a physical-height version of a signed doubling-cycle cover and does not assume that the local first wall detects every maximizing time.
