# Transfer 247/5415 — S62 projective observer clone cancellation: exact extremum and equal-cycle-index strong tournaments

Historical [S62 clone cancellation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session62_agent_theme_bridges_20261025/clone/README.md) gives a regular C3^k gap action and the four-projection order-33 synchronization hostile. Extend the latter to every dimension and identify a stronger loss: two different actual gap actions can have the SAME elementwise cycle profile, and hence the same entire cut-orbit polynomial, while their physical toggle sizes differ.

## Projective extremum
Let A=F_3^k, k>=2, act on r orbits of size three; each is a coset action via a nonzero linear functional modulo sign. Let w_H>=0 be the multiplicity of a hyperplane kernel H. For g≠0 let b(g)=Σ_(H containing g) w_H. On its three-point orbit a translation fixes all three sites if g∈H, and is a 3-cycle if g∉H. The cycle count is r+2b(g). Put R=(3^k−1)/2 and h=(3^(k−1)−1)/2. There are R projective points and hyperplanes, and every hyperplane contains h projective points. Consequently the cancellation order d satisfies
d=min_g c(g) <= r+2 floor(r h/R).
For r=mR, assigning every hyperplane multiplicity m gives equality. Conversely, equality at the unrounded mean forces b(g) constant. The incidence matrix M of projective hyperplanes and points is square, and
MM^T=(h−j)I+jJ, j=(3^(k−2)−1)/2.
Indeed two distinct hyperplanes meet in dimension k−2. Since h−j>0, M is invertible over Q, and constant b implies the same multiplicity for every hyperplane. Thus for every integer multiple of R the maximum cancellation order has a unique multiplicity profile (up to the obvious named marking).

A separate sharp synchronization threshold: at most three hyperplanes cannot cover A (the union bound misses at least the common zero counted multiple times), hence r<=3 forces d=r. Four hyperplanes can cover A, and if four distinct ones do they form a projective pencil containing one common codimension-two flat W. To see necessity, two hyperplanes H1,H2 leave 4*3^(k−2) uncovered points. Each remaining distinct hyperplane containing W covers exactly 2*3^(k−2) of these, whereas one not containing W covers 4*3^(k−3) (by inclusion-exclusion of its two intersections). For k=2 all choices contain W={0}; for k>=3 the latter is strictly smaller, so both must contain W. There are exactly four hyperplanes through W. This proves the first four-orbit failure is precisely the pencil.

## Actual tournament realizing the uniform projective bank
Use X=F3^k, lexicographic cyclic orientation (first differing coordinate decides the directed C3 arc). Enumerate all R nonzero linear forms up to sign, including a coordinate basis, in a fixed order. For each form f_i give an observer triple Y_i={y_(i,c)} carrying a directed C3, orient Y_i→Y_j for i<j, and x_a→y_(i,c) iff f_i(a)=c. This is the actual S62 geometry, now all projective forms.

The X outdegree is (3^k−1)/2+R=3^k−1≡2 mod3. The outdegree on Y_i is 1+2*3^(k−1)+3(R−i)≡1 mod3, distinct for every i. Thus all parts are intrinsically distinguished. Observer rotations for the coordinate basis force a translation on X; the other shifts must be its linear form values. Every translation respects the lexicographic arcs and all observers. Hence Aut is exactly C3^k. The core is pair-free: X points are separated by a coordinate observer, two points of one observer by X, different observers by their degree difference>=3, and X vs one observer by a different observer. The last test works because an X vertex has one outneighbor in that triple while an observer has all or none. The core is strongly connected: X is a lexicographic product of strongly connected C3s, and every observer site has edges both toward and away from X. Inflate every observer site to TT2, with X singleton. The canonical transitive modules are exactly those blocks; Aut unchanged by the inherited pair-free module argument, and strong connectivity survives. The resulting order is 3^k+6R=4*3^k−3, with exactly R three-gap orbits, total n=3R. The d of the precise clone-cut polynomial is
d=R+2h=(5*3^(k−1)−3)/2.

## A second physical action, same full cycle index
Write L=3h. On the projective gap action, every nonzero g has L fixed sites and 3^(k−1) cycles of length three. But the regular A action on 3^k sites plus L individually fixed gaps has the same literal cycle count for EVERY group element, including the identity (3^k+L=3R).

Both are realizable by strong tournaments. For the regular-plus-fixed action use the archived S62 regular TT2-inflation tournament (order 2*3^k+3k), and take its ordinal sum with L copies of the rigid strong gadget C3[TT2,1,1]. Each gadget has one canonical gap and trivial automorphism group, because the pair-free cyclic base has one distinguished inflated site. Strong components of an ordinal sum are linearly ordered and therefore preserved individually, so exactly L fixed gaps are added without merging. Make this sum A0 strong by adding two singleton ports x,y with A0→x→y→A0. Inside each end component all vertices have at least one outgoing and incoming arc, so in the enlarged tournament every old score lies strictly between 1 and |A0|; x,y are unique degree extrema. Then Aut restricts exactly to A0, and neither port makes a homogeneous pair: for x vs old vertex use y; for y vs old vertex use x; for x vs y use any old vertex. Thus the same canonical gaps persist. Its order is 4*3^k+3k−4, so the two strong tournaments need not have the same number of vertices (their gap counts do agree).

The projective action has no common fixed site, all orbit sizes three. The other has a single orbit of size 3^k and L fixed singleton orbits. They are not isomorphic as permutation sets. Nevertheless both have
P(t)=[(1+t)^(3R)+(3^k−1)(1+t)^L(1+t³)^(3^(k−1))]/3^k
     =(1+t)^L P_regular(t).
This is even stronger than equality of P: the full elementwise cycle type ties, hence every ordinary one-element cycle-index statistic ties. The leading shifted coefficient is κ=(3^k−1)3^(3^(k−1)−k), exactly the regular bank's coefficient, but its vanishing order increases by L. Both actions have the same r of legal fixed symmetric-difference toggles (R=L+1); however physical generator sizes are 3,3,...,3 versus 3^k,1,...,1. The latter toggles change the parity and exact count of labels differently. In particular, the factor (1+t)^L in the formula does not certify literal fixed-gap sites in a realization. Named action transport, not just individual character values, is essential.

## Exact controls
For k=2..6 enumerate every nonzero translation and every projective linear form using first nonzero coefficient1. Every translation has precisely h vanishing forms, all 1084 checks; computed n,d,κ and both strong-tournament orders:
```json
[
  {
    "k": 2,
    "r": 4,
    "h": 1,
    "gaps": 12,
    "d": 6,
    "regularOrder": 3,
    "kappa": "24",
    "projectionVertices": 33,
    "regFixedVertices": 38,
    "checks": 8
  },
  {
    "k": 3,
    "r": 13,
    "h": 4,
    "gaps": 39,
    "d": 21,
    "regularOrder": 9,
    "kappa": "18954",
    "projectionVertices": 105,
    "regFixedVertices": 113,
    "checks": 26
  },
  {
    "k": 4,
    "r": 40,
    "h": 13,
    "gaps": 120,
    "d": 66,
    "regularOrder": 27,
    "kappa": "7531454306160",
    "projectionVertices": 321,
    "regFixedVertices": 332,
    "checks": 80
  },
  {
    "k": 5,
    "r": 121,
    "h": 40,
    "gaps": 363,
    "d": 201,
    "regularOrder": 81,
    "kappa": "441601687879897696820890578641293308882",
    "projectionVertices": 969,
    "regFixedVertices": 983,
    "checks": 242
  },
  {
    "k": 6,
    "r": 364,
    "h": 121,
    "gaps": 1092,
    "d": 606,
    "regularOrder": 243,
    "kappa": "87070040781590641387817914110434350885308428958360375942746721194591802529808867323525652033159760369031396713696264",
    "projectionVertices": 2913,
    "regFixedVertices": 2930,
    "checks": 728
  }
]
```
k=2 recovers the old 33-vertex bank and κ24; k=3 obtains 105 vertices, 39 gaps, d21, κ18954. The two tournament Aut/canonical-gap proofs are structural; no factorial permutation search on these large orders is asserted.

## Connections
- [S62 common-action bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session62_agent_theme_bridges_20261025/common-action/COMMON_ACTION_BRIDGE.md): all one-element traces tie while physical support sizes differ; the joint holonomy representation is a separate observer.
- [S62 palette orbit ranks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session62_agent_theme_bridges_20261025/palettes/RESULT.md): scalar response spans can forget exactly which named coordinates produced the common count.
- [S62 twisted pair lifts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session62_agent_theme_bridges_20261025/holonomy/TWISTED_PAIR_LIFTS.md): preserving every separate cyclic trace is not by itself a marked joint lift.
- [Peer weighted marked-port metric](https://github.com/eliottcassidy2000/each-problem/commit/0d8269e573eb2707841184a652173d3b8b55863e): a small port-visible statistic can suffice for its stated consumer yet lose ambient structure; here even the full cycle index is insufficient to recover physical gap orbit sizes.

No new unrestricted tournament enumerator, Erdős 23 proof, or general automorphism tower conclusion.
