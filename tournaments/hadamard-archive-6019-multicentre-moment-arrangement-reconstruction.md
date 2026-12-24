# S6019 — Arbitrarily many central deletions and a finite exact arrangement reader

Source: [even/odd centre buckets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_even_odd_center_buckets_20261209/README.md). The source gives the two-centre Gram and tensor transition law. We generalize to any number k of ordered centres, identify all hidden internal bits and fixed-parent proportions, and invert the entire moment arrangement with a finite degree bound independent of the number of exteriors. This is a marked path-tiling theorem, not an isomorphism-class reconstruction claim.

## 1. The k-centre open face is a product with a hidden internal cube

Fix r>=2. A named Hamiltonian path on 2r+k sites has a central block of k consecutive vertices and r exterior vertices on either side. Call the face open when deleting all but any one central vertex gives the named path of length 2r+1. Precisely the 2(k-1) extra bridges from the nearest left exterior to every center and from every center to the nearest right exterior are fixed forward (the two originally adjacent path arcs already were fixed).

The k ordered odd children have a common free exterior O (including the chord connecting the nearest exterior vertices), and independent central spoke vectors s_j in {0,1}^d, d=2r-2. In addition the central block has m=(k-1)(k-2)/2 free internal chords: its consecutive path arcs are fixed, but its other internal comparisons never occur in a child. Conversely arbitrary O,s_1,...,s_k and these m internal bits reconstruct exactly one open parent. There is no compatibility condition beyond the bridges. This is the actual projection, not a product assumption about buckets.

The patched complement flips every unfixed bit and induces full child complements. Reflection reverses the ordered children and reflects their spoke vectors; it also reflects the internal block. On the m internal chords there are f=floor((k-1)/2) individually fixed chords (i+j=k-1, j-i>=2), the rest paired. If exterior O is fixed, fixed parents have 2^((m+f)/2) fixed internal choices and 2^(d floor(k/2)+(k mod2)d/2)=2^(kd/2) spoke choices. Otherwise none. Among fixed parents the exact fraction with ALL children individually fixed is
    2^(-(d/2) floor(k/2)).
Indeed each mirrored pair has one arbitrary spoke vector, now constrained to its d/2-dimensional fixed subspace; the unpaired middle child was already fixed. The internal cube cancels in the ratio. This gives an all-order extension of the source's even/odd blue asymmetry.

## 2. Full tensor and literal single-flip ledger

For any finite bucket B of the child, let k_O(alpha)=#s:B(O,s)=alpha, and S=2^d. For k>=1 define the ordered joint count divided by the known internal multiplicity 2^m:
    G^(k)(alpha_1,...,alpha_k)=sum_O product_j k_O(alpha_j).
Thus the complete central family reads actual symmetric tensors of every order of the exterior-count vectors. For k=2 we recover the archived Gram; k=1 gives marginals. Repeated indices are allowed because the spoke choices of different centers are physically independent. This is a raw count, not a conditional probability.

Within the open face, a physical flip is one of:
* a spoke flip of a selected center j, giving L_O on that coordinate and diag(k_O) on all others;
* an exterior flip O->O', giving X_(O,O')^tensor k with the SAME directed exterior change on every child;
* an internal free chord flip, not detectable in any child bucket, giving m times the current joint count on the diagonal.
All three classes retain the multiplicative factor 2^m. The 2(k-1) bridge flips leave this face and are excluded. The formula follows by the actual product bijection, not equitable-class assumptions.

## 3. A general finite inverse: degree S reads the whole count-vector inventory

Let c=(c_alpha) run over nonnegative integer vectors with sum S. Define the polynomial
    P_c(x)=product_alpha binom(x_alpha,c_alpha).
On every feasible count vector x with sum S this equals exactly 1 if x=c and 0 otherwise: nonzero requires x_alpha>=c_alpha for every alpha, so equality of sums forces x=c. Its total degree is S. Thus the multiplicity of exterior bucket vector c equals
    N_c=sum_O P_c(k_O).
Every monomial on the right is directly available from one of the tensors G^(j), j<=S, including degree0 (#exteriors). In fact only G^(S) is necessary, since contraction over one coordinate multiplies the lower tensor by S, recursively. This proves a **finite exact arrangement decoder with k=S simultaneous centers**, independent of the number of exteriors or bucket alphabet. It reconstructs the multiset of count vectors, not the exterior labels.

The degree bound is sharp in the unrestricted integer-vector-multiset model even with only two buckets. Put x=(j,S-j), j=0,...,S. Take exterior multiplicities binom(S,j) for even j on one side and for odd j on the other. Both have 2^(S-1) exteriors, and their difference annihilates every polynomial in j of degree <S by the alternating finite difference. Hence all lower tensors agree while the inventories differ. This is an abstract lower-bound witness, not a claim both exterior distributions can be realized by tournaments of fixed child size.

If one can read a marked exponent of a single generic linear score instead of all joint bucket tuples, another exact inverse is available: encode x by sum x_alpha (S+1)^(index alpha), injective by base expansion; power sums j<=#exteriors reconstruct the multiset by Newton identities. The preceding binomial indicator avoids huge score magnitudes and is independent of exterior population.

## 4. Recover the transition arrangement, without pretending to recover every graph

Separate the physical type of a flip, as above. For each directed exterior edge, X_(O,O') is a nonnegative integer matrix with entries summing to S (one read for each spoke assignment). Its k-fold tensor is available from the simultaneous exterior transition type. Apply the same binomial indicator to the flattened matrix coordinates: up through k=S recover EXACTLY the multiplicity of each actual transition matrix X, independent of how many exterior edges exist. Its row and column sums give the corresponding start and end count-vector types.

For a named spoke flip in just the first child, its bucket transition entry carries L_O(alpha,beta) and the remaining k-1 spectator coordinates supply products of k_O. Thus with k=S+1 centers the same binomial indicator recovers, for each c, the full aggregate
    sum_(O:k_O=c) L_O(alpha,beta).
One extra center is used because the first child is the actual transition rather than a spectator. If distinct exteriors have identical bucket vectors, this only gives their aggregate spoke transitions. No unmarked reconstruction or lumpability beyond these exact data is implied.

## 5. Why this connects to the larger archive

S6018's optimal Ogg reader has one sidecar unavailable to any prime query; here the hidden central-block cube is a literal sidecar unavailable to any of the k child bucket observations. S6009 orthogonal two-read phase refinement and S5997 nested observer flags identify information kept only at the needed scale. The exact alternating-binomial minimality witness uses the same Pascal finite difference as Rule90, but is not Gilbreath evolution. Gauss's quenched named-edge Hamilton predictor (S54) similarly distinguishes conditioning on actual named edges from an anonymous marginal; Littlewood's buffered SCC entropy shows why even complete low-order count boards cannot recover unrestricted named placement.

At child size5, d=2 and S=4: four simultaneous centres on an order-eight parent suffice to decode the entire exterior H-bucket arrangement of the size-five child; five centers suffice for the marked spoke-transition aggregates. This is an actual finite upper bound (not claimed minimum for that special tournament corpus). It does not establish Chan–Pak coverage or an arithmetic shtuka.

## Exact size-five-to-eight replay
Enumerated all 32,768 order-eight open parents directly from the 15 free bits after six bridge pins; computed every child's H by exact subset DP on the 64 possible size-five child masks. The raw ordered quadruple histogram has 515 occupied entries. Independent enumeration of the 16 shared exteriors gives 10 distinct count vectors; their product tensor times 8 internal choices agrees at every entry. Exactly 512 parents were reflection-fixed, and 128 had all four children individually fixed, confirming the predicted 1/4. All counts are exact integers.
