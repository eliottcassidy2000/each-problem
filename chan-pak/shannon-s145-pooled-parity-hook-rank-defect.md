# S145: exact attachment-carrier rank by exterior minors; first higher-order failure at n=10

Rotation 55/5413. Historical [pooled-parity carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session145_endpoint_fence_ramsey_20261103/carrier/POOLED_PARITY_CARRIER.md) proved closure and pairwise monomial separation, with exact minimum through n6. The distinction between separate columns and linear independence is real. We reduce the entire arbitrary-depth fixed attachment response space to small blocks of signed permutation-minor functions, compute exact saturated ranks, and find the FIRST strict failure of the historical carrier at n10. No result about adaptive/deterministic state complexity, higher moments, or legal scalar realization is asserted.

## 1. Main results and dimension formula

For n named old vertices, write a degree profile as isolated labels S (s), path endpoints E (2r), internal labels U (t), with s+2r+t=n. A matching M on E specifies the endpoints of the old path blocks. Its decoration ε∈{0,1}^r records internal parity, with |ε|≤t and |ε|≡t mod2. Write η=1−ε for the edge-length parities. Normalize each old forest monomial by the historical canonical traversal sign. Let b(r,t) be the rank over Q of the matrix in section3 below, whose columns are (M,ε) as above. Then the EXACT ordinary linear single-mean attachment dimension is

    d_n = 1 + Σ_(s+2r+t=n, r≥1) n!/[s!t!(2r)!] b(r,t).        (1)

This is a finite exact block-rank formula at every n, without a limit on exterior size. For fully available parity classes (t≥r−1, with the allowed total parity), one has the CLOSED rank

    b(r,t) = (1/2) binom(2r,r) binom(2r−2,r−1).               (2)

For r≤3 all parity subsets have full column rank, since (2) equals the full column count and every smaller parity menu is a column subset. At r4 the full 840-column bank has rank700. The exact dimensions through n10 are

    1,1,2,7,28,126,571,2668,13028,65908,345106.

In particular the n10 pooled upper bound347626 is STRICTLY too large, by 2520. For normalized laws subtract one from each dimension. This loss is not from two equal columns; the historical pairwise separation still holds.

## 2. Degree profiles exactly decouple: saturation and link reduction

The source coefficient law says K_G(F)=0 unless F∪G is a linear forest every nontrivial path of even length. Otherwise, after removing the canonical sign of F, the coefficient is its enlarged normalized sign times 2^r' c'!/2^(c'−1), where r' counts nontrivial paths and c' all components. Exterior G may use arbitrary fresh vertices but no old-old edges.

Fix a degree profile. If G causes degree>2 at any old vertex, its whole profile row is zero. Otherwise saturate every old vertex to degree2 by attaching as many fresh two-edge leaves as its deficiency. This alters no compatibility. Each extra tail on an existing path has even length, so preserves path parity and traversal sign up to a fixed known exterior sign; an old isolated component can become a new even path. Such isolated old vertices are determined by the profile and G. The number of nontrivial components, total edge count and total component count therefore change by constants independent of M,ε among nonzero evaluations. After row scaling the restriction of every coefficient row to the profile equals a saturated-context row.

In a saturated context, old internal vertices U meet no exterior edges; old endpoints E each meet exactly one; old isolates S have two exterior incidences. Each exterior component touching E is thus a connector path between two E endpoints, or a tail from one E endpoint to a fresh terminal. Contract exterior paths, including their old isolated internal vertices. Their signs and parities are known. Other exterior components are fixed; incompatible ones kill the row. The connectors give a partial matching Q on E, the unmatched ports have tails. All parity assignments to connectors and tails are actual choices (connector length2 or3, tail length1 or2); old isolates can be independently saturated with two unit leaves. Every abstract row so obtained is thus a coefficient context and belongs to the actual fixed-attachment span via the source's Boolean interpolation.

This proves a global upper bound by the sum of the profile-block ranks. Conversely take a basis from saturated contexts for each profile. These rows vanish on profiles with any larger old degree at a vertex, and thus on every profile of larger total old degree, and on every DIFFERENT profile of equal total degree. In order of total degree the basis is block triangular, giving the matching lower bound. The constant isolate-only profile gives rank1. This proves (1), including arbitrary exterior edge sets.

## 3. Signed permutation-minor matrix: exact block formula

For fixed E, choose every balanced bipartition E=A⊔B, taking A to contain the least label to avoid complementary repeats. A column M is allowed in that row block precisely if every pair joins A to B. Represent it as the bijection σ:A→B in increasing-label orders. Let χ_M(A,η)=(-1) raised to the sum of η over those M edges whose direction A→B reverses their canonical increasing-endpoint direction.

The matrix rows are indexed by that balanced cut and subsets I⊆A,J⊆B with |I|=|J|. Its entries are

    T_(A,I,J),(M,ε) =
       χ_M(A,η) det(P_σ[I,J]) if M crosses A,B;  0 otherwise.    (3)

Empty minor is one. This exact matrix has the same rank as all exterior-coefficient responses restricted to the profile.

Proof. In a connector-plus-tail context with |Q|=k<r, M∪Q must have no alternating cycle (including a doubled edge). When acyclic, each joined path can be traversed in two directions; the sum of their signs is twice its canonical sign if its total parity is even, zero if odd. Thus replacing each parity validity/sign condition by one-half of that sum gives the historical normalized coefficient. Fourier transform in all EXTERIOR connector and tail parity bits selects one orientation for each of these segments, because reversing a segment multiplies its sign by (-1)^(its parity). Every old endpoint has exactly one exterior segment and therefore the exterior orientation determines whether its old edge points in or out. This selects a single oriented balanced bipartition A,B (unbalanced gives zero); all allowed M edges point A→B. The remaining sign is χ_M(A,η). The Q segments must point B→A, their tails consistently inward/outward; orientation on all enlarged paths is now fixed. Up to row constants, the resulting function is χ_M(A,η) times the indicator that M∪Q has no alternating cycle. All possible directed partial bijections Q:B→A can be imposed. Perfect Q yields the zero row, harmlessly included. Complementary A,B flips all old orientations, multiplying by (-1)^(Ση), constant on this profile.

If Q is its zero-one partial permutation matrix, the cycle-avoidance indicator is det(I−Q P_σ): a partial permutation decomposes into chains and cycles; chains contribute1 and any cycle contributes0. Its determinant expansion shows these rows lie in the span of the minors (3). Conversely for any desired I,J choose an arbitrary matching Q′ between J and I. Take Boolean inclusion-exclusion of det(I−Q P_σ) over Q⊆Q′, which extracts exactly the term using all selected Q′ edges: ±det(P_σ[I,J]). This follows also from multilinearity in those Q′ edges. All signs of Q′ are known and row-constant. Thus every minor row is in the coefficient span. This proves the equality of row spans, not merely a one-way bound.

## 4. Why saturated rank is a hook sum, not a matchings count

For a given M, the A-cuts which it crosses, modulo complement, index exactly 2^(r−1) characters χ_M on its η parity class. If all parity decorations of the fixed total parity are available, this signed binary Fourier transform is invertible (characters of the even-parity subgroup); a complement changes only a fixed global sign. Hence the columns split into independent blocks indexed by balanced cuts modulo complement, with r! bijections each. By (3), a block's row span is the span of all matrix coefficients of all exterior powers of the natural r-dimensional permutation representation of S_r.

We include an elementary character check of the needed representation fact. Write V for the standard sum-zero representation of dimension r−1. The permutation representation is 1⊕V, so its exterior powers are the adjacent sums of exterior powers of V. For σ of cycle type lengths m_i,

    Σ_k χ_(∧^k V)(σ) t^k = ∏_i (1−(−t)^(m_i))/(1+t).

Using the permutation cycle index (enumerate m-cycles with weight 1/m per cycle), the generating series of the average of the product of the two numerator polynomials is

    exp(Σ_(m≥1)(1−(−t)^m)(1−(−s)^m) z^m/m)
      = (1+tz)(1+sz)/[(1−z)(1−ts z)].

For r≥1 its z^r coefficient is (1+t)(1+s)Σ_(k=0)^(r−1)(ts)^k. Thus character inner products of the ∧^k V are exactly δ_kl. They are distinct irreducibles, of dimensions binom(r−1,k). By ordinary Schur orthogonality their matrix coefficient space has dimension Σ_k binom(r−1,k)^2=binom(2r−2,r−1). Ranks over Q and C agree because the original rows are rational. Multiplying by the number binom(2r,r)/2 of independent balanced cuts proves (2). The missing sectors are the NON-hook irreducibles, so column separation alone cannot reveal them.

## 5. First failure and exact n10 rank

For r4 the full rank is 35·20=700 rather than 35·24=840. For t=2 the even ε bank omits exactly the ε=1111 columns, one for each of the 105 matchings. Its rank is exactly679, as follows.

The kernel of the full matrix has dimension140. In the Fourier coordinates each of 35 cuts contributes the four-dimensional nonhook matrix-coefficient space on S4, orthogonal to all minors. Pull this kernel back to η decorations by the inverse signed Fourier transform. Project onto the 105 omitted columns (η all zero). Each cut-supported coefficient function then extends by zero to other matchings, with constant normalization because χ_M(A,0)=1. The projected kernel is orthogonal to every matching-edge incidence function on the 105 matchings: on a crossing matching it is either identically zero or an entry of P_σ, an order-one minor. The edge-incidence span has dimension21. Indeed if edge weights sum to zero on all perfect matchings of K8, replacing two disjoint edges by either alternate pairing forces w_ab+w_cd=w_ac+w_bd. Fix vertices1,2; the relation yields w_1i−w_2i independent of i≥3, then w_ij=u_i+u_j for all pairs, with Σu_i=0. Conversely these and only these have zero sum, dimension7 in the 28-edge vector space. Thus the image of the full kernel on the omitted columns has rank at most105−21=84. Its kernel (supported on the retained columns) has dimension at least140−84=56, giving rank at most735−56=679. Exact mod101 minor rank below gives matching lower bound.

Audit of (3) over F101, independently constructing named matchings and literal signed permutation minors:
| r | t | columns | rows scanned | rank |
|---:|---:|---:|---:|---:|
|4|0|105|981|105|
|4|1|420|2132|420|
|4|2|735|2450|679|
|4|3|840|2450|700|
|4|4|840|2450|700|
|5|0|945|12349|945|

For lower ranks, modular nonzero pivots establish lower bounds in Q; the proofs above supply the upper for deficient cases. An independent direct connector+tail sign enumeration also checked r4,t2 through all 32,400 partial-matching and parity rows, rank679 mod101, without using the minor formula. r≤3 is full by section4. Reproduction algorithm for (3): enumerate matchings by pairing first unused label with each other unused label recursively; choose epsilon masks with popcount≤t and congruent to t mod2; enumerate bitmask A of weight r containing label0. For each compatible matching compute σ via destination indices in sorted B; for each pair of I,J masks of equal size, test σ(I)=J, then evaluate sign by inversion parity of σ on I and reversal parity η for A→B. Incremental Gaussian elimination mod101 with the least nonzero column as pivot maintains one normalized row per pivot; stop at full rank or exhaust rows. The listed scan orders use increasing A,I,J masks. This is enough to reproduce the finite table with matrices much smaller than n-vertex orientation cubes.

For n≤9 every profile is full: r≤3 or r4,t≤1. At n10, r5,t0 is full by the audit. The ONLY deficient profile type is r4,t2,s0, with 45 choices of two internal labels. Each loses56, giving exact d10=347626−45·56=345106. At any n≥10 this same profile with additional isolates exists, so the carrier remains strictly reducible; at least 56 binom(n,8)binom(n−8,2) dimensions are lost. Formula (1)+(3) also gives exact higher dimensions algorithmically, with (2) for saturated parity profiles; the closed formula for every nonsaturated b(r,t) remains a further representation problem.

## 6. Structural dictionary and source scope

The high-order missing data is a representation sector, not a pairwise identifiable missing bit. One can use the row space of (3), or any rational basis of it, as the smaller exact carrier. The original closed update descends to the response quotient because every future fixed attachment can be concatenated with the current one. No adaptive/conditional/higher moment claim.

Three earlier archive hooks:
* [S117 alternating skew double](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-ramsey/shannon-s117-alternating-skew-double-full-enumerator.md): signed gap orientation and literal compatible lift before quotient. Exterior orientations here determine a bipartition, rather than freely permuting all old endpoints.
* [S96 primary Smith copy-join](https://github.com/eliottcassidy2000/each-problem/blob/main/birch-swinnerton-dyer/shannon-s096-tournament-copy-join-primary-smith-law.md): gluing is rank of named overlap not scalar determinant; use here only the analogous finite overlap budget, not an arithmetic shtuka.
* [S125 arrival-square Green bank](https://github.com/eliottcassidy2000/each-problem/blob/main/rooted-forests/shannon-s125-arrival-square-green-query-bank.md): joint minors carry extra information, analogous to the exterior-power matrix-coefficient family. In contrast to full Green covariance, only hook sectors are accessible to these path-forest attachments.

Peer S176 (two insertions recover named arcs on arc-transitive actual boards) and S446's general path-cover kernel concern physical source structures. This result counts EXPECTATION observers on arbitrary rational source laws; even with all exterior sizes the hook deficit is real. It is separate from S137's sharp weighted determinant stability and the unrestricted odd spectrum. No Chan–Pak or absolute shtuka completion is claimed.

## Retrospective archive credit (next chronological session)

The immediately following historical [S146 order-ten upper certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/carrier10_upper/PROOF.md) and its companion lower certificates already establish the numerical minima n7–10, the 679-rank block by exact integer kernel, and 2520 binom(n,10) persistent loss. Those numerical minima and the finite first failure are therefore recovered results, not historical advances of this S145 extension. Its new contribution is the general degree-profile reduction to signed permutation minors, exact all-order hook rank in parity-saturated profiles, and a representation-theoretic explanation of the 679 upper bound.
