# S331: exactly which new interior port preserves a primitive ready state?

Source: [S331 all-port Fermat transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/FERMAT_INTERIOR_PORTS.md). We use its literal strong one-way seam. A terminal-ready pair (H,e) means full state (H,e,H,e), H odd, e/H<=1/3, gcd(H,e)=1.

Put d=2^j, F=1+d, and take interior k of length j. The archived rows immediately imply:
* k>=2: every new coordinate is a multiple of H, and their EXACT gcd is H. Indeed new H=FH and h=(1+d/2)H, while gcd(F,1+d/2)=1. Thus a nontrivial ready source cannot remain primitive under any non-first interior port. It is not enough that this port was safe on a non-ready O state.
* k=1: E'=H, and L'=C H−e with C=d+2·3^(j−1). Thus the exact four-coordinate gcd is one, since gcd(H,e)=1. This includes j=1 and its corrected h=2H−e.

Follow this first interior by a terminal of arbitrary length l>=1, b=2^l. The next ready pair is
((F+bC)H−be,FH).
Its exact gcd is gcd(F,CH−e), because gcd(H,CH−e)=1 and b is a unit modulo all odd factors. Compare the O_j T_l gate gcd(F,2H+e) from the archive. These are two distinct primitive-return choices with the same deletion count FH. The O and I ready matrices have determinants −bF, with height coefficients F+2db and F+bC respectively; they do not supply independent arbitrary target coordinates.

Once either gate succeeds, new e is divisible by F and new H is a unit mod F. At the next fixed-j return the O gate always succeeds, whereas the I gate succeeds iff gcd(F,C)=1. Hence when gcd(F,C)=1, any subsequent sequence of the two gates is primitive (and every outcome is a physical strong tournament); if gcd(F,C)>1, every later I return at that j is unsafe. An unsafe return traps an odd common divisor of the four-state, not necessarily a forbidden Hamilton count in the ambient class.

## Fermat prime level and the j=2 anomaly

At a genuine Fermat exponent j=2^s>=4 with F=2^j+1 prime, F≡1 mod8 and F≡5 mod12. The Legendre symbols are (2/F)=1 and (3/F)=−1, and j−1 is odd. Therefore 2·3^(j−1) is a quadratic nonresidue, whereas ±1 are both residues. Since C≡2·3^(j−1)−1 mod F, neither C nor C+2 vanishes mod F.

It follows that the two gates cannot both fail for any primitive input: a simultaneous failure would imply (C+2)H≡0 mod F, but F dividing H would force F dividing e, impossible. Once either gate enters, both gates can be chosen independently forever at this fixed j, with primitivity retained. In particular j=4,8,16 (F=17,257,65537) admit a renewable two-choice actual strong family for any primitive ready seed. This is conditional on primality for unknown future Fermat rungs and is NOT a proof that there are no further Fermat primes. More generally each prime divisor q of F with (2/q)=1,(3/q)=−1 and q≡1 mod4 satisfies the two exclusions, but different prime factors at composite F could veto different gates.

At j=2, F=5, C=10; the first I gate succeeds iff 5 does not divide e and thereafter a second I gate cannot succeed because new e is divisible by5. O can recover when the first I gate succeeds. At j=1, F=3 and C=4, so O and I fail on the same line e≡H mod3; this is precisely the special low-port coincidence. Thus the j=2 Fermat seam is a genuine exceptional transition rather than uniform binary behavior.

Checks: 46,368 exact gcd verifications for all primitive positive odd pairs H<100, e<=H/3, j<=12, all interior choices and terminal l<=5 for first interior. The proof is independent of these bounds. The two-choice family has no implied distinct-height density: hidden commutations and absolute height budgets remain essential.

Related archive: [S328 low-edge seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_LOW_EDGE.md), [S332 commuting diamond](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/COMMUTING_DIAMOND.md). The local character test is an arithmetic gate, not a proof of a common cross-prime gluing object.
