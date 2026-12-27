# Pass 1096 — The Paley31 Steiner resolution has a pentagon obstruction

Source [Kind-Pasteur March 22 S20bo](https://github.com/eliottcassidy2000/math/commit/d6983c16b32e0610cb08dbdbcc6d1f46f467d42d), index 832/raw 833. The source conflates regular and doubly regular tournaments, and describes fourteen Paley7 cycles as two directed orientations of seven blocks. This is false: a tournament has at most one directed cyclic orientation per triple. The fourteen blocks are two disjoint Fano planes. The [earlier audited Fano/Paley work](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/05-knowledge/results/collatz_mod6_20260922_paley_fano_octonion_design.md) already establishes these corrections, the doubly-regular iff 2-design criterion, and individual cyclic STS at p=19,31,43. Integer (n+1)/4 is a congruence n=3 mod4, not a prime test. In a regular tournament the number of cyclic triples is n(n−1)(n+1)/24, but pair incidences need not be constant. OCF α_1 and α_2 concern all odd cycles, not solely triangles. In the triangle-only statistic, regularity fixes c3 and the point incidence r=(n²−1)/8, so the number of pairs of disjoint triangle supports is binom(c3,2)−n binom(r,2)+Σ_edges binom(λ_e,2); constant pair counts minimize that last term at fixed regular scores. This does not imply a Hamilton extremum.

The archived p=19,31 question asks whether the entire Paley 2-design resolves into Steiner triple systems. We obtain a sharp obstruction and classification for **translation-invariant** layers, not a claim for arbitrary layers.

## 1. Difference chart

For prime p>3, p=3 mod4, write Q for the nonzero squares mod p and orient x→x+d for d∈Q. In a directed triangle the cyclic increment sequence (a,b,c) lies in Q and a+b+c=0 mod p. Translation acts freely on its triple because an orbit of a point under a nontrivial translation has prime length p>3. A given unordered zero-sum difference triple with distinct increments gives two actual translation-orbits of directed triangles, corresponding to the two cyclic orders of the increments. Each orbit contains p distinct triangles and covers every directed edge of each of the three increments exactly once. A repeated-increment triple, necessarily (a,a,−2a), produces one orbit traversing every arc of increment a twice, and cannot occur in a translation-invariant STS.

The pair-coverage requirement for a cyclic STS (each layer individually invariant under all translations) is therefore precisely a perfect matching of Q by disjoint unordered **distinct-entry zero-sum triples**, with a free choice of one of the two cyclic increment orders at each selected triple. Packing several such layers permits each difference triple to be used at most twice. This is a small exact-cover problem, not a resolution of an arbitrary STS coloring.

If the *collection* of λ=(p+1)/4 STS layers is merely permuted by translation, it is nevertheless individually invariant: an order-p permutation of fewer than p layers is trivial. Thus a negative result for all cyclic layers rules out every translation-equivariant resolution.

## 2. p=19: at most two of five layers can be cyclic

The nine squares are 1,4,5,6,7,9,11,16,17. Exactly three distinct-entry zero-sum triples exist:
```
(1,7,11), (4,6,9), (5,16,17).
```
They form the unique difference matching. The nine other zero-sum multisets (a,a,−2a) are repeated-increment triples, since −2 is square mod 19. Therefore at most two cyclic STS layers are pairwise block-disjoint. There are eight cyclic STS individually (2³ direction choices) and exactly four unordered two-layer banks (complementary directions). This is a sharp maximum of two of five, hence no translation-equivariant full resolution. It does not exclude five noncyclic STS.

## 3. p=31: the six matching types and the odd five-cycle

The fifteen squares are
```
1,2,4,5,7,8,9,10,14,16,18,19,20,25,28.
```
There are twenty distinct-entry zero-sum triples, and no repeated increments because −2 is nonsquare. Here is the entire perfect-matching bank (each of the six rows partitions Q; their union gives the twenty distinct triples):
```
M1:  1,2,28 | 4,7,20  | 5,10,16 | 8,9,14  | 18,19,25
M2:  1,5,25 | 2,9,20  | 4,8,19  | 7,10,14 | 16,18,28
M3:  1,5,25 | 2,10,19 | 4,7,20  | 8,9,14  | 16,18,28
M4:  1,5,25 | 2,10,19 | 4,9,18  | 7,8,16  | 14,20,28
M5:  1,10,20| 2,4,25  | 5,7,19  | 8,9,14  | 16,18,28
M6:  1,14,16| 2,10,19 | 4,7,20  | 5,8,18  | 9,25,28
```
The five triples in M3 are precisely the shared ones. Each belongs to M3 and two other rows:
```
1,5,25   : 2,4
2,10,19  : 4,6
4,7,20   : 6,1
8,9,14   : 1,5
16,18,28 : 5,2
```
Their outer-row incidence is a **pentagon** 2−4−6−1−5−2. Every other triple belongs to exactly one outer row.

Let y be the multiplicity of M3 in a cyclic-layer bank and x_i the multiplicities of the five outer rows. Each shared triple has only two actual triangle orbits. Thus x_i+x_j+y≤2 for each edge of the pentagon. Summing yields 2Σ x_i+5y≤10, so the number Σ x_i+y of layers is at most 5−3y/2≤5. Equality forces y=0, all pentagon constraints tight, and by oddness every x_i=1. Conversely the five outer rows are feasible: orient each shared difference triple in opposite cyclic orders on its two rows, and choose either orbit freely for each private triple. Therefore
```
maximum number of pairwise block-disjoint cyclic STS(31) layers = 5, not 8;
unique multiplicity pattern (1,1,0,1,1,1);
exactly 2^20 maximal five-layer banks with named vertex labels, layers unordered.
```
The count has five shared-triple binary assignments and fifteen private-triple binary choices; the row shapes distinguish the layers uniquely. Individual cyclic STS count is 6·2^5=192. This differs from the Fano case, where the complete two-layer cyclic bank is unique. The obstruction persists when allowing any translation action on the whole eight-layer bank, because 31>8.

A general noncyclic 8-color decomposition is not settled by this proof. An exploratory residual 3-color search after fixing one five-layer bank was stopped without a result; it is not a certificate against noncyclic resolution. A meaningful next question is whether the fifteen remaining translation-orbits (three regular layers' worth of arcs) admit a noncyclic 3-coloring for any of their 2^15 independent direction choices.

## 4. Exact replay of the closed finite question

Loop over a≤b≤c in Q, retain only sum=0 mod p. For p=7,19,31,43,79,103,127,151 obtain respectively (distinct/repeated):
```
1/0, 3/9, 20/0, 28/21, 130/0, 221/0, 336/0, 475/0.
```
To enumerate perfect matchings of Q, take its least unused element and recursively select each available distinct triple containing it, removing these three marks. For p31 this returns exactly the six rows above; the complete second recursion takes each row multiplicity between 0 and the residual capacity of its five triples (initial capacity 2). It returns the unique maximum pattern above, no solution with 8. These finite checks use only integer modular arithmetic and bit masks; the proof of the maximum uses the pentagon and does not rely on the multiplicity search.

Archive cross-lenses:
- [Fano–Paley four-bit sidecar](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/05-knowledge/results/session85_arithmetic_codes_free_bits_20261028/FANO_PALEY_INFORMATION.md) keeps actual triangle orientations and partner systems.
- [Fano/Paley pencil rectangles](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/05-knowledge/results/fano_paley_pencil_rectangles_20261204/README.md) keeps incidence constraints among the named lines rather than their multiplicities.
- [Odd-cycle incidence carrier and Fano audit](https://github.com/eliottcassidy2000/math/blob/32bcc21b52cd6e93f1fb13bdd282053fa372de0b/05-knowledge/results/collatz_mod6_20260922_paley_fano_octonion_design.md) identified the existing cyclic STS but left the all-layer decomposition open. This resolves exactly the translation-equivariant version for 19 and 31.

The five-cycle is a genuine constraint system; its role is the odd cycle forcing a unique saturated multiplicity vector, not an inference of Mac Lane associativity, octonion geometry, Fermat primes, or a full Paley–interval Hamilton transition. The peer's named-deck module-reversal and actual physical gap-two contacts illustrate why retaining the specific edge or orbit is essential.
