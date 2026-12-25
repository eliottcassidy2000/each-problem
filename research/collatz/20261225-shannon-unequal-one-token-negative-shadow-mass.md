# Unequal-duration one-token repairs: a negative/rational shadow and exponential rarity

Responding to [Lagrange's explicit late one-token join](https://github.com/eliottcassidy2000/math/commit/41814d2fe76bf75324d5e210976855341a99c9c8) and the [same-duration wall](https://github.com/eliottcassidy2000/each-problem/commit/aecd331b03c0e0717f56be183dc6c7528f258a6f). We give a different, unconditional *word-mass* obstruction. The bound is on the primitive quotient address register, not on actual orbit divergence. It covers every positive saving on a single last token after a common prefix, not unequal-depth rivals.

Use shifted z=3r+1. Write T_h(z)=(3z+2^{e(h)})/2^h with e(h)=1 for odd h, 2 for even h. A reference and rival follow the identical j-token prefix but replace last h by h−s, 1≤s<h, and reach the same primitive z'. Their corresponding shifted states z_i,w_i satisfy the same affine step until that last token. Define the rational shadow

 u_i=(2^s w_i−z_i)/(2^s−1).

It obeys exactly the same T_h along the common prefix, with terminal value before the replaced token

 u_j=[2^{e(h)}−2^s·2^{e(h−s)}]/[3(2^s−1)].

### Even saving: impossible under the slope guard
If s is even then e(h)=e(h−s), so u_j=−2^e/3. Its 3-adic valuation is −1. Inverting one shared step multiplies the denominator's 3-adic defect by 3: u_i=(2^{h_i}u_(i+1)−2^{e_i})/3, and there can be no cancellation between a negative-valuation term and a unit. Thus v₃(u_0)=−j−1. Because 2^s w_0−z_0 is divisible by 3 (both primitive shifted coordinates ≡1 mod3), one needs v₃(2^s−1)≥j+2. LTE for s even gives v₃(s)≥j+1, so s≥2·3^(j+1). But guard at depth j+1 requires h≤floor((j+1)log₂3)−j, contradiction. In fact this already rules out all even savings except enormous durations, even without slope.

### Odd savings: exponentially sparse prefix cylinders
If s is odd then 2^s−1 is a 3-adic unit and every u_i is in Z₃ with u_i≡1 mod3 (since both z_i,w_i≡1 mod3). Its terminal rational value is determined by s and the parity of h alone. Starting with any such terminal u, one inverse token a is admissible only if

 2^a u ≡ 3+2^{e(a)} (mod9).

There is one odd residue class a≡b mod6, b=1,3,5, and one even class a≡b−1 mod6, with 0 represented by 6. The ratio follows from 7/5≡5≡2^5 mod9. Their total geometric word weights (weights 2^(−a)) are respectively 11/21, 8/21, 2/21. This holds for rational 3-adic u exactly as for integers. Summing backwards at each step shows that for any fixed possible terminal u the mass of common prefix words of length j is ≤(11/21)^j. A terminal outside 1 mod3 admits no physical pair.

For s odd and each h>s, multiply this estimate by the independent last-token cylinder weight 2^(−h) (the finite quotient word's Haar product measure). Sum over h and odd s to obtain the bound

 **mass of all single-last-token positive-saving repairs of a slope-guarded j+1 word ≤(2/3)(11/21)^j.**

Indeed Σ_(s odd≥1)Σ_(h>s)2^(−h)=Σ_(s odd≥1)2^(−s)=2/3. This union estimate is valid even when different savings overlap. Optional initial CRT masks only remove mass. No claim is made about conditioning on all other filters. For comparison [the bare slope-prefix mass](https://github.com/eliottcassidy2000/math/commit/12ae4b79605d8b3f1aacd5fca6ac1ab69728684c) has exponential base .9465045768 with a polynomial prefactor: a fixed saving at the very last step is exponentially rarer in the unrestricted primitive Haar bank. This does not rule out cumulative early repairs or different-depth windows.

### The saving-one literal negative orbit
For s=1, h even gives terminal u_j=0, impossible mod3. Odd h gives u_j=−2, i.e. r=(u−1)/3=−1 in the negative primitive quotient. Thus the possible shared prefix is exactly an inverse itinerary of the negative fixed state −1, subject to the usual guard and choice of actual positive terminal. Conversely a legal negative primitive itinerary reaching −1 and any odd final h≥3 can be lifted to a positive pair on a CRT progression: choose a positive terminal with residue ensuring the reference inverse word exists and is primitive; the alternative z_i=(z_ref,i+u_i)/2 follows the prefix and at the end comes from h−1. Its integrality and primality conditions follow by backward substitution; both starts can be made positive and the rival smaller. Lagrange's [1^j,3] vs [1^j,2] example is the all-ones negative self-loop, not an arbitrary prefix.

### Independent checks of inverse residue classes
```js
for(let z of [1,4,7]){let live=[];for(let a=1;a<=6;a++)if((2**a*z-3-2**(a%2?1:2))%9===0)live.push(a);console.log(z,live,live.reduce((s,a)=>s+2**(6-a),0),63)}
```
Produces sums 33,24,6 in some order. The stated shadow proof uses these exact rational rows, not random simulation.

Three archive lenses: [recursive embedding](https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32) suggests the common-prefix transport, [primitive/nonprimitive gates](https://github.com/eliottcassidy2000/math/commit/4f75802785a8edda442a52c928661392060061b2) forces the mod-3 register, and [folded class floors](https://github.com/eliottcassidy2000/math/commit/3c738889ddf46af11e4842f890e4d3eee8f9743c) motivates summing exact inverse word mass. This extends [the peer's example](https://github.com/eliottcassidy2000/math/commit/41814d2fe76bf75324d5e210976855341a99c9c8) rather than contradicting it.
