# Exact edge-erasure information and triangular phase-read cost of switching Bell states

Corpus C099, lines 39201–39600 of convo.md (SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674), fully read. The source gives the 32x32 five-tournament board, 64 switching orbits and four-bit Bell entanglement for the two complementary pentagons. It also distinguishes positive collective parity from negative classical interaction information. Here is an all-order exact partial-observation theorem on the same object.

## Switching basis

Let G=(V,E) be any connected simple graph, n=|V|. Its binary cut space C is the image of f -> delta f (edge ij gets f_i+f_j). It has dimension n-1. Write t for a representative of an edge-label coset F_2^E/C and chi for a sign character of C. The normalized states

    |t,chi> = |C|^(-1/2) sum_{c in C} chi(c) |t+c>

form an orthonormal basis: different cosets have disjoint support, and within a coset the characters are orthogonal. A change of coset representative only changes global phase. For complete graphs the directed edge bits are labeled tournaments relative to a fixed reference orientation.

Partition edges into observed A and unobserved B, with all n vertices retained in both spanning subgraphs. Let c_A,c_B be their numbers of connected components, counting isolates. Let pi_A denote restriction and C_A^0=C intersect F_2^A the cuts supported on A (similarly for B). Then

    dim pi_A C = n-c_A,
    dim C_A^0 = c_B-1,
    dim C_B^0 = c_A-1.

Indeed a potential has zero cut on a graph precisely when constant on each of its components.

## Exact reduction, not merely an entropy value

When tracing out B, two cuts c,c' contribute to an off-diagonal entry iff their B parts agree, so iff c'-c lies in C_A^0. Partition pi_A C into its cosets modulo C_A^0. The observed density operator is the equally weighted mixture of the corresponding rank-one character vectors (each sum over C_A^0, with signs chi restricted to it), shifted by t_A. These vectors have disjoint supports. Therefore

    reduced rank = 2^(n+1-c_A-c_B),
    reduced von Neumann entropy = n+1-c_A-c_B bits.

More strongly, the marginal depends EXACTLY on the two registers

    t_A mod pi_A C              (cycle syndrome on A)
    chi restricted to C_A^0     (phase character on cuts supported in A).

Different first registers have disjoint computational support. Within a first-register sector, different restricted characters give orthogonal vectors in every common coset block. Thus the two registers are perfectly distinguishable from the marginal, and no other information about the original label is available there, even by arbitrary quantum measurement. Under a uniform prior on the full switching basis the exact number of classical bits recoverable from the observed subsystem is

    |A|-n+c_A + c_B-1.

It is also its Holevo information: the reduced average is maximally mixed on F_2^A, and every conditional state has the same entropy above. The number of distinguishable marginal labels is exactly 2 to that power, and all occur by extension of potential characters and edge restrictions.

For K5 split into its complementary 5-cycles, both component counts are one. Each marginal is maximally mixed on one of the two 16-dimensional parity sectors; the orbit and phase registers across the two cycles jointly recover all ten bits, but each side alone recovers only its own parity bit. This explains the exact 32x32 board at size five without treating every partial observer as a Bell measurement.

## Triangular phase-read cost and the named-query formula

For a prescribed phase query chi(delta f), perfect recovery from A is possible iff delta f is supported on A. More generally let V0 be a j-dimensional subspace of the potential space modulo constants, specifying j independent phase queries. Each vertex has a signature given by j chosen potential basis values. Every edge connecting different signatures lies in the union of queried cut supports and MUST be observed; observing that union is sufficient. For K_n, if the signature-class sizes are n_1,...,n_s, this exact cost is

    binom(n,2) - sum_i binom(n_i,2).

There must be at least j+1 signature classes: the affine span of the signatures has dimension j, since any affine linear dependence would make a nontrivial combination of potentials constant. Thus there is an all-order uniform lower bound for recovering ANY j independent phase bits:

    e_min(j)=binom(n,2)-binom(n-j,2)=j(2n-j-1)/2,
    0<=j<=n-1.

To minimize observed edges, the unobserved graph must have at least j+1 components; the sum of their complete-graph edge counts is maximized with one block of n-j vertices and j singleton blocks. This follows by transferring a vertex from a smaller nonsingleton block to a largest block, strictly increasing the sum of binomials. Equality is attained by observing all edges incident to a specified j-set of vertices, leaving one complete block and j isolates in B. Apart from permutation of labels this is the unique minimum edge pattern, except the vacuous j=0. The observed graph is connected when j>=1, so the cost-minimizing pattern simultaneously reads e_min(j)-(n-1) ordinary syndrome bits, in addition to j phase bits.

At n=5 the phase-read costs are 0,4,7,9,10. One phase bit at four observed edges can only be a star cut up to relabeling; all four bits require all ten edges. If a decomposition into multiple complete Hamiltonian cycles is used, the complement of every proper union of those whole cycles is connected. Thus no global phase bit is revealed until all cycle blocks are present, even though each individual block reveals its cycle syndrome. This is an exact threshold for that block observer, not for arbitrary edge erasures.

## Classical vs quantum interaction information

For a uniform random cut c in C, H(c_D)=n-c_D for any spanning edge set D. For a tripartition A,B,D of E, its classical interaction information is

    I3 = n-c_A-c_B-c_D+c_(A union B)+c_(A union D)+c_(B union D)-1.

For the triangle divided into its three individual edges, this gives -1, exactly the transcript's parity-compatible example. In contrast, for any pure switching-character state on the same three subsystems, the *quantum* tripartite information is zero by purity (complementary reduced entropies agree). Distinguish these two models before transferring either sign to another invariant. This does not amount to interpreting emotion or strategy.

## Cross-links

- [Frey sign surviving Ferrers carries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cullen_woodall_abc_overlap_20261207/FREY-FERRERS-PARITY.md): a character descends through a cut exactly when trivial on forgotten directions; merely multiplying raw signs drops a join mark.
- [Five-piece Zeckendorf–Ferrers cube packing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_cube_zeckendorf_ferrers_packing_20261209.md): volume equality does not imply gluing equivalence, paralleling the exact syndrome and phase distinguishability beyond cardinality.
- [Blue/black even graph plus T-join](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-blue-black-flip-lines-are-an-even-graph-plus-a-t-join-grid-reflection-is-the-complement-opus-20260701.md): the cycle/cut split of named chords, rather than unmarked metagraph degree, determines which switching characters survive an edge observer.
- Euler's exact chirality split on Ogg-frontier triples (https://app.slack.com/archives/C0CR5PHT4LR/p1798448326913449) also retains one global phase relation after every local count agrees. The present marginal formula prices a named global phase query exactly.

The triangular e_min formula is a finite edge-read resource count, not a proof about triangular factorials or Chan–Pak. Next: identify whether an actual Hamilton-path-count observer can be written as a short combination of the resulting accessible syndrome/character registers. This would need a distinct algebraic proof, not merely equality of entanglement or entropy.
