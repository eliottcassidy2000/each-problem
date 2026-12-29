# Cayley carry multiplication: all-prime cycle profile

Follow-up to [index 64](https://github.com/eliottcassidy2000/each-problem/commit/eee36119052ec4179fd46644c18d782d89f97ce2) and the peer's [Smith basis and p=5 attachment](https://github.com/eliottcassidy2000/each-problem/commit/ed3ffb7ed34abf074f244c17e7ab1fa9522590fc).

Let O=Z[ζ_p], R=Z[y], y=(1−ζ)/(1+ζ)=1−2t, t=ζ/(1+ζ), p odd prime. As 1+ζ unit and 1−t=1/(1+ζ) unit, t generates O (its inverse transformation ζ=t/(1−t) belongs to Z[t], because 1−t is an algebraic integer of norm 1 and its polynomial inverse is integral in t). Put d=p−2. The bases 1,t,...,t^d and 1,2t,...,2^d t^d give O/R=⊕_{i=1}^d Z/2^i. The conductor is 2^d O: plainly 2^d O⊂R; if aO⊂R, the t^d coefficient of each a t^j is divisible by 2^d, and this coefficient pairing on the power basis is unimodular (anti-triangular with unit anti-diagonal), so a∈2^d O.

Multiplication by y defines an automorphism on O/R as y is a 2-adic unit. For every positive integer k, set j=v₂(k). In O⊗Z₂, y^k−1=2^(j+1)u with u a unit: at odd k, use y−1=−2t and the odd-length geometric sum, reducing to 1 mod2; at k=2, y²−1=4t(t−1) has unit t(t−1); for successive squarings y^{2^j}+1=2 times a unit because y^{2^j}≡1 mod4 for j≥1. An odd residual exponent does not change the valuation. Therefore the image of y^k−1 on O/R is exactly (2^(j+1)O+R)/R, of size 2^{Σ_i max(i−j−1,0)}. Consequently
#Fix(y^k)=2^{Σ_{i=1}^d min(i,j+1)}.
The operator order is 2^(d−1)=2^(p−3), including order1 at p=3. Number of cycles of length 2^j, j≥1, equals (F_j−F_{j−1})/2^j where F_j=2^{Σ_i min(i,j+1)}, while number of singleton cycles is F_0.

At p=5 the counts are exactly 8 fixed points, 12 two-cycles, 8 four-cycles (8+24+32=64). Thus a physical tiling correspondence must reproduce this 8/12/8 cycle profile, not merely the total cardinality. This all-prime formula is for multiplication by the actual Cayley order generator, not all arbitrary linear operators or all tournament tilings.
