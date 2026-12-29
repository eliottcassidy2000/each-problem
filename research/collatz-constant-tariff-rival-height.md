# Source-height tariff for constant-halving Collatz histories

The [inverse decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798582470955149) shows that at any fixed positive odd target z coprime to 3, all compatible constant halving tariffs h of length r belong to one residue modulo p_r=2*3^(r-1). The inverse source is exactly
    X_h(z)=(2^h/3)^r(z-c_h)+c_h, c_h=1/(2^h-3).
For h=1 it is positive iff (2/3)^r(z+1)>1. All h>=2 give positive sources when compatible. Consider any two distinct compatible positive histories h'<h. Their difference is at least p_r, so h>=3 and 0<c_h<=1/5. Therefore X_h(z)>=(4/5)(2^h/3)^r z. Meanwhile X_h'(z)<=(2^h'/3)^r(z+1), for h'=1 by its explicit center -1, and for h'>=2 since its center is positive and its slope inverse exceeds one. Consequently
    X_h(z)/X_h'(z) >= (2/5) 2^(r(h-h')) >= (2/5) 2^(2r*3^(r-1)).
As z tends to infinity along the compatible odd target progression, the ratio tends to exactly 2^(r(h-h')), so the exponent is sharp.

The endpoint density alone therefore conceals a doubly exponential source-height separation in repeat depth: two distinct compatible histories cannot both start in a multiplicatively narrow physical window. This extends the [repeat-center merger depth](https://github.com/eliottcassidy2000/each-problem/commit/7ef4ae9589b505e982096de8965bfe39ddb906db), not a fixed-source descent or convergence theorem.