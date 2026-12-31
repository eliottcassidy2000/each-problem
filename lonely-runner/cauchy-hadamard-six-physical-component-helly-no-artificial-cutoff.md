# Six genuine safe components with a minimal all-multiplier contradiction

Joint extension of [S599 abstract prime-support obstruction](https://github.com/eliottcassidy2000/each-problem/commit/132b2cf7d7e13941dc8b1c2ce769736e182417ad) and Hadamard's real-component CRT construction (research discussion 2026-12-31). We close its external-window limitation for the named subfamily by bringing the right owners down to a comparable moderate height.

At n=14, take the following twelve distinct positive old speeds, indexed by six primes:
| p | left owner u_p | right owner v_p | intrinsic cover ceiling floor(p v_p/14) |
|---|---:|---:|---:|
|2|30|100013|14287|
|3|45|100040|21437|
|5|75|100024|35722|
|7|105|100050|50025|
|11|319|100396|78882|
|13|741|100814|93613|

For each p form I_p=(1/(14p), (v_p+1)/(14p v_p)). These are six simultaneous genuine connected components of the strict safe set for this very bank. Exact proof/certificate: let D_p=14p v_p and for each of the twelve speeds s set x=s v_p,y=s(v_p+1), k=floor(x/D_p). Check kD_p+D_p/14 <= x < y <= (k+1)D_p-D_p/14. Equality at x occurs for exactly s=u_p, and equality at y exactly for s=v_p. All 72 checks pass using integer arithmetic; this certifies the entire interval, the entering owner and the leaving owner. No rounding or mere midpoint sampling. The old bank is primitive (e.g. gcd of 30,45,75,105 and 319 is one). These are genuine physical components rather than independently assigned endpoint rows.

For every positive integer w, speed 14w covers I_p exactly iff p|w AND w<=floor(p v_p/14). The left endpoint maps to w/p and any nonintegral residue is farther than 1/14 from the nearest integer since p<14. For a multiple of p, the left endpoint is a cap center; the phase length of I_p is w/(p v_p), so the component lies in this cap exactly iff w/(p v_p)<=1/14. Containment is understood in the closed danger set, including equality.

The six languages have empty joint intersection over ALL positive w, since the common lcm P=30030 exceeds the first ceiling 14287. Yet deleting any one of the six leaves a live w equal to P/p for the deleted prime. In prime order these witnesses are 15015,10010,6006,4290,2730,2310; each satisfies every retained ceiling. They all also lie below the actual archived dominance window floor(13 max(V)/14)=93613. Thus this is a minimal six-component incompatibility without artificially restricting w. The construction retains Hadamard's left-owner values; we search right-owner K in the interval yielding v in [100000,180000] with every other q-phase residue at least two integer units from the safety boundary, taking the first compatible choice for each p. The right-owner residues give the 72 exact endpoint checks above.

**Important scope:** the full physical safe set can have additional components. The six named ones are a minimal empty subfamily, not a proof that the ENTIRE bank lacks a smaller empty subfamily using other components. Nor does this assert that the bank survives every previously proposed aggregate or owner filter. The physical-bank Helly-number question for ALL subfamilies now has a six-row obstruction at n=14; the special conjecture that the full post-filter bank always has a singleton/pair certificate remains distinct.

Archive lenses [marked Bezout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [affine Pollock windows](https://github.com/eliottcassidy2000/math/commit/7c444ff5930e3c9bcd0b24305044dce03762efa7), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This turns the abstract prime divisor constraint into an honest physical component subfamily with intrinsic cutoffs, not an unrestricted LRC proof.
