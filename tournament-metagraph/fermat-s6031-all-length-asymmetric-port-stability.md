# Exact all-length obstruction to stable asymmetric ports (S6031)

Source [two-address gap selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_address_gap_selector_20261117/README.md) shows that for any fixed exterior around the two-port triangle pair, later shared suffixes give signed gap D+Uz+B·(z mod2). Its complete scans through seven exterior vertices found no asymmetric unit core stable under every shared suffix. We prove this for **all exterior lengths**, and classify exactly when two repair addresses can collide.

## Exact asymmetric binary register

A contact digit d has bit0 for x beating the exterior vertex and bit1 for a beating it. Set ε(d)=(d mod2)−floor(d/2) in {−1,0,1}. Let p,s be the lengths of the exterior before and after the triangle. Write P and S for the signed binary evaluations of their ε tapes in the physical chronological order, i.e. update v←2v+ε at each letter. Then for the source's signed occupied-right state mass,
[
U=3(4·2^s P+S).
]
Also the incompatible-left, empty-right signed mass B is zero if the suffix is empty, and otherwise B=−3 ε(last suffix digit).

**Proof.** The contracted-port diagram has two runs. In each orientation separately let h be the total mass of R-empty states, ignoring left-junction compatibility. All old nonports then form one path on the left: h=1 before the triangle and 3 after it, independent of all contacts with the ports. When an ordinary vertex arrives, every old occupied-right state has exactly two continuations contributing to the new occupied-right mass (route to left or right). An old R-empty state can initiate a right run iff the exiting port beats the new vertex. Hence U_new=2U+h ε after subtraction of minus from plus. The sign ε matches the outgoing port bit: plus exits through x, minus through a. Before the triangle this computes P. In processing the triangle, the occupied-right contribution is the number of all optional ordered two-slot triangle covers, 12, in either orientation. If the right run was empty, only splits with a nonempty second triangle run and a start beaten by the exiting port count. There are nine such covers ignoring that start test, with exactly three per starting vertex by cyclic symmetry; each port beats two vertices, so six in either orientation. The empty-right masses agree, canceling this contribution in the signed difference. Thus the triangle multiplies U by12. Iterating the post-triangle h=3 update yields the formula. If the suffix is nonempty the R-empty endpoint is its last name, whose incompatibility depends just on the entering port's bit, giving B=−3ε. With no suffix the triangle endpoints are evenly distributed, and B=0.

## Stability iff all contacts are shared

A nonzero signed binary word has nonzero value, since its first nonzero digit dominates the sum of magnitudes of all lower digits. Therefore P=0 iff all its contacts shared, and likewise S. Since |S|≤2^s−1, if P≠0 the prefix contribution 4·2^sP cannot be canceled by S. Consequently U=0 iff every exterior contact is shared. In that case B=0 as well, and the archive's contraction proof gives D=2. If any contact is asymmetric then U≠0, so no permanent unit under all shared suffixes is possible; indeed the signed gap is not constant at all. This is the exact infinite-length classification proposed by the archive, rather than an extrapolation of the seven-vertex scan.

If an unequal prefix exists, |U|≥3(3·2^s+1), with sign determined by its first unequal digit. If the prefix is shared and a suffix is asymmetric, U is a nonzero multiple of3. In either case |B|≤3.

## Exact two-address collision law

For the suffix repair function F(z)=D+Uz+B[z odd], U≠0. Distinct same-parity addresses cannot collide. Distinct opposite-parity addresses z_e,z_o collide iff U(z_e−z_o)=B. The distance is a nonzero odd integer, whereas |U|≥3, |B|≤3. Thus any collision requires |U|=|B|=3; then addresses are adjacent, and the sign of B/U specifies the direction. That in turn requires all prefix contacts shared and S=±1. The only suffix signed-digit words of value σ=±1 have some leading zeros, then σ followed by zero or more copies of −σ (because the leading digit dominates and equality at ±1 uses all lower digits oppositely). In particular the last suffix digit is asymmetric. If the nonzero tail has length1, B/U=−1, and collisions pair (0,1),(2,3),…; otherwise B/U=+1 and the pairs are (1,2),(3,4),…, leaving address0 unmatched. Every other fixed asymmetric exterior gives an injective signed correction map for z≥0. The example suffix21 in the source is the latter pairing, with unit-return addresses3,4.

Since U and B are multiples of3, the correction preserves D mod3; at most one of signed targets +2 and −2 can be hit, and if D≡0 neither can. Thus the maximum of two unit repair addresses is across both signs together, not just per sign. None of this solves midpoint placement.

## Exact fiber counts at fixed split

There are 4^(p+s) contact words. The pair (P,S) determines U injectively, since the spacing between consecutive prefix contributions 4·2^s exceeds the full width of S. Each P in [−(2^p−1),2^p−1] has exactly 2^p−|P| prefix words: it is the difference of two independent binary p-bit integers. The corresponding suffix count is 2^s−|S|. Hence the exact U-fiber count is
(2^p−|P|)(2^s−|S|).
In particular zero has 2^(p+s) presentations, all and only shared; when s≥1, each of U=±3 has 2^p(2^s−1) presentations. These refer to the signed gap register, not to scalar H or isomorphism classes. The ordinary triangular law is actually a two-address separated lattice, not an independent random midpoint.

## Controls and interpretation

The signed state recursion was replayed on every exterior word and every prefix/suffix split through total length6, 36,409 exact checks, zero discrepancies in U. The source's own asymmetry scan previously gave only finite negative stability evidence. Three archival themes: the shared-contact triangle contraction, the signed exact affine gap restoration, and the distinction between saltated midpoint placement and port balance. Compare [Neményi S200 dyadic fiber law](https://github.com/eliottcassidy2000/each-problem/commit/aa3cd76f48a67aa96ec85e98996ca9ae896546f3) and [Opus KPS S13 joint two-column residue law](https://github.com/eliottcassidy2000/each-problem/commit/fd54da0140bbb397c20165ae34d63ed2008525a3): here the exact binary signed support, and a separate parity bit, determine the whole correction. The characterization applies to this specific triangle architecture; it does not contradict the distinct nontriangle boundary-born units or globally matched tiles of later work.
