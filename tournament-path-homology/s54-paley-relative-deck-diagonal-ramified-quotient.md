# S54: marked Paley relative deck, parent diagonal and ramified quotient

The [S54 source](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) sought relative acyclicity; the [rational relative-deck theorem](https://github.com/eliottcassidy2000/each-problem/commit/9c729ddbeca66bede43d90b3ed0e27a904d47137) identifies the actual seven-card deck, and the [modular syzygy proof](https://github.com/eliottcassidy2000/each-problem/commit/e916cd1a491453ecad9440ce6bc8657b7e0a4015) identifies Paley7 H4 over F7 as the twisted augmentation lattice I⊗χ². We retain the diagonal parent map in the entire relative kernel. Its quotient is a precise 36-dimensional modular representation; translation coinvariants erase the parent injection entirely although the marked map is primitive integrally.

Use the distinct-vertex path convention. P is Paley7 on residues with steps {1,2,4}, G=C7⋊C3 its affine group, K=C3 stabilizer of vertex 0. Let A=H4(P), H=H3(P−0). Integral signed unit elimination on raw and forbidden boundaries of P and the six-site card certifies saturated images and the free groups:
```json
{
  "base": {
    "A": [
      7,
      21,
      63,
      147,
      273,
      315,
      189
    ],
    "R": [
      0,
      6,
      36,
      111,
      246,
      294,
      189
    ],
    "J": [
      0,
      0,
      21,
      84,
      210,
      273,
      168
    ],
    "beta": [
      1,
      0,
      0,
      0,
      6,
      0,
      0
    ],
    "rem": 0,
    "max": 18
  },
  "card": {
    "A": [
      6,
      15,
      36,
      63,
      78,
      45
    ],
    "R": [
      0,
      5,
      25,
      56,
      75,
      45
    ],
    "J": [
      0,
      0,
      15,
      45,
      69,
      42
    ],
    "beta": [
      1,
      0,
      0,
      1,
      0,
      0
    ],
    "rem": 0,
    "max": 5
  }
}
```
This independently confirms the [integral parent calculation](https://github.com/eliottcassidy2000/each-problem/commit/0e1f4b93ba8619c447fea0a9109b9e88acb31c93) and proves H=Z. For replay use the exact unit-pivot procedure of [S53](https://github.com/eliottcassidy2000/each-problem/commit/e9414128d1f7f6e8bb33353c90c981af2d00a23c), replacing adjacency by Paley7 and respectively removing vertex 0.

For each v, LES yields an exact sequence 0→A→H4(P,P−v)→Z→0. The child line has trivial K action integrally, since K has odd order and Aut(Z)={±1}. Over k=F7 the sequence still splits over K by averaging (3 invertible), and Res_K A=2k[K] by the parent twist theorem (I restricts to two regular K copies; twisting regular summands leaves their type unchanged). Inducing over all seven marked cards gives the equivariant deck R=k[G]^2⊕k[G/K]. The kernel of the sum of the seven named connecting maps is canonically
    W=A⊗k[G/K] ≅ 2k[G],
because the inclusions identify each parent copy naturally; the action on the tensor is diagonal. Over Z the same W=A⊗Z[G/K] is free, and the direct sum of sequences is exact. There is an additional *diagonal* parent map
    A→W,  a↦a⊗ν,   ν=Σ_v e_v.
This is injective integrally with free quotient (Q=A⊗(Z^7/Zν)), and not merely a rank count.

## Exact modular quotient
Let k=F7, P0=k[C7] with affine G-action, χ the multiplier character (a→a in F7^×). Then W is projective over k[G], and the parent modular class is stably Ω⁵k=I⊗χ². The exact sequence 0→A→W→Q→0 gives Q stably Ω⁻¹A=Ω⁴k=χ². Here group algebras of finite groups are self-injective; use the projective covers and syzygy computation in the cited modular proof. Krull–Schmidt implies the actual Q has exactly one nonprojective summand χ², with the other summands projective.

Determine the three projective multiplicities rather than stopping at stable equivalence. The simple modules of G in characteristic7 factor through K (the normal 7-subgroup acts trivially on simples), so the indecomposable projective covers are P_j=P0⊗χ^j for j=0,1,2. Their dimension is 7 and their restriction to K is two regular representations plus the line χ^j. Since A and P0/kν each restrict to two regular K representations, Q=A⊗(P0/kν) restricts to twelve regular K representations (2·2·3 regular copies). Each K-character therefore has multiplicity twelve. Removing the nonprojective χ² leaves (12,12,11); the five seven-dimensional projectives supply ten of each K-line plus one extra for their individual twist. Hence
    Q ≅ χ² ⊕ 2 P0 ⊕ 2(P0⊗χ) ⊕ (P0⊗χ²),
of dimension 1+14+14+7=36. In particular under just the translations it has Jordan block sizes 1,7,7,7,7,7.

## Unmarking erases the parent even before quotienting by boundaries
For translation coinvariants, identify W=A⊗k[C7] with an induced free module via untwisting a⊗g^i↦g^(−i)a⊗g^i. Then the diagonal parent map becomes on coinvariants the norm a↦Σ_i g^(−i)a. On the length-six A block this equals (g−1)^6 a=0 in F7. So the parent map, integrally primitive on the fully marked deck, has **zero map on translation coinvariants** at the ramified prime. The translation invariant line of A still injects on invariants because the original diagonal map is injective. The marked deck and the unmarked deck are therefore fundamentally different, even with torsion-free parent/card homology.

Over Z there is the same vanishing after translation coinvariants: A/(g−1)A has order 7 by the characteristic polynomial Φ7 and is therefore Z/7, while W coinvariants are free (the untwisted induced module is a direct sum of six Z[C7] copies). This is an exact failure of unmarking rather than numerical rank loss. It is only a representation result for the named Paley7 distinct-vertex deck, not an arbitrary higher path-homology reconstruction theorem.
