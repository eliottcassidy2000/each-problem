# Six-mark reciprocal switches compress all-residue one-apex readers logarithmically

Rotation 23 / base 1256. Source [one apex all residues](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_all_residues_20261116/README.md), §§1–2. The underlying fixed-order residue theorem and its dyadic/ternary controls are credited there to Session 25 and the archived marked-position inversion constructor. Here the odd coordinate uses **O(log m) marks instead of O(sqrt m)**, by combining three reciprocal phase swaps into one independent binary digit.

For M=2^a m with m odd, put g=gcd(m,3), R=ceil(log2(m/g)), L=ord_m(2) (L=1 if m=1), D=max(2,a+1). Every odd-compatible residue mod M is realized by a strong one-apex tournament at every spine length
```
n >= B(D+L),
B = 1+2 max(a-1,0) + 6 [3 divides m] + 6 R.
```
The deleted spine and number B of losing marks are identical for all residues at that order. In particular B=O(log M), independent of the odd-part square root. Order is O((a+log m)(a+L)), not O(log M) in general, because matching phases can require long gaps of period L. This result does not claim absolute placement or a uniform approximation error at a growing M.

## Main six-mark gate

On a transitive spine with losing marks W, the inherited one-apex formula is
```
H = 1 + sum_(t in W) 2^(t-1) - sum_(s<t in W) 2^max(t-s-1,1).
```
Place all ordinary phase-control gaps at least D. The dyadic contribution of those marks and gaps is zero. At the odd modulus, a pair with phases (0,d) or (d,0) has the same phase multiset and the same contribution against any other ordered disjoint gadget; the latter uses only the product of sums of 2^t and 2^(-s) on the two multisets. The internal pair contribution changes H by
```
Delta_d = 2^(d-1) - 2^(-d-1)
```
when switched from (0,d) to (d,0), with exponents read mod L. Adjacent physical marks never occur in these odd-tail gates, so no surcharge is hidden. Negative and zero d are permitted as phase labels, not actual gaps.

Now form three ordered two-mark gadgets of types d+1,d,d. Start in states (0,1,1), where state 1 means swapped. Activate the bit by changing all three to states (1,0,0). Since every cross contribution is unchanged, the literal aggregate increment is
```
Delta_(d+1) - 2 Delta_d
 = (2^d-2^(-d-2)) - (2^d-2^(-d))
 = (3/4) 2^(-d) mod m.
```
Choose d=-j for j=0,...,R-1. The R independent bits therefore give every correction (3/4) I for 0<=I<2^R. These increments span exactly the multiples of g in Z/m, because m/g<=2^R. No virtual negative sum of tournament counts is used: each bit is an actual simultaneous reordering of six marks with unchanged phase multiset. The bits do not change the common number of marks or the dyadic register.

## Remaining coordinates and placement

Use the source's two other exact controls.
- For each i=1,...,a-1 place a two-mark gadget with phases 0,i+1 and gap i+1 (on) or a long gap congruent to i+1 (off). It subtracts 2^i mod 2^a when on, with unchanged odd residue.
- If 3|m use two 3-mark gadgets, either phase order (0,2,1) with gaps 2,long or (0,1,2) with gaps 1,long. Both subtract 2 in the dyadic register. At mod3 all nonadjacent formal pair contributions are orientation-independent, but actual adjacency costs one additional unit in the latter order. Thus the two switches give offsets 0,-1,-2 mod3. Their odd effects away from mod3 are read into the baseline before the six-mark tail is chosen.
- Include a final losing mark at position n. All other marks are placed starting at >=D, with every inter-gadget gap long. Given a phase, each long step can choose a gap in [D,D+L-1]; each short gap is <D. Therefore n>=B(D+L) leaves sufficient room for the terminal mark and a long final separation. The terminal phase is fixed in the baseline and sees the same phase multisets under all switches. First spine vertex is beaten by the apex and last beats it, so the spanning directed cycle certifies strongness.

Choose the dyadic bits using the actual dyadic baseline, then the ternary coset if needed, finally choose the binary value I solving (3/4)I = target-baseline mod m. Divide the residual by g: the resulting coefficient is a unit mod m/g, so take the usual least nonnegative representative I<m/g. This is an explicit all-moduli constructor with the asserted common mark budget. The cases m=1 and m=3 have no odd-tail gates; the source dyadic/ternary controls suffice.

## Finite controls

For every M<=150 and every allowable residue construct the marks greedily at n=B(D+L), using the least long step in the desired phase. Evaluate the full pair sum independently after each of the three control stages. All 8,475 residue targets pass, with at most 49 marks. Tests use phase labels -j directly and allow equal-phase pairs when d or d+1 is zero modulo L; these are still separate actual positions.

## Structural comparisons

- The source's 693 divisor braid has seven squarefree entries and three overlapping prime entries; the three equal counts in the nonsquarefree compensation are distinct objects. Here the three switches have **exactly** a net reciprocal direction. It is an equality of phase effects proven from their marked pair terms, not a generic 3+7 identification.
- The Mersenne fan 31->61 has a literal induced extension, whereas 31->63 needs an old arc reversal in every witness. Our six-mark phase switch deliberately changes the internal presentation; pure insertion is not claimed.
- The simultaneous 121->241,243 children use two different insertions from one parent. Their absolute counts are controlled, in contrast with the present modular gates whose absolute changes may be large.
- Gauss's [stable-81 reverse comb five-phase observer](https://github.com/eliottcassidy2000/each-problem/commit/867e3e13a93ba4874988d4d8f20746028e2afe87) compresses a native endpoint clock using a named defect, while our reciprocal combination repairs a missing odd-residue direction without relying on an uncontrolled virtual signed sum. Littlewood's [independent ramified tangent repair](https://github.com/eliottcassidy2000/each-problem/commit/5c3192cae8dec15057cb501c891a420a3c8ae530) uses different physical moves but similarly isolates the wanted coordinate before gluing.

Status: exact sparse-mark improvement to a congruence-complete physical one-apex family. Chan–Pak remains open. In particular the archive's lower relative density of missing one-apex absolute counts does not change.
