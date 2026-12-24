# S6067 — complete all-width parity language on the perfect-center rail

Source: [DECIMAL-FOLD](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_e61_compact_volchkov_20261122/DECIMAL-FOLD.md) proves eventual least exponent period 4·5^(d−2) for d decimal digit parities, odd p≥d+1, and lists the six words at d=4. S6065 derived the full numerical suffix fibers. **New:** the entire parity language has a finite suffix grammar for all widths, not just a period. Write E/O for even/odd digits, words ordered from most significant to least significant.

For d≥5 the possible parity words are precisely the disjoint union
```
{E,O}^{d-2} OE
{E,O}^{d-4} EOEE
{E,O}^{d-5} OOOEE
```
The first line is the regular p≡1 mod4 sheet; the last two are p≡3 mod4. Thus there are exactly 11·2^(d−5) words (11/32 of all binary words), with no further forbidden prefixes. This asserts possibility somewhere in the stated odd exponent phases, not independent digit parities in any fixed E_p or distribution among prime exponents.

## Proof

The parity word of width d depends exactly on the relevant residue modulo L_d=2^d 5^(d−1)=2·10^(d−1): lower digit parities also descend to the same modulus. On the stabilized rail the residue mod2^d is zero. The other component is the source quadratic discriminant 1+8E_p=(2^(p+1)−1)^2 mod5^(d−1). On the regular sheet the source proves all E≡1 mod5 occur. On the critical sheet the possible discriminants are exactly the squares of multiples of5.

**Renewable lift.** Given a residue on the regular sheet, every five-adic lift to one more digit is possible. For a critical residue whose discriminant is nonzero modulo 5^(d−1), its valuation is even 2v<d−1 and its leading unit is a nonzero square modulo5. Every lift retains these properties and is again a square; every such lift is a physical exponent phase because the powers of 2 exhaust the relevant square-unit coset. In either case the five lifted residues with the newly strengthened mod2^(d+1) condition are evenly spaced by L_(d+1)/5 among residues modulo L_(d+1). Their lower d parities agree (L_d divides that spacing); the top parity is the half-interval indicator and takes each value two or three times. Hence once a nonzero critical discriminant has appeared, both new prefixes can be appended indefinitely. This is literal lifting of the source congruences, not a heuristic.

The regular sheet has suffix OE at width2, so its entire language follows by induction. For the critical sheet the only width3 residue is E=128 mod L3=200, parity OEE (c=0 mod25). At the first ramified refinement, d=4, the only discriminants mod125 are 0,25,100. Their canonical representatives E modulo L4=2000 are 1328,128,528, respectively, with words OOEE,EOEE,EOEE. Both nonzero discriminants renew every prefix of EOEE. The remaining zero branch admits only c=0 mod625 at d=5, because valuation3 is odd. Its canonical representative E=11328 mod L5=20000 has word OOOEE.

At d=6 its lifts c modulo3125 are 0,625,2500. Corresponding canonical E modulo L6=200000 are 11328,131328,91328, parity EOOOEE,OOOOEE,EOOOEE. Crucially the two *nonzero* discriminants already realize BOTH next bits. Thus every arbitrary prefix of OOOEE renews from d≥6, and there is no further forbidden prefix on this branch. This proves exact necessity and sufficiency of the three suffix cylinders including the width5 boundary. Leading zeroes used only to read a fixed-width suffix.

Independent complete odd-phase enumeration at widths 2..6 gives regular support sizes 1,2,4,8,16 and critical sizes 1,1,2,3,6. Below is the full prefix count bound: for any regular residue witness or any fixed nonzero critical residue witness at width d, at least 2^s and at most 3^s literal residue lifts realize each prescribed parity extension of length s. This counts residues, not necessarily exponent phases with equal multiplicities on the singular sheet.

## Connections

The three archive roots are the Volchkov-F1 Mellin read, the 610-receiver sparse suffix screen, and the order-123 nine-run/initial-zero inverse. All teach that a finite read can be renewable without being an absolute inverse. Hadamard's S5966 mixed-modulus programmer couples a dyadic Fourier packet with an odd register without losing the prefix; our distinct regular/nonzero-critical lifts similarly extend any requested parity prefix, after paying the exact first ramification fence. This is a finite congruence language for E_p, not a result on digits of pi, RH, a perfect-number seam at exponent61, or Chan–Pak.
