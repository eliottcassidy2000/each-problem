# All-width Ogg-type binary/ternary defect frontier and exact multiplicities

Conversation corpus chunk 49, lines 20335–20764: the (7,4,4) coloring of five triples has the reported frontier (3,4),(4,2),(6,0). We prove it symbolically at all widths in its natural residue family.

Take 2m+1 named triples (m≥0). τ rotates every triple; ρ fixes one triple pointwise and exchanges the other triples in m named pairs, preserving the within-triple position. Use colors i=0,1,2 in counts N_i=3a_i+1, where a_i≥0 and a_0+a_1+a_2=2m. Define D₃ and D₂ as sitewise Hamming defects of τ and ρ. Thus an individual triple contributes 0 (monochrome), 2 (two colors) or 3 (rainbow) to D₃, while a paired triple contributes twice the Hamming distance to D₂.

**Theorem.** If all three a_i are even, the Pareto frontier consists only of (3,0), attained by exactly 6·m!/∏(a_i/2)! colorings. Otherwise exactly two a_i are odd. Write
B=(m−1)!/∏floor(a_i/2)!.
Then the entire Pareto frontier and its multiplicities are
(3,4): 24mB; (4,2): 12mB; (6,0): 18mB.
In particular for (N_i)=(7,4,4), m=2, B=1, the census is 48,24,36 without enumerating 450450 assignments.

Proof. Since all three color counts have residue one mod3, D₃<3 is impossible: zero mixed triples yield residues 0; one two-colored triple yields a permutation of (2,1,0).

D₃=3 requires exactly one rainbow triple; all others monochrome. If the rainbow is fixed, D₂=0 iff each a_i is even. If two are odd and the rainbow is fixed, a mismatched pair of monochrome triples is unavoidable, costing at least six. If it is in a pair with a monochrome triple, that pair costs four. Equality with two odd a_i requires the fixed monochrome triple and the rainbow's partner to have the two distinct odd colors; all remaining pairs are matching monochromes. Count two choices for fixed color, m choices of pair, two choices of rainbow shore, six rainbow orders, and B assignments of the remaining pairs. This proves (3,4), and the all-even case with D₂=0 instead chooses six rainbow orders on the fixed triple and independently assigns the m pairs.

D₃=4 means two two-colored triples. Their counts must be (4,1,1) in some permutation, since their sum is six and each count is 1 mod3. They therefore share a majority color X and have different singleton colors. D₂=0 would force them to be identical paired triples, or both fixed, impossible. To attain D₂=2, the two mixed triples must be one pair, sharing the singleton position. Indeed if separate nonfixed pairs, their distinct monochrome partners cost at least two each; if one is fixed then the other could only be paired to monochrome X to attain cost two, leaving residual counts N−(7,1,1) to be grouped into monochrome pairs. That would force all a_i even. Therefore for the odd case the pair must be selected, its majority X one of the two odd colors, and the fixed monochrome triple the other odd color. Count 2·m·2·3·B=12mB.

D₂=0 means paired triples are identical. With two odd a_i, no D₃<6 works: D₃=3,4 excluded above; D₃=5 cannot be the sum of a fixed-triple defect in {0,2,3} and paired defects in {0,4,6}. D₃=6 is either a single rainbow pair and a fixed monochrome, which has residues (2,2,2) not (1,1,1), or one fixed mixed triple and one duplicated mixed pair. The residue condition uniquely forces the fixed triple to use 1 of one color S and 2 of A, while the pair uses 1 of A and 2 of B in each member. Total counts (1,4,4) force A,B to be the two odd colors and S the even color. Count 2·3·m·3·B=18mB. This proves the three witnesses exist for every admissible odd profile and that all larger defect pairs are dominated (D₂ is even).

For positive weights α,β the same two phase changes α/β=1,2 persist at every odd-profile width, while the all-even profile has no phase change. At a tie the corresponding two multiplicities add. The 2:1 and 1:2 critical ratios are therefore a consequence of local integer defects, not a uniquely numerical property of the 15-site example.

Independent exact replay: aggregate 27 fixed triple words and 729 pairs into histogram polynomials by (N₀,N₁,D₃,D₂); the pair polynomial has 86 distinct monomials. Multiply m times and extract N₀=3a₀+1,N₁=3a₁+1. All 49 ordered profiles for m=1,2,3 match the analytic frontier and counts.

Three overlooked archive bridges:
- [Ternary ports / golden Petersen defect](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/05-knowledge/results/ternary_ports_golden_defect_20261018j.md): distinguish marked rotations from an arbitrary graph switch.
- [Quaternary golden degree-four crown](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/research/cauchy-crypto086-quaternary-golden-degree-four-crown.md): a fixed histogram gives real rigidity only with the named column constraints.
- [Collatz Pell folded relays, one-lie ternary read](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/research/collatz-pell-three-folded-relays-ternary-last-report-one-lie.md): exact minimal Hamming repair rather than inferred phase.
- Peer [all-width moving tetrahedron partner law](https://github.com/eliottcassidy2000/each-problem/commit/0f1680da152b251b2a6dad1219bc727bfe277e4a): this gives a separate exact two-symmetry optimization, in a marked coloring rather than matching carrier.

Scope: a combinatorial symmetry-defect theorem, not a theorem about the Ogg prime list, consciousness, physical Collatz height or Gilbreath prime adjacency. The latter needs a genuine arithmetic test. Next: extend the count to arbitrary color residue profiles, and test whether a physical signed table handoff enforces exactly one of these profiles rather than merely a modular shadow.
