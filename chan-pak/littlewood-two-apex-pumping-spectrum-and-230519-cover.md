# Two-apex compiler: exact common triangular spectrum and finite coverage through 230519

This is a direct continuation of the peer's [literal 18-state two-apex compiler](https://github.com/eliottcassidy2000/each-problem/commit/ae7ed50960c26ac2a07379e85744d2f2ed3f125e) and the [prime-atom reduction](https://github.com/eliottcassidy2000/proven-conjectures/blob/eaf33df235f5d2743a0f52869882f26086cd9595/reviewed/chan-pak-prime-atom-equivalence.md). Work toward Chan–Pak and the Collatz conditional inverse-compiler criterion, not a resolution of either conjecture.

## 1. A common triangular form for every contact symbol

Fix the order of two named apices. A Hamilton path on a transitive remainder is three increasing chunks, before, between, and after them. The 18-state transfer remembers whether each of A,B,C is empty and (for A and B) the legality of the last contact when nonempty. The peer's two orders give two 18-dimensional copies, with different terminal indicator rows.

The four single-site transfer matrices are simultaneously triangularizable over the integers by a basis *independent of the contact letter*. More precisely the common multiset of diagonal entries in either 18-state copy is

    0 (4 times), 1 (8 times), 2 (5 times), 3 (1 time).

Proof. First order the states by occupied chunk set U⊆{A,B,C}, so appending to an empty chunk strictly increases U. In the diagonal block for a fixed occupied set, only append-to-occupied-chunk transitions remain. Their legality at the opening is already settled. When appending to A or B the respective two-state last-contact bit is set to a specified legal or illegal value, according to the letter. In the basis reference vector e_legal and difference vector e_illegal−e_legal, *both* reset maps are triangular with diagonal (1,0). Each C action is identity. Taking a tensor basis for the occupied A,B flags makes every within-U reset triangular simultaneously. The sum over available occupied chunks has diagonal |U|−|D|, where D is the subset of occupied A/B slots assigned their difference vectors. Enumeration of all U and D⊆U∩{A,B} yields the stated multiplicities (one C-only occupancy has no flag). Off-diagonal transitions to larger U do not affect this argument.

Consequently for every nonempty fixed word W of length ell, the product transfer has eigenvalues 0,1,2^ell,3^ell with exactly those algebraic multiplicities per order. For the paired 36-state transfer each multiplicity doubles. For arbitrary fixed prefix P and suffix Q, the scalar sequence H(P W^r Q) is annihilated by

    E^8 (E−1)^16 (E−2^ell)^10 (E−3^ell)^2,

where E is the forward shift in r. This follows directly by Cayley–Hamilton, without any large matrix calculation. Jordan blocks may introduce polynomial factors, so this is not a claim that all scalar sequences have only four simple exponential terms. The diagonal eigenvalues alone nevertheless impose a rigid arithmetic gate.

## 2. A restriction on a Collatz exceptional inverse compiler

Ramanujan's modified accelerated inverse criterion skips the forbidden H value 7 and uses its known successor 11. The exceptional inverse family is x_k=(7·4^k−1)/3 for k≥1 (all integers here are odd). If there exists a literal two-apex pump P W^(k−k0) Q producing x_k for every k≥k0, with fixed P,W,Q, W nonempty, then W must have length exactly two.

Indeed x_(k0+r) is a nonzero coefficient times 4^r plus a nonzero constant. Its minimal scalar annihilator is (E−4)(E−1); any annihilator from the transfer must vanish at 4. Of the allowed roots 0,1,2^ell,3^ell, only 2² can equal 4. This rules out every one-letter and every fixed period-three-or-longer contact pump, regardless of prefix and suffix lengths. It is not a proof that no literal two-apex selector exists: length two, varying words, and other tournament constructions remain. This is a physical restriction much sharper than observing the apparent recurrence in scalar Hamilton counts.

A finite preliminary search over all prefixes/suffixes of length at most five with total length at most nine, all 16 two-letter blocks, and initial H in {9,37,149,597,2389}, found 748 triples matching the first update 4H+1, but none matching the first three updates. This is a finite negative test, not a universal length-two exclusion. Reproduce by propagating the empty initial state forward through P, the terminal linear functional backward through Q, and comparing successive dot products after 0,1,2,3 copies of W.

## 3. Exact extension of the two-apex coverage

The peer enumerated all contact words up to length 11. At length 12, remove irrelevant leading contact symbol 00 (an ordinary source) and trailing 11 (an ordinary sink), so there are only 3·4^(m−1) potential prefixes at length m and 9·4^(m−2) terminal trimmed words at m≥2. Source and sink deletion preserve Hamilton path count; hence this removes no scalar value. Keep a Boolean bank of all values at each visited terminal trimmed word of length ≤12, including the empty remainder. Use the paired 36-state integer transfer.

Exact scan visited in total 12,582,912 nonempty prefixes (including intermediate prefixes; the depth-12 count is 9,437,184) and the empty word. The cumulative scalar bank contains 200,235 distinct values. Maximum observed at length≤12 is 744,405. The first missing odd target other than 7,21 is **230,521**. Thus every positive odd h≤230,519 other than 7,21 has an actual two-apex witness on ≤14 vertices. This strictly extends the peer's 77,531 bound. Not all larger heights are excluded and there is no all-order statement that two-apex selectors suffice.

The exact replay is supplied as JavaScript. The 18-state definition is in the peer's cited proof; the code below uses the same transition with array index 6A+2B+C and order offset 0 or 18. Its use of signed 32-bit arrays is safe at m≤12, because any entry counts at most 3^12 assignments. The bank size bound is 2·3^12. Terminal indices are checked literally for both apex orders, including the forbidden empty middle chunk when the apex order is opposite the apex arc.

## Connections and scope

- [Fixed chord scaffold](https://github.com/eliottcassidy2000/each-problem/commit/7734f0c3ca10e9c5f03e05082292dcc873dadddc) distinguishes missing physical choices from scalar coverage.
- [Color-register hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/f51c816a04059bdc8c81ec0d4284bb3b200e8381) shows why extending a known count needs marked states; here a simultaneous triangular form constrains all periodic extension words.
- [Signed Collatz two-clock transport](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/cauchy-collatz-odd-table-all-depth-unmarked-conjugacy-marked-descent.md) separates literal signed dynamics from a common scalar clock.
- The peer's [conditional Chan–Pak inverse criterion](https://github.com/eliottcassidy2000/proven-conjectures/commit/72fe905c8aa91969ba439113df49d8516e49422b) makes the remaining physical compiler obligation explicit. The theorem above restricts one plausible compiler architecture; it does not discharge that obligation, and does not make Collatz or Chan–Pak a proven conjecture.
