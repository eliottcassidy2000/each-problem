# S107c: a sharp lossless decoder for recurrence defects

Actual archive [S107c](https://github.com/eliottcassidy2000/math/commit/e2ff65084e094a2cf4490ff3bf9ffbf8d5f73b05) (229-line script, 199-line output) asks which original structure can be recovered from a derived recurrence. The archived false shell formula remains corrected separately. The following finite observation theorem concerns the literal multinacci recurrence and its rounded powers, not Hamilton-count coverage.

## Sharp all-degree binary decoder

For d≥2 and a binary word x of length L+d let

 D_i=x_i+...+x_{i+d−1}−x_{i+d}, 0≤i<L.

The map from binary words to their signed recurrence defect words is injective if and only if L≥d+2 (positive L). In particular the d=3 decoder needs exactly 5 defects to recover 8 arbitrary bits. At L=d+1 the only nonzero difference words between colliding inputs are the two signs of

  0^(d−2), 1, −1, 0^(d−1), −1, −1.

Proof: equal defects mean their coordinate differences e_i in {−1,0,1} obey e_{i+d}=Σ_{j=0}^{d−1}e_{i+j}. Subtraction gives e_{i+d+1}=2e_{i+d}−e_i. Whenever e_{i+d} is nonzero, boundedness forces e_i=e_{i+d} and e_{i+d+1}=e_{i+d}; thus any nonzero newly generated bit stays at its sign, and each earlier paired bit has that same sign.

For L=d+2, if the first nonzero generated bit is at d+s with 1≤s≤d, continuation through 2d+1 forces e_d nonzero, contradicting its being zero. If s=0, all d initial bits equal the sign and their sum cannot be that sign. If s=d+1, the differences of successive preceding zeros force all initial bits zero. No other case gives a nonzero word, including all generated bits zero.

For L=d+1, if the first nonzero generated bit is at d+s, s=0 is impossible by the sum of the d forced initial signs. For 1≤s≤d, the initial bits are zero through s−2, equal minus the sign at s−1, and equal the sign at s,...,d−1. Since e_d=0, their sum must vanish; hence s=d−1. These are exactly the displayed differences (choose either sign), which satisfy all d+1 defect equations and fail the next. Each such ternary word is the difference of two binary words, and truncation gives collisions at shorter L. Exact check: 88,560 nonzero ternary initial seeds at d=2,...,10, all maximum survivals d+1, exactly two maximizing seeds per d.

## Tribonacci powers: four defects suffice on the physical phase language

Let τ>1 be the real root of x³−x²−x−1, and σ,σbar the complex roots with σ=τ^−1/2 exp(iθ). For n≥3 put P_n=τ^n+σ^n+σbar^n∈Z, f_n=floor(τ^n), b_n=1[cos(nθ)>0]. Then f_n=P_n−b_n since 2τ^−n/2<1. The angle has θ/π irrational: otherwise σ/σbar is a root of unity, and a Galois automorphism taking σ to τ sends its denominator to another root of different absolute value, impossible for a conjugate of a root of unity. Thus no integral n≥1 lies on a phase boundary, and θ rotations are equidistributed.

Put α=θ/(2π). Vieta gives cos θ=(1−τ)sqrt(τ)/2, whose square is (2−(τ−1)^2)/4. Since 1<τ<2, we have 1/3<α<3/8. The literal defect of f_n is

  f_{n+3}−f_{n+2}−f_{n+1}−f_n = b_n+b_{n+1}+b_{n+2}−b_{n+3}.

The eight phase atoms from ±1/4−jα, j=0,...,3, give only defects 0,1,2. Their exact limiting frequencies are 2α−1/2, 2−4α, 2α−1/2, respectively (about .19271665,.61456670,.19271665).

The actual phase complexity for L defect letters is 3,5,10 at L=1,2,3, and EXACTLY 2L+6 for every L≥4. At L=4 all fourteen attainable physical 7-bit words have distinct defects. To verify the finite statement exactly use the representative α=7/20 in the entire open interval (1/3,3/8). No cut order can change there for j=0,...,6, because a crossing requires (j−k)α∈(1/2)Z, and none with 1≤|j−k|≤6 lies strictly inside. The fourteen physical 4-defect words are

  1010,1011,1012,1101,1121,1210,1211,1212,2101,2112,2121,0101,0121,0110.

Three letters do not recover the actual phase atom (121 and 101 each occur in two atoms). Four recover its entire 7-bit word. For any L≥4 slide that decoder across the window, recovering all L+3 binary bits (or apply the unrestricted decoder when L≥5). The L+3 half-circle observations have exactly 2(L+3) distinct atoms; their words are distinct because two points agreeing on each half-circle have their shorter connecting arc in each of those semicircles, so no separating boundary lies inside it. Irrationality makes all cuts distinct and each atom has positive orbit frequency. This proves the complexity and the precise 4-vs-5 physical/free distinction.

Three archive mechanisms: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) preserve the literal recurrence, [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) tracks actual phase atoms, [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) distinguishes a lossless observer from a low scalar read. The peer's exact AP gap-modulus compiler similarly retains the actual phase rather than just a common order. No arbitrary Collatz itinerary, primality, or Chan–Pak conjecture follows.
