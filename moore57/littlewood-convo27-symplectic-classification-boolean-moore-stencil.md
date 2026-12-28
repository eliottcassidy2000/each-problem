# Corpus 27: classify every finite Boolean Moore-stencil graph by symplectic subspaces

The conversation recalls the [archived cubic classification](https://github.com/eliottcassidy2000/math/blob/main/research/moore-xor-stencil-cubic-classification-fermat-returns_20261215.md): K4, K3,3 and Petersen are the connected cubic graphs satisfying A²x=Ax on even binary tapes. We keep the actual XOR evolution but remove the degree restriction and classify *all* labeled simple graphs satisfying it, including their exact rank census. The geometric Moore classification remains a distinct real graph-degree condition.

Work over F_2 on V=F_2^n with the nondegenerate coordinate dot product, let 1 be the all-ones vector, J=11^T, and E=1^perp the even-weight hyperplane. A simple graph has symmetric zero-diagonal adjacency A. The condition A²x=Ax for all x in E forces each row of A²−A to be a scalar multiple of 1^T (annihilator of E). Symmetry then forces all scalars equal, so
A²=A+cJ, c∈F_2.
The diagonal gives every vertex degree parity c, since (A²)_ii is its degree modulo2. If c=1, n must be even by the handshake lemma.

## Exact projector classification

Case c=0. A is a symmetric idempotent with diagonal zero. Its image W is nondegenerate for the dot product, because idempotence gives V=im A direct sum ker A and symmetry gives ker A=(im A)^perp. Each w=Ax satisfies w·w=x^T A²x=x^T Ax=0, since A is symmetric with zero diagonal in characteristic two. Thus W lies in E and the restricted form is alternating and nondegenerate. Conversely every such W has a unique orthogonal projection P_W over F_2, since W⟂ is a direct complement. P_W is symmetric and idempotent; its diagonal entry is e_i·P_W e_i=(P_W e_i)·(P_W e_i)=0. Hence it is the adjacency of a unique simple graph with the required even-degree stencil. This is a bijection, not just a rank relation.

Case c=1 (n even). Put B=A+I+J, the ordinary graph complement adjacency. Here AJ=JA=J (odd degree), J²=0 (n even), and the commuting cross terms vanish mod2, so
B²=A²+I=A+J+I=B.
It is symmetric with zero diagonal, hence exactly P_W as above. Conversely every such projector B gives A=I+J+B, and B1=0 because W lies in E; the same algebra verifies A²=A+J. Thus solutions are the complementary graphs of the even-degree projector solutions. In this case the graph is automatically connected of diameter at most two: every pair of distinct nonadjacent vertices has odd common-neighbor count by the equation, hence at least one common neighbor. This is a literal Boolean Moore-like condition, not an assertion that all these graphs are degree-optimal Moore graphs.

If dim W=2s (an alternating nondegenerate space has even rank), then for c=0, rank A=2s. For c=1, A kills W, and on W^perp it acts as I+J, an invertible involution since J²=0. Thus rank A=n−2s, and its rank restricted to E is n−1−2s (E contains W, and J vanishes there). This exactly extends the old rank distinctions of K4, K3,3 and Petersen.

## Exact labeled rank enumeration

When n=2m+1 is odd, E itself is nondegenerate alternating of dimension 2m, since 1 is not even and the radical of E is zero. The number N(m,s) of nondegenerate 2s-dimensional subspaces is
N(m,s)=|Sp(2m,2)|/[|Sp(2s,2)||Sp(2(m−s),2)|]
=2^(2s(m−s)) [m choose s]_4.
For completeness, transitivity follows by taking a symplectic basis of W and its orthogonal complement and mapping to another such pair of bases. The symplectic order follows by choosing a nonzero first vector (2^(2m)−1 choices) and a partner with inner product one (2^(2m−1) choices), then a basis of their orthogonal complement recursively, giving 2^(m²)prod_(i=1)^m(2^(2i)−1). The ratio is the Gaussian binomial displayed.

When n=2m+2 is even, E has radical span(1) and E/span(1) is nondegenerate alternating of dimension 2m. A nondegenerate W⊂E of dimension 2s must avoid this radical; its image is a nondegenerate subspace of the quotient. Conversely every such quotient subspace lifts to precisely 2^(2s) distinct sections (linear maps to the one-dimensional radical), each one still nondegenerate. Consequently the exact count of such W is 2^(2s)N(m,s).

Thus for odd n=2m+1 there are exactly N(m,s) graphs of stencil type c=0, rank 2s, and none with c=1. For even n=2m+2 there are 2^(2s)N(m,s) graphs of type c=0 rank 2s, and exactly the same number of type c=1 rank n−2s. These are counts of **labeled** adjacency boards, not of isomorphism classes or fixed valency. In particular the even n6 Boolean stencil has 97 odd-degree graphs and 97 even-degree graphs; most are not the three cubic Moore examples.

## Literal verification

Enumerate all binary simple graphs through n=6 and compute A² by XOR of rows, plus direct binary rank elimination. Keys are (c, rank):
```
[
  [
    1,
    {
      "0,0": 1
    }
  ],
  [
    2,
    {
      "0,0": 1,
      "1,2": 1
    }
  ],
  [
    3,
    {
      "0,0": 1,
      "0,2": 1
    }
  ],
  [
    4,
    {
      "0,0": 1,
      "1,2": 4,
      "0,2": 4,
      "1,4": 1
    }
  ],
  [
    5,
    {
      "0,0": 1,
      "0,2": 20,
      "0,4": 1
    }
  ],
  [
    6,
    {
      "0,0": 1,
      "1,2": 16,
      "0,2": 80,
      "1,4": 80,
      "0,4": 16,
      "1,6": 1
    }
  ]
]
```
Every count agrees with the symplectic formula. These checks use adjacency bits rather than the projector enumeration.

The exact classification identifies why a parity recurrence alone does not force the Moore bound: every nondegenerate alternating subspace of a large even hyperplane supplies a Boolean solution, but requiring cubic degree or a specified actual number of common neighbors is an additional nonlinear incidence restriction. For degree57, the congruence constraint is insufficient for existence or nonexistence of a Moore graph.

Three archive lenses: [cubic XOR classification](https://github.com/eliottcassidy2000/math/blob/main/research/moore-xor-stencil-cubic-classification-fermat-returns_20261215.md), [solid parity lattice chain](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-solid-3-to-5-chirality-and-tournament-towers.md), [ternary Frobenius nilpotent clock](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/hadamard_collatz_27_frobenius_nilpotent_clock_20261212.md). The [reviewed odd-field affine tomography](https://github.com/eliottcassidy2000/proven-conjectures/commit/0b20a32a493350821288e0e322fc93c1b841d2be) has a nondegenerate direct sum because line sizes are odd; the present characteristic-two even hyperplane explicitly carries a one-dimensional radical, and its lift factor is precisely the information that a quotient without the radical discards. No general Moore57, Fermat prime or Collatz proof follows.
