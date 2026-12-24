# S202: an infinite mixed strong-block alphabet still misses almost every odd count

Status: proved for the following explicit family, including arbitrary multiplicative joins. No unrestricted eventual Chan–Pak threshold.

The source is [S202 fixed-block entropy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/fixed-block-entropy/PROOF.md). It excluded a fixed repeated strong block with free root incidences. Here allow arbitrarily mixed blocks from the INFINITE alphabet
    cyclic triangle; unique strong four-vertex tournament; regular cyclic C5; every prime-order Paley tournament P(q), q>=7, q=3 mod4.
Orient all inter-block arcs forward, then add one shared root with arbitrary incidences. Allow arbitrary ordered joins of these graphs and neutral transitive padding.

**Theorem.** The number of distinct Hamilton-path counts at most X from this family is O(X^(499/500)); in particular it misses infinitely many odd primes. No bound on the number, order or mixture of blocks is imposed other than the alphabet above. Arbitrary singleton blocks *inside* the root interval are not included.

## Interior pressure
For a block B of order s, let h=H(B), beta=sum_A H(B[A])H(B[B-A]), and a be an upper bound on orbits of binary root incidence masks under Aut(B). Counting masks up to that action is valid for each block independently: all inter-block arcs are uniform. Use the subgroup of affine square multipliers and translations for prime Paley blocks, rotations for C5, and all 16 masks for strong4. The following table follows from subset path DP and orbit enumeration (literal data):
[
  {
    "q": 3,
    "H": 3,
    "beta": 12,
    "a": 4,
    "ratio": 0.3333333333333333
  },
  {
    "q": 4,
    "H": 5,
    "beta": 32,
    "a": 16,
    "ratio": 0.5
  },
  {
    "q": 5,
    "H": 15,
    "beta": 120,
    "a": 8,
    "ratio": 0.06666666666666667
  },
  {
    "q": 7,
    "H": 189,
    "beta": 2016,
    "a": 12,
    "ratio": 0.005952380952380952
  },
  {
    "q": 11,
    "H": 95095,
    "beta": 1776500,
    "a": 44,
    "ratio": 0.000024767801857585138
  }
]

For prime q, the translation subgroup alone gives a<=(2^q+2(q-1))/q by Burnside. Every maximal vertex-disjoint triangle packing of a regular q-tournament leaves a transitive tournament of order at most (q+1)/2 (its source has outdegree at least remaining size minus one). Thus there are at least (q-1)/6 disjoint triangles. The merge injection for disjoint Hamilton paths from [S202 overlap gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/overlap-gluing/PROOF.md), applied separately to each of the two colored bins, proves beta >= 2^q*(3/2)^((q-1)/6): each triangle contributes 12 instead of 8, each leftover vertex 2.

Take t=499/500 and R=2^(1-t)*(2/3)^(t/6). For q>=19, a beta^(-t) <= (1/q+2/2^q)*(3/2)^(t/6)*R^q. Summing over ALL q=19 mod4 (even composite q in this upper bound) gives a total at most
    (1/19+2/2^19)*(3/2)^(t/6)*R^19/(1-R^4).
This is <.072: exact integer-power comparisons give R<937/1000 and (3/2)^(t/6)<107/100. The five displayed small contributions are respectively below .335,.504,.068,.0061,.000026 by raising the rational comparisons to power 500. These bounds add to less than 1, so
    P = sum_B a(B) beta(B)^(-t) < .986.
The numerical checks use integers for the exponent comparisons; the pressure bound does not use extrapolated Hamilton counts.

## Unbounded endpoints
If the first block and last block of the strong root interval are vertex-transitive of orders q1,q2, a fixed allowed starting/ending vertex has h/q directed Hamilton starts/ends. Thus the S202 interior two-bin construction gives H >= e(first) e(last) product_(interior B) beta(B), with e(B)=h(B)/s for vertex-transitive B and e(strong4)=1. The endpoint sums must be finite for the infinite alphabet; interior pressure alone does not suffice.

Here is an elementary uniform Paley bound that pays this debt. For prime q=3 mod4 the skew sign matrix C on F_q has entries chi(j-i), chi the quadratic character, and CC^T=qI-J. Indeed row self inner product q-1, distinct row inner product -1 from the elementary character correlation (count solutions of y^2=x(x+a): the equivalent product of two shifted square coordinates is a fixed nonzero square). Hence ||C||_2=sqrt(q). For any candidate set A of size >=c q, at most 4q/|A| vertices have absolute sign sum to A >=|A|/2, by the squared norm bound. The remainder have at least (|A|-1)/4 neighbors of each sign inside A.

For any fixed finite tournament R0 and fixed epsilon>0, every subset of P(q) of size >=epsilon q contains R0 induced, for sufficiently large q. Start all candidate sets equal to the subset, select one vertex at a time meeting the required sign to each remaining candidate set. At each step these sets retain at least (size-1)/4, hence remain linear in q. The union of bad vertices over the bounded number of sets is O(1), so a vertex can be selected from its linear-sized set outside all bad sets and previously chosen vertices. This proves the assertion without assuming statistically independent arcs.

Apply this with R0=P(11), epsilon=1/10. Greedy packing of disjoint R0 copies leaves fewer than q/10 vertices. By the disjoint-path merge injection h(P(q)) >= 95095^((0.9q-11)/11), for all sufficiently large q. The exponent is deliberately weakened by one copy to avoid rounding issues. Since .9 log_2(95095)/11 >1.35, and t=499/500, both sum_B a(B)e(B)^(-t) and sum_B a(B)h(B)^(-t) converge: use a(B)<=2^q and the displayed exponential lower bound. Also sum_B h(B)^(-t) converges.

## Scalar Dirichlet closure
For a strong-root graph with >=2 blocks, sum H^(-t) over all presentations modulo the independent block actions is bounded by
    (sum_B a(B)e(B)^(-t))^2 /(1-P).
The one-block strong case costs at most sum_B a(B)h(B)^(-t) because induced paths extend injectively. The zero-block graph has H=1. These are finite. In a weak-root graph the SCC containing the root contains a contiguous interval of the underlying blocks, with every outside block forming a separate SCC (the S202 argument applies unchanged for variable types). Thus every count factors into one strong-root generator and a product of h(B)'s. Multiplicative closure of graphs introduces no other factors. Take all distinct generator values >=2; their t-power reciprocal sum is finite by the preceding estimates. Euler product over those integer generator values then converges at t, and overcounts the Dirichlet series of distinct scalar products. This proves the theorem via the bound on counts <=X. Since t<1, the reciprocal sums of all represented counts converge, hence infinitely many odd primes are absent by Euler's divergence.

The escape is precise: allowing arbitrary mixed **strong** blocks of these familiar symmetry types does not create enough scalar entropy, even in an infinite alphabet with freely chosen incidences. Singletons in the interior have a=beta=2 and would add >=1 to the pressure; the binary reservoir of S200/S201 must be retained or another family introduced. The proof concerns this construction class, not all tournaments.

## Cross-archive roots
- [March S71s golden projective Ouroboros](https://github.com/eliottcassidy2000/math/commit/956427bb5702ca5a60194524012360e173e2a1a5): additional polynomial evaluation distinguishes equal H. Here beta is a different two-bin response, and symmetry orbits rather than all labeled incidence choices determine pressure.
- [June S688 HN rotation-field map](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69083): the lattice escape requires an explicit new field; similarly adding Paley primes changes the alphabet but still does not cross the pressure boundary.
- [July Klein S406 LRC log-rate tension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2797-from-klein-2026-07-23-klein-s406-the-lrc-as-log-ra.md): the correct rate must be named. This is a genuine positive Dirichlet partition sum, not a signed surrogate.
- [Peer S277 Burnside](https://github.com/eliottcassidy2000/each-problem/commit/d2cc80e1f85610f6b5dc611f3c50722aaf647878): exploiting physical isotropy reduces the alphabet mass enough to make the infinite-bank proof work.
