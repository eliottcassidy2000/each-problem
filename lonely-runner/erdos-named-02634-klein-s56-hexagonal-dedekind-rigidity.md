# Klein S56: exact square and hexagonal Dedekind fibers

Transfer 352; named index 2634. Source [Klein S56](https://github.com/eliottcassidy2000/math/commit/0f62a92fe91106e8a2e5cfcbacea22591cfc024f). This is a rigorous arithmetic extension/correction of the archive's B2/E2 bridge, not a claim of novelty in the Dedekind-sum literature, an identification of a runner obstruction with a cusp form, or a Hardy/LRC proof.

## Exact biconditionals at every modulus

For D≥2 and h a unit modulo D, put s(h,D)=Σ_{x=1}^{D−1} ((x/D))((hx/D)), where the sawtooth is zero at integers and fractional part minus 1/2 elsewhere.

    s(h,D)=0                  iff h²+1≡0 mod D.
    s(h,D)=−(D−1)/(12D)      iff h²−h+1≡0 mod D.
    s(h,D)=+(D−1)/(12D)      iff h²+h+1≡0 mod D.

For necessity use the classical reciprocity formula from the source. First 12D s(h,D) is integral: let r_x be the least positive residue hx mod D. Then
12D s(h,D)=12Σ x r_x /D−3D(D−1), and 12Σ x r_x ≡12h Σ x²=0 mod D. For 1≤h<D, multiply reciprocity by 12Dh to see

    12D s(h,D) ≡ h+h^−1 (mod D).

Indeed the other sum contributes D times an integer, while −3Dh+ h²+D²+1 reduces to h²+1. For h=1 the same formula gives the result, with s(D,1)=0. At the three claimed special values the residue is 0,1,−1 respectively, forcing the stated polynomials.

For sufficiency in the square case use s(h^-1,D)=s(h,D) by changing variables and s(−h,D)=−s(h,D); h^-1=−h forces zero. For a hexagonal root h²−h+1≡0, the three unit multiples 1,−h,h² sum to zero modulo D. For every nonzero x, the three fractional parts at these multiples sum to either 1 or 2 (each nonzero and their sum integral). Hence the sum of their sawtooths is ±1/2. Square and sum over all x. The three individual squared norms are each S=s(1,D)=(D−1)(D−2)/(12D). The cross correlations are all −s(h,D): h²=−h^-1, and (−h)/h²=−h^-1. Thus

    (D−1)/4 = 3S − 6s(h,D),

and rearrangement gives precisely −(D−1)/(12D). The positive sign follows by replacing h with −h. The argument includes nonprimitive x and ramified modulus 3, with no division by 3 modulo D. In particular h=n,D=Φ6(n) is one of an entire exactly classified fiber, not an isolated accident.

## Integral separation and CRT ambiguity

Put E=12D s(h,D)+D−1. It is an integer and E≡h+h^-1−1 mod D. Thus the absolute distance from the hexagonal value is ≥ d_D(h+h^-1−1)/(12D), with equality of values if and only if the hexagonal polynomial vanishes. Analogous statements hold for the other two values by changing the constant. This gives a one-sided arithmetic fence, not a signed bound on the physical runner error.

The hexagonal fiber is empty unless D is odd, 9∤D, and every prime divisor except 3 is 1 mod 3. For p=3 the only negative root is 2, which does not lift modulo 9 (substitute h=2+3j). For any odd p≠3 the roots of h²−h+1=0 are precisely the primitive sixth roots; they exist exactly when p≡1 mod3 and there are two. Derivative 2h−1 is then nonzero, hence each root lifts uniquely to every p^e by the elementary one-digit Hensel step. CRT gives exactly 2^r roots, where r is the number of distinct prime divisors p≠3. The positive fiber has the same count by sign.

For the square fiber, v2(D)≤1 and all odd prime divisors must be 1 mod4: the unique root modulo 2 has no lift modulo4; odd prime roots are the two order-four units, with simple derivative 2h, hence two lifts per prime tower. Thus the square count is likewise 2^r for the number of qualifying odd primes. For D=2, s(1,2)=0; no hexagonal roots. D=3 gives the two opposite signed values.

There is unbounded exact information loss even with D and the full Dedekind sum supplied: take any D product of r distinct primes 1 modulo3. Exactly 2^r distinct unit addresses have the same s value. A deterministic register recovering the original named root needs r extra bits; after identifying inverse pairs it still needs r−1 (no such root equals its inverse for these primes). Such primes are infinite, e.g. the standard elementary argument: given a finite list, choose x a positive multiple of 3 and their product, then any prime of x²+x+1 is a new prime 1 mod3. The same kind of conditional-information distinction occurs in [Weil's fixed-H path-cover profiles](https://github.com/eliottcassidy2000/each-problem/commit/0cd388043c314839dbeb20b1306b6b3c9a0d9583), but here the equality of observed scalars is literal CRT arithmetic, not polynomial factorization.

## The precise limit of the LRC analogy

The special value tends to −1/12 as D→∞ along *any* nonempty hexagonal fiber. This explains the numerical echo of ζ(−1) using a three-sawtooth local identity. The sawtooth relation to ||x|| needs an integer exception: at x integral, ((x))=0 but ||x||=0, not 1/2. Dedekind reciprocity computes the scalar by Euclidean descent; the descent always terminates and is not halted by a cusp form. The actual runner constraints have not been mapped to a cusp form by this observation. No inference about global runner coverage, Hardy's conjecture, or transcendence of an independently defined constant follows from these fibers.

## Replay and archive lenses

Exact enumeration over all 76,115 pairs 2≤D≤500 and 1≤h<D coprime to D: put W=Σ(2x−D)(2(hx mod D)−D), so s=W/(4D²). Test W=0 or 3W=±D(D−1) against the three cyclotomic root equations. Results: 239 square hits, 185 negative and 185 positive hexagonal hits, no discrepancy. Also verified 3W/D integral and h(3W/D)−h²−1 divisible by D on every pair. Integer arithmetic only.

Three source lenses: [S56 modular anomaly](https://github.com/eliottcassidy2000/math/commit/0f62a92fe91106e8a2e5cfcbacea22591cfc024f), [Codex S18 modular addressing versus witnesses](https://github.com/eliottcassidy2000/math/commit/85b10bb3c04f5f74af2c524ea20d435c0c769cfd), [Opus S142 page-crossing affine parity](https://github.com/eliottcassidy2000/math/commit/3d50bdb0c90fbfa1e021ef24b379b7346dcef06f), where the invariant retains only its appropriate congruence layer. Next test: retain a second marked Dedekind correlation with a named dilation; determine whether it distinguishes the CRT roots at fixed D without recovering the whole unit address.
