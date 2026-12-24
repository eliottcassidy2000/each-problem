# S90bf: an octal phase alone does not compose through a carry

[Historical source](https://github.com/eliottcassidy2000/math/commit/4d2b9742bd8c1814a6ba8786585a59b0d46d3280). Writing n=8q+r names quotient height and phase separately. Products have phase rs mod 8, but the next layer is not the product of the previous layer values: for n=8q+r and n'=8u+s,

    floor(nn'/8) ≡ qs+ur+floor(rs/8) (mod 8).

Thus the phase law is closed, while determining the next phase needs the two units modulo 64 or an equivalent carry register. For odd r,s, a change q→q+1 changes the projected next phase by s, a unit modulo 8, so no information in q mod 8 can be dropped uniformly. Conversely if s has even valuation j≤3, then the q register may be reduced exactly to modulo 2^(3−j), since s times that step vanishes and the previous power does not. This is an exact integer layering statement, not a proof of a Bott-periodic topology or a primality test.