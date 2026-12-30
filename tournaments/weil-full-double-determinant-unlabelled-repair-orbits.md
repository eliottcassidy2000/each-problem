# Full double-determinant stratum: unlabelled multiplicity types, converse, nearest-repair orbits

2026-12-30. Extend the finite-order subfamily census https://github.com/eliottcassidy2000/each-problem/commit/bbc0b862b87096edb78bfbf7a4b78daf95e64084 to all tournaments with det(I+S)=2^n, not necessarily finite Cayley. We use the independently audited four-core classification and marked four-partite theorem https://github.com/eliottcassidy2000/each-problem/commit/4123dd59dcb7ac5cf9544f374bf9e1953763acef and the exact minimum-repair theorem https://github.com/eliottcassidy2000/each-problem/commit/4b463bc029dca9aaeccba31686769258cf02b40b.

## 1. Type table

Fix the multiset of positive intrinsic conference fiber lengths, sum n. In the following table I counts ordinary isomorphism classes over *all placements* of this multiset, SC counts self-converse classes, and A counts classes whose ordinary automorphism group is C3. Every other class is rigid. Define

 H_n(s,t) =
  2^(n/2) if s,t both even,
  2^((n−1)/2) if exactly one is odd,
  0 if both odd.

Here H applies when n−s−t is even, as it will in the rows below.

|multiplicity type| I | SC | A |
|---|---:|---:|---:|
|(r,r,r,r)| (2^(4r)+8·2^(2r))/24 | [r even]2^(2r−1) | 2^(2r−1) |
|(r,r,r,s), r≠s| (2^(n−1)+2·2^(r+s−1))/3 | H_n(r,s) | 2^(r+s−1) |
|(r,r,s,s), r≠s|2^(n−2)| ([r even]+[s even])2^(n/2−1)|0|
|(r,r,s,t), r,s,t distinct|2^(n−1)|H_n(s,t)|0|
|(r,s,t,u), all distinct|2^n|0|0|

For the 3+1 type, exactly
 [r even]2^(r/2+ceil(s/2)−1)+[s even]2^(ceil(r/2)+s/2−1)
 of the C3-automorphic classes are self-converse. For the uniform type this reduces to [r even]2^r.

## 2. Proof

Intrinsic fibers and their linear orders are recovered by the switch-twin path components. Therefore ordinary isomorphism amounts to the core's signed action on four ordered sign strings, modulo simultaneous sign inversion. The signed core automorphism group projects to A4, with two lifts per permutation. The only nonidentity fixed-class permutations are 3-cycles on three equal-length fibers, because the double-transposition cycle signs are negative. Signed anti-core maps project to odd permutations, reversing each fiber string. Their 4-cycles have negative signed product and cannot fix a class. Each anti-transposition has a positive signed swapped pair and opposite signs on its two fixed fibers. These exact 24-permutation checks and the signed Burnside action are in the preceding finite-order proof.

Placements of a length multiset form one A4-orbit unless all four lengths are distinct, when there are two chiral orbits exchanged by converse. For any placement, the stabilizer in A4 is respectively A4, C3, C2, trivial, trivial. In the 3+1 row the two 3-cycles each fix 2^(r+s−1) sign classes modulo common inversion; their fixed patterns coincide and give precisely the C3 stabilizer. In 2+2 the unique nonidentity double transposition fixes nothing, so all classes rigid. The last two rows follow the trivial stabilizer count, doubled for distinct lengths. The uniform row is as before.

For converse, the anti-transposition swapping a repeated pair of length r has r two-cycles on that pair once word reversal is included. Its two fixed fibers of lengths s,t carry opposite signs. When both fixed lengths are odd, their middle sites impose conflicting choices of global sign, so no fixed sign class. If exactly one is odd, one global sign is allowed; if both are even, both are allowed. The total number is exactly H_n(s,t), by multiplying the free choices on each signed cycle and dividing by simultaneous sign inversion. Average over the length-preserving anti permutations. For 3+1 all three anti-transpositions have the same two fixed lengths r,s; for 2+2 there are two anti-transpositions with fixed lengths s,s or r,r; for 2+1+1 only the repeated-pair transposition. For all distinct no length-preserving anti-core map exists on a given chiral placement. This proves SC column.

Among C3-automorphic classes of a 3+1 template choose the core orientation that fixes the singleton and cycles the repeated triple; its signs can be switched to the direct cyclic permutation. The three repeated words coincide and the singleton word is free. The anti-transposition sends their common word to minus its reversal and the singleton to its reversal, modulo the common sign. Exactly the two complementary palindrome/antipalindrome constraints give the stated joint count. For uniform lengths each C3 has a unique fixed fiber; count with that fixed fiber prescribed.

These counts independently recover the earlier *labelled* count 2^n n!/Π_j m_j! per multiset (m_j multiplicities), by summing n!/|Aut| over the classes in the I and A columns.

## 3. Nearest marked repairs modulo the actual source stabilizer

The cited minimum-repair theorem says the distance to the switching-transitive class is m=min ell_i ell_j. If E is the graph of cheapest core interfaces, all marked nearest repairs are either a whole interface from E or one nontrivial oriented contiguous cut of a center fiber between two target types in E. Their number is

 R=|E|+Σ_i(ell_i−1) binom(deg_E(i),2).

Any ordinary automorphism of the source acts on these repairs via its actual signed-core permutation; switches do not affect which physical arcs are flipped. If the source is rigid, all R repairs are distinct modulo this stabilizer. If its automorphism group is C3, every nearest repair has orbit size exactly 3: no edge of the core is fixed by its 3-cycle. For a two-target cut, either the center moves, or the center is the fixed core site and the unordered two-element target set among the three moving sites cannot be invariant. Thus no nonidentity source automorphism fixes a repair, irrespective of the cut position. Consequently the number of orbits is exactly R/3 in the C3 case, R otherwise. In the uniform family these are (12r−6)/3=4r−2 or 12r−6. In the 3+1 class R=3min(r,s), hence min(r,s) or 3min(r,s). The mixed finite-order class remains rigid and has a unique repair. This counts orbits under the *source stabilizer*, not necessarily isomorphism classes of repaired target boards, which could merge via unrelated target isomorphisms.

## Replay

The signed core table from the previous proof and the actual ordered sign words verify all I/SC entries for every multiset of lengths ≤3 (15 multisets), and the uniform rows through length4. For distinct lengths, the table doubles the single-placement replay by the two A4 chirality orbits. No unlabelled general tournament enumeration is asserted. This is a complete typed symmetry/census consequence for the double-determinant stratum, not a statement about all A000568, Chan–Pak, or all tournament metagraph distances.

## 4. Fold by actual anti-automorphisms as well

If the source is self-converse, each anti-automorphism induces a length-preserving core transposition τ=(i j), fixing the other two sites s,t; four-cycle anti lifts never fix a sign class. Let E be the cheapest-interface graph. The number K(τ) of marked nearest repairs fixed by this anti-automorphism is exactly

 K(τ)=1[ij∈E]+1[st∈E]+Σ_(c∈{s,t}) 1[ell_c even and ci,cj∈E].

The first two terms are the only invariant whole interfaces. For a fixed cut repair, its center must be fixed, while its two targets must be swapped because the center's transitive order is reversed. Thus the targets are precisely i,j and the cut must be the unique half cut of an even-sized center; these give the remaining two possible terms. This argument uses actual marked arcs, so sign switches do not modify the support of a repair. The prescribed target ordering from the repair theorem is preserved by simultaneous reversal and swap. In a C3-automorphic SC source the three anti maps are conjugate and have the same K. Burnside under both automorphisms and anti-automorphisms gives (R+K)/2 for rigid SC sources, and (R+3K)/6 for C3-SC sources. The uniform even case has K=4, reproducing (6r−1) and (2r+1); mixed finite-order has K=1, R=1. This answers the entire general-length stratum rather than only the cyclotomic subfamilies. It still counts source-stabilizer repair orbits, not distinct target isomorphism classes.

## 5. Switching-isomorphism deletion deck reads chirality except one exact multiset

For four distinct positive lengths a<b<c<d, the two orientation sectors are exchanged by an odd permutation of the ordered length-marked core; no length-preserving even permutation identifies them. The unmarked characteristic polynomial is identical, since it treats the four lengths symmetrically. A single deletion produces the length multiset with one specific length decremented (or removes a singleton). Different choices of original length give different resulting multisets, as seen by the least length whose multiplicity changes. If all four resulting lengths remain distinct and positive, their order is unchanged, and their switching-isomorphism chirality is inherited from the source. Such a card therefore distinguishes the two source sectors in their switching-isomorphism deletion decks. A fortiori the ordinary isomorphism deletion decks distinguish them, since passing from the latter to switching classes is a deterministic coarsening.

A decrement preserving four distinct positive lengths exists if a>1 (decrement a), or if any consecutive gap exceeds one (decrement the larger endpoint of that gap). The only exception is (1,2,3,4). There every deletion either removes the singleton, leaving switching-transitive, or creates a repeated length, so the odd-placement distinction collapses in the quotient by even core permutations. The two orientation sectors then have identical switching-isomorphism deletion decks including multiplicities (one, two, three, four choices of the deleted fiber position respectively), despite being different switching-isomorphism classes. No equality of their *ordinary* isomorphism deletion decks is asserted, since actual sign words might retain more information. This gives the exact unique obstruction to a switching-deck chirality read on the all-distinct four-fiber subclass.

## 6. Physical signed deck: analytic resolution of the sole exception

The actual signed one-deletion deck does distinguish and reconstruct the full source for **every** all-distinct length multiset. This sharpens the exact 512+512 finite replay reported by Gauss in the channel at https://app.slack.com/archives/C0CR5PHT4LR/p1798626658558409. There is a short proof with no exhaustive enumeration, using only the two groups of cards obtained by deleting from lengths 2 and 4 at the exceptional tuple.

Put the four lengths in increasing order, so the two opposite chirality sectors use core matrices related by an odd placement. Suppose opposite sectors at (1,2,3,4) had the same ordinary deletion deck. The length-2 deletion group produces (1,1,3,4); the lengths identify the two untouched fibers 3,4 and the matching between the equal fibers MUST swap original types 1 and 2: of the two possible permutations exactly this one corrects the odd placement. Likewise, the length-4 deletion group produces (1,2,3,3), and the matching MUST exchange types 3 and 4. This restriction uses the signed core group projecting onto A4, not ordinary unsigned symmetries.

For either group, its unique core permutation fixes its sign lift up to overall inversion. A common nonempty untouched word fixes that inversion as well, independently of the position deleted. Every one-position deletion of the longer word must therefore produce the same signed shorter word (the untouched shorter word of the opposite board). A word whose one-position deletions are all identical is constant: deleting consecutive positions and comparing the outputs forces the adjacent letters equal. By the same argument exchanging the boards, both longer words and both paired shorter words must be constant. Using the 2- and 4-deletion groups together makes ALL FOUR words on both boards constant.

Consequently both original boards are genuine transitive-fiber blowups of ordinary four-vertex signed core tournaments, now in the sorted-length coordinate. Call these physical core tournaments P and Q. The 2-deletion card isomorphism forces Q to be the relabelling of P by (12); the 4-deletion card isomorphism forces Q to be the relabelling of P by (34). Hence (12)(34) is an ordinary automorphism of P. But no tournament admits a nontrivial involutory automorphism: each exchanged pair would have its own directed edge reversed. Contradiction. Thus the two card groups alone distinguish opposite sectors, without using the length-1 or length-3 deletion groups or enumerating signed words.

For the remainder of the reconstruction, once the correct chirality and core assignment are fixed, a deletion from any non-singleton fiber has at most one repeated pair of lengths, whose transposition is odd. Thus there is a unique core matching in the allowed A4 placement group, and each card determines every untouched sign word up to simultaneous inversion. Choose two different non-singleton fibers and align the common global sign on a third untouched nonempty word. The two cards recover all four original words. At the minimal tuple the same length-2 and length-4 groups suffice both to choose chirality and to reconstruct the source; outside it the preceding switching-deck argument supplies chirality. This uses actual isomorphism cards, not merely their spectra or switching classes.

As an independent residual check, with constant words there are eight sign classes per placement. Direct replay of the 24 signed core actions on the two non-singleton deletion groups gives disjoint signatures; the involution proof explains why without even this tiny check.
