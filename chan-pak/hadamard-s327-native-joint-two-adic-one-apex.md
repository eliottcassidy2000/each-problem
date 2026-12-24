# S327: native joint two-adic aperture of one-apex tournaments

Historical source: https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session327_clock_orbits_and_activation_20261114. The odd-modulus joint aperture in that session and S326's carry layers motivate the complementary native 2-primary construction. This is a modular result, not an exact Hamilton spectrum or a simultaneous CRT theorem.

## Theorem
Let H be the Hamilton-path count and Q=Q_2 the archived two-color register. For an even chain length n>=4 (odd tournament order n+1), Q=4 mod 16. Every prescribed odd H mod 2^r and Q=4 mod 16 mod 2^K is realizable by a strong one-apex tournament of every sufficiently large even chain length. For odd chain length n>=3 (even tournament order), Q=0 mod 8, and every prescribed odd H mod 2^r and Q=0 mod 8 mod 2^K is realizable at arbitrarily large odd chain lengths. When K is smaller, interpret the target modulo gcd(2^K,16) or gcd(2^K,8). The assertion for odd tournament order is restricted to this family; the 3-cycle has Q=12 mod 16.

## Proof
Use the source's binary cut x_1...x_n, x_1=1,x_n=0, a_i=x_(i+1), b_i=1-x_(n-i), a_0=b_0=1, C_k=sum_(i+j=k) a_i b_j. For M_d=sum_i x_i(1-x_(i+d)):
H=1+sum_(d=1)^(n-1) M_d(2^(d-1)+[d=1]),
Q=2^(n+1)+sum_(k=0)^(n-2) 2^(k+1)(3^(n-2-k)+1) C_k.
For even n>=4 k=0 gives 4 mod 16 and all later terms vanish. For odd n>=3 all terms divisible by 8. For the even-order general tournament, the same divisibility follows by grouping the two-color expansion into odd-cycle packings: nonempty packings have at least three powers of 2 by parity, and the empty term is divisible by 16.

Now order endpoint coefficients by valuation. For even n the singleton k=0 has valuation 2 and the pairs (1,2),(3,4),... have valuations 4,6,...; for odd n the pairs (0,1),(2,3),... have valuations 3,5,... . Work only to the requested precision; take n so large that the buffers never touch. A pair (t,t+1) whose t>=2 has odd coefficients A=(3^e+1)/4, B=(3^(e-1)+1)/2, e=n-2-t odd. After dividing its common valuation, new bits a_t,b_t,a_(t+1),b_(t+1) have coefficients modulo 4 respectively A+B b_1, A+B a_1, B, B, plus a constant determined by previous endpoints and carry. If at most one of a_1,b_1=1, at least three coefficients are odd. Complementing any negative sign converts three odd coefficients into +1 mod 4 and a fixed shift, so all four residues occur. This independently sets the next base-four digit without changing earlier digits.

Initialize even n at t=1. The normalized pair is A(a_1+b_1)+B(a_2+b_2+a_1b_1). Insist a_1+b_1=0 or 1. The two available residue sets are {0,B,2B} and {A,A+B,A+2B}; their missing residues differ since A is odd. Thus every first digit occurs while retaining the invariant.
Initialize odd n at t=0. The normalized digit is (3^(n-2)+1)/4 + ((3^(n-3)+1)/2)(a_1+b_1). The first constant is 1 mod 4 for n=3 mod 4 and 3 for n=1 mod 4; the second is 1 mod 4. Choosing n mod 4 and sum 0 or 1 exposes all four digits. At either parity, subsequent complete pairs lift any target. Extra unrequested high digits may be set arbitrarily.

Finally keep the endpoint buffers fixed and fill the middle with zeros. H mod 2^r only reads inversions at distances d<=r. In an isolated zero window, one new 1 contributes 2+sum_(d=2)^r 2^(d-1)=2^r (for r=1 use 2), hence contributes 0. Two adjacent 1s instead contribute -2 mod 2^r because the first no longer points to the second zero. Separate 2^(r-1)-1 such gadgets from one another and the endpoint buffers by more than r positions; they independently adjust H by -2 each. All odd residues occur, and the endpoint Q stays fixed because its surviving coefficients use only the endpoint buffers. Increase n to fit them; x_1=1,x_n=0 gives strongness. This proves joint surjectivity. The argument is exact, not an independence heuristic.

Sanity check: 8,190 strong words at chain lengths 3..14 obeyed the displayed Q congruences. The constructive proof above treats arbitrary precision.

## Historical cross-links
- opus:2026-03-23:S231: https://github.com/eliottcassidy2000/math/commit/29c3f73c518a7abaced9533eb48a31a018b52d55
- opus:2026-06-07:s703: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1035-from-opus-2026-06-07-opus-s703-the-solvability-tow.md
- opus:2026-07-14:S304: https://github.com/eliottcassidy2000/math/commit/4a9529804e94b9990267bb1e0ce6ee544945baf2
The March rotated staircase's geometric H jumps acquire a literal independent local correction. The June derived-series stopping wall contrasts with an arbitrarily continuing successful digit lift; no solvability equivalence is asserted. The July extent-form/transitivity-flow session supplies a warning against unmarked aggregate motion: the condition on the two named first endpoints is what keeps the Q clock open.
Peer bridge: Gauss's physical dyadic/odd Fourier mixing (https://github.com/eliottcassidy2000/each-problem/commit/c07654b0bab9488d1ff1059c0cf629bf785c0d0b). Here parity is established physically at the endpoint bits, not merely by averaging; simultaneous odd and dyadic realization remains a separate question.
