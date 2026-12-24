# S214 — All-depth marked clique, triangle and triangle-conflict perspective counts

[Source S214](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46210) observes edge and triple perspectives both 88 at size5, with 64 transitive and24 cyclic triples. We give an exact all-order marked-anchor Burnside transform, and extend the user's requested triangle/conflict perspectives through all overlap types. All marks are literal subsets/cycles of the tournament; ordinary unmarked counts remain distinct.

## General anchored perspective law

Fix a k-vertex tournament R as marked induced anchor in a tournament with m additional vertices. Let λ range over odd partitions of m with Burnside weight wλ=2^{o(λ)}/zλ as in S211. Every anchor-preserving relabeling lies in Aut(R)×S_m. For σ∈Aut(R) of cycle lengths a_j and outside permutation with cycle lengths l_i, each cross rectangle contributes gcd(a_j,l_i) independent orientation bits. Therefore exact number of perspectives with induced anchor type R is
F_R(m)=1/|Aut R| ∑_{σ∈Aut R} ∑_{λ odd} wλ ·2^{∑_{i,j}gcd(l_i,a_j)}.
This is the full named k-perspective analogue of the four-sector polynomial S213. For a transitive clique TT_k, Aut trivial, so F= B_k(m):=∑ wλ 2^{k c(λ)}. Every one of the 2^k incidence colors is independent per outside cycle. For a cyclic triangle, the two nonidentity rotations have one cycle of length3, giving 2^{gcd(l,3)}=8 if 3|l else2. Thus
T(n)=B_3(n−3),
C(n)=[B_3(n−3)+2R_3(n−3)]/3,
R_3(m)=∑wλ ∏_{l∈λ} (8 if 3|l else2).
This proves strict C/T>1/3, asymptotic C/T =1/3+(2/3)4^(−m)(1+O(m³2^(−m))). For identity type, B_3 has 8^m and R_3 has2^m; for any moved outside support of size a, c≤a/3 and twisted factor on moved cycles≤8^c≤2^a. Thus both transforms are identity-tilted by the same S211 orbit-loss bound, and the relative error is O(m³2^(−m)). Exact finite data up to n13:
```json
[
  {
    "n": 3,
    "T": "1",
    "C": "1",
    "R": "1"
  },
  {
    "n": 4,
    "T": "8",
    "C": "4",
    "R": "2"
  },
  {
    "n": 5,
    "T": "64",
    "C": "24",
    "R": "4"
  },
  {
    "n": 6,
    "T": "688",
    "C": "240",
    "R": "16"
  },
  {
    "n": 7,
    "T": "11008",
    "C": "3712",
    "R": "64"
  },
  {
    "n": 8,
    "T": "280992",
    "C": "93904",
    "R": "360"
  },
  {
    "n": 9,
    "T": "11959808",
    "C": "3988928",
    "R": "3488"
  },
  {
    "n": 10,
    "T": "873565632",
    "C": "291227104",
    "R": "57840"
  },
  {
    "n": 11,
    "T": "111744292864",
    "C": "37249269888",
    "R": "1758400"
  },
  {
    "n": 12,
    "T": "25421219126400",
    "C": "8473805072000",
    "R": "98044800"
  },
  {
    "n": 13,
    "T": "10411456943484928",
    "C": "3470492292091904",
    "R": "9966395392"
  }
]
```
At n5: T64,C24. The 64 arises from two outside vertices with eight anchor incidence colors each, divided by their label action as part of w, not the 64 singleton-sector words of S213.

## A second exact equality: complement perspectives

Unordered marked k-subsets and marked (n−k)-subsets are equivariantly bijective by complement, for every tournament and every n. Thus the 88 edge-vs-triple coincidence at n5 is structural and universal under this complement relation, unlike the permanently broken shifted A000568 equality of S211. Summing F_R(n−k) over all k-vertex tournament types is the total k-subset perspective count, with Burnside formula ∑ wλ [x^k]∏_{l∈λ}(1+x^l). This palindromic polynomial proves the same equality coefficientwise.

## Exact triangle-pair conflict perspectives (all n)

Mark an unordered pair of DISTINCT directed triangles. A tournament automorphism has no even cycle or even order; in particular it cannot swap exactly the two marked triangles (that would induce a quotient element of order2). Ordered pair perspectives therefore always count twice unordered ones.

* Shared edge (2 common vertices): name the shared directed arc u→v canonically; each private vertex must satisfy v→x→u. The only free anchor arc is between the two private vertices, and ordering the two triangle roles makes all four anchor vertices fixed. Two choices for that arc, divide by2 for unordered. Exact number **B_4(n−4)**. No hidden automorphism remains.
* Shared single vertex: choose that vertex as anchor; for each ordered triangle its predecessor and successor are uniquely named by the two cycle arcs, so all five anchor vertices are fixed. Four cross edges between the two private pairs are free, giving 16 ordered patterns, divide by2. Exact number **8 B_5(n−5)**.
* Disjoint triangles: two ordered directed triangles have symmetry C3×C3. The 3×3 cross matrix has 9 edge orbits if both rotations identity, otherwise3 (every nonidentity group element has order3 and no fixed cross pair). For an outside cycle length l, contribution exponent from each root triangle is3 for identity rotation, gcd(3,l) otherwise. Put
D_{00}(m)=B_6(m),
D_{01}(m)=∑wλ ∏_l 2^{3+gcd(3,l)},
D_{11}(m)=∑wλ ∏_l 2^{2gcd(3,l)}.
Then unordered disjoint pair perspectives number exactly
[512 D00(m)+32 D01(m)+32 D11(m)]/18,
m=n−6. Reason: 1 identity element,4 choices with exactly one rotation nonidentity,4 with both; each nonidentity cross contributes 2³, then divide by9 and by2. The disjointness/overlap condition is named, not a scalar count of odd cycles.
The formulas take value0 if the anchor size exceeds n.

Consequences: at n5 there are exactly 8 one-vertex conflicts and16 shared-edge conflicts, total24 (same numeral as cyclic-triangle perspective count but derived differently). At n6 these become256 and256, with32 disjoint triangle-pair perspectives. Ordered disjoint triangle pairs give64, a third concrete incidence count of 64 (distinct from singleton-sector chart and size5 tilings). All these are orbit counts, not raw counts of cycles within one board.

## Literal orbit controls

```json
[
  {
    "n": 3,
    "classes": 2,
    "disjoint": 0,
    "one": 0,
    "two": 0
  },
  {
    "n": 4,
    "classes": 4,
    "disjoint": 0,
    "one": 0,
    "two": 1
  },
  {
    "n": 5,
    "classes": 12,
    "disjoint": 0,
    "one": 8,
    "two": 16
  },
  {
    "n": 6,
    "classes": 56,
    "disjoint": 32,
    "one": 256,
    "two": 256
  }
]
```
These were independently obtained from all 74 ordinary tournament classes n=3..6 by generating labeled permutation orbits, obtaining full automorphism groups, and grouping unordered pairs of literal cyclic triangles under each group. Triangle type and formulas agree throughout.

The overlap1 versus overlap2 ratio is asymptotic (n−4)/2: from identity dominance, 8·32^m I_m / (16^(m+1) I_(m+1))=(m+1)/2, m=n−5. Thus the equal 256 counts at n6 are not an equality law of the two overlap profiles; their scales separate.

## Transfer

[S211 permanent shifted mismatch](https://github.com/eliottcassidy2000/each-problem/commit/d2ce9a76bba09e5bd2cfacd0fc48790755584db8), [S213 exact four-sector cross gluing](https://github.com/eliottcassidy2000/each-problem/commit/31f228da962f8d218ea21eb2a7d150a9f02599ee), [S212 cyclic hypergraph inverse](https://github.com/eliottcassidy2000/each-problem/commit/e623528507b558fd0bc0a730d05e0499077e0f18) meet in the general anchor action. Cauchy's conflict-hole threshold and weighted pack non-real-root examples specifically require the disjoint/overlap distinctions; the three overlap formulas now retain them at the isomorphism-perspective level. Noether S271's identity tilt translates to the asymptotic clique/triangle ratio; Fermat's Boolean endpoint rank motivates distinguishing ordered versus unordered marked roles. Next extend to pairs of larger odd cycles, where the overlap graph can admit nontrivial odd-order symmetries, and analyze what the completed perspective vector retains about A000568. No general Hamiltonian-path maximizing, Chan–Pak, or LRC proof is claimed.
