# Corpus C051: the fourth-power address tower has an exact logarithmic limit and sharp clock error

Read the complete 500-line chunk C051 (25001–25500) of the owner-supplied mathematical discussion, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The raw private transcript is not reproduced. It connects the 7,21,63 ladder, the 23/25 → 31/33 square-sum lift, signed table addresses, fourth powers, and the two octal characters. The key surviving fact is the quartic isometry, extending it as follows.

## 1. All power rungs, and their sharp limit
For r>=0, x in Z_2 define F_r(x)=((1+4x)^(2^r)-1)/2^(r+2). F_0=x, F_2 is the quartic address. Factoring the difference of powers (or the 2-adic lifting-the-exponent identity for units congruent to 1 mod4) gives v2(F_r(x)-F_r(y))=v2(x-y). Every F_r is an isometry onto Z_2: each induced finite map modulo 2^k is injective and hence bijective. These finite inverses are compatible.

Squaring gives the exact recurrence
F_(r+1)=F_r+2^(r+1)F_r^2.
Thus for x!=0, v2(F_(r+1)(x)-F_r(x))=r+1+2v2(x). Since these valuations are strictly increasing in r, the limit L(x)=lim_r F_r(x)=log(1+4x)/4 satisfies
**v2(L(x)-F_r(x))=r+1+2v2(x)**.
This is exact, not merely an asymptotic. L is again an onto isometry. The equality to the usual 2-adic logarithm follows from log(1+4x) being convergent and exp(2^r log(1+4x))= (1+4x)^(2^r); alternatively the limit alone defines L without analytic machinery.

Define x⊕z=x+z+4xz. Then
F_r(x⊕z)=F_r(x)+F_r(z)+2^(r+2)F_r(x)F_r(z),
so the limit is an exact isometric group isomorphism from formal multiplication (Z_2,⊕) to ordinary addition (Z_2,+).

## 2. One folded halving, one constant translation
Let T be ordinary shortcut Collatz, T(x)=x/2 for even x and (3x+1)/2 for odd x. Set
H(x)=x/2 if x even, H(x)=-(x+1)/2 if odd.
The common fold has exactly two preimages of every z, namely 2z and -2z-1. The positive ordinary odd step is H(x)⊕(-1), because -1-3H(x)=(3x+1)/2. Consequently, with c_r=F_r(-1),
F_r(T(x))=F_r(H(x)) for even x,
F_r(T(x))=(1+2^(r+2)c_r)F_r(H(x))+c_r for odd x.
The odd multiplier equals (-3)^(2^r) (including r=0). In the limit, c=L(-1)=log(-3)/4 is an odd 2-adic integer and
**L(T(x))=L(H(x))+(x mod2)c**.
In logarithmic coordinates y=L(x), parity is unchanged; define G=L H L^-1. Then LTL^-1(y)=G(y)+(y mod2)c. G's two preimages at z are L(2L^-1(z)) and L(-2L^-1(z)-1). This retains the signed fold mark; it is not a proof of contraction on positive integers.

More generally, for any positive p≡3 mod4 the even branch x/2 and odd branch (px+(p-1)/2)/2 have the same H, replacing c by log(-p)/4. The value c is a unit exactly when p≡3 mod8, and its exact valuation is v2(p+1)-2 by isometry. This separates the octal rail from the actual branch multiplier.

## 3. Sharp finite-itinerary budget
Replacing L(x) by F_r(x) but then using the *logarithmic* controller is not an innocuous identity. Start it at F_r(x), and put x'=L^-1(F_r(x)). For x!=0, v2(x'-x)=d=r+1+2v2(x). Two different ordinary shortcut seeds in Z_2 whose difference has finite valuation d share exactly their first d parity letters. Indeed on an equal branch difference multiplies by 1/2 or 3/2, losing one binary digit; at valuation zero their parities must differ.
Hence using the finite power address as a log coordinate reproduces exactly d true parity letters, and the (d+1)-st necessarily differs. On the quartic rung r=2 this is 3+2v2(x): all odd starts have precisely three matching bits, not unboundedly many. If the finite F_r conjugacy itself is used there is of course no error; the distinction is between a coordinate and the controller calibrated for it.
The zero seed has F_r(0)=L(0)=0 for every r.
This exact prefix bound extends to the signed shortcut (3x-1)/2 similarly, and the same valuation logic applies to any odd multiplier.

## 4. Controls and scope
1928 signed BigInt checks (x=-120..120,r=0..7) of exact recurrence-derived valuation and folded-branch identities, plus 3828 individual parity-letter checks for nonzero signed x=-50..50,r=0..5. Modular powering computes F_r mod2^k exactly; L modulo 2^k is F_(k+2), inverted by one bit at a time. Checked the first differing letter as well as all shared letters.

The 7·3^k+1 square boundary in the source remains unique at k=2 by the coprime factors s±1; the lift of 6Q±H to opposite octal rails has sum 16Q, square iff Q square. These are compatible coordinates, but neither an exhaustive Hamilton-value construction nor an ordinary integer descent proof.

Three archive lenses: [Cayley quartic source](https://github.com/eliottcassidy2000/math/commit/a9a67d0adba96d0fc41bb4311b81103e37fb8373); [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354); [signed finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The exact error is an arithmetic counterpart to named terminal excess: the observer's precision is a literal budget, not a generic randomness hypothesis. Hadamard's joint q-free endpoint tariff concerns actual positive injective trajectories; a 2-adic conjugacy alone cannot constrain their ordinary size. Next target: an archimedean-compatible mark tracking the common fold across actual positive paths.
