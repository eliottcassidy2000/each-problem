# Transfer 577 — boxeph S86: full ten-consecutive scaled-body covering theorem

[S86](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4786-L4790) introduced the dilated-lattice witness. It did not establish that the stronger compact covering floor is equivalent to LRC(14); that floor would imply the desired residual but the reverse implication needs proof. We now close the stronger floor on a larger restricted family.

**Theorem.** For a primitive 13-speed set containing g{1,...,10}, g>=1, if it covers 2..14 and largest/second-largest<13, then M>=1/13. Equality occurs precisely on the scaled full twelve-body families already classified in [576](https://github.com/eliottcassidy2000/each-problem/commit/8e4b8bf9bf4cd2d18daa8778894f45ac77166968): g>=2, g[1..12] union {w}, gcd(g,w)=1, 13|w if 13∤g, 14|w if gcd(g,14)=1, and w<156g. In fact for g>=2 this floor and equality form hold before covering or compactness are imposed. The claim is restricted to a literal ten-speed consecutive scaled core, not arbitrary ten of twelve or general LRC.

## 1. Three, two, and one offscale extras for g>=2

Primitivity implies at least one offscale speed.

Three offscale: [576](https://github.com/eliottcassidy2000/each-problem/commit/8e4b8bf9bf4cd2d18daa8778894f45ac77166968) at prime p=11 gives the exact M=1/11.

One offscale: write the scaled extras gR,gS with 11<=R<S. A single offscale speed never reduces the normalized scaled maximum, since at any tau the lift grid has order>=2 and a phase at distance>=1/4. Apply [575](https://github.com/eliottcassidy2000/each-problem/commit/e6830d67ff37924793306d6b45e614d8cb2b5f52) at p=11. If R=11, the single-outlier formula for [1..11] gives M=1/13 iff S=12, and otherwise strictly larger. If R>11, every pair exceeds 1/12 except {12,22},{22,23},{22,35}; all three attain 1/12 at times 11/24,1/12,1/12 respectively. Thus equality needs the full scaled twelve-body.

Two offscale: the scaled part is g([1..10] union {R}), R>=11. Its normalized maximum is at least 1/12 by the one-outlier formula. Pick any level strictly between 1/13 and 1/12; each offscale bad grid of order l>=3 covers strictly less than half the lift positions (at most ceil(2 lambda l) open-bad points), order two at most half. Hence M>1/13 unless both offscale residual orders are two. Normalize their common gcd with the body: they become odd integers V,W and g=2. In normalized time tau, if ||V tau||>2/13 then both lifted phases at t=(tau+k)/2, k=0,1, have clearance>1/13; choose the one where W has clearance>=1/4. It suffices to make the even body and one odd read safe; the other odd read costs no more.

If 12∤R: choose tau=s/12 with s=1 or 5 so that ||V tau||>=1/4 (odd V modulo 12 is ±1,±3,±5). Every body speed including R has clearance>=1/12. If 12|R but 11∤R, apply the *exact* two-offscale theorem at the unit-11 times (all scaled speeds including R safe at 1/11). Thus only 132|R requires a true boundary calculation.

## 2. The remaining 132-clock seam, no bound on odd V

Set lambda=1/13. At tau0=s/12 the R phase vanishes, since 12|R. Along either sign the first open R-good interval lies between shifts lambda/R and (1-lambda)/R. At s=1 the body admits a right shift to 7/780; at s=5 a left shift to 1/780 (the tight residue is speed 5 at 1/12, all others farther from that wall). These radii follow directly from the ten fractional phases.

If V is a unit mod 12, select s=1 or 5 with ||V tau0||=5/12, using the stated direction. The guaranteed R-and-body-good interval of shifts has length
 L >= min(1/780,12/(13R)) - 1/(13R).
For R>=132, R L>=6/65. For V<41R/12 the first shift lambda/R moves V by less than 5/12-2/13, so a slightly larger shift keeps V strictly above 2/13 while R becomes strict. For V>=41R/12 the interval length pays for V's scaled bad comb: V L>=(41/12)(6/65)=41/130>4/13, hence no bad window for ||V tau||<=2/13 can contain it. Both branches give a strict witness.

If 3|V, s=1 has ||V tau0||=1/4. The whole first R-good interval lies within the body right radius 7/780, since R>=132. Its length is 11/(13R). The small-shift witness works for V<5R/4; otherwise V L>=55/52>4/13. Again strict. This covers every odd V, including arbitrarily many multiples of 132 in R and unbounded V and W.

## 3. The literal g=1 case, all heights by tiny exact bank

At lambda=1/13 the strict body [1..10] on [0,1/2] has longest component L=1/65 by rational clipping. On any interval of length x, a speed u's closed bad mass is at most 2 lambda x + 2 lambda(1-2 lambda)/u (periodic full cycles plus the extremal remainder). Thus if three sorted cutters v<w<x can block the whole core, v<=floor((66/91)/L)=47. After intersecting by v, the analogous two-cut bound is w<=floor((44/117)/L'), with L' the remaining longest component. After w, the final cutter must satisfy x<=floor(2/(13 L'')); any empty residual is retained separately. At level <=1/13 each modulus 11,12 must be represented (otherwise the corresponding rational time has clearance>1/13), giving a final lcm filter. The integer-comparison [replay](https://github.com/eliottcassidy2000/each-problem/commit/b2c00bdc693a4cfa758a2cc7c197e6ae8b261813) finds:
```
literal: B=47, 37 first cutters, 281 second cutters, 103 final tests.
only empty residual: (11,12).
nine finite triples:
(11,13,24), (11,13,36), (11,13,48), (11,13,60),
(11,24,25), (11,24,38), (11,25,36), (11,25,48), (11,25,60).
```
These are exactly the nine from 575 with the additional 11, and the ray containing 11,12 is the only unrestricted-height ray. Thus every literal ten-core family with M<=1/13 already contains 11. As in 576, none is both compact and covering. Independent mixed parity-sheet replay directly clips 153,450 exact integer R,V instances, R=132,264,...,3960 and odd V<=5R, including strict witness verification; the uniform proof handles all heights. Three one-offscale boundary witnesses also pass.

Further exploratory exact scan for general literal [1..p-2] + three at threshold 1/(p+1), p=6..60: condition "every survivor includes p-1" holds exactly at p≡0,2 mod 6 in this bank (4,210 first, 76,301 second, 37,081 third tests; empty residual rays counted). This is an observed pattern, not yet all-order theorem. The special p=12 proof above does not depend on extrapolation.

## Archive connections
* [Two-odd lift-swap memory](https://github.com/eliottcassidy2000/math/commit/6ed70c3df61d9513cb706a142518bebb7c60c2ad) distinguishes the phase of an actual lift from a pooled histogram.
* [Common dyadic endpoint phases](https://github.com/eliottcassidy2000/math/commit/7407895d7f47dc0672da6cb15a5a06939833825a) keeps exact odd parts; the odd pair here is repaired by opening both sheets for one member rather than trying to align both equalities.
* [Mod-five/mod-nine joint clock](https://github.com/eliottcassidy2000/math/commit/6ffe44a4aac2ca28f1ee8135e1c18814018a0aa8) shows why different modular requirements require a common physical phase. Moduli 11 and 12 combine to force the large 132-clock regime here.
* Supporting layers: [parity primary seam](https://github.com/eliottcassidy2000/abstract-structures/commit/3467c094716ab15b18586683164c1428eb186166); [132 Riesel echo](https://github.com/eliottcassidy2000/numerology/commit/60f744ff0c46b37c8fb9f03138117a2e777197f4) is an independent numerical occurrence, not an implication; [width and ratio certificates](https://github.com/eliottcassidy2000/translations/commit/e783c00fe51753a51d99d9b5b7477edefe049319).
* The peer's [two-outside n18 result](https://github.com/eliottcassidy2000/each-problem/commit/b07d8b94cac2ab51e3adfafa06571c72aafb7dc5) uses the same literal width recursion. The 132-seam additionally uses the joint residue structure to avoid an unbounded mixed-height scan.
