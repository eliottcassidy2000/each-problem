# Complete affine binary-cube symmetry groups: extra anchor and converse shears

This extends [Lagrange's all-odd norm/H rigidity](https://github.com/eliottcassidy2000/each-problem/commit/b6f79c6e48067afb56b020b8e4a3e8ca9031bf64) and Hadamard's independently described extra-anchor S_(n+1) action to the full affine binary orientation cube, with *no* norm-preservation or Hamming-isometry assumption. It also strengthens Hardy's [earlier Hamming-only theorem](https://github.com/eliottcassidy2000/each-problem/commit/72b2e3408b839e3afa9e45d96b0172d8fa701a91).

Let n≥5, M=binom(n,2), V=F2^M the orientation mask space of labeled tournaments, J the all-ones vector, T the n! transitive masks (the H=1 fiber). We prove:
* The full affine binary stabilizer of T is C2^M ⋊ S_(n+1), order 2^M (n+1)!.
* The full affine binary stabilizer of H is C2^M ⋊ S_n, order 2^M n!.
* Their common normal elementary abelian kernel consists exactly of the **conditional-converse shears** x↦x+(b+ell(x))J, b∈F2, ell∈V* with ell(J)=0. These maps preserve H individually on every board, but need not be Hamming isometries.

For n=5 these two orders are 737,280 and 122,880, rather than the Hamming group S5×C2 of order240 or the much smaller C5 norm-partition intersection. This is a finite-field affine classification, not the real affine group of the linear ordering polytope (the latter has the known S_(n+1)×C2 symmetry, see [Fiorini, Determining the automorphism group of the linear ordering polytope](https://www.sciencedirect.com/science/article/pii/S0166218X00003127)). The additional binary shears are essential here.

## 1. Exact difference overlap factorization

For v∈V let D(v)=|T∩(T+v)|. Regard its support as a simple graph G_v on n named vertices. Let t(G) be the number of ways to orient its edges transitively. Then
 D(v)=t(G_v)t(complement G_v).

Proof: for two total orders differing exactly on the support of v, restrict the first to G and its complement. Both restrictions are transitive orientations: a directed two-step path in one of them must have its closing edge of the same type, because otherwise either the first or the flipped total order would contain a directed triangle. Conversely choose arbitrary transitive orientations on the two graphs. Their union has no directed triangle: among the three edges of any directed triangle two have the same color and form a directed two-step path, whose third edge would be required by transitivity to have that color with the opposite orientation. The same argument applies after flipping the G edges. Thus the union and flipped union are both total orders. This establishes a bijection, including zero counts.

We use the classical canonical modular decomposition theorem for transitive orientations (Gallai), as stated with the exact orientation representation in §2 of [Münch–Rutter–Stumpf, Partial and Simultaneous Transitive Orientations via Modular Decompositions, Algorithmica 86 (2024), pp.1263–1292](https://doi.org/10.1007/s00453-023-01188-y). The same canonical decomposition tree serves the complement, exchanging complete/empty nodes. At an internal node with a children, the product of orientation counts of the two quotients is a! for a complete/empty quotient, or 4 for a prime quotient when both are comparability graphs (otherwise the total count is zero). Every orientation corresponds uniquely to choosing the quotient orientations, giving the product of these node factors. Prime quotients have at least four vertices and the factor4 is strictly smaller than a!.

For a graph other than complete or empty, either its root is prime with all singleton children (overlap ≤4), or its canonical tree has at least two internal nodes. If their child counts are a_i≥2, then Σ(a_i−1)=n−1. The product ≤Π a_i! is at most 2(n−1)!, with equality only for precisely two internal nodes of arities 2 and n−1, neither prime. To see the bound, if there are three or more nodes merge two arities a,b into a+b−1; this preserves the sum and strictly increases the factorial product since (a+b−1)!>a!b! for a,b≥2. For two arities the sum a+b=n+1 is fixed, and the factorial product is maximized at one arity2. The canonical tree has no adjacent nodes of the same complete/empty type. Consequently the exact maximizers D(v)=2(n−1)! among v≠0,J are precisely:
  a single edge e_ij, its complement J+e_ij,
  a full vertex star s_i, its complement J+s_i.
The two excluded shifts 0,J have D=n!. This identifies the maximum overlap directions without enumerating orders.

## 2. Recover the hidden anchor purely from the extremal difference register

The translation stabilizer of T is exactly {0,J}. This follows from the D bound, or by the mixed-triangle argument. An affine T-preserver x↦Lx+b therefore has L(J)=J, and D(Lv)=D(v). It permutes the extremal direction pairs modulo J.

Put Vbar=V/<J>. Label the maximum-overlap direction pairs as the unordered edges of K_(n+1), by taking an extra vertex ∞, assigning ordinary e_ij to edge ij and s_i to edge ∞i. They are all distinct in Vbar. More precisely map F2^{E(K_(n+1))} onto V by these assignments. Its kernel is the ordinary binary cut space: each full vertex star of K_(n+1) maps to zero, these have rank n, which equals the dimensional kernel. Passing to Vbar adds the all-edges vector to that kernel, since the sum of the dummy star edges maps to zero and the sum of the ordinary edges is J. Thus the complete collection of linear dependence supports among the extremal direction pairs is exactly all cuts of K_(n+1) AND their complements.

For N=n+1≥6 the smallest nonzero dependence has size N−1=n, and the only such supports are the N vertex stars. Non-singleton cuts have at least 2(N−2)>N−1 edges; complements of cuts have at least binom(N,2)−floor(N²/4)>N−1 edges. Therefore any permutation induced by L on the maximum-overlap direction pairs must preserve the star collection, hence comes from a unique permutation of the N vertices (each edge is the intersection of two stars). This is a purely binary, marked reconstruction of the hidden extra anchor. In particular quotient symmetry is at most S_(n+1).

## 3. Realize the quotient and identify its kernel

An orientation of K_(n+1) modulo cut flips can be uniquely gauged so the marked anchor ∞ is a source, after which the other n vertices give the original orientation mask. Relabel the n+1 vertices and re-gauge. This is an affine action on V and the induced permutation of the maximum-overlap pairs is the natural S_(n+1) action above. It preserves T: for a total order of n+1 vertices, changing the first anchor amounts to rotating an initial segment to the end, which flips exactly the cut between it and its complement. Thus the quotient is precisely S_(n+1), and this action gives a splitting.

If the affine map is in the quotient kernel, its linear part is identity on Vbar (the extremal pairs span), so Lx=x+ell(x)J. Since L fixes J, ell(J)=0, and every such shear is invertible. If x is transitive then x+ell(x)J is transitive, hence preservation by Lx+b reduces to the pure translation b protecting T. This is equivalent to b being 0 or J. All these choices give actual maps preserving H on the whole cube: each board is either unchanged or conversed. Together these shears and translations form C2^M; the split group is as claimed.

## 4. Why H loses the extra anchor

The affine H-stabilizer lies in the T-stabilizer; it contains the just-identified kernel and the ordinary S_n vertex permutations fixing ∞. In S_(n+1), S_n is a maximal subgroup. Hence the only remaining question is whether a transposition (∞,v) preserves H.

It does not. In directed comparison bits x_ij (x_ji=1+x_ij), swapping the anchor with vertex v gives
 x'_vj=1+x_vj,
 x'_ij=x_ij+x_vi+x_vj for i,j≠v,
where arithmetic is binary. This reverses the v-star and also flips edges across its out/in partition.

Take a directed triangle v→a→b→v, followed by a transitive block C of n−3 vertices dominated by every triangle vertex. The initial H is exactly3. After the anchor switch, the induced quartet on v,a,b,c for any c∈C has the arcs v→b→a→c→v, a→v and c→b. It has five different Hamilton paths: vbac, bacv, acvb, cvba, cbav. Each extends injectively to the whole tournament by successive vertex insertion preserving its order, so the resulting H≥5. Thus the anchor transposition is excluded. Maximality of S_n then proves the full affine H-preserving subgroup, including conditional-converse shears, at all n≥5.

## 5. Exact finite replay and connections

Independent integer Walsh-Hadamard autocorrelation of the total-order indicator in every binary mask at n=4,5,6,7 gives the maximal nontrivial D values 12,48,240,1440, attained respectively at 20,30,42,56 shift masks. For n≥5 these agree exactly with 2·binom(n+1,2) directions. For n=4 the dependency-space minimum has extra complement cuts, so our reconstruction theorem intentionally starts at n=5.

This completes the distinction between the third and fourth symmetry registers: full semilinear norm partition, Hamming physical arc graph, affine transitive H=1 fiber, and affine full-H fiber. The extra S6 at size5 really acts in the binary quotient (as Hadamard observed); actual H removes its sixth anchor. The earlier [full-arc Hamming rigidity](https://github.com/eliottcassidy2000/each-problem/commit/72b2e3408b839e3afa9e45d96b0172d8fa701a91), [fixed-spine stabilizer](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/chanpak_tournament_sl2_20261124/SPINE-STABILIZER.md), [Sun tetrahedron dissection](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/sun_tetrahedron_twin_sandwich_cube_dissection_20261209.md) and [32-square reflection sidecar](https://github.com/eliottcassidy2000/each-problem/commit/81d1fbaf58c68c56de525fd64ce91d79877b8c64) all distinguish local orbit information from a full structural equivalence. This is not a classification of arbitrary nonlinear H-preservers or a Chan–Pak theorem.
