# The B23 strict-rival blind spot has no ternary cylinder

The [exact B23 all-depth estimate](https://github.com/eliottcassidy2000/math/commit/b381367bf6ad262b5d0e6ec7574db1e7452df0c6) shows that the strict-slope endpoint certificate leaves Haar measure >0.3074. The same remaining set is **closed and nowhere dense** in Z_3. More quantitatively, every depth-t address cylinder with t>=1 contains a fully certified subcylinder at extra odd depth at most
```
max(t, floor((3t−1)/log2(3/2))+1).
```
This bound is elementary and does not sample residues or extrapolate the finite union. It is a bound on how far to refine the address, not on the stopping time of any prescribed member. The finite cutoff on n for an affine competitor with strict slope is still required.

## B23 has a unit suffix in every mod-three class

Use the original shortcut word w=11110110110010110101101 with a=15 and C=42682267. For n not divisible by three take X=n and debt d=0. For n divisible by three take X=2n+1 and debt d=1. The actual alternative 24-step shortcut parity word is v=111110010110010110101101. Both words have fifteen ones, and the intercept of v is 71,015,627=2C−3^15. Consequently
```
(3^15 (2n+1)+71015627)/2^24 = (3^15 n+C)/2^23.
```
For a shortcut parity word the integrality condition on the full affine numerator gives the unique legal start residue mod 2^B: each parity word selects exactly one residue, and any legal residue satisfies that condition with odd multiplier 3^a. Thus v is legal for X on the original dyadic cylinder, not merely a rational-affine fit. In both cases X is a 3-adic unit everywhere in the chosen ternary cylinder.

## Refine only when the old digits run out

Take a fixed depth-t cylinder of X, and invert the shortcut odd step with cost e>=1 by Y=(2^e X−1)/3. As long as at least two trits of the current unit are prescribed, the two choices e=1,3 when X≡2 mod 3, or e=2,4 when X≡1 mod 3, are both integral. Their outputs differ by 2^e X for the smaller e, a unit mod 3, so at least one output is a unit. Each inverse step maps the current depth-j cylinder bijectively onto one depth-(j−1) cylinder in Z_3. Repeat this unit-preserving choice t−1 times; for the final fixed trit take the cheaper e in {1,2}. After these t inverses the resulting 3-adic integer is unrestricted, with total cost E_t<=4t−2. Every additional word of r inverse steps of cost one can now be imposed by a depth-r congruence on that free value: its necessary and sufficient residue follows recursively from the invertible coefficient 2^r modulo 3^r.

At total odd depth h=t+r the leading ratio to n is 2^(d+E_t+r)/3^(t+r). It is below one as soon as h log2(3/2)>d+E_t−t; the latter is at most 3t−1. This gives the stated depth bound. If an earlier strict crossing occurs it is already a primitive certificate for the entire selected subcylinder. Sufficiently large positive ordinary starts in the combined dyadic and selected ternary congruences have a smaller *positive* predecessor meeting the original receipt. Such starts occur infinitely often in every positive infinite arithmetic progression lying in the marked dyadic cylinder: first take its 3-primary address, then use CRT for the remaining coprime factor. This does not prove that the exceptional set contains an integer or bound what happens at later forward endpoints.

In general for a fixed forward receipt with a bank of actual affine suffixes X=2^d n+δ, the strict longer-head union is dense in a residue class mod 3 iff at least one of its suffixes is unit there, ignoring any independently certifying shorter-ancestor rule. Sufficiency is the same construction; necessity holds because the very first odd inverse requires a unit. The effective depth bound uses d+3t−2 in place of 3t−1. In particular an apparent positive-measure gap can be checked separately for elementary residue-class obstructions and for holes at all refinement scales.

The [same-address atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/7e95a900cc51f32e9763a5a7a41a6f04ab6ad7be) keeps integer transport separate from the mod-27 address. Three archive lenses: [fat Pell allocation menus](https://github.com/eliottcassidy2000/math/commit/c96ae1516357d8aaf0030d9491bc35fe300637a2) also distinguish positive measure from containing an interval; [local Gilbreath mismatch windows](https://github.com/eliottcassidy2000/math/commit/67b4e5f9a99bb2c308b0cd4b80959e58691bb130) are a different quantitative “every sufficiently refined window contains a witness” result; [Pollock three-slot stencils](https://github.com/eliottcassidy2000/math/commit/a6a924769f638424974d5fe40666454311da5fa4) separate a count of marked witnesses from the support of their projected addresses.
