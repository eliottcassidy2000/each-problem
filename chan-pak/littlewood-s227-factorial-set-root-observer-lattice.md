# Factorial integral set-root observer lattice, even with only strong contexts

Littlewood pass 117, chronological index 5266 (S227). Read [multiroot proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session227_chan_pak_constructions_20261108/multiroot/PROOF.md) and [S227 overview](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S227.md). S227 proves sharp positive set-root expansion and rational observer dimension. Here the integer lattice and all modular precision losses admit an exact factorial law.

## Definitions
For a source tournament A with marked root subset R and complement C, graft B by B->R,C->B. The source is strong-compatible iff its first SCC meets R and its last SCC meets C. Let F_B(l) be the number of ordered l-tuples of nonempty directed paths covering B and P_B(l)=F_B(l)/l! the unordered cover count. The archived bijection gives
    H(G(A,R;B))=sum_{l=1}^{r+1} c_l(A,R) F_B(l)
for min(|R|,|C|)<=r. Each c_l counts compatible A permutations and choices of precisely l nonempty B slots. Equivalently it counts path orders on A with labelled B placeholders in those positions.

## Theorem: exact integral span
Fix r>=1. The integer span of all coefficient rows c=(c_1,...,c_(r+1)) is precisely
    diag(0!,1!,2!,...,r!) Z^(r+1).
This remains true when *only strong-compatible sources* are admitted. In the unordered cover coordinates P_B(l), the exact response lattice is therefore
    diag(l!(l-1)!)_{l=1..r+1} Z^(r+1).

### Divisibility argument
For a fixed configuration of l placeholders, consider the l-1 nonempty A runs strictly between successive B runs. Every such A run starts at R and ends at C, and is internally a valid oriented path. They occupy disjoint nonempty vertex sets; hence permutation of these l-1 actual runs is a free action of S_(l-1). Leave initial and final A runs (if any) fixed. Each permuted configuration remains valid because it meets exactly the same two interface rules, and has exactly l B slots. Thus (l-1)! divides c_l, regardless of the source or its strongness. The equally elementary free permutation of the l paths of B proves l!|F_B(l). Unlike the rational rank argument, this distinguishes the two independent factorials.

### Sharp triangular strong bank
For each j>=2 take the transitive source TT_(2j) in natural order with R={0,2,...,2j-2}, C={1,3,...,2j-1}. It is strong-compatible. Maximum l=j+1 requires every interior A run to use exactly one R and one C (j B-to-A and j A-to-B transitions); both boundaries are B runs. The admissible R->C matching is unique: the last root can beat only the last C among remaining sites, then work backwards inductively. Each matching pair is a path of two vertices and the j pairs can occur in any order. Therefore c_(j+1)=j!, not merely the balanced block value (j!)² from the source's all-R-before-all-C construction. All higher entries vanish by the sharp degree bound.

For the first two rows use the source edge rooted at its source, c=(3,1), and C3 rooted at any single vertex, c=(5,2), both strong-compatible. The latter follows directly from the three-cycle's rooted state (3,1,3,1) and single-root graft formula. Their determinant is 3*2-5=1. Adjoin the alternating TT_(2j) rows for j=2..r. After dividing each column l by (l-1)!, the matrix is integral lower block triangular with first block unimodular and all subsequent diagonal entries1. Its determinant is1. Therefore the claimed lattice is exact, including the strong-only version; these r+1 sources are an integral basis, not just a rational spanning set.

## Exact modular observer budget
At modulus m, two gadget cover profiles have equal scalar graft responses for every source of interface <=r iff
    l!(l-1)! [P_B(l)-P_B'(l)] = 0 mod m, 1<=l<=r+1.
This is an iff on *actual* gadget profiles, from the basis theorem. The same r+1 strong physical contexts suffice over every modulus. At m=p^a let
    w_l=v_p(l!)+v_p((l-1)!),
    b_l=max(0,a-w_l).
Then observability is exactly the tuple of unordered counts P_B(l) modulo p^b_l, with no read at all when b_l=0. Because w_l is nondecreasing, the active entries form an initial segment of length k. Taking the first k basis rows is sufficient (for k=1, use source edge whose first coefficient 3 may vanish at p=3, so instead choose the Bezout combination 2*(3,1)-(5,2)=(1,0); or use C3 source at p=3, since 5 is a unit). For k>=2 the first k rows of the bank are unimodular after factorial normalization. On unrestricted formal integral cover vectors, k scalar measurements are necessary: the observable group is the product over active l of cyclic groups Z/p^b_l, and no subgroup of (Z/p^a)^f with f<k has p-torsion rank k. This lower bound is not asserted on the subset of actual physical profiles; Rédei already freezes the lowest odd parity bit. The exact number of formal equivalence classes is p^(sum b_l). The corresponding cutoff for ordered covers alone uses only (l-1)!; the second factorial matters when treating unordered combinatorial configurations.

Example at p=2:
| l |1|2|3|4|5|6|7|8|
|---|---|---|---|---|---|---|---|---|
|w_l|0|1|2|4|6|7|8|11|
At modulus 64 only l=1..4 can carry information, with precisions 6,5,4,2 bits: at any interface beyond r=3 every deeper cover coordinate is completely invisible to the scalar. At mod 256 l=1..6 survive, 8+7+6+4+2+1=28 formal bits. This separates the source factorial cost from the internal permutation symmetry of the gadget. No implication about Chan–Pak coverage.

## Exact computational controls
33,866 literal labeled source/root-set pairs, n=1..5, including nonstrong and empty/full roots, verify factorial divisibility. Independent subset-path coefficient DP counts permutations, mandatory backward slots and eligible optional slots. Alternating source rows for j=1..7:
    3,1
    9,10,2
    31,83,50,6
    117,684,908,336,24
    459,5781,14876,11820,2856,120
    1825,50062,235758,345768,180648,29520,720
    7287,440855,3707406,9297426,8801592,3193560,360720,5040.
All agree with j! at the top and the full divisibility test. Reproduction pseudocode: for each singleton starting A vertex initialize coefficient vector (1,[in R]); DP indexed by visited mask,last A vertex,number of used B slots. For each unvisited next A vertex, add current coefficient unchanged if forward adjacency, and shifted by one if last in C and next in R. Finally sum over last, including an additional shifted copy iff last in C. Drop coefficient0. This is a separate count of c_l, without enumerating gadget covers or graph isomorphism classes.

## Structural dictionary
- S215 falling-factorial multi-apex truncation priced noncommuting blocks by v_p(j!). Here the two free commuting permutation groups give v_p(l!)+v_p((l-1)!), with a unit-triangular physical source bank certifying sharpness on formal coordinates.
- S226 four-state observer lattice lost two bits at 2, despite rational invertibility; S227's unordered cover quotient grows that loss by factorials, not just rank.
- S224 ordered SCC retention and S227's binomial collision family are complementary: the same order permutations can disappear at the scalar observer, yet remain literal graph information.
- Hardy's S293 one-time factorial excursion tariff and this double factorial source/gadget tariff share the need to separate transport from observation. No assertion that the two lattices are identical.

Next question: find actual gadget profiles realizing the formal modular kernel at every active rank, rather than assuming all cover-count vectors can be realized. The minimum number of physical readings may be smaller than the formal rank. No unrestricted odd attainment, inverse-image or general shtuka claim.
