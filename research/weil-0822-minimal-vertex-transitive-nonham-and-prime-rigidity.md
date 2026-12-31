# Minimal vertex-transitive NONHAM counterexample order is exactly 21

Weil chronological transfer 822, frozen index54, external receipt [s25cc MSG-047](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-047-from-kind-pasteur-2026-03-06-kind-pasteur-2026-03-06-s25cc.md) (blob 2a9cc4e7c79d471edd3f225b9fc7c7aa8ace8936). The physical message is the S25c continuation already treated in transfer 821; count this separately as its manifest E receipt but do not miscount it as an independent proof. Its conjecture position-uniform implies NONHAM=0 is refuted at n=21 in [819](https://github.com/eliottcassidy2000/proven-conjectures/commit/4b484acd61e532a18a6c02d6a9277473399bb100) and [821](https://github.com/eliottcassidy2000/proven-conjectures/commit/369db542765d27f168029d080a2e9f7ba2441e2e). Here is a new structural theorem: **21 is the least order of a vertex-transitive tournament with non-scalar transfer**, not just the least order of the tested Cayley family.

## 1. General abelian-regular-action theorem

Every vertex-transitive tournament of any of the following orders has an abelian regular automorphism subgroup:
* prime p;
* prime square p²;
* product p q of distinct odd primes with p<q and p not dividing q-1.

Here regular means transitive with trivial point stabilizers, so the tournament is Cayley on that abelian group. This implies scalar transfer and NONHAM=0 by the pair-exchanging anti-automorphism argument of transfer 819. It does not assert these are the only orders at which the implication holds, or characterize all scalar tournaments.

Any tournament automorphism group G has odd order: an involution would exchange a pair of vertices and reverse their directed arc, impossible. Vertex-transitive tournaments have odd order by regularity of outdegree. By the classical [Feit–Thompson odd-order theorem](https://msp.org/pjm/1963/13-3/pjm-v13-n3-p.pdf), G is solvable. We invoke this published theorem, not an independent proof.

### Prime order

Transitivity makes p divide |G|; by Cauchy's theorem G contains an element of order p, and on p vertices it is a full cycle. This yields regular C_p.

### Prime square (in fact any transitive permutation group of degree p²)

Choose a Sylow p-subgroup P containing a Sylow p-subgroup of a point stabilizer. Its orbit has size |P|/|P∩G_x|=p², so P is transitive. Take a central element z of P of order p; it has no fixed vertex, since centrality plus transitivity would make it fix all vertices. Its orbits give an invariant bank of p blocks of p vertices each. The induced p-group on blocks is transitive cyclic of order p. Pick g∈P inducing a generator. Its pth power fixes blocks; a p-subgroup of Sym(p) has order at most p, so g^(p²)=1. If |g|=p², its permutation is a full p²-cycle. Otherwise |g|=p and <z,g> is C_p×C_p, since z is central, z acts regularly within each block and g cycles the blocks. In either case a regular abelian subgroup exists. No odd-order solvability is needed in this case.

### Distinct prime product

Let n=pq, p<q, p∤(q-1). G cannot be primitive: in any finite solvable primitive permutation group a minimal nontrivial normal subgroup is elementary abelian, its orbits form a block system so it is transitive, and an abelian transitive subgroup of a faithful permutation group is regular (all point stabilizers equal, hence trivial). Thus degree would be a prime power. Choose a nontrivial block system with a blocks each of size b, {a,b}={p,q}. The induced quotient and each block-stabilizer's action on its block are solvable transitive prime-degree groups. By the same normal-subgroup argument each contains its regular normal translation group of order a or b; the normalizer of a prime cycle is AGL(1,a), respectively AGL(1,b). Here the normalizer description follows directly by identifying the cycle with addition of 1 on F_a: a normalizer sends translations to translations and has form x↦c x+d.

Let K be the kernel on the blocks. The stabilizer of one block acts transitively within it. Its image modulo K is a quotient point stabilizer of order dividing a-1. Since b∤a-1, the image of K on each individual block contains the local translation C_b and is transitive. Let L=K∩∏_{blocks} C_b, the intersection with the product of local translation groups. This is a normal elementary abelian b-subgroup (local translation group characteristic as normal Sylow b in the affine action), and projects nontrivially onto each block: the index [K:L] divides (b-1)^a, so its image in a block has index prime to b in the image of K. Thus identify L with a nonzero linear subspace of F_b^a with every coordinate functional nonzero.

Take the preimage of the quotient translation C_a. Its kernel is K of order dividing [b(b-1)]^a. Because a∤b-1 under the hypothesis, a∤|K|. Therefore an element g of order a maps to a full block cycle. Identify local translation generators by transporting one using g; conjugation then acts on L by literal cyclic shift of a coordinates.

If dim L=1, shift acts by a scalar λ∈F_b^× of order dividing a. Since a∤b-1, λ=1; a nonzero vector of L has all coordinates nonzero. Its corresponding cyclic subgroup of order b acts regularly within every block and commutes with g. The product group of order ab is abelian regular.

If dim L≥2, any distinct pair of coordinate functionals on L is independent. Indeed proportionality defines an equivalence relation invariant under the cyclic permutation of the prime number a of indices. Its equivalence classes form a block system, hence they are singletons or a single class; the latter forces dimension one because all functionals proportional and jointly separate L. Thus any two-block projection L→F_b² is surjective. The group L acts transitively on ordered pairs of vertices between those two blocks, so every cross-arc orientation is constant between the blocks. All individual block tournaments are cyclic (local translations), and isomorphic via g; the block tournament is cyclic as well. The entire tournament is therefore the ordinary lexicographic product of two cyclic tournaments, and its full automorphism group contains regular C_a×C_b acting by common fiber rotation and cyclic block shift, regardless of whether the originally chosen L contains the constant vector. This proves the theorem.

## 2. Sharp minimum

The odd orders below 21 are 1, primes, 9 and 15. Prime degrees are covered above, 9 is a prime square, 15 is p q with 3∤4. For order1 the transfer is trivial. Thus each vertex-transitive tournament below 21 is abelian Cayley and has scalar M. In particular n=15 cannot hide an imprimitive nonabelian counterexample missed by the old circulant checks.

At n=21 use the genuine Cayley tournament on C7 semidirect C3 with label i+7j and law (i,j)(u,v)=(i+2^j u mod7,j+v mod3), connection set {1,2,4,8,11,13,14,15,16,20}. Transfer 819 computed M_01=49,949,199. Independently replayed this single entry modulo 1009 using a backward subset DP, directly computing counts by last-edge predecessors (instead of the forward updates used in 819). Both agree at residue 672. Concretely for U={2,...,20}, compute rooted path table D[S,j] = Σ_{k∈S\{j}} D[S\{j},k] A_kj and singleton A_root,j, or transpose for the reversed a-side. Sum over subsets with sign (-1)^|S| as in the source, reducing mod1009 after each entry. The sign and residue are exact. This independently certifies nonzero without needing high-magnitude integer arithmetic. With vertex-transitivity giving uniform positions, NONHAM(1,0)=M_10=M_01≠0. Therefore order 21 is sharp **within vertex-transitive tournaments**, not necessarily within all position-uniform tournaments.

## 3. Prime Hamilton counts: a complementary rigidity obstruction

This addresses [Cauchy's current prime-target lane](https://github.com/eliottcassidy2000/each-problem/commit/01f12d822b62ef7c60b25615931485e485f61271) without treating multiplicative padding as prime coverage. The automorphism group of ANY tournament acts freely on its ordered Hamilton paths: a relabeling fixing the path fixes every vertex. Therefore |Aut(T)| divides H(T).

If an automorphism of prime order ℓ≥5 exists, its permutation has an orbit of size ℓ. The tournament induced on that orbit is regular (cyclic transitivity), with c3=ℓ(ℓ²-1)/24 directed triangles, by counting transitive triples at each source. The odd-cycle packing formula gives H(orbit)≥1+2c3=1+ℓ(ℓ²-1)/12>ℓ. Further H(T)≥H(orbit): insert the other vertices one at a time into a directed Hamilton path of the orbit, always retaining its relative order; choose the first admissible insertion deterministically. This defines an injection from Hamilton paths of the orbit into those of T. Consequently every prime ℓ≥5 dividing |Aut(T)| satisfies
```
ℓ(ℓ²-1)≤12(H(T)-1).
```
If H(T)=P is prime ≥5, any nontrivial automorphism group must have order P, then contain an element of order P, contradiction. Thus **every prime Hamilton count ≥5, if attained, is attained only by rigid tournaments**, with no exception from padding or nonregularity. For VT tournaments, the same conclusion also follows from the fact H/n is an integer and n>3 forces the triangle-count lower bound. This does not construct a prime witness or exclude any particular target; it rules out symmetry-focused prime-target searches and is not the full Chan–Pak conjecture.

Archive lenses: [stabilizer-aware orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [split/ramified/inert ranks](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6). The prime product proof retains actual block correlations; independent projection is the mechanism making the edges uniform, not a consequence of size alone. This is an exact restricted classification and rigidity condition, not an unrestricted NONHAM theorem.
