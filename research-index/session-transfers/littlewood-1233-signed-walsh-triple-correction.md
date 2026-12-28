# Transfer 1233 — the signed Boolean action is not the unsigned three-irrep picture

Source: [Kind-Pasteur March 23 S20dk](https://github.com/eliottcassidy2000/math/blob/b21ac137bd04695574f6c3253e88a603f8789e62/agents/broadcast/archive/MSG-535-from-kind-pasteur-2026-03-23-kind-pasteur-s20dk-the-triple.md). The message identifies the three metagraph layers with three irreducible representations of the permutation action on unordered pairs. That identification is not correct. Retain the actual oriented sign and one obtains a precise representation-theoretic refinement at all Walsh degrees.

## Degree one and degree two

Write U=R^n with its coordinate permutation action and V=1^⊥. The signed oriented arc function S_ij=-S_ji has the degree-one representation Λ²U = V⊕Λ²V, the two irreducibles (n−1,1) and (n−2,1,1) for n≥3. In contrast, the *unsigned* two-site permutation module decomposes as (n)⊕(n−1,1)⊕(n−2,2) for n≥4. Converse acts by −1 on the signed degree-one space. Hence there is no trivial degree-one Walsh mode; the scalar graph categories cannot be these three irreps. After passing to the isomorphism-class graph, relabeling acts trivially on its vertices; the spine/ribs/sea subsets are not nontrivial S_n representations.

The genuine squarefree degree-two monomials split into two orbit families:
- a wedge of two incident edges, written S_ij S_ik with the center i fixed and leaves unordered. Its stabilizer acts without sign, giving Ind_(S_(n−3)×S₂×S₁)^(S_n) 1;
- two disjoint edges. Their signed product transforms under the stabilizer (S₂ wr S₂)×S_(n−4) by the sign on within-pair swaps and +1 on a whole-pair swap. On the three pairings of four points this is the ordinary permutation module twisted by sign, hence S^(1⁴)⊕S^(2,2). Induce with the trivial outside factor.

In symmetric-function notation the degree-two Frobenius character is therefore
h_(n−3) h₂ h₁ + h_(n−4)(s_(1⁴)+s_(2,2)).
The dimensions are 3 binom(n,3) and 3 binom(n,4), summing to binom(M,2), M=binom(n,2). By the Pieri rule its stable decomposition (n≥6) consists of the wedge shapes (n), twice (n−1,1), twice (n−2,2), (n−2,1,1), (n−3,3), (n−3,2,1), plus the disjoint shapes (n−3,1,1,1), (n−4,1,1,1,1), (n−2,2), (n−3,2,1), (n−4,2,2). At n=6 the last is (2,2,2), etc. There is exactly one invariant degree-two direction, the signed wedge sum, whereas the quotient metagraph has many vertices.

## Exact all-grade signed cycle index

Let W_k be the linear span of Walsh monomials on k distinct unordered edges, each edge oriented using fixed label order. For a relabeling g, an unordered edge orbit O has length l_O and sign ε_O, the sign obtained by transporting an orientation all the way around O. A monomial fixed as an edge set must contain the entire orbit or none of it. Therefore its trace-generating function is
χ_g(t)=Σ_k tr(g|W_k)t^k = Π_O (1+ε_O t^{l_O}).
All orbits have sign + except antipodal pairs in an even vertex cycle. More explicitly for vertex cycle lengths c_i, the factors are
Π_i (1+t^{c_i})^{floor((c_i−1)/2)}
·Π_{i:c_i even}(1−t^{c_i/2})
·Π_{i<j}(1+t^{lcm(c_i,c_j)})^{gcd(c_i,c_j)}.
If z_λ=Π c^{m_c}m_c! is the centralizer size,
F_n(t)=Σ_λ χ_λ(t)/z_λ
has nonnegative integer coefficients dim W_k^{S_n}. At t=1 it gives the ordinary class count (even cycles vanish). At t=−1 it gives the self-converse count (only lengths 2 mod4 plus at most one fixed survive). Thus the signed action unifies the two actual Burnside formulas without identifying their three arbitrary graph layers with irreducibles. The even and odd total invariant dimensions are (V_n+S_n)/2 and (V_n−S_n)/2; converse acts by (−1)^k at degree k.

## Exact stabilization radius and connected graph species

A named support graph G with k edges yields a transitive monomial orbit. The action of its graph automorphism group on its monomial is a sign character (parity of the edge orientation reversals), independent of the chosen orientation of its individual edges: changing reference signs cancels when multiplying over the permuted edge set. The orbit contributes exactly one invariant direction iff this character is trivial on every automorphism of G, otherwise zero. Call such a graph admissible. Isolated vertices do not change its sign. A graph is admissible iff each connected component is: an automorphism can act on a single component, and permuting identical components gives positive sign by choosing consistent orientation conventions. Consequently the stable invariant-degree generating function is an Euler product Π_{e≥2}(1−t^e)^{-c_e}, with c_e the number of connected admissible graph classes of e edges. Single-edge components are forbidden since exchanging their endpoints changes sign.

This gives a *sharp* stabilization size. A nontrivial admissible component has at least two edges and, when connected, at most e+1 vertices. With k total edges, there are at most floor(k/2) nontrivial components, hence at most floor(3k/2) nonisolated sites. Thus dim W_k^{S_n} stabilizes for n≥floor(3k/2), for each k≥2. This radius is exact: at its final rung, if k even the only maximally supported admissible graph is a disjoint union of k/2 two-edge stars; if k odd≥3 it is one three-edge star and (k−3)/2 two-edge stars. To reach the size bound all components must be trees, and use the maximal number of components. The only other three-edge tree is the four-vertex path, whose reversal flips an odd number of edges and is inadmissible. Stars are admissible by orienting all edges away from the center and permuting leaves. Therefore exactly one new invariant support class appears at the final rung, for every k≥2. No graph-automorphism search over 2^{binom(n,2)} boards is needed for the radius proof.

Exact cycle-partition computation through n=20 and k≤10:
[
  {
    "n": 4,
    "grades": [
      "1",
      "0",
      "1",
      "1",
      "1",
      "0",
      "0"
    ]
  },
  {
    "n": 5,
    "grades": [
      "1",
      "0",
      "1",
      "1",
      "4",
      "1",
      "3",
      "0",
      "1",
      "0",
      "0"
    ]
  },
  {
    "n": 6,
    "grades": [
      "1",
      "0",
      "1",
      "1",
      "5",
      "5",
      "10",
      "8",
      "12",
      "6",
      "4"
    ]
  },
  {
    "n": 7,
    "grades": [
      "1",
      "0",
      "1",
      "1",
      "5",
      "6",
      "22",
      "23",
      "55",
      "56",
      "85"
    ]
  },
  {
    "n": 8,
    "grades": [
      "1",
      "0",
      "1",
      "1",
      "5",
      "6",
      "26",
      "44",
      "115",
      "197",
      "390"
    ]
  },
  {
    "n": 10,
    "grades": [
      "1",
      "0",
      "1",
      "1",
      "5",
      "6",
      "27",
      "52",
      "195",
      "486",
      "1491"
    ]
  },
  {
    "n": 12,
    "grades": [
      "1",
      "0",
      "1",
      "1",
      "5",
      "6",
      "27",
      "52",
      "200",
      "538",
      "1958"
    ]
  },
  {
    "n": 14,
    "grades": [
      "1",
      "0",
      "1",
      "1",
      "5",
      "6",
      "27",
      "52",
      "200",
      "539",
      "1987"
    ]
  },
  {
    "n": 16,
    "grades": [
      "1",
      "0",
      "1",
      "1",
      "5",
      "6",
      "27",
      "52",
      "200",
      "539",
      "1988"
    ]
  },
  {
    "n": 18,
    "grades": [
      "1",
      "0",
      "1",
      "1",
      "5",
      "6",
      "27",
      "52",
      "200",
      "539",
      "1988"
    ]
  },
  {
    "n": 20,
    "grades": [
      "1",
      "0",
      "1",
      "1",
      "5",
      "6",
      "27",
      "52",
      "200",
      "539",
      "1988"
    ]
  }
]
In the stabilized range k=0..10 the coefficients are 1,0,1,1,5,6,27,52,200,539,1988. The connected counts by inverse Euler transform at k=1..10 are 0,1,1,4,5,21,42,158,445,1643. These are newly evaluated invariant-support statistics; no claim of absence from OEIS.

Scope: an actual representation decomposition, exact graded cycle index, and sharp stabilization radius for the Walsh invariant *dimension*. It is not a proof that the metagraph's homology, Hamilton extremizers, or any of the user's grand conjectures reduces to three irreducible representations. Compare [twisted Burnside](https://github.com/eliottcassidy2000/each-problem/commit/6715a4ca17cb914d9d6a15c88f9bcbff160033b7), [two-flip witness moment](https://github.com/eliottcassidy2000/each-problem/commit/3aefbeba99988b43a4ed052b8021311e534fddb5), and [ordinary versus labeled arc symmetry](https://github.com/eliottcassidy2000/each-problem/commit/48d103b0b7f7fecf5ecc1a62b634e2f884095b39).
