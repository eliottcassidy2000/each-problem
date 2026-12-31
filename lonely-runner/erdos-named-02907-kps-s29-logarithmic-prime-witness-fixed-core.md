# Transfer 625 — kps S29 logarithmic denominator upper bound for a fixed strict core and large outliers (logical 2907)

Read [actual S29 correction](https://github.com/eliottcassidy2000/math/commit/20b978c5abe02d2a85098a7a092d4ccfa1b03a7e) and [LRCDenominatorRoute.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCDenominatorRoute.lean). Its magnitude split is a valid conditional assembly; the LCM lower bound by itself does not establish a logarithmic upper bound. This transfer proves that growth rate for the actual LCM family and an upper bound for the fixed-core/large-outlier class.

## Logarithmic denominator theorem (at most six large outliers)

Fix an integer core P with a nonempty open interval I=(a,b)⊂(0,1) of strict 1/14-clearance, length ℓ>0. Fix r≤6. There are constants R,C depending only on I,r such that every r-tuple of positive integers v_i>R, with V=max_i v_i, has a reduced prime-denominator strict witness p/q∈I with q≤C log(2+V). (Absolute speeds handle signs.) No hypothesis of mutual independence is used.

Proof:
1. For h=1/14 the danger including walls has measure 1/7. Set δ=(1/r−1/7)/4>0 (if r=0 a fixed rational point in I suffices). Choose a continuous piecewise-linear majorant on the circle, 1 on {||t||≤h}, tapering to 0 in a sufficiently thin strip, mean ≤1/7+δ. Uniformly approximate it within δ by a real trigonometric polynomial (Fejér approximation suffices), and add δ. The resulting polynomial G majorizes the closed danger indicator, has constant coefficient ≤1/7+3δ, and has finite frequencies |j|≤K. More sharply its mean is ≤1/7+2δ because Fejér preserves the mean and adding δ shifts only the constant. Use this Fejér choice.
2. Let L_1=Σ_{0<|j|≤K}|Ghat(j)| and take integer R>L_1/(ℓδ), R≥1. Choose a prime q>max(2R,4/ℓ) such that no j v_i−s vanishes mod q for 1≤j≤K, −R≤s≤R, all i. The product of these nonzero integers has log absolute value ≤rK(2R+1) log(KV+R). The prime number theorem, θ(x)~x, ensures there is such prime in (log V,C log V] for C>1+rK(2R+1), for all sufficiently large V; increase C and choose q outside this finite forbidden product to handle finitely many remaining tuples. Explicit constants are possible using elementary Chebyshev bounds; no effective numerical PNT cutoff asserted here.
3. The integer numerators p with p/q∈I form a consecutive bank of M≥ℓq/2 points. For each nonzero frequency j, its normalized exponential sum along that bank has magnitude ≤1/(M|sin(πjv_i/q)|)≤q/(2RM)≤1/(ℓ R), since the folded residue exceeds R. Thus the fraction of bad numerator points for any one v_i is ≤avg G(v_i p/q)≤1/7+2δ+δ=1/7+3δ. Sum over r gives r/7+3rδ<1. At least one p is strictly safe for all v_i and the fixed core. Since 0<p<q and q prime it is reduced.

The fixed strict interval is essential and the high-speed guard excludes vanishing factors. The argument does not supply a logarithmic denominator bound uniformly over every 13-speed family with varying core.

## The actual archived LCM family: prove Θ, not just Ω

Let S_X={1,2,...,11,13,L_X}, L_X=lcm(2,...,X). All reduced denominators ≤X are blocked by L_X. Its fixed 12-speed core has the concrete strict-safe interval
     I=(15/182,13/154),  ℓ=2/1001.
For the first eleven speeds, t lies between 1/14 and 13/(14·11); speed13 is strictly between 1+1/14 and 1+13/14. An elementary argument for a single outsider avoids Fourier entirely: for prime q≥2003, the bank of M consecutive numerators has M−1≥ℓq/2. If all corresponding L_X p residues lie in the closed danger arc, choose lifts in [−q/14,q/14]. Adjacent differences all equal the same integer r modulo q, and lie in [−q/7,q/7], so they are exactly equal. Then (M−1)|r|≤q/7 implies |r|≤2/(7ℓ)=143. Thus if q avoids every L_X−s, −143≤s≤143, some numerator in I strictly clears it. For X sufficiently large those 287 factors are nonzero and log product ≤287 log(L_X+143)=(287+o(1))X by ψ(X)~X. By θ(300X)−θ(X)~299X, a prime q∈(X,300X] avoids this product. This gives X<q_min(S_X)≤300X for sufficiently large X. Because log L_X~X, the source's specific family really has q_min=Θ(log max-speed). The upper proof is separate from the lower blocker and does not give a global Θ law.

Six exact prime examples (not minimum q claims): (X,q,p,L_X mod q)=(50,2003,166,1686),(100,2011,166,1847),(250,2003,166,1293),(500,2003,166,574),(1000,2003,166,708),(2500,2521,208,1098). The following reproduces them:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let L=1n,rows=[];
const target=[50,100,250,500,1000,2500];
let prime=n=>{if(n<2)return false;for(let a=2;a*a<=n;a++)if(n%a===0)return false;return true};
for(let x=2;x<=2500;x++){
 const z=BigInt(x);L=L/gcd(L,z)*z;if(!target.includes(x))continue;
 for(let q=Math.max(2003,x+1);q<=300*x;q++)if(prime(q)){
  let r=Number(L%BigInt(q));if(Math.min(r,q-r)<=143)continue;
  let p=Math.floor(15*q/182)+1;
  for(;154*p<13*q;p++){let t=p*r%q;if(14*Math.min(t,q-t)>q)break}
  if(154*p>=13*q)throw Error("bad");
  if(![...Array.from({length:11},(_,i)=>i+1),13].every(v=>14*Math.min(v*p%q,q-v*p%q)>q))throw Error("core");
  rows.push([x,q,p,r]);break
 }
}
console.log(rows)
```
All finite checks use exact integers within safe range.

Three fresh archive lenses: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) separate named small-coordinate reads from aggregated cost; [effective Newton polygon branch count](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215) illustrates finite support giving a uniform finite control; [actual tower-limit audit](https://github.com/eliottcassidy2000/math/commit/0ffdb61a8cc0406629d6c43617a20508a8788fbd) distinguishes an invalid fixed-Q surface from a correct conditional route. [Gauss's short odd-relation gate](https://github.com/eliottcassidy2000/each-problem/commit/f085818e6b1c37a365b13cce8aa851d872883ab3) exploits a fixed finite Fourier support to detect a modular bad family; this prime-avoidance argument selects a modulus that excludes every small one-dimensional alias controlling the window bound.

No new Lean replay; the full 13-speed logarithmic denominator theorem remains unproved.
