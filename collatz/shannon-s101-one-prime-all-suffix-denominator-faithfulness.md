# S101: the all-suffix denominator quotient is faithful, even at one named prime

Source [S101 continuation-state frontier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session101_denominator_connections_20261029/continuations/CONTINUATION_STATE_AND_SYMMETRY.md), which leaves all-suffix denominator equivalence and the sharp finite-menu precision quotient open. The results below close those finite affine-word observer questions, not the Collatz conjecture. Appending and reclosing a word is not a genuine forward orbit step.

## 1. Two-letter suffixes generate every needed modular chart

Fix odd integer b≥3 and prime p∤2b. At modulus R=Z/p^e write f_a(x)=(bx+1)/2^a. The semigroup of the two legal suffix letters 1,2 is a group: the maps are invertible on a finite set, so inverses and the identity are positive powers. Since f_2 f_1^−1(x)=x/2, the group contains S(x)=x/2 and F(x)=bx+1=S^−1 f_1(x). The maps F and SFS^−1 have equal slope b and constants 1,1/2; their quotient is translation by 1/2. This is a unit additive generator of R. Subtracting translations from F produces pure scaling by b. Consequently the exact group is

    R ⋊ <2,b>  ⊂ AGL_1(R).

Every affine chart with an admissible slope and arbitrary intercept is thus realizable by a positive suffix word over {1,2}. Breadth-first search in this group gives a word of length at most |R|·|<2,b>|−1 for nonidentity elements, and a positive loop for the identity. This is an existence/bounded finite compiler, not a claim of a small bit-complexity bound.

## 2. Faithfulness of denominator readings

For an arbitrary nonempty prefix u use S101's (A,B,C)=(b^k,2^H,C_u), so f_u(x)=(Ax+C)/B. For the same marked prefix append v and reclose: reduced denominator d(uv)=|B B_v−A A_v|/gcd(C A_v+B C_v,|B B_v−A A_v|). All A,B and A_v,B_v are p-units.

**Theorem.** For a single fixed prime p∤2b, the functions v↦v_p(d(uv)) for all positive binary suffix words v∈{1,2}* distinguish every two different prefixes. No pair of distinct words can survive this full denominator-only continuation observer.

Proof. If slopes A/B and A'/B' differ, choose e>v_p(A/B−A'/B'). By the group construction choose a suffix with inverse slope to f_u modulo p^e and intercept calibrated so that f_v f_u has translation 1 modulo p^e. Its closing gap for u has valuation ≥e, and the numerator is a p-unit, hence v_p(d(uv))≥e. For the other prefix the composed slope differs from 1 with valuation exactly v_p(A/B−A'/B')<e, so d(u'v) has strictly smaller valuation.

If slopes agree as rationals, then k=k' and H=H' since b is odd and b≥3; if the prefixes differ their carries differ by S101's exact carry decoding. Choose e=v_p(C−C')+1. Realize f_v≡f_u^−1 modulo p^e. The two closing gaps are identical, of depth ≥e. For u the numerator cancels modulo p^e; for u' its difference from the former is a unit times C'−C and has exact valuation e−1. Their reduced denominator depths differ. This proves full faithfulness. It uses only the one named prime p and two appendable valuation letters; no selection by suffix positivity and no unmarked necklaces.

## 3. Exact finite precision budgets: fixed versus adaptive

Fix b,k,H and allow an arbitrary integral carry C, rather than presuming every value is a physical prefix. Goal: recover C mod p^h with denominator-only readings v_p(d(uv)); intermediate quotient clocks and the chosen suffixes are known. S101's capped-distance formula applies. For any target centre ξ modulo p^h, the group construction realizes a suffix with composed slope 1 modulo p^h and numerator A_v(C−ξ) modulo p^h. Thus the known gap depth is at least h, and the readout gives the exact capped distance min(h,v_p(C−ξ)). Its larger precision is irrelevant to the targets below.

**Sharp fixed bank:** (p−1)p^(h−1) readouts. At every residue mod p^(h−1), query all but one child residue mod p^h. These distinguish any two children, and different parent balls are distinguished by a centre in one of them. For necessity, any query whose centre is outside such a parent ball or whose cap is below h has the same output on all p sibling residues. Each other query distinguishes at most one child from the others at the final digit; fewer than p−1 centres in that parent ball leave two siblings indistinguishable. For arbitrary integer carries this remains true even if some caps exceed h: choose representatives of two unqueried siblings, for which all measured distances are exactly the same below h. Summing over parents proves the lower bound.

**Sharp adaptive worst case:** (p−1)h readouts. At digit j, test p−1 centres sharing the already known prefix, with the candidate next digit specified; either a match advances or the last digit is determined by exclusion. For necessity use an adversary maintaining a full unqueried child-ball of the current known-prefix ball. Any query whose centre agrees with the prefix and has sufficient depth can rule out just its one child by returning the known prefix depth; queries outside or with smaller cap are constant. After p−1 such exclusions the remaining child is forced and untouched by deeper readings. Repeat to h. This is a worst-case result on arbitrary carries, not a lower bound for the smaller physically realizable word fibre. At p=5,h=3 the fixed bank needs 100 readings, adaptive needs 12.

## Consequences and archive connections

* [All-clock cancellation spectra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session101_denominator_connections_20261029/spectra/PERIODIC_CANCELLATION_SPECTRA.md) expose incompatible 13/17 phases for one-letter append; arbitrary binary suffix words instead generate all needed affine charts.
* [Intrinsic swap order](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session101_denominator_connections_20261029/symmetry/INTRINSIC_SWAP_ORDER_AND_SYMMETRY_LOSS.md) shows two-letter comparisons miss the multiplier; iterating those two legal letters creates a full local translation group.
* [Valuation lattice and square classes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session101_denominator_connections_20261029/lattices/VALUATION_LATTICE_AND_SQUARE_CLASSES.md) distinguishes rational independence, integral saturation and binary quotient loss. The unit translation generator makes the capped ultrametric observer exhaustive at one prime.
* S95's repeated-prime alphabet and S100's inverse denominator fence show why one must specify allowed operations: the faithful observer here *recloses* each new word, not a forward-step operation that would keep the old reduced denominator fixed.

This proves the missing response-equivalence theorem. It does not find an integer-valued decreasing invariant along native trajectories, a bounded global source atlas, or a Collatz termination proof.
