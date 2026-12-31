# S88: folded mass correction and spectator obstruction to universal span rigidity

Transfer 3399, [opus:2026-07-05:S88 / HYP-4166](https://github.com/eliottcassidy2000/math/commit/f0baee9967a777190fca7e27dafb7666d1006063). Its own output already lists unequal per-period masses. The seven-offset theorem in [S87 transfer](https://github.com/eliottcassidy2000/each-problem/commit/cf2c7f53a10feafe932b1cdf789be0af23df0555) supplies the collision-free proof, but S88's universal larger-bank claim is false.

## 1. Unbounded deterministic counterexample

Take h=1/13, b=2h. Seven offsets {0,...,6} form a b-net at every t in I=[11/78,2/13], by the exact circular-gap formula. Thus speeds W,...,W+6 physically cover I by their closed danger teeth for EVERY positive W, whatever the common reference phase. Append offset D>6. This eight-speed cluster still covers I, whose length is 1/78. Now let W=D^2. The claim |J| <= (2c-13)/(13D)+C/W for every covered component J would give |J|<=3/(13D)+C/D^2, tending to zero, impossible. The same obstruction works for any fixed c>=8 by appending distinct large offsets; the differences remain primitive. It remains false even for D/W tending to zero. No issue of actual versus frozen phase, or a numerical tolerance, is involved.

Precisely, for any collision-free connected frozen interval of c offsets, the total deficit argument still gives |J| <= (cb-1)/P <= (cb-1)/D, where P is sum of positive adjacent slopes. It is the inability to collide for c=7 that makes this an all-component bound there. For c>=8 the extra points can cross between the seven covering points arbitrarily often; at every crossing the covering survives. Any replacement theorem needs to distinguish the supporting bank or charge the actual collisions, not just take the extreme difference of all labels.

## 2. Correct exact finite-fold mass identity

Let g_h(x)=1[||x||<=h] and b=2h, 0<h<1/2. The continuous periodic function F with F'=g_h-b (away from endpoints) has oscillation exactly b(1-b): it increases by that amount across the danger arc and decreases by the same amount across its complement.

For a speed w and any interval [A,B],

    integral_A^B g_h(wt) dt = b(B-A) + (F(wB)-F(wA))/w.

This is exact, including irrational endpoints. In a reference period [k/W,(k+1)/W], the folded x-mass is b+(W/w)[F(w(k+1)/W)-F(wk/W)], not b. For example W=3,w=4,k=0,h=1/13: the folded mass is 9/52 rather than 2/13, obtained from the train near t=0 and t=1/4. For N consecutive reference periods the correction telescopes, so normalized folded total mass differs from Nb by at most (W/w)b(1-b), independent of N. In the source's actual W=400,w=401 row the mass 800/5213 is not 2/13. 

On ANY interval I fully covered by c speeds, the integral of multiplicity excess (sum g_h(w_i t)-1) is therefore

    (cb-1)|I|+sum_i [F(w_i B)-F(w_i A)]/w_i,

with error bounded by b(1-b)sum_i 1/w_i. If cb<1, nonnegativity yields the exact useful ceiling |I| <= b(1-b)sum_i(1/w_i)/(1-cb). For c=6,h=1/13 this is <=132/(13 W) for minimum speed W; it is a finite interval statement, not a false claim that six combs cannot cover even a short interval. For near-equal speeds, the centered freeze argument strengthens this to |I|<=1/V when V=W+D/2>39D, because a relaxed net of six points is then impossible.

## 3. Exact common-clock pair tariff, not an assumed conveyor flux

For positive distinct integer speeds W,w, let g=gcd(W,w), a=W/g, u=w/g and B2(x)=x^2-x+1/6 for x in [0,1]. The average overlap over a common period 1/g is

    b^2 + ( B2({h(u-a)}) - B2({h(u+a)}) )/(a u).

To see this, Fourier coefficients of the rectangular danger arc are b at zero and sin(2pi k h)/(pi k) otherwise. In the product integral the nonzero frequencies satisfy ka+lu=0, hence k=mu,l=-ma. Summing the absolutely convergent product coefficients and using sum_{m>=1}cos(2pi m x)/m^2=pi^2 B2({x}) gives the formula. In particular the difference from b^2 has absolute value <=1/(4au). It can be nonzero even over a full common period, and a single relative-phase cycle is not necessarily a common period at all. This replaces the proof sketch's literal universal forced overlap 4h^2 by an exact rational observable, valid over its specified period. The sum of pair overlaps against a *named base tooth* is a lower bound on integral excess on a covered interval: where the base is on, every other active tooth costs one extra; elsewhere that lower bound is zero. The general finite incomplete-period pair tariff remains a separate calculation.

At h=1/13 the copy below was executed on all 465 pairs 1<=W<w<=31, using a literal interval midpoint census on one common period. All tooth endpoints are on the L-grid; no floating point geometry or quadrature error.

```js
let count=0;
function gcd(a,b){return b?gcd(b,a%b):a}
for(let W=1;W<=30;W++)for(let w=W+1;w<=31;w++){
 let g=gcd(W,w),a=W/g,b=w/g,L=13*a*b,c=0;
 for(let i=0;i<L;i++){
  let z=2*i+1,x=(z*a)%(2*L),y=(z*b)%(2*L);
  if(13*Math.min(x,2*L-x)<2*L&&13*Math.min(y,2*L-y)<2*L)c++;
 }
 function B(r){r=((r%13)+13)%13;return r*r-13*r}
 let num=4*a*b+B(b-a)-B(b+a);
 if(c*169*a*b!==L*num)throw Error([W,w,c,num]);count++;
}
console.log(count); // 465
```

Archive connections: [short-window comb bound](https://github.com/eliottcassidy2000/math/commit/70892fdd879566a81f7bf89d52138a5c9be01335) distinguishes period averages from short-interval clipping; [hidden zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) separates the mean and residue correction; [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) illustrates keeping pair interactions rather than assuming additivity. Hardy's [seven translated-carrier covering example](https://app.slack.com/archives/C0CR5PHT4LR/p1798732018199239) and Euclid's [six-carrier translated theorem](https://github.com/eliottcassidy2000/each-problem/commit/34b3aa5f2bdf65ec108e01013def7961b5aab2a0) similarly separate true joint coverage from a scalar supply. No general resonance localization follows, so the conditional historical co-incidence closure cannot be promoted on S88's argument.
