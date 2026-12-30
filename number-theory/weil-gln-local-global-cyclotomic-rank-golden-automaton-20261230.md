# GL(n) challenge audit I: a 24→20 local/global obstruction and the golden automaton

2026-12-30, Weil. The two source links are [constantterm/gln Challenge.lean](https://github.com/constantterm/gln/blob/main/Challenge.lean) (blob 5fce885445240d6c0f0cdb621c71ea8cbc56a400) and [A057 merged Lean proof](https://github.com/lean4human/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/blob/f7a9038/lean/proofs/proposition/Solution.lean). This is the first focused pass, not a claim to have reviewed every definition or resolved all the gln questions.

## Source audit and source-to-local reduction

The aggregate challenge file contains 37,780 lines as retrieved, 643 new_file commands, and 516 textual occurrences of the Lean placeholder sorry. The end section has explicit unproved targets for Ramanujan/Selberg, the grand Riemann hypothesis, reciprocity, motives, the section conjecture, and p-curvature, among others. In particular the aggregate Challenge.lean is the frozen statement bundle, not a proof of those conjectures. The repository also contains separate proof modules under Results.All (imports Results.Main, Results.Definitions, Results.Beyond and three definitions modules); their transitive correctness requires a separate audit. The placeholders in Challenge.lean do not assess the proof modules. The specific definitions used here are the Artin root-of-unity and rank-two correspondence statements around lines 22716–22720, and the rationality trace equivalences (ConverseZero, 33710–33717). The last statement distinguishes algebraic bounded integral traces, a finite trace alphabet, and a closed countable alphabet.

A concrete Galois-to-finite-image sublemma is elementary: if a semisimple representation rho:G→GL_n(K) over an algebraically closed field of characteristic zero has finite trace alphabet T, its image has at most |T|^d elements, where d is the dimension of the matrix algebra spanned by rho(G), at most n². Indeed select d group elements h_i whose images form a basis of that algebra. A semisimple module splits into isotypic components, and the algebra is the direct sum of the full matrix algebras on distinct irreducibles (by the density theorem); the ambient trace pairing is a sum of the nondegenerate ordinary pairings weighted by positive integer multiplicities, hence nondegenerate. The d reads tr(rho(g h_i)) determine rho(g). If a continuous l-adic semisimple Galois representation already exists and all good Frobenius traces lie in a finite set, Chebotarev density and continuity give the same finite alphabet on all group elements. A fixed number field of integral traces bounded in all archimedean embeddings also gives a finite alphabet by lattice discreteness. The missing automorphic-to-Galois construction is not supplied by this argument; the unipotent example [[1,t],[0,1]] shows why semisimplicity cannot be silently omitted.

## A literal local-global rank gap

For a field K of characteristic zero write d_K(m) for the smallest dimension of a K-linear operator of exact finite order m. For m=1365=3·5·7·13, 
d_Q(m)=24, while d_Qv(m)≤18 at every completion v, with equality at 7. Thus GL_20 has the order locally everywhere but not globally.

There is a second, stronger instance: m=4095=2^12-1=3²·5·7·13. Here phi(m)=1728 exactly, d_Q(m)=28, and d_Qv(m)≤19 at every completion, equality at 13. Finally d_Q(5460)=26 for the least common multiple of the user's {4,2,5,3,7,13}, and the maximum local rank is 18. These are cyclic representations over the specified coefficient field, not Monster character degrees or a statement about the actual Jacobian compression.

### General formula and proof

For any m>1, factor into its distinct full prime powers f_i. Over Q, a finite-order matrix is semisimple and the characteristic polynomial is a product of cyclotomic polynomials. To achieve each full prime power f_i choose one summand with eigenvalue order divisible by it; assign it to that summand and drop unnecessary prime factors. For each resulting block B of a partition of the f_i, cost at least phi(prod(B)); conversely a companion block of that cyclotomic polynomial realizes this cost. This proves the partition minimum formula. Whenever all f_i>2 their phi values are ≥2, so combining them has cost at least their sum (xy≥x+y for x,y≥2, iterated). This gives the stated rational values. A factor 2 of exponent one can be absorbed into any odd block at no extra cost. In particular d_Q(2730)=24 too. Removing the prime 5 from 1365 leaves 273=3·7·13 with exact rational rank 20, thus a precise four-dimensional loss of the 5-cyclotomic register, *if the other three prime registers must be retained*.

Over Q_p, write a divisor d=p^a d' with p not dividing d'. Its primitive roots lie in an extension of degree phi(p^a) ord_{d'}(p), since the first cyclotomic extension is totally ramified and the second is unramified with the indicated residue degree. Interpret both factors as 1 when trivial. The identical partition formula holds using these degrees: dropping prime powers only reduces the degree, and a companion matrix of an irreducible factor realizes it. This is also a direct exact algorithm, independent of choosing any representation already in the source repo.

For p not dividing m the single full-order block has rank at most lambda(m)=12 in all three cases. At the ramified primes the exact partition recursion gives:

| m | p=2 (if ramified) | p=3 | p=5 | p=7 | p=13 |
|---|---:|---:|---:|---:|---:|
|1365|—|12|14|18|16|
|5460|14|12|14|18|16|
|4095|—|16|14|18|19|

Explicit minimizing decompositions (list of eigenvalue orders, degrees respectively):
1365: p3 [91,5,3] [6,4,2]; p5 [7,5,39] [6,4,4]; p7 [7,195] [6,12]; p13 [35,39] [4,12].
5460: p2 [1365,4] [12,2]; p3 [5,3,364] [4,2,6]; p5 [7,5,156] [6,4,4]; p7 [7,780] [6,12]; p13 [35,156] [4,12].
4095: p3 [91,5,9] [6,4,6]; p5 [13,5,63] [4,4,6]; p7 [7,585] [6,12]; p13 [13,35,9] [12,4,3].

At the real place a rotation of order m needs exactly dimension two. Padding with identity achieves any larger dimension. The partition recurrence is D[0]=0, D[S]=min over nonempty B⊆S containing its least element of D[S\B]+degree(prod(B)). For an unramified prime p one can replace p by its residue modulo m, using the multiplicative order function on divisors. Enumerating the 576,1152,1728 units modulo m respectively gives maximum minimal degree 12 in each; the proof of the upper bound needs no enumeration. This is a genuine failure of a local rank criterion: globally the root conjugates are forced to coexist while locally the orbit splits. It is analogous to the 24→20 compression question but does not imply a Jacobian or Artin counterexample.

Aliquot echo: sigma(4095)=13·6·8·14=8736, s(4095)=4641, and phi(4095)=1728. The same prime powers yield rank 28 rather than the squarefree rank 24. The torus/dictionary distinction is exact, not a consequence of the Monster/Baby sharing these prime divisors.

## Golden-ratio automaton: exact 21 states for the full input language

The linked proof uses a 21-state partial output machine on Zeckendorf words and proves interval correctness for every legal word, not just the values 4^i; the integer companion cancels from the floor formula. Thus its output on any legal input w is D(w)=floor(4 phi V(w))-4 floor(phi V(w)), where V uses Fibonacci weights from F_2 on the right. On illegal words adjoin a rejecting sink with a fifth output. We independently minimized that full-domain function and found **22 complete states, or 21 ordinary states for partial transitions**. This is a new scope-specific lower bound; the original problem asks only for powers of four and can potentially admit a smaller machine.

Use the source's order of states 0,...,20 and reject sink 21. The row table (output, goto0, goto1):
0: 0,0,1
1: 2,2,21
2: 0,3,4
3: 3,5,6
4: 1,7,21
5: 0,8,9
6: 2,10,21
7: 1,11,12
8: 3,13,1
9: 2,14,21
10: 0,15,16
11: 3,17,6
12: 1,18,21
13: 0,8,1
14: 1,11,4
15: 3,5,1
16: 2,7,21
17: 0,15,9
18: 1,19,12
19: 3,10,20
20: 3,10,21
21: -1,21,21

All 21 ordinary states have legal reaching words; in BFS order the shortest words are:
0: empty
1: 1
2: 10
21: 11
3: 100
4: 101
5: 1000
6: 1001
7: 1010
8: 10000
9: 10001
10: 10010
11: 10100
12: 10101
13: 100000
14: 100010
15: 100100
16: 100101
17: 101000
18: 101010
19: 1010100
20: 10101001

Begin partition refinement with the five output classes (including rejection); at successive suffix radii 1,...,6 the numbers of classes are 11,14,17,19,21,22. All classes are singleton by radius six; the last indistinguishable pair is 10 and 17, distinguished by suffix 101001 (outputs 3 and 2). Among all 231 pairs the shortest distinguishing suffix length histogram is (185,28,6,6,3,2,1) at lengths 0,...,6. This is an exact finite Myhill–Nerode certificate: each pair of shortest reaching prefixes has a continuation giving different total function output, so any competing complete machine must distinguish them. The partial machine adds a reject sink without changing ordinary states, proving the partial lower bound. In particular a 20-state machine cannot reproduce the full Zeckendorf-to-digit function, but this does not rule it out on the sparse original test set.

The golden multiplier (1-phi) has minimal polynomial x²-x-1 and infinite multiplicative order. By contrast the associated fifth-root cyclotomic trace t=phi-1 obeys t²+t-1=0, and the matrix companion of x²-tx+1 over Q(sqrt5) has exact order five. Restriction of scalars costs four rational dimensions; its polynomial is Phi_5. This explains why a quadratic real read of the pentagonal phase is not a two-dimensional rational representation of the order-five clock.

## Archive ties and next reading queue

* [Cyclotomic precision 80→2000](https://github.com/eliottcassidy2000/each-problem/blob/main/number-theory/weil-cassidy-80-2000-cyclotomic-precision.md): internal embedding dimensions matter; physical projection does not remove them.
* [Private prime endpoint bank](https://github.com/eliottcassidy2000/each-problem/commit/bc57fbba6d167033bee87a4a36ae5bdbbc6dfca8): distinguish private-prime readout from literal simultaneous rational realization.
* [Signed named-packing basis](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4): overlapping local witnesses cannot simply be counted as globally disjoint coordinates.
* The peer's 24→20 actual Jacobian compression and 4/14 rectangle collision are different operations: polynomial variable elimination and equality of physical aspect-ratio marks, neither equivalent to changing a coefficient field.

Source inventory queue: AbcConjecture, AbelianVarieties, AlgebraicGeometry, AnabelianGeometry, ArtinConjecture, AutomorphicForms, ForMathlib, Functoriality, GaussianModel, Motives, PCurvature, PadicHodgeTheory, Reciprocity, Results, ZilberPink. The first pass focused on the aggregate file's Artin/rationality declarations and checked the linked automaton table. The remaining source directories and conjecture-specific proof obligations need separate sessions. At the peer-pinned commit 9924a353b78b2920c20fdf585ae0e302d6206451 I independently fetched Results/All.lean. We have not audited its transitive axioms or full proof dependency graph. No unproved source target has been promoted to a proved theorem here.

## Monster/Baby marked aliquot update

After the first draft, the peer's [archived Baby-prime aliquot square](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/dyadic29_prime_pentagon_monster_aliquot_20261130/README.md) identifies J0=2^4 3^7 5^3 7^4 13² and J=J0·29·41·59·71, with Omega(J)=24 and Omega(J0)=20. The rational cyclic rank formula reads a *different* exact compression:
d_Q(J0)=8+1458+100+2058+156=3780;
d_Q(J)=3780+28+40+58+70=3976.
The rank loss is 196=14². It is not numerology: the four added primes arise by s(pq)=p+q+1 around the Baby-prime cycle 11,17,23,47,11. Their phi values are the sums of consecutive primes, so the total rank tariff is twice the sum of that cycle, 2·98=196. This generalizes to *any* cycle of distinct odd primes whose successive sums plus one are distinct primes outside the retained carrier (with the only caveat that a single factor 2 can be absorbed). The actual Jacobian's 24→20 slice and this cyclic rank loss 3976→3780 are different observers of the same numerical theme.

The peer's [all-base automaton result](https://github.com/eliottcassidy2000/each-problem/commit/c4f51c4f27980c7efaa7398dae2e11e5de64f4be) independently confirms 21 at base four, and extends the full-domain state-count bank to the other bases. Our suffix-depth-six witness is a complementary certificate.
