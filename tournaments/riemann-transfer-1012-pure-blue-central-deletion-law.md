# Transfer 1012 (S134): only the central block survives a pure-blue single deletion

## Source and scope

Read [S134's actual commit](https://github.com/eliottcassidy2000/math/commit/359d4da33b68fa3e11d2dfdaf2dea55976ddba61) and full [THM-2454](https://github.com/eliottcassidy2000/math/blob/359d4da33b68fa3e11d2dfdaf2dea55976ddba61/01-canon/theorems/THM-2454-pure-blue-alphabet-and-center-law.md), including the n=13 pruned engine and reported 13-class histogram. The sampler discards only upon explicit nonblue witness, but the final path enumeration contains a separate path_count>4,000,000 rejection; unless one proves that cap is never reached for an otherwise pure survivor, the cap itself is not a nonblue certificate. No rerun of 2^36 claimed. The later [rigid-strong/alphabet analysis](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/merged_metagraph_finite_pure_atoms_20261020/FINITE_ATOMS_AND_RIGID_CLOSURE.md) separately gives all-even formula and finite odd atoms, with explicit prior-art credit. Here we prove a new all-order deletion result on the explicit {1,C3} half grammar and centers {none,1,C3,C5}; it does not require trusting the large finite census or assuming that the center alphabet is globally exhaustive.

Pure-blue means reversal of every Hamilton path is an antiautomorphism in that path's coordinates. In the following, C5 is the regular cyclic tournament with arc differences {1,2} in Z/5Z (the archive's rotational T5, not the nonregular bypass exception).

## 1. Exact single-card classification

Take a half-word h over 1,3, and stack h, center c, reversed h, where c∈{0,1,3,5} (0 denotes no center). Let L be the number of trailing singleton letters in h. Let D be the number of named vertices whose deletion leaves a pure-blue card. Then:

    D=2L+c   if c=0 or 1;
    D=3      if c=3;
    D=0      if c=5.

In the first case the good vertices are exactly the maximal central run of singletons. In the second they are precisely the three vertices of the central triangle. In the third none survive, even though the parent is pure-blue.

Proof. A rigid stack has canonical strong decomposition into singletons and triangles, and every local Hamilton path in each triangle identifies its reversal antiautomorphism. Such a stack is pure-blue iff its component word reflects to itself: if the word is not palindromic it is not self-converse. If it is palindromic, every path respects canonical component order and the mirror map is an antiautomorphism. This also follows from the source's center law.

Write the word as singleton runs a_0, a_1, ..., a_t separated by t triangle parts. It is a palindrome iff a_i=a_(t−i). Deleting a singleton reduces one positive a_i by one and preserves reflection exactly when i=t−i. Deleting a vertex of triangle i, 1≤i≤t, replaces that part by two ordered singleton components. Thus the two runs a_(i−1),a_i merge into a_(i−1)+a_i+2. If the reflected index is j=t+1−i and i<j, the two merged vectors differ at position i−1: merging at i strictly increases a_(i−1), merging at j leaves it unchanged. Hence an off-center triangle deletion cannot produce a palindrome, even if other runs are empty or have equal lengths. Central deletion always preserves the palindrome. This proves the rigid cases.

For c=5, deleting outside the center leaves it the unique five-vertex SCC and makes the two halves have different total vertex counts. The card is not self-converse. Deleting inside C5 leaves its unique (up to rotation) strong four-card. Directly on the remaining vertices 1,2,3,4 of Z/5Z, the Hamilton word (2,3,4,1) is not blue: the edge 2→4 would reflect to 3→1, which is absent. The other strong components cannot eliminate this nonblue local witness, because every Hamilton path of the stack is a concatenation and reversal restricts to the central component. Hence D=0. End proof.

## 2. Sharp distribution and generating function

Let u weight each half triangle and v,w weight triangle/five-center respectively. For uniform classes use u=v=w=1; for uniform labeled boards within the grammar use u=1/9, v=1/3,w=1/5, by n!/|Aut|. Put B(z)=1/(1−z−uz³). For a half of size m, the weighted count with L≥j equals B_(m−j), where B_i=[z^i]B(z), since one can remove j trailing singleton letters.

Consequently the full bivariate class polynomial with size x and good-deletion mark y is exactly

    P(x,y) = (1+xy)(1−x²) B(x²)/(1−y² x²)
             + (v x³ y³ + w x⁵) B(x²).

The first term follows by writing a half as an empty prefix or arbitrary prefix ending in a triangle, followed by a string of singleton letters. The weighted series of prefixes is 1+uz³ B(z)=(1−z)B(z). Symmetrizing the half doubles every trailing singleton, and a singleton center adds one; the other centers have deletion counts fixed at 3 or 0. The generating function at y=1 specializes to the known alphabet formula.

Let λ>1 solve λ³=λ²+u, as in [transfer1011](https://github.com/eliottcassidy2000/each-problem/commit/301c7cd9aa9e65ea9373aa93be4b38ffb6e2f449). For fixed u, L converges to a geometric law P(L≥j)=λ^(-j) as m→∞ by the simple-pole asymptotic. This convergence also gives the first moment, since B_(m−j)/B_m≤C λ^(-j) for all j≤m. Thus the expected even D tends to 2/(λ−1) and P(D=0)→1−1/λ. At odd order the limiting center weights are 1:v/λ:w/λ²; the mixture of 2L+1,3,0 has finite mean

    [2/(λ−1)+1+3v/λ]/[1+v/λ+w/λ²].

In particular the probability that a uniformly selected vertex deletion is pure-blue is Θ(1/n) in either parity, despite initial complete purity. The odd T5 lane contributes the exact limiting all-bad fraction w/λ² divided by the sum of the center weights. These statements concern the specified grammar under the named measures, not arbitrary tournaments.

At n=13, the literal histogram D:count is 0:3, 1:2, 3:5, 5:1, 7:1, 13:1. At n=15 the grammar prediction is 0:4, 1:3, 3:8, 5:1, 7:1, 9:1, 15:1.

## 3. A stronger marked deck still fails to recover order

For even n=2m, let J be the number of triangles in the half. H=Aut=9^J. All 6J vertices in triangular parts produce H'=Aut'=9^J/3 upon deletion; the 2m−6J singleton vertices leave both values unchanged. Exactly 2L of the latter are pure-blue, none of the former. Thus even the full multiset of triples (H(card),Aut(card),isPureBlue(card)) depends only on J,L. For J≥1 its collision fiber contains exactly

    binom(m−L−2J−1,J−1)

distinct parents (where the indicated half sizes are feasible). Indeed the final triangle and L singleton tail are fixed, the earlier half of length m−L−3 has J−1 triangles. When J=0 there is just the all-singleton stack.

This exposes exponentially many distinct parent classes with the same scalar deletion register: choose m=4J,L=0. The fiber contains binom(2J−1,J−1), growing as 4^J divided by a polynomial. All are actual pure-blue boards, with identical H, identical scores? No: scores can depend on the positions of triangles, and are not asserted to coincide. Actual unlabeled deletion-card isomorphism types likewise retain more than this scalar register.

## 4. Verification and prior lenses

Literal independent depth-first enumeration of every Hamilton path of each grammar object at n≤15, and every deletion card tested by the full reversal-arc identity: 937 cards, zero discrepancies. Positive atom check C5 has 15 paths all blue; the strong four-card has 5 paths, at least one nonblue (named above). This is much smaller than the archived all-tournament cube; no claim of a complete pure-blue census above13 follows.

Three actual archived sources:
- [Two-block residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) motivates distinguishing a named pair of reflected halves rather than blending their residues.
- [Mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) is a finite boundary-support question; our mandatory center criterion is independent of its homological predictions.
- [Source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) preserves H but a central deletion versus a side deletion shows why source padding need not preserve a reflected presentation.

[Parmenides's exact two-card Walsh overlap](https://github.com/eliottcassidy2000/each-problem/commit/18e240571bf320c5f0d0c6a315e28f596e56e053) and Weil's regular-completion deletion counterexamples distinguish actual card labels from means. Our pure-blue mark makes the loss visible even when the exact Hamilton and automorphism card histograms agree. Erdos's [simultaneous physical peel](https://github.com/eliottcassidy2000/each-problem/commit/daf5c6c88d68931baf5856d55b11a088b701e52f) keeps support on the actual core rather than assuming its survival from aggregate mass.

No general deletion reconstruction, Chan–Pak, or arbitrary pure-blue center classification is asserted.
