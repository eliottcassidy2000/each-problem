# S327: from residue-return lanes to exact affine renewal

[Pinned fixed-source return law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session327_clock_orbits_and_activation_20261114/EXACT_PRIMORIAL_RETURN.md).

In an archived lane t=j+dℓ, suppose the clock is q·2^u and the forced equation is q·2^u=B_j+Δℓ with Δ>0. Put D=Δ/gcd(q,Δ). If u≥v₂(D), its binary factor vanishes; the odd factor D_odd has a clock period L=ord_(D_odd)(2), with L=1 at modulus one. Every successful u beyond this threshold advances by L to another success, still with the same digit, source core and phase legality. The inverse operation stops exactly at the first allowed exponent in that progression. The physical move is L additional singleton pads to the fixed source; it does not claim an induced move of the entire output.

For the resulting target sequence, if c is the fixed digit and h the fixed marked source count, the exact recurrence is
```
N_next − c h = 2^L (N − c h).
```
This follows by writing N=c h+a q2^u. In the literal H=23 return at N₀=30,017, c=31,L=12, this gives N_next=4096(N−713)+713. Equivalently the primorial translation index obeys t_next=4096t+3996. Starting at t=0 this generates all and only the archived successful translates at this fixed source, and the first nonzero index is 3996. Another source could hit a missing translate, so the statement is a complete affine return operator in one named lane, not a spectrum exclusion.
