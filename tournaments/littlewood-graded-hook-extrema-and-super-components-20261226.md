# Hook representations in the full tournament cube: sharp first/last grades and a super-component product

Transfer 850, chronological index 586, raw ordinal 587. [S90dt](https://github.com/eliottcassidy2000/math/commit/744dc7c1e7a07f570438d459ccf95008bb400604) sought a correspondence between partitions of n and eigenvalues of the class flip chain. Its character code is unfinished, and the reported class totals 4,11,34 are undirected graph counts, because even-cycle permutations cannot fix a tournament. The coincidence of seven partitions and seven quotient eigenvalues at n5 has no such bijection. The full action and the class quotient are distinct representations.

## 1. Correct joint representation

Put M=binom(n,2). The labeled orientation cube has M binary coordinates. Its full signed coordinate symmetry is the hyperoctahedral group B_M=(C₂)^M ⋊ S_M, not B_n. Vertex relabeling uses only a signed affine subgroup on unordered arc positions. With all independent arc flips adjoined, the natural subgroup is (C₂)^M ⋊ S_n (n≥3 so the edge-coordinate permutation action is faithful). This subgroup preserves the graph structure of supports; arbitrary coordinate permutations in B_M do not.

The labeled function module decomposes by Walsh degree H_j (0≤j≤M), of dimension binom(M,j). Each H_j is irreducible for B_M on this particular permutation module: translations act diagonally with distinct one-dimensional character lines indexed by supports, and S_M acts transitively on j-subsets. For the vertex-induced group the same argument shows each support-graph isomorphism orbit spans an irreducible module under translations and relabeling together, because its translation-line characters are distinct and it is one orbit. These are the irreps appearing in the cube module, not a count of every abstract group irrep.

Restricting to the actual vertex S_n subgroup, each graph orbit gives the signed induced module Ind_(Aut G)^(S_n) ε_G, where ε_G is its edge reversal character (orientation convention independent on the stabilizer). The one-arc flip operator commutes with S_n, acting as 1−2j/M on H_j, but is not a central element of the *vertex* group algebra. It may act differently on the multiplicity space of one Specht module. On the class quotient we keep precisely the trivial S_n multiplicity in every grade; every other Specht module is discarded, not one assigned to each eigenvalue. The normalized character of a vertex transposition is for a different random walk; in particular the standard character at a transposition is n−3, not n−2.

For vertex cycle type λ, the graded trace on H_j has generating polynomial P_λ(z)=∏(1+s z^L) over signed edge cycles. For any usual irreducible character χ_ν of S_n, the multiplicity in grade j is
    μ_(ν,j) = [z^j] Σ_(λ⊢n) χ_ν(λ) P_λ(z)/z_λ.
This is the character inner product, with no division by dim ν. At z=1 it agrees with the actual tournament fixed-point character (zero for any even vertex cycle). It is not an exterior determinant of the edge-coordinate action: permutations of selected edge positions do not insert an exterior reordering sign.

## 2. New exact lower and upper hook grades

Write W_n for the standard (sum-zero) vertex representation. The hook Specht module of shape (n−r,1^r) is ∧^r W_n, 0≤r≤n−1. For every n≥2:

    first grade j_min = ceil(r/2), multiplicity exactly one;
    last grade j_max = M−ceil((n−1−r)/2), multiplicity exactly one.

Proof. For a j-edge support graph let s be its number of nonisolated vertices, so s≤2j. If there is at least one isolate, restrict W_n to Aut(G_active)×S_(n−s). It decomposes as the active permutation space V_s plus the standard space W_(n−s). The latter has no invariant positive exterior power (its exterior powers are the nontrivial hooks of that symmetric group; for one isolate the standard space is zero). Thus the relevant multiplicity of ε_G in ∧^r W_n is the multiplicity in ∧^r V_s, which vanishes for r>s. If there are no isolates then r≤n−1<2j+1 automatically. Hence r≤2j for any occurrence.

If r=2j, only the j disjoint edges can use s=2j vertices. There is at least one isolate, and the top exterior line of V_s transforms by the vertex-sign character. For a matching this equals its edge reversal character: flipping an edge is odd and reverses its orientation, and exchanging two edge blocks is even and has no net reversal. Thus the multiplicity is one.

If r=2j−1 at the candidate smallest grade, a support with s=r must be one wedge plus j−2 disjoint edges (each nontrivial connected graph with v vertices needs ≥v−1 edges and the total excess 2j−s is exactly1). Swapping the two wedge leaves is vertex-odd but edge-sign-positive, so the top exterior line of its active permutation space fails the stabilizer test. There are no other possibilities except the full matching with s=2j. If this matching has an isolate, ∧^(s−1) V_s ≅ det(V_s)⊗V_s*, and Hom of its edge sign has dimension equal to the invariants of V_s under the matching automorphism group. That group is transitive on the s sites, giving one. If the full matching uses every vertex, ∧^(n−1) W_n is the sign line, again one. The r=0 case is the constant grade0, and j=1 cases fit the same argument.

Multiplying by the full spin product sends H_j to H_(M−j) and twists by vertex sign. Also ∧^r W_n⊗sign ≅ ∧^(n−1−r) W_n. This gives the upper endpoint and its multiplicity from the lower, including the previously known Pfaffian bottom in the trivial representation. These two endpoints are a structural relation between degree and Young hook, rather than a numerical matching of partitions to scalar eigenvalues.

## 3. Stable hook multiplicities as a signed super-component product

Retain all connected nontrivial simple graphs C (including K2). Let v(C), e(C) be their vertex/edge sizes and set
    d_(C,r)=dim Hom_(Aut C)(ε_C, ∧^r C^{v(C)}).
It is a finite local **character** register, not just the number of good orientations. Define the formal series
    G(x,z,t)= ∏_C ∏_(r even) (1−x^{v(C)} z^{e(C)} t^r)^(-d_(C,r))
                      ∏_(r odd)  (1+x^{v(C)} z^{e(C)} t^r)^{d_(C,r)}.
Here x counts nonisolated sites, z counts arc-support edges, t counts exterior degree. Each coefficient at bounded edge count is finite.

Proof. A graph's automorphism group is the product over connected types of wreath products Aut(C) wr S_m. Choose the same internal orientation on identical copies. Exchanging components then contributes no net edge reversal factor. First impose the local Aut(C)^m character conditions: the graded surviving space is the tensor power of the local exterior-isotypic register. The permutation group S_m acts by graded swaps with sign (−1)^(r_i r_j) on exterior degrees. Its invariants in characteristic zero are super-symmetric powers: even generators have unrestricted multiplicity, odd generators can occur only once. This yields the displayed product, not an unsigned multiset for every grade.

For fixed n, the full two-variable hook multiplicity series is exactly
    Σ_(s<n) [x^s] G(x,z,t) + [x^n] G(x,z,t)/(1+t).
For supports with at least one isolate the active permutation module calculation applies. If all sites are active, C^n=W_n⊕1, so the graded exterior multiplicity series for W_n is obtained by dividing by 1+t. The division is exact in this term. In particular at fixed j the whole stable hook bank is read from G(1,z,t) once n≥2j+1. At n=2j the sole full-active support is the matching, whose active register is t^(2j−1)+t^(2j), from the K2 factor (1+z x² t)/(1−z x²t²). The division removes just the t^(2j) term, outside the legal hook range. Hence the stable coefficients already hold at n≥2j for legal r.

Examples of local active registers (ordinary vertex exterior, with signed edge stabilizer):
- K2: t+t²; wedge P3: 1+2t+t²;
- triangle: t²+t³; three-leaf star: (1+t)²;
- four-site path: 2t(1+t)² (path reversal reverses its three edges, and its vertex permutation has two negative eigenvectors).

These give stable edge degrees 1,2,3 respectively
    t+t²;
    1+2t+t²+t³+t⁴;
    1+5t+9t²+6t³+t⁴+t⁵+t⁶.
At r=0 the product specializes to the ordinary positive-edge component product of transfer844. The use of one odd local generator is compatible with the matching hook endpoints; an ordinary ungraded decoration would overcount repeated odd components.

## 4. Integer character replays

The exterior hook character at vertex permutation σ with lengths ℓ is
    Σ_r χ_hook(r)(σ)t^r = ∏_ℓ(1−(−t)^ℓ)/(1+t).
Use this with the signed edge-cycle polynomial and multiply by n!/z_λ before summing, divide only at the end. The replay checked 913 partition terms for n=2..16. Every hook first and last grade and endpoint multiplicity is exact. Through n16, the nontrivial nonsign hooks have **no interior holes**; this observation is a finite result, not a theorem here. The trivial and sign hooks have precisely the holes already proved for the quotient in transfers 843–844.

Independent full Specht replay via Murnaghan–Nakayama: recursively delete rim hooks of prescribed cycle length, enumerate contained partitions of the required residual size, retain edge-connected skew sets with no 2×2 square, use (-1)^(number of rows−1). There were 5 order banks n=3..7; character recursion had 456 accepted border-strip steps (memoized). Every grade dimension agrees exactly with binom(M,j) after weighting the multiplicities by hook-length dimensions (or equivalently the identity character); every hook row agrees with the preceding determinant formula. At n5 rows (degree j=0..10):
```
5 : 1,0,1,1,4,1,3,0,1,0,0
4,1 : 0,1,2,5,8,8,7,4,1,0,0
3,2 : 0,0,3,4,9,9,10,3,2,0,0
3,1,1 : 0,1,1,8,8,16,8,8,1,1,0
2,2,1 : 0,0,2,3,10,9,9,4,3,0,0
2,1,1,1 : 0,0,1,4,7,8,8,5,2,1,0
1,1,1,1,1 : 0,0,1,0,3,1,4,1,1,0,1
```
For example the actual trivial representation row sums to 12, while standard appears in many different grades, disproving scalar assignment of a single eigenvalue to that partition.

## 5. Connections

- [Sign-aware augmentation](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/sign_aware_augmentation_20261020/signed_root_augmentation.md) distinguishes Boolean-subset from exterior trace; we use both, on separate edge and vertex registers.
- [Exterior tournament Fock algebra](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session37_statistics_parity_cuts_20261023/parity/EXTERIOR_TOURNAMENT_FOCK.md) keeps the sign on exchanging actual components. The super-product here concerns active support graph components, not ordered SCC necklaces.
- [Staircase Young strips](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/staircase_young_s164.py) proposes a link to Walsh grading; here the hook endpoint is a proved support statement in the actual S_n action, not a visual identification of all Young diagrams.
- Ramanujan's [exterior-simplex normalizer homology](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/ramanujan-exterior-simplex-one-dyadic-factor-normalizer-homology.md) distinguishes true invariant complexes at 2. The product above is characteristic zero; the graded swaps at 2 require a new integral argument rather than reduction of the ranks.

Next: prove or refute interior contiguity for the intermediate hooks, then generalize the minimal degree to other Specht shapes. No correspondence of arbitrary partitions with class eigenvalues, and no claim about native Hamilton dynamics or a global conjecture.
