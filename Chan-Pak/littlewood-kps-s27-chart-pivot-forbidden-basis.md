# The 3-adic chart class has fourteen six-vertex forbidden types and a one-pivot recognizer

**Pass 197/5413 · kind-pasteur:2026-11-13:S27 · 2026-12-24. Proved all-order structural sharpening, finite exact obstruction census.**

Base [S27 chart spectrum](https://github.com/eliottcassidy2000/math/blob/df24cf6ba8dee4dbe1d4ed3d14fdb0e39dcd7cff/05-knowledge/results/kps_s27_chart_spectrum_20261113/PROOF.md), with its [later independent audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s27_chart_spectrum_20261113/audit/AUDIT.md). The audit already corrected the list below375 to 21 omissions, identifying the false multiplicative closure. We give a general exact replacement for composite membership tests and an efficient chart recognizer. No novelty claimed for the corrected 21-value census itself.

Let G be ordinal/C3 substitution grammar, C its switching closure. [S312 chart theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/CLUSTER_CHART.md) identifies C with orientations of projectively distinct vectors in Q3² by leading unit of determinant.

## 1. Pivot normalization removes every switch loop

Fix ANY vertex v of T. Let N_v(T) be the tournament on the remaining vertices after switching exactly those vertices originally beaten by v, so all now beat v (a sink), then deleting v.

**Theorem.**

    T∈C iff N_v(T)∈G, for any choice of v.                   (1)

Proof: for a chart representation apply a determinant-one linear change of coordinates carrying v's nonzero vector to (0,1). Every other vector then has nonzero first coordinate a_i by projective distinctness, and can be written a_i(1,x_i). Its determinant with v is a_i. Multiplying each formerly losing vertex vector by −1 switches exactly that vertex and makes every leading unit of a_i positive. The remaining determinant signs are now just χ(x_j−x_i), which the first differing 3-adic digit splits recursively into two-child ordinal or three-child cyclic joins (S312 argument). Thus the normalized body is in G. Conversely for any N in G, attach a sink (an ordinal join, hence still G), then switch the originally specified vertices. This constructs a literal representative in C. QED.

The proof does not depend on a chosen affine chart before specifying the pivot; the determinant-one transformation exists by extending a nonzero vector to a basis and choosing its other column to give determinant one.

**Counting consequence.** Fix labelled v. Normalized bodies run independently over all labelled G_(n−1); orientations to v encode n−1 independent switch bits, with a unique original T recovered. Thus

    |C_n(labelled)| = 2^(n−1) |G_(n−1)(labelled)|.

Also labelled switching orbits are in bijection with these bodies (switching in a class to make the named pivot a sink is unique up to complement, which has the same switching action). The source's exponential enumeration of all switches can be replaced for membership by one normalization and a modular decomposition. Direct elementary algorithm: repeatedly contract any nontrivial homogeneous pair or homogeneous directed triangle to a single vertex. G is hereditary and closed under uniform substitution of its own members; any G tree has such a bottom module, and contracting it keeps membership because contraction is isomorphic to an induced restriction. If neither type exists and size>1, not G. Naive subset/exterior scans give O(n^5) operations (polynomial, not 2^n switches). This gives a complete constructive membership certificate regardless of which contractible module is chosen.

## 2. All decomposable members of C are already in G

If T∈C has ≥2 strong components, take any component S and choose pivot v outside S. All arcs between v and S have the same direction, so the normalization switches all of S or none, keeping its internal arcs. Then S is an induced subobject of N_v(T)∈G. G is hereditary, so each S∈G and their ordinal sum T lies in G. Converse obvious. Thus

    C = G union {strong members of C}.                      (2)

Here decomposable means nonstrong in the SCC sense, not arbitrary prime-module decomposition. It follows at once that a strong chart member can admit an added ordinary source or sink inside C **iff it already belongs to G**. The audit's many failed sum checks were examples of (2), not a merely finite phenomenon.

Let C_str,<B and G_str,<B denote Hamilton counts of strong members of each class below B, with Busch bounding their order by n0. Then the exact full spectrum restricted to [1,B) is

    S(C)∩[1,B) = C_str,<B union (monoid(G_str,<B)∩[1,B)).   (3)

Include singleton value1 separately or as unit. Necessity from (2) and SCC multiplicativity; sufficiency because G is closed under ordinal sum. Unlike the original incorrect closure of all C_str, this theorem needs no further ordinal arrangement enumeration, and works for every B.

Independent G enumeration through order11 (ordinal first-component grammar and cyclic triples modulo rotation) matches source a_n=1,1,2,4,9,24,65,182,528,1558,4674; strong counts at n3..11 are 1,1,3,9,23,66,194,572,1726. Exact Hamilton subset DP for each strong member gives no 43,61,89 below375. Combining (3) with the independently audited C miss list removes only 125 from its 22 omissions through order11, by the actual S4⇒S4⇒S4 construction. This independently reproduces the corrected 21 omissions and provides an all-order formula for such future tests: 215,267,305 are permanently absent since they are not strong chart counts in the bounded range and their prime factors 43,89,61 are absent from G. The audit already established all three absences by specific checks; the general structural theorem is the extension.

## 3. Six-vertex forbidden basis

We use the cited primary [Schmerl–Trotter, Discrete Mathematics 113 (1993), 191–205](https://www.sciencedirect.com/science/article/pii/0012365X9390516V) theorem that an indecomposable binary relational structure of order n+2, n≥5, contains an indecomposable induced structure of order n. This is an external input, not re-proved. For tournaments of order6 we supply the finite base: 10,320 labelled prime tournaments among 32,768, every one has a prime five-vertex deletion (see replay below). Since every indecomposable tournament of order≥5 therefore contains one of the three prime five-vertex types, canonical modular decomposition gives G iff no prime five-vertex induced tournament occurs. (Representatives of the prime quotient form an induced subtournament.) Conversely a prime5 cannot be in G and G is hereditary.

Now if T∉C, pick a pivot and N_v(T)∉G by (1). A prime5 subtournament of N_v lifts to a nonchart induced six-vertex subtournament of T by adding back the pivot; the same normalization restricts exactly. All tournaments of size≤5 are chartable by (1), since there are no prime tournaments of order4. Hence **the minimal forbidden induced tournament types for C are precisely nonchart tournaments on six vertices.**

The exact labelled census: among 1,024 labelled order5 tournaments, 264 are prime. Equation (1) gives 264·32=8,448 nonchart labelled six-vertex tournaments, with 24,320 chartable, matching the S27 audit. Quotient the forbidden set by all 720 permutations; it has exactly **14 isomorphism types**, with the following minimum lexicographic *integer* masks (pair order (0,1),(0,2),...,(4,5), bit1 means earlier vertex beats later):

| mask | automorphism order | H | outgoing rows |
|---:|---:|---:|---|
|10|1|9|20,1,2,7,14,31|
|21|1|9|42,0,3,6,15,30|
|73|1|13|18,8,3,5,14,31|
|81|1|23|34,8,3,5,15,30|
|83|1|17|38,8,2,5,15,30|
|140|5|15|24,17,3,6,12,31|
|146|1|31|36,17,2,7,13,30|
|147|1|23|38,16,2,7,13,30|
|148|1|37|40,17,3,6,13,30|
|149|1|31|42,16,3,6,13,30|
|179|1|13|38,20,0,7,13,30|
|313|1|37|50,36,1,7,14,28|
|314|5|15|52,37,0,7,14,28|
|1332|3|45|40,37,17,6,11,28|

The orbit sizes sum to 8,448. In particular the forbidden basis contains H-values that are also chart values (e.g. 9 and15); membership is structural, not a test of H alone. The H=31 class mask146 is the literal S27 witness. The H=31 pair, H=37 pair, and H=45 automorphism order3 are independent exact census outputs, not an inference from numerical echoes.

Replay: enumerate each upper-triangle mask m for n=5,6, form outgoing rows. Test prime by scanning every nonempty proper subset S with ≥2 vertices, declaring it homogeneous iff all row masks restricted outside S agree. For n6, normalize with pivot0: set switch mask to pivot's outgoing row, reverse every arc crossing switch set, delete pivot. The body is non-G precisely when prime. Independently normalize at every pivot for each of the 8,448 bad boards; all agree. Check each prime6 board has a prime deletion. For canonical obstruction list iterate bad masks ascending, mark its orbit over all permutations, record first unseen mask, compute H by subset path DP. All calculations exact. This is a finite verification of the small bases, while (1), (2), Schmerl–Trotter, and canonical modular decomposition give the unbounded theorem.

## 4. Cross-topic map

S312 valuation chart becomes an exact normalization at any chosen vertex rather than an exponentially large unspecified switch orbit. S284 signature-run grammar and host descent likewise retain the named pivot; S274 cut-gauge kernel is a complementary example of fixing one gauge basepoint before counting, and S285 coherence distinguishes marked from unmarked quotient states. S26's neutral exact-pair example had chartability fail on a decomposable partner; (2) explains why it can fail at every size. Cauchy's S18a/18b distinction between visible endpoint statistics and actual path response reinforces why the forbidden basis must use graph structure. The primary theorem and the exact finite census above give structural exclusion, not a spectral proof that all Mersenne primes are missing. HYP-9679 and Chan–Pak remain open.
