# S207: exact directional collision signatures for padded metagraph degrees

**Proved**, using the established two-sided tribonacci transfer and cited Skolem–Mahler–Lech (SML) theorem for the finite-exception conclusion. This classifies count/degree-label collisions along fixed padding rays, not target class isomorphism or the global Hamilton spectrum.

## 1. The exact inherited two-sided carrier

For a fixed tournament T and directed Hamilton word P, let g_P(a,b) be the Hamilton count of the actual path-complement neighbour of Tr_a→T→Tr_b. The audited [universal S207 transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session207_universal_metagraph_transfer_20261106/PROOF.md) proves tribonacci recurrences separately in a and b. Thus nine corner readings determine the entire array, and
    sum g_P(a,b)x^a y^b=N_P(x,y)/(D(x)D(y)),
    D(x)=1−x−x²−x³,
with N_P bidegree≤(2,2). In the stabilized a,b>=3 region the actual ordinary target fibre degree is g_P(a,b)/c_P, where c_P is the original neighbour endpoint-stabilizer order. Thus we may use rational arrays f_P=g_P/c_P when comparing those stabilized degrees; all linear recurrences below apply to f just as to g. Count labels need no padding lower bound.

## 2. A multiplicative independence fact about the three tribonacci roots

Let λ₁>1 be the real root of F(t)=t³−t²−t−1, and λ₂,λ₃ the nonreal conjugate pair. The polynomial is irreducible (no rational root) and its discriminant is −44, so its splitting-field Galois group is S₃. The product of roots is one and |λ₂|=|λ₃|=λ₁^(−1/2).

**Lemma.** If integer exponents d_i satisfy λ₁^d₁ λ₂^d₂ λ₃^d₃ equal to a root of unity, then d₁=d₂=d₃. Conversely equality of the exponents gives product one.

Proof. Apply all permutations in the splitting-field Galois group, each of which sends a root of unity in the field to another root of unity. Absolute values in the embedding with a specified λ_i exponent on λ₁ yield d_i−(sum_(j≠i)d_j)/2=0. Therefore 3d_i=sum_j d_j for every i. QED.

This is an exact multiplicative independence modulo the single common product, not a numerical phase check.

## 3. Every positive rational padding direction has a complete finite equality certificate

For any rational array f obeying the two recurrences, there are coefficients C_ij in the splitting field with
    f(a,b)=sum_(i,j=1..3) C_ij λ_i^a λ_j^b.
Indeed the three distinct characteristic roots give a nonsingular 3×3 Vandermonde matrix on indices 0,1,2; its tensor square is invertible on the original nine corner counts.

Fix a starting pair a₀,b₀≥0 and positive integers r,s. Restrict to the ray
    f_k=f(a₀+rk,b₀+sk), k≥0.
Its bases are λ_i^r λ_j^s, with coefficients C_ij λ_i^a₀ λ_j^b₀.

By the lemma, two of these bases coincide up to a root of unity only if their exponent triples agree: the exponent sums are both r+s, so a common difference of all three exponents must be zero. Consequently:

- **Unequal directions r≠s:** all nine bases are distinct and no quotient of two is a root of unity. The complete exact equality certificate for two arrays on this ray is equality of their first nine consecutive readings. Vandermonde shows this is equivalent to equality of all nine original corner readings, regardless of a₀,b₀.
- **Equal directions r=s:** exactly six bases remain: three diagonal λ_i^(2r), and three λ_i^r λ_j^r with i<j. Again no two distinct ones have a root-of-unity ratio. Equality on a ray is witnessed by its first six consecutive readings. Equivalently, translate both arrays by a₀,b₀, symmetrize the difference in the two variables, and check that the resulting corner array is identically zero. The equivalence follows by pairing C_ij λ_i^a₀ λ_j^b₀ and C_ji λ_j^a₀ λ_i^b₀; diagonal terms are retained. In general the skew corner part is invisible to this direction but not to an unequal one.

On the unit balanced direction the common scalar recurrence polynomial is explicitly
    (t³−3t²−t−1)(t³+t²+t−1).
The first factor has roots λ_i² by elementary symmetric polynomials of F, and the second has roots λ_iλ_j=1/λ_k. The product is t^6−2t^5−3t^4−6t^3+t^2+1 (equivalently use the factored formula).

**Finite exception theorem.** The [classical SML theorem as stated in Bell's 2005 paper](https://arxiv.org/abs/math/0501309) says that the zero set of a characteristic-zero linear recurrence is a finite set plus finitely many arithmetic progressions. On any infinite progression of indices the surviving distinct bases are still distinct after raising to its step, because pairwise quotients are not roots of unity. Vandermonde therefore forces every coefficient to be zero if the sequence vanishes on that progression. It follows that any two ray sequences either agree identically on the whole ray, or collide at only finitely many indices. The latter finiteness is not asserted effective.

Consequently for each fixed source T, select its finite actual path-orbit incidence list. Along every unequal positive integer padding direction the number of distinct count labels eventually equals the number of distinct nine-corner signatures. Within a=b directions it equals the number of distinct translated six-reading signatures. Exactly the same statements hold for stabilized ordinary fibre-degree labels after dividing each array by its fixed endpoint-stabilizer order. This is independent of the magnitude of the pads; it is NOT reconstruction of isomorphism classes of target tournaments.

For one-sided growth with the other padding fixed, the rational recurrence order is at most three. Any nonzero rational difference has a nonzero coefficient on the dominant λ₁: otherwise Galois conjugacy forces all three coefficients to vanish. Its sign therefore stabilizes, with an effective cutoff obtained by comparing the exact real leading amplitude against the sum of the two contracting amplitudes. On a two-sided ray with distinct Perron amplitudes, the same dominant-term comparison is effective. Equal Perron amplitudes can hide real off-diagonal oscillations, which is why the stronger finite-exception conclusion uses SML.

## 4. A literal marked entropy gap in one four-vertex source

Use the tournament of order4 in which every higher label beats every lower label except 0→3 (lex arc bit mask4, bit1 means lower beats higher). It has H=5 and Aut=1. Its five actual path words, with the nine padded neighbor counts arranged by a=0,1,2 rows and b=0,1,2 columns, are

  (0,3,2,1): [[3,9,15],[15,31,53],[27,55,95]];
  (1,0,3,2): [[1,9,17],[9,33,59],[17,59,105]];
  (2,0,3,1): [[5,11,19],[11,29,51],[19,51,89]];
  (2,1,0,3): [[3,15,27],[9,31,55],[15,53,95]];
  (3,2,1,0): [[5,13,23],[13,29,49],[23,49,85]].

All five signatures differ. First and fourth are transposes and hence coincide on exactly the main balanced ray as sequences. The other three have distinct leading amplitudes. All five endpoint-stabilizer denominators equal one: any nontrivial automorphism on four vertices has order three and cannot fix two distinct vertices.

Let ρ=1/λ₁, so D(ρ)=0, and compute N_P(ρ,ρ) modulo ρ³=1−ρ−ρ². In the above order the coefficient triples in basis (1,ρ,ρ²) are
    (10,14,12), (16,6,10), (16,6,2), (10,14,12), (8,14,14).
The positive common factor [−1/(ρ D'(ρ))]^2 converts these to the actual leading amplitudes of g_P(a,b)/λ₁^(a+b). Thus exactly the first and fourth have the same normalized Perron amplitude while still being different two-dimensional arrays.

Define the **marked incidence entropy** from a uniform choice of the five source paths and the exact target degree label. On any unequal positive integer ray with stabilized padding, all five labels are distinct eventually by Section3, so its Shannon entropy is ln5. On the balanced ray starting a₀=b₀, the transposed pair coincides for all k and the others eventually separate, giving ln5−(2/5)ln2. Moreover the weak limit of the normalized labels g/λ₁^(a+b) has masses (2/5,1/5,1/5,1/5) on four exact amplitudes for every fixed positive ray. Its discrete entropy is also ln5−(2/5)ln2. For any positive Rényi order α≠1 the exact-label unequal-ray entropy is ln5 and the coarsened amplitude entropy is (1/(1−α))ln((2/5)^α+3(1/5)^α).

This exhibits a physical marked information loss even when spectral leading growth is identical. Different exact degree labels persist arbitrarily far below the macroscopic normalization resolution. This entropy concerns actual metagraph path incidence, not the interval tournament's unmarked adjacency spectral entropy or squarefree cycle entropy.

## 5. Finite controls and scope

The five arrays were counted by independent literal subset Hamilton DP at padded order≤8. The source H=5 path words were exhaustively enumerated. The example's key is not the finite controls; its persistence uses the algebraic recurrence and nondegeneracy. The dominant and off-diagonal mode decomposition follows exactly from the nine-corner transfer.

Three fresh historical lenses: [S207 base-eleven scalar compression](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session207/base11-compression/PROOF.md) separates scalar preservation from actual class geometry; [Moon interval chain scalar collisions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session207/chain-partitions/PROOF.md) uses multiplicative independence of other named atoms; [S207 finite-defect universality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session207/coefficient-defect/PROOF.md) gives finite local data for growing size. Peer/user [interval spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) and [named cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) keep different information; this is a marked metagraph example of coinciding leading amplitudes but persistent exact incidence distinctions. No arbitrary path counting or conjecture-completeness claim.
