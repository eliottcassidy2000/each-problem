# Transfer 784 — Metallic prime chains: affine conjugacy, irreducibility, and prime-index cutoff

Source opus:2026-03-16:S90bz: https://github.com/eliottcassidy2000/math/commit/a8134d6a0be854633b23e4f8618a07168c4beb7c. The archived program has a syntax error before any output and its two claims about conjugacy are false. In fact f(x)=x²-2 and g(x)=2x²-1 are exactly conjugate by h(x)=2x, since f(2x)=2g(x). Distinct centered monic quadratics x²-c and x²-d are affinely conjugate only if c=d: comparing the leading and linear coefficients of the conjugated maps forces affine slope 1 and translation 0. Nor are three prime-chain types exhaustive.

## Actual metallic seeds
For a positive integer k define the metallic mean u=(k+sqrt(k²+4))/2 of norm -1. Then u-u^-1=k, so u²+u^-2=k²+2. Its trace-doubling sequence is
    A_j(k)=f^j(k²+2).
The half-trace is integral precisely for even k=2h. Its sequence is
    B_j(h)=g^j(2h²+1)=A_j(2h)/2.
The gold seed is A_0(1)=3; the silver half-trace seed is B_0(1)=3. The normalization change explains why chains starting at the same numeral 3 differ, even though the underlying maps are conjugate.

## Exact all-order irreducibility and joint local admissibility
Every A_j(k), as a polynomial in k, is monic of degree 2^(j+1), with all nonleading coefficients even and constant term exactly 2. Indeed A_0=k²+2 has these properties; squaring then subtracting two preserves all of them (constant 2²-2=2). Thus every A_j is Eisenstein at 2. Every B_j(h)=A_j(2h)/2 is irreducible over Q by invertible dilation and nonzero scaling, with integer primitive coefficients (constant one). Degrees strictly increase with j; the A and B polynomials of equal degree are not proportional (compare constant and leading coefficient).

For any finite collection of these A/B polynomials, there is no fixed prime dividing the product of their values on every common integer parameter. At an odd prime choose k=h=0, giving A_j=2 and B_j=1 at all times. At prime 2 choose the common parameter odd, giving all A_j and B_j odd. Thus arbitrary finite collections of the actual metallic chains are locally admissible and irreducible simultaneously. Under Schinzel's Hypothesis H this would imply arbitrarily long simultaneous prime runs, and in particular no universal chain-length cutoff across metallic parameters. This is conditional, not an assertion that such arbitrarily long runs have been proved.

## Exact unconditional prime-parameter cutoff
If k itself is prime and k>3, then k²+2≡0 mod3 and exceeds 3, so A_0(k) is composite. For k=2 A_0=6; for k=3 the start is 11 but f(11)=119=7*17. Consequently on prime k the trace chain has at most one prime at its start, attained only by k=3.

Similarly for prime h>3, B_0(h)=2h²+1≡0 mod3 and exceeds 3. For h=2 the start is 9; for h=3 it is 19 but g(19)=721=7*103. Thus on prime h the normalized trace chain also has exactly the same initial-run cutoff 1, attained only by h=3. The exceptional long chains from k=1 or h=1 lie outside the prime-parameter family. This is a literal cutoff of the parameterized construction, not a cutoff for unrestricted seeds or the Fermat numbers.

Replay: exact coefficient squaring verifies Eisenstein through degree 128; 400 integer orbit steps for parameters 1..100 verify parity. Both facts hold at arbitrary depth by the displayed recurrences.

Three archive lenses: [Lucas/Mersenne separated returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguishes index from value; [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) motivates an honest polynomial factor criterion; [corrected skew residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) retains signed local slots. Peer [Lucas-index rank law](https://github.com/eliottcassidy2000/each-problem/commit/5527aa42eb16fcf5ef950cf3b4a5a62bec07b46d) shows that the real local obstruction lives at a specified index, not an extrapolated finite prime chain. Transfer 783 establishes local admissibility for free trace seeds; here the narrower metallic parameter family still passes, and the further restriction to prime parameters provably fails beyond one initial prime.

No global Fermat, Lucas prime, Collatz, or arbitrary prime-chain length theorem follows.
