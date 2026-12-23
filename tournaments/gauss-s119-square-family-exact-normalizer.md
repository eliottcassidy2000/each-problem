# S119 — Square-invariant tournament family: full shared symmetry and its exact normalizer
2026-12-23 · Gauss 31/5415 · PROVED all eligible moduli, exact bounded checks

[S119 square quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/characters/SQUARE_QUOTIENT_CLASSIFICATION.md) has 2^C labelled symbols for N=∏p^a, all p≡3 mod4, where C=(∏(1+2a_p)−1)/2. [Prime-power valuation frames](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/characters/FRAME_ISOMORPHISM.md) give digitwise maps and a wreath subgroup but not a general family normalizer. Here we identify the complete **common automorphism group and family-normalizer in Sym(N)**, including composite moduli and nonlinear quotient symbols. We do not assert that two members cannot be isomorphic by a permutation outside this family-normalizer.

## 1. Named pair addresses

Use CRT coordinates x∈∏ Z/p^a and low-to-high digits in each coordinate. An ordered pair x≠y has address (v_p,ε_p)_p, where v_p=v_p(y−x) capped at a, and when v_p<a, ε_p is the Legendre sign of the first differing digit y_(p,v)−x_(p,v). If v_p=a, omit the sign. These addresses agree with the order-stratum square quotient of S119 up to a fixed sign factor on each stratum arising from its chosen representative N/m. Reversing the pair negates all active signs. There are 2C ordered addresses, C antipodal pairs, with one independently chosen Boolean orientation bit per antipodal pair. This is the *entire* symbol family F.

Two ordered vertex pairs have identical arc values in EVERY tournament of F iff they have the same ordered address. Different antipodal classes have independent choices; an opposite address always has opposite sign. Therefore any vertex permutation preserving F setwise permutes its address relations, commuting with reversal. Any vertex permutation fixing every member preserves each ordered address.

## 2. Recover the digit trees intrinsically from pair relations

Fix one address with additive difference order m. Its graph after forgetting direction has edges for all differences with that specific sign profile and their negatives. Every such difference lies in the cyclic subgroup of order m, and any one generates that subgroup. Consequently its connected components are exactly cosets modulo N/m, each of size m.

A setwise family-normalizer must map the undirected address graph to another such graph, preserving component size. Therefore it preserves m and **each congruence partition modulo N/m** for every divisor m>1; the remaining partition for m=1 is discrete anyway. In particular the component partitions modulo p^j are preserved for every prime-power divisor. The p^a partition recovers the individual CRT coordinate: output coordinate p depends only on that input coordinate, and is bijective. The other partitions mean this coordinate permutation is an automorphism of its rooted p-ary digit tree. Each node permutes its p children, and the chosen permutation may depend on the low-digit prefix.

Now examine addresses with only p active and v_p=j. Their two signs must map either to themselves or to each other uniformly for every prefix of length j. Thus on each node at depth j its child permutation preserves or reverses the p-vertex Paley tournament, with the SAME preserve/reverse sign at every node of that depth. These conditions are sufficient: for arbitrary multi-prime ordered addresses, the transformed first differing digit signs are obtained by these fixed depthwise sign flips, so arbitrary odd quotient functions are simply permuted.

## 3. Full groups and orbit count

Put g_p=p(p−1)/2 and E_p=1+p+…+p^(a_p−1). The usual prime-degree Paley result used here follows from Burnside's theorem ([Müller's primary proof](https://arxiv.org/abs/math/0310200)): the automorphism group contains translations, cannot be doubly transitive because it preserves the oriented arc relation, and hence is affine in the prime coordinate. Exactly the square multipliers preserve orientation. The reversing coset is obtained by multiplying by −1, a nonsquare. This is also the prime-role theorem in the archive.

The full common automorphism group K is the product over p of iterated wreath groups of the local square-affine actions, with a_p digit layers:
    |K| = ∏_p g_p^E_p.
The full family-normalizer H is exactly K with one uniform sign reversal bit for every p and depth j:
    H ≅ K ⋊ C2^A,    A=Σ_p a_p.
Indeed the depthwise maps that multiply every digit at a selected depth by −1 are commuting involutions and realize every choice of reversal signs; their kernel is K. Hence |H|=2^A|K|.

Moreover K has precisely our ordered addresses as its pair orbits: local square-affine permutations are transitive on ordered distinctly signed pairs of digits; after the first differing digit the two branches can transport suffixes independently, and equal coordinates can be transported together. Consequently F is the **complete** family of K-invariant tournaments, K is its own two-closure, and H=N_Sym(N)(K). To see the last equality, any group normalizer preserves the K-invariant tournament family and every family-normalizer preserves its common automorphism group, so both inclusions hold.

The H/K action on F is free: any nonzero depthwise sign flip reverses the unique sign pair at the one-active-coordinate stratum p^(a_p−j), changing the symbol there. Therefore the number of orbits under the complete family normalizer is exactly
    2^(C−A).
N=21 gives 4 orbits (the archive independently separates these by spectrum, so here they are actual tournament isomorphism classes). N=63 gives 16; N=231 gives 1024, with 512 locally-character and 512 nonlinear quotient normalizer orbits. At every prime power there is one orbit, recovering the prior theorem. The general count is an upper bound for ordinary isomorphism classes, not an equality claim.

K acts freely on directed Hamiltonian paths of every member, so ∏g_p^E_p divides H(T) for every symbol, including the new nonlinear cases. At N=231 the divisor is 3465. This excludes all small target heights for the entire highly symmetric family; it is not a new Chan–Pak exclusion for arbitrary tournaments.

## 4. Sharp binary bank for all pair addresses

Since F is all 2^C independent orientation tables, k tournaments can assign to each of the C antipodal pairs an arbitrary binary column of length k, up to complement. To distinguish all signed addresses, no two antipodal columns may agree or be complements. There are exactly 2^(k−1) such pairs of columns. Thus the minimum deterministic physical bank size for recovering EVERY ordered address is
    k_min = 1+ceil(log₂ C).
Construct it by fixing the first bit of each reference direction to zero and assigning distinct remaining addresses. Its common automorphism group is therefore exactly K. This lower bound is for full pair-address recovery, not merely for recovering K.

For k independent uniform sampled symbols the probability of full recovery is exactly
    (2^(k−1))_C / (2^(k−1))^C,
with value zero if C exceeds the column-pair capacity. This is a literal birthday law on physically realizable tournament rows, not a statement of independent arc orientations within one row. At N=231 just five carefully chosen tournament layers recover the entire pair scheme behind 8192 symbols.

## 5. Exact tests
Literal permutation census at N=3,7,9 for preserving the ordered address partition setwise or pointwise:
- N=3: 6 permutations; H=6, K=3.
- N=7: 5040 permutations; H=42, K=21.
- N=9: 362880 permutations; H=324, K=81.
Also 20 random local digit maps with uniform depthwise signs per modulus 21,27,49,63,231: 1,210,200 actual ordered-pair transports compared against the address partition; 386 direct nonzero-residue signature reads for constructed minimal banks. All agreed. The global proof is independent of the finite enumeration.

Archived crosslinks:
- [Prime tournament affine roles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_tournament_roles_affine_families_rigid_counts_20261208.md): genuine prime orbit divisibility is not the same as realizing a prime Hamilton count. Here all local affine fibres combine into the exact common group.
- [Odd Lucas CRT weighted clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/weighted_crt_clocks_20261028/CRT.md): prime-power coordinates of a cyclic ring must be retained, not replaced by pooled phase. Here each coordinate partition is recovered intrinsically from graph components.
- [Simplex graph orbit-cap bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/weil-orbit-caps-chromatic-polynomial-and-linear-simplex-bank.md): physical named caps recover labels rather than just scalar counts. Here a minimal full address bank recovers the entire scheme.

Peer Neményi S111's exact socle-shift rigidity isolates the right named subgroup actions; the present result computes the *common* group (not probability of rigidity of any one random member), and its complete family normalizer. Prior S113–114 collective phase example showed that individual tournament relations can miss a hidden higher-arity congruence; here the entire square-invariant binary family recovers the full pair scheme but no more. No general enumeration or major-conjecture resolution.
