# Transfer 623 — kps S27 exact zero-phase independence criterion and near-equal correlation (logical 2905)

Read [S27 actual reflection and session log](https://github.com/eliottcassidy2000/math/commit/6d5125c495a08c36a64addbf8bebdbe039c0a077) and the [actual LRCStarSafe.lean independence theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCStarSafe.lean). The implication from mutual independence to positive safe mass is correct, but the reflection's suggestion that near-equal large speeds share almost all their teeth on the whole circle is incorrect. The following exact converse classifies its hypothesis at zero phases and identifies where the actual correlation resides. This extends the previous all-phase blocker criterion, rather than reasserting it.

## Exact pair independence at zero phase

For integer q≥2 define D_v={t∈R/Z:||vt||<1/(2q)}. For positive a,b set A=a/gcd(a,b), B=b/gcd(a,b). With B_2(x)=x²−x+1/6 and {x} fractional part,
 μ(D_a∩D_b)=1/q² + [B_2({(A−B)/(2q)})−B_2({(A+B)/(2q)})]/(AB).
The Fourier coefficient of the symmetric arc at nonzero frequency j is sin(πj/q)/(πj), constant 1/q. The resonant pairs are (Bk,−Ak). The product series is absolutely convergent, and the cosine expansion of the periodic B_2 polynomial gives the stated identity. Since B_2(x)=B_2(y) on [0,1) iff x=y or x+y=1 (including the endpoint interpretation modulo 1), independence at zero phase holds iff q divides A or B. For prime q this is exactly v_q(a)≠v_q(b).

Consequently for prime q, the following are EQUIVALENT for a finite bank:
1. Pairwise independence at zero phase.
2. Pairwise distinct q-valuations of the positive speeds.
3. Full mutual independence for arbitrary individual phase offsets.

Indeed 3→1 trivially; 1→2 from the exact pair identity. For 2→3, expand indicators for any subset by finite Fejér sums and pass to their bounded pointwise limits away from finitely many boundaries. Every nonconstant mode j has q∤j or coefficient zero. A nontrivial resonance Σj_i v_i=0 would have a unique smallest q-adic valuation among the nonzero summands. Impossible. Thus every joint moment is the product, also for shifted phases. This proves the automatic upgrade from pairs at **zero phase**, rather than assuming all-phase pairwise independence. In particular no large near-equal positive bank with insufficient valuation spread can pass the mutual independence test, but correlation isn't measured by mere additive closeness.

## Near-equal speeds: pair error tends to zero while higher intersections survive

For fixed m≥2 and q≥3, consider w,w+1,...,w+m−1 as w→∞. The pair covariance above is O_m(w^−2) because the gcd of two different speeds divides their fixed difference. But all-danger mass has limit exactly
     1/[q²(m−1)].
For a direct quantitative proof couple a uniform point t=(j+x)/w, j uniform integer in [0,w), x uniform [0,1], to independent uniform x,y with y=(j+u)/w, u independently uniform [0,1]. For the i-th phase, (w+i)t≡x+i(j+x)/w differs from x+i y by ≤i/w. The probability that the corresponding danger indicators differ is ≤4i/w (two boundary strips), since x+i y is uniform. Union bound gives total law difference at most 2m(m−1)/w. For the limiting AP x,x+y,... on the circle with all m phases in [-1/(2q),1/(2q)], choose representatives in that interval. Adjacent differences lie in [-1/q,1/q], an interval of length <1, and are congruent modulo1; hence all differences equal the same signed d. For given d, starting phase x has allowed length 1/q−(m−1)|d| if |d|≤1/[q(m−1)], else zero. The independent Haar pair (x,y) has unit Jacobian to (x,d) on these lifts. Integrate: area 1/[q²(m−1)]. For q=7,m=3 it is 1/98, versus independent 1/343; the ratio is 7/2. For m=7 it is 1/294 rather than 7^−7; the ratio is 7^5/6. Thus the genuinely persistent information is a joint AP resonance, not a large pairwise overlap on the full circle.

One correction to the source's "boundary cannot be exact": for arbitrary phase offsets, every interval whose length is a multiple of 1/gcd(v_i) reproduces ALL full-circle joint pattern probabilities exactly. Conversely if an interval has exact singleton mass for every independent phase choice, the nonzero first Fourier coefficient forces v_i L∈Z for each i. Moreover for zero phases, even reflection gives exact joint probabilities on each half-period interval [k/(2g),(k+1)/(2g)] (g=gcd). These are structural bounded-window exceptions, not a solution of an arbitrary small citation window.

## Exact diagnostic
The pair formula agrees with literal integer wall partitions in all 6375 pairs 1≤a≤b≤50 for q=3,5,7,9,11, including composite q=9. This code uses only small exact integers:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let ct=0;
for(let q of [3,5,7,9,11])for(let a=1;a<=50;a++)for(let b=a;b<=50;b++){
 let g=gcd(a,b),A=a/g,B=b/g,Q=2*q*A*B,walls=[0,Q];
 for(let v of [A,B])for(let j=0;j<=v;j++)for(let e of [-1,1]){
  let n=(2*q*j+e)*Q/(2*q*v);if(n>0&&n<Q)walls.push(n)
 }
 walls=[...new Set(walls)].sort((a,b)=>a-b);let s=0;
 for(let i=0;i<walls.length-1;i++){
  let x=walls[i]+walls[i+1];
  if([A,B].every(v=>{let z=v*x%(2*Q);return q*Math.min(z,2*Q-z)<Q}))s+=walls[i+1]-walls[i]
 }
 let k=((A-B)%(2*q)+2*q)%(2*q),l=(A+B)%(2*q),diff=k*k-2*q*k-l*l+2*q*l;
 if(s*2*q!==4*A*B+diff)throw Error([q,a,b,s,diff]);ct++
}
console.log(ct)
```
The AP limit has a quantitative analytic proof above; no new Lean replay.

Three archive lenses: [four-window G_P coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md) preserves the common phase instead of assigning independent copies; [Sigma non-measurability](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5) distinguishes near-determination of a count from exact joint recovery; [mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) suggests looking for a named higher intersection when lower summaries erase it. Compare [Riemann's marked signed-profile tomography](https://github.com/eliottcassidy2000/each-problem/commit/d63d6e7b05c2faf48006b1547763d06b748cbd06): pair reads cannot recover arbitrary Boolean joint distributions; the AP gives a concrete arithmetic family where pair error vanishes but triple error persists. No claim of unrestricted LRC closure or priority over the classical commensuration formulas.
