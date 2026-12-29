# Rotation quotient of the carousel excess-one layer

Write n=2k+1, ell=2w+1, and extend A(n,ell)=(n/ell) binom((n+ell-2)/2,ell-1) to ell=1 (so A(n,1)=n). For the directed one-extra cycles of fixed length ell>=3, the number of fixed labeled boards under a translation of order h|n is zero unless h|ell, and otherwise A(n/h,ell/h). Consequently the number of rotation orbits is

    (1/n) sum_{h|gcd(n,ell)} phi(h) A(n/h,ell/h).

The number of labeled boards whose exact translation stabilizer has order h is the Möbius inverse of the same fixed-count formula. In particular if n is prime, only the full-length winding admits a nontrivial stabilizer, and the total number of rotation orbits is 1+(L_n-n-1)/n.

Proof. Reversing a simple directed cycle determines that cycle as the changed edge set. A stabilizing translation acts as a cyclic shift on its ordered list of vertices, faithfully, so its order h divides ell. The edge deficit word is fixed by that shift, equivalently periodic with period dividing ell/h. Conversely if the word repeats h times, a block of ell/h steps travels clockwise by wn/h; because h divides ell and gcd(w,ell)=1, this generates the translation subgroup of order h. Therefore there is one free weak composition of (n-ell)/(2h) into ell/h entries, multiplied by n choices of initial vertex and divided by ell choices of root. Positivity and simplicity are supplied by the excess-one closure argument; this argument includes the projected one-letter case without requiring a one-edge tournament cycle.

This counts orbits in a fixed cyclic chart, not abstract tournament isomorphism classes. For prime n, the count recovers L_n congruent to 1 mod n, a numerical echo of the Lucas primality congruence, with a literal tournament rotation action supplying the divisible part.