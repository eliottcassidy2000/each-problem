# Transfer 1221 — exact odd-to-even grid-symmetric fiber law

[Kind-Pasteur S20cy](https://github.com/eliottcassidy2000/math/commit/6474337c07aaeb181bc51ef96d2dd4261db9b89f), manifest raw 958/index 957. Adopt the strict terminology in this source: explorer-blue means both fixed-spine tilings invariant under spine-reversal anti-automorphism. SC-SC is a class-level edge type and need not admit such a chart. [Transfer 1213](https://github.com/eliottcassidy2000/each-problem/commit/1b832660ac66231bff33b0bdbed8c664cdd6525f) distinguishes the actual SC graph from its coherent common-involution subgraph. [Transfer 1111](https://github.com/eliottcassidy2000/each-problem/commit/eb444605b8f911878f723c1462329df990902d91) counts the latter's components K_SC by outside contact orbits. We now identify the odd components literally with even SC classes and prove their weighted binomial law.

Fix an anti-involution J on 2m+1 sites, its center c, and m pairs. Delete c, retain all between-pair incidences, and overwrite each mirror arc u--Ju by u->Ju iff u->c. This is a self-converse even tournament E with the same reversing involution (restricted). Record one bit b_i on each pair, indicating whether the original mirror arc agrees with the overwritten one. Call this the defect subset (take b_i=1 for disagreement). Conversely, from E and any subset, add the center with u->c exactly when u->Ju in E, and reverse those mirror arcs designated by the subset. This is an exact bijection of labeled charts, equivariant under the whole centralizer C(J)=C2 wreath S_m: the defect bits are merely permuted, with no sign flips, since both orientations transform together.

Every SC class has a reversing involution; all reversing involutions of one class are conjugate by its ordinary automorphism group (odd-order subgroup, Sylow 2 conjugacy in the extended group, as in transfer 1111). Hence the construction descends to a well-defined surjection from SC classes at 2m+1 onto SC classes at 2m. For fixed even class E with fixed marked involution, put H=C_Aut(E)(J). Its action on the m pair indices is faithful (the kernel would lie in the elementary 2-group of independent pair swaps, but H has odd order). The exact fiber is the subset orbit set 2^[m]/H. Strict explorer-blue edges in the odd fixed chart toggle precisely mirror bits; at the class level their coherent projection is exactly the simple subset-cube quotient on this fiber. In particular:
* Every such fiber is connected, and no coherent edge joins two fibers. Thus K_SC(2m+1)=SC(2m) at every order, explaining 1,2,12,176,8784 in the previous component census (not just a coincidental agreement).
* Its layer cardinality polynomial is |H|^-1 sum_{h in H} prod_{cycles c of h on pairs}(1+z^|c|). Different edge orbits in this cube quotient may project to the same simple edge; its edges respect the defect count layers and it is bipartite.
* This says nothing about the possible additional SC-SC edges that change anti-involution charts.

## Exact path weight law

Write G(E,J) for the number of labeled Hamilton paths fixed by path reversal composed with J. Any such path is determined by a signed permutation of the m pairs specifying its first half; the middle constraint is that the last representative beats its mate. For the odd tournament T the same signed permutation works iff that representative beats the center. The overwrite rule makes these literally identical, regardless of the original mirror arc bits. Thus G(T,J)=G(E,J) for every defect subset. This strengthens the matching-moment observation in [transfer 374](https://github.com/eliottcassidy2000/each-problem/commit/9ce0373951bd883f9494c5fd79e7f0d894957344) to a classwise coupling; the statistic is automatically odd because J composed with reversal acts as an involution on the odd-sized set of all Hamilton paths.

The number g_even(E) of grid-symmetric tilings of class E is G(E,J)/|H|: any Hamilton path identifies its reversing involution uniquely, and automorphisms freely relabel paths, with all anti-involutions conjugate. For an odd child corresponding to a defect subset orbit O, the centralizer of its involution is precisely H_b=stabilizer_H(b). Therefore
g_odd(T)=G(E,J)/|H_b|=g_even(E)*|O|.
Summing over a fixed defect-size layer k gives EXACTLY
sum_{T in fiber, |b|=k} g_odd(T)=binom(m,k)*g_even(E).
Thus under tiling weighting the normalized defect histogram is exactly Bin(m,1/2), independently of which even core is fixed. Under uniform classes it is the Burnside polynomial, generally not binomial. The complete fiber carries 2^m*g_even(E) grid-symmetric tilings; at the tiling (not class) level there are precisely 2^m preimages of every even grid-symmetric spine. This identity does not require any asymptotic random-class approximation.

## Independent exact orbit census

Represent a fixed J by i->2m-1-i. Enumerate all m² independent anti-even orbit bits and quotient by the centralizer signed pair permutations. For each representative compute its stabilizer, enumerate subset orbits under the literal pair permutation action, and count G by extending signed pair permutations along legal arcs, with terminal representative required to beat its mate. In every orbit verify all weighted layers (the total also checked against global GS counts). Results:
[
  {
    "m": 1,
    "C": 1,
    "odd": 2,
    "totalGS": 2,
    "groups": {
      "1:1,1": 1
    }
  },
  {
    "m": 2,
    "C": 2,
    "odd": 8,
    "totalGS": 16,
    "groups": {
      "1:1,2,1": 2
    }
  },
  {
    "m": 3,
    "C": 12,
    "odd": 88,
    "totalGS": 512,
    "groups": {
      "1:1,3,3,1": 10,
      "3:1,1,1,1": 2
    }
  },
  {
    "m": 4,
    "C": 176,
    "odd": 2752,
    "totalGS": 65536,
    "groups": {
      "1:1,4,6,4,1": 168,
      "3:1,2,2,2,1": 8
    }
  }
]
For example, m=4 yields 168 trivial-stabilizer fibers (16 classes each) and eight C3 fibers (8 classes each, layer profile 1,2,2,2,1). The 176 even SC classes thus give exactly 2752 odd SC classes, and 65,536 odd GS tilings. The ratio of GS weights in the nontrivial fibers reads orbit sizes 1 or 3, rather than treating equal-weight class vertices as interchangeable. These are literal orbit computations, not a claim that all larger stabilizers remain cyclic.

## Three archive lenses and peer

* [Shared relabeling two-layer inverse](https://github.com/eliottcassidy2000/math/commit/19dbd744b41c16805ccdb05856da04daeefaeb18): retaining the winner convention turns the sign action into unsigned subset permutations.
* [Complement as time reversal](https://github.com/eliottcassidy2000/math/commit/8b9b12251840a963f8da42b0834874a26bac4b9d): the center deletion only works after matching the terminal anti constraint.
* [Merged-metagraph three growth channels](https://github.com/eliottcassidy2000/math/commit/8ffc4f868e9935cecf1ccc9cb4347137bd6e1881): the odd coherent component is a cube-quotient fiber, not all class-level SC adjacency.
* [Shannon's named bundle fixed-point Poisson law](https://github.com/eliottcassidy2000/each-problem/commit/a42f6cd7cd3dbceb3016bf14236cf7daecf957a1) illustrates how orbit weights can alter a count when quotienting a named carrier. Here the stabilizer cancellation exactly restores the binomial layer mass.

No claim that the unrestricted SC spine is connected, or that the SC class and raw tiling measures agree. No Hamilton extremal or Chan–Pak result.
