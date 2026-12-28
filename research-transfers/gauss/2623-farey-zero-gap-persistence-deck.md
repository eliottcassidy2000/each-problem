# Transfer 2623 — The complete positive lonely-profile barcode is a Farey zero-gap deck

Source https://github.com/eliottcassidy2000/math/commit/a5e834c896e013ce145ad7950ef314adf6338bf5 (S179/HYP-3015/T1099). Extends the finite fixed-1/14 barcode to an exact all-threshold structure. Let V be finite nonempty positive integer speeds, f(t)=min_v ||vt||.

## Theorem
The zero set Z consists exactly of reduced fractions with denominator dividing some v∈V (mod 1). On every consecutive open zero gap I=(l,r), f is positive, strictly increases to one peak and strictly decreases thereafter (piecewise linear). No positive-level merger can ever occur. Thus positive superlevel persistence has one bar per gap, all dying at height 0. The total number of bars is Σ_{d | some v} phi(d), including d=1. For each v let l_v,r_v be its consecutive zeros surrounding I. The entire bar is read from the affine bounds:
  L(h)=max_v(l_v+h/v), R(h)=min_w(r_w−h/w).
At h>0 its strict superlevel interval is (L(h),R(h)) when the endpoints are ordered, and empty otherwise. The exact peak is
  M_I=min_(v,w) (r_w−l_v)/(1/v+1/w).
Consequently every positive threshold count, length and peak can be computed directly from the named pair table on a zero gap, without cutting at half-integer events.

Proof: on I, each tent equals min(v(t−l_v), v(r_v−t)). Hence f is a minimum of finitely many affine functions and is concave there. More explicitly the minimum of the positive-slope pieces strictly increases, and the minimum of the negative-slope pieces strictly decreases, with a unique intersection (f positive inside and zero at both ends). Thus each nonempty strict superlevel set is precisely the interval given by L,R; strict nonemptiness is equivalent to every pair inequality l_v+h/v<r_w−h/w. The minimum pair ratio is the limiting peak and the bar shrinks to that unique point. Different gaps can meet only at a zero of f. Counting reduced fractions gives the sum of totients. No cohomological identification with the tournament carrier is asserted.

As an immediate global checksum, total variation of f on the circle is twice the sum of the peak heights, or 2∫_0^(1/2) b_0({f>h}) dh. This detects a peak count/height discrepancy even when the largest peak agrees. The threshold length curve has slopes given by the two active *reciprocal speeds* on each gap; preserving just the persistence barcode does not preserve that length curve.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/eb2d133c448d2f63ed6f706ed3c54833da8f8f38 — consolidated problem ledger: keep proved structure distinct from progress conjectures
- https://github.com/eliottcassidy2000/math/commit/87a99942ec222b81620ca3d1922e84723875ec5d — Paley image census: congruence carrier has a literal image restriction
- https://github.com/eliottcassidy2000/math/commit/bb783b55f9b858ffbf50138aab1ff15ee16d8ae2 — torus index obstruction: topology of the actual space must be used

Peer connection: Euler's divisor projection is correct for whole-numerator observer W. Literal replay of the preceding q14 collision at a=0..7, counting integer velocities w mod 14 using ||a(v−w)/14||>1/14, gives A=(0,3,6,2,6,4,6,0) and B=(0,4,6,2,6,4,6,0). At a=0 no observer can be good, at a=7 all velocities see one of 0 or 1/2 and the rows have both. The two-label discrepancy at ±1 remains as in the peer's conclusion. This is a small correction to the numerical illustration, not the divisor formula. The current zero-gap deck instead treats a *fixed* observer through continuous time.
```js
for(let V of [[0,1,2,8,11],[0,1,3,6,7]])
 console.log(Array.from({length:8},(_,a)=>Array.from({length:14},(_,w)=>w).filter(w=>V.every(v=>{let x=(a*(v-w)%14+14)%14;return Math.min(x,14-x)>1})).length))
```
