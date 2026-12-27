# Transfer 458 / 5415 (main S246): exact binary-gap rank loss

Source: pinned math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session246_unifying_principles_20261110/README.md and its four proof packets. Source S246 exhibits lawful physical rank-one resets, binary shadowing with arithmetic omissions, shared-core exchange intervals and a common periodic flag. We transfer and extend the rank-one reset classification, not Chan–Pak coverage.

Let O,Z,J be the literal rooted Hamilton compiler on (D,E,U,d):
O=(D,0,2U,d), Z=(D−E+U,d,2U−d,d), J=(D−E+U,D−E,D+U,D). Words chronological. The source proves R=OJ=JZ sends x to (D+2U,D,D+2U,D). Each letter has rank 3.

## Exact rank-three language

The kernels of O,Z,J are respectively span(e_E), span(e_D+e_E), span(e_d). Their images are respectively E=0, E=d, U−D+E−d=0. A rank-three word's image is the entire last-letter image. Checking its membership against the kernel of the next letter shows precisely two rank drops: O→J and J→Z. Thus every nonempty word has rank 3 iff it avoids both OJ and JZ. The first such pair reduces the rank to 2 and lands on the full plane P={(a,b,a,b)}. Rank can never increase. This proves the rank-three census at ALL lengths, not just the source's four-letter table.

In alphabetical order O,Z,J the allowed adjacency matrix is [[1,1,0],[1,1,1],[1,0,1]]. It is primitive. Its spectral radius is 1+plastic constant (the positive root of s³−s−1). The number of rank-three words is 1^T A^(n−1)1, so its exponential growth is 2.324717957..., strictly below three. The rank-three property is a language, not a Hamilton primality criterion.

## Binary gaps between two reset-pair occurrences

For ANY binary word W∈{O,Z}^*, and either choice R_1,R_2∈{OJ,JZ}, we prove
rank(R_1 W R_2)=1 iff W∈Z^*O^*,
and otherwise rank is exactly 2 and image is P.
This supplies a necessary condition as well as the original sufficient family (and covers the final JZ pair and empty blocks).

On P use columns a,b, so d=b, and after n binary letters U=2^n a−c b, D=Aa−B b, E either 0 or b. At n=0 E=b. Here A>0 and A≤2^n because each Z increases A by 2^n while O leaves A unchanged. Let w=D∧U be the signed determinant of their two coefficient rows, and r=2^n−A≥0.

O gives w'=2w and r'=r+2^n. A Z leaves r unchanged and:
- after a Z (or the initial plane with E=b), w'=2w+r;
- after an O (E=0), w'=2w+r−2^(n+1).

Both formulas follow by expanding (D−E+U)∧(2U−d), using D∧d=A and U∧d=2^n. Initially w=r=0. Initial Z's retain w=0, O's then retain w=0. Once an O is followed by a Z, w'<−r (because w≤0 and r<2^n). Subsequent Z's preserve w<−r, O's retain strict negativity, and the next Z after O again restores w<−r. Induction proves w=0 exactly on Z^*O^*, strictly negative otherwise. The plane always has rank 2 through the binary gap since U and d are independent.

The second reset pair depends only on D,U, and its two output basis vectors are independent whenever those input rows are independent. Its rank is therefore two for every gap containing OZ. In the other case its rank is one (the image is not zero because its D coefficient is positive). This also implies that of 2^n binary gaps, exactly n+1 collapse and 2^n−n−1 retain both directions. A long random binary gap typically protects rank, even though arbitrary ternary words eventually encounter a short rank-one factor with high probability. No classification is claimed for reduced gaps containing additional J letters.

## Verification

Independent integer matrix multiplication of P through all binary words of lengths 0..14, followed by each of the two reset pairs, gives 65,534 checks of the determinant criterion. Independent BigInt fraction-free rank elimination on all 10,250 OJ/JZ-avoiding nonempty words through length 10 confirmed the rank-three criterion. These are bounded controls; the invariant proof above covers the unbounded statements.

## Archive links and guards
- S246 bridges/RESET_PRINCIPLE.md (rank-one transport and scalar factor).
- Source THM-4204-rule30-debruijn-reset-and-dyadic-prefix-saturation.md: spatial inverse reset, not a temporal center theorem.
- Source THM-3182-factorial-gauss-manin-rank-one-reset-and-two-transverse-smith-bands.md: modular retained multiplier.
- Source THM-4878-graded-spine-grammars-cut-state-automaton-hankel-and-seam-ranks-cutwidth-censuses.md: finite response compression.
- Peer S92v extreme matching gap compiler 438c15dd74758dcbcc5a1900dc35807a73bcbfe3: coefficient powers preserve ordinary endpoints; our wedge read tests whether response directions remain independent.
- Direct Collatz precision theorem 99bb671020a5aa71926f1c2b7e450cea9e390adb: a reset in *observable response* differs from renewal of physical residue precision.

A reset must retain its multiplier for any arithmetic comparison. This does not imply prime coverage, the full rank-one ideal classification, or a Collatz simulation.
