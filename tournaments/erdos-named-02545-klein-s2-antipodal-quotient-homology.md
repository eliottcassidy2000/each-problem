# Klein S2 transfer: actual quotient sphere homology and sharp fixed-stratum dimension

[Source Klein S2, THM-587/HYP-3544](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b) repairs the signed action in S1 and asks for equivariant Betti numbers refining P_n(−1)=SC. The signed cycle-index equality is a genuine trace on the discrete class set. It is not automatically the Euler characteristic of a chain complex with nonzero boundary connecting adjacent Walsh levels. Here is an actual geometric model and the exact obstruction to identifying the two indices.

Let n≥3, d=binom(n,2), V=∧² R^n with basis e_i∧e_j for i<j. Vertex relabeling acts as the literal signed arc-coordinate permutation. Let X=S(V)/S_n, the quotient unit sphere, equivalently the quotient boundary of the signed arc-cube after radial projection. The complement R is induced by x↦−x. (The whole cube quotient is contractible; it is not this boundary model.)

## 1. The actual rational homology
H_j(X;Q)=Q for j=0; additionally H_{d−1}=Q iff n is odd; all other groups vanish.

Proof: use the boundary of the cross-polytope with vertices ±(e_i∧e_j), a finite equivariant simplicial sphere. Barycentric subdivision makes every simplex stabilizer fix the simplex pointwise. The quotient rational cellular chain complex is the coinvariant complex. Over Q the averaging projector makes this functor exact, so quotient homology equals the coinvariants of sphere homology. On the top homology a vertex permutation acts by its determinant on V, namely (sgn σ)^(n−1), by the eigenvalue product formula for ∧². This is trivial precisely for n odd. Antipodal action on sphere top homology is multiplication by (−1)^d and on H0 is the identity. Thus its genuine rational homological Lefschetz number on X is 0 for n odd, 1 for n even. This contrasts with P_n(−1)=SC(n), e.g. n7 gives 88 in the discrete level trace but 0 in quotient-sphere homology. Neither is an abstract odd-degree proof of LRC.

## 2. Exact largest antipodal fixed stratum
A point [x] in X is fixed by R iff σx=−x for some σ∈S_n. Hence its preimage is the finite union of spheres in ker(∧²σ+I). The largest dimension of the negative eigenspace is floor(n²/4), reached exactly at involutions of cycle type 2^floor(n/2) 1^(n mod2).

Proof: vertex permutation has complex unit eigenvalues α with multiplicities m_α. The exterior-square eigenvalues are α_iα_j, distinct indices i<j. The pairs giving −1 are grouped by the involution α↦−1/α on the eigenvalue multiset. A nonfixed pair of classes of combined size N contributes ab≤N²/4. The fixed classes α=±i have equal multiplicity c by reality; their combined contribution 2binom(c,2)<(2c)²/4 when present. Group the contributions in these blocks. Their total is at most n²/4 by sum of squares, hence at most floor(n²/4). Equality for n≥3 forces a single nonfixed block: splitting off even one eigenvalue lowers the square bound by at least (n−1)/2, more than can be recovered by integer rounding. Conjugation invariance then forces real eigenvalues +1 and −1 (a two-class block α,−conj(α) with α nonreal cannot contain conj(α)). Thus σ is an involution, and balancing its two eigenspace dimensions gives the stated cycle type. Conversely j transpositions yield j(n−j) negative wedge products, attaining the bound at j=floor(n/2).

Finite quotient preserves the dimension of the largest polyhedral stratum (triangulate the finite subspace arrangement and its group translates). Consequently
dim Fix_X(R)=floor(n²/4)−1,
codim in X = d−floor(n²/4).
The fixed locus is large, not absent. The discrete free antipodal action on cube vertices before relabeling does not become free on the isomorphism quotient. A general-position corollary for n≥4: the labeled sphere minus the finite union of forbidden subspace spheres is (c−2)-connected for c=d−floor(n²/4)≥2; maps of disks of dimension ≤c−1 can be perturbed away from the finite codimension-c arrangement relative to boundary. This concerns the labeled free locus, not a claim on the connectivity of its finite quotient or existence of a physical lonely point.

## 3. Why the proposed boundary cannot be an ordinary equivariant Walsh down-operator
Let W_k denote the S_n-invariant Walsh level. Complement R acts there by (−1)^k. Any linear map d_k:W_k→W_(k−1) commuting with R satisfies d_k=0 in characteristic not 2: R d_k=(-1)^(k−1)d_k whereas d_k R=(-1)^k d_k. To obtain a nonzero boundary one needs a different grading or twist making R a chain map. If it anticommutes, R itself is not the claimed chain involution. This rules out the proposed straightforward refinement of SC to nontrivial equivariant homology of adjacent Walsh degrees, not every possible geometric chain construction.

**Exact check:** 137 integer partitions of n=2..10 evaluated via signed pair-orbit cycles (an orbit of length L and return sign ε contributes one −1 eigenvalue iff (−1)^L=ε). All maximum negative dimensions and unique maximizing cycle types agree: 1,2,4,6,9,12,16,20,25. The proof extends every n. The maximal eigenspace count is not the number of discrete self-converse tournaments.

## Three archive connections
- [Toral singular indices](https://github.com/eliottcassidy2000/math/commit/7faa847959cac946a98f6f2d2cda924b1fae32c5): a real fixed locus must be identified before extracting an index.
- [Two covariant root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): exterior-square products are a specific representation, not an arbitrary permutation of support labels.
- [Order-two endpoint splits](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): actual cycle types determine fixed marks, rather than one scalar dimension.
Peer [squarefree equivariant winding boundary](https://github.com/eliottcassidy2000/each-problem/commit/76c060a0a1300dc695868b3fbf8987e48939ff94) works with genuine free torus actions and actual winding obstruction. The present quotient action is not free; the index cannot be imported without a new geometric map. No unrestricted Lonely Runner or Hamilton-count theorem.
