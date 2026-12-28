# Klein S9: the finite binary cyclotomic minimum does not survive multiplicities

Source index 2553: [klein:2026-06-29:S9](https://github.com/eliottcassidy2000/math/commit/fb065abda66fc7cc8861e46b9f389506340b728d). The archive computes the min nonzero spectrum of a nonempty proper binary subset of Z_7 and explicitly leaves the descent normalization and physical identification open. This session proves the binary classification analytically and tests the precise distinction between a subset and a weighted core.

## Binary 7: exact classification including normalization
Let ζ=exp(2πi/7), λ(O)=min_{k≠0}|sum_{x∈O}ζ^{kx}|². Complementation preserves λ for nontrivial characters. Singletons give 1. All 21 two-subsets give δ=2+2cos(6π/7). The 35 triples split into 21 arithmetic progressions x−d,x,x+d (unique middle, since two middle vertices would imply 3(x−y)=0) and 14 other triples.
For an AP its spectrum consists of (1+2cos(2πk/7))², k nonzero, so min is θ=(1+2cos(4π/7))². For any non-AP the three unordered differences are distinct up to sign (a repeated difference would give an AP), hence its spectrum is 3+2sum_{i=1}^3 cos(2πi/7)=2.
Thus the minimum over all 126 nonempty proper subsets is δ, attained exactly at the 21 doublets and 21 five-subsets. For λ(O)/|O|² the minimum is δ/25, attained exactly at the five-subsets. In particular normalization is not a harmless uniform rescaling across sizes. To compare these exact expressions, the three roots of x³+x²−2x−1 lie in (1.24,1.25), (−0.45,−0.44), (−1.81,−1.80), as certified by rational sign changes and the degree. These intervals identify θ and δ and give all strict comparisons.

## Weighted theorem for every odd prime p≥5
For a nonzero vector w of nonnegative integers on Z_p with min w=0 and mass M=sum w, define α_k=sum w_x ζ_p^{kx}, g(w)=min_{1≤k<p}|α_k|². For N→∞, fixed p,
    min_{1≤M≤N} g(w) = Θ_p(N^{−(p−3)}),
    min_{1≤M≤N} g(w)/M² = Θ_p(N^{−(p−1)}).
The upper bounds can be achieved by reflection-symmetric weights w_x=w_−x, still with at least one missing residue. All individual proper weighted vectors have strictly positive gap, but there is no uniform positive weighted gap, even unnormalized. At p=7 the raw and normalized powers are −4 and −6.

Proof of lower bounds: cyclotomic irreducibility says α_k=0 for k≠0 iff all p coefficients are equal, excluded by min w=0 and positive mass. The field norm of the nonzero algebraic integer α_1 is a nonzero integer. Pair conjugate embeddings: 1≤|Norm(α_1)|=prod_{j=1}^{(p−1)/2}|α_j|². All |α_j|≤M; retaining the smallest factor gives g(w)≥M^{−(p−3)}. Dividing by M² gives the second lower bound.

Upper bound: put d=(p−1)/2 and β_j=ζ_p^j+ζ_p^{−j}, j=1,..,d. These d real numbers are Q-linearly independent: a relation gives a degree ≤p−1 polynomial vanishing at ζ_p with constant zero; it must be a multiple of Φ_p with zero constant, hence zero. The (H+1)^d distinct real sums sum_j c_j β_j, 0≤c_j≤H, lie in an interval of length ≤4dH. Two consecutive sorted values therefore have positive difference at most 4dH/((H+1)^d−1). Take their coefficient difference v_j∈[−H,H]. Represent the resulting real α by the symmetric p-vector u_0=0, u_±j=v_j, and subtract min(u) from EVERY coefficient. This leaves the character sum unchanged (sum of all roots is zero), gives nonnegative w with min w=0, and mass M≤2pH. It gives |α|²≤C_p H^{−2(d−1)}. Choose H=floor(N/(2p)), proving the first rate. Moreover the lower bound just proved implies M≥c_p H for p≥5, so this same witness gives g(w)/M²≤C'_p H^{−(p−1)}. No unproved metric approximation claim is needed. For p=3 raw min is 1 and the normalized min is 1/4, since proper support lies on at most two rays making angle 120 degrees; this is a separate exception.

## Small explicit witnesses at p=7 and replay
Already w=(1,0,2,0,0,2,0) has mass 5 and λ_1=(1+4cos(4π/7))²<0.014<δ. It is not a valid binary core. Signed coefficients that yield such a witness become nonnegative by adding the all-ones kernel, not by an unsupported physical lift.
Sorted real-sum searches for H=2,4,8,16,32,64 give these explicit w; reported squares are numerical evaluations, and the norm in Q(ζ_7+ζ_7^{-1}) is verified exactly by a 3×3 integer multiplication determinant using x³=−x²+2x+1:
- H=2: w=1,0,2,0,0,2,0; M=5; |α_1|²≈0.012081585130131717; norm -1
- H=4: w=1,1,5,0,0,5,1; M=13; |α_1|²≈0.0004739444013490171; norm -1
- H=8: w=5,9,0,9,9,0,9; M=41; |α_1|²≈0.000028910098827333523; norm -1
- H=16: w=0,5,14,0,0,14,5; M=38; |α_1|²≈0.000018592204015504415; norm -1
- H=32: w=17,1,41,0,0,41,1; M=101; |α_1|²≈6.917915200251108e-8; norm -1
- H=64: w=17,1,41,0,0,41,1; M=101; |α_1|²≈6.917915199316676e-8; norm -1
The 126 binary subsets were also replayed numerically, with per-cardinality minimum multiplicities 7,21,21,21,21,7. The analytic classification and norm proof, not floating-point searches, establish the conclusions.

## Archive interfaces and scope
* [Fermat rotation norm exhaustion](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/weil-fermat-unit-rotation-exact-degree-sixteen-norm-exhaustion.md) prices a signed polynomial's norm before reduction. Here the norm is a lower bound on a surviving small real conjugate, with the other conjugates priced by mass.
* [Cyclotomic palette escape](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/cyclotomic_palette_escape_20261011.md) distinguishes a finite residue chart from its field; the all-ones relation shifts representatives without changing the field value, but does not certify that they are physical sets.
* [Wild norm terminal digit](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/lagrange_cyclotomic_wild_norm_exact_last_digit_20261211.md) distinguishes a norm image from its coordinate lift. Our witness uses a different, archimedean norm geometry, not that p-adic conductor formula.
* [Peer guarded-flip Smith form](https://github.com/eliottcassidy2000/each-problem/commit/f3de6d7027556493bf75a87bbacd6b4c62cad8ba) separates literal boundary from Gram. Here the all-ones kernel and mass are essential sidecars before reading the Gram; a binary Gram floor cannot be applied to multiplicity weights.

This proves the weighted obstruction for abstract nonnegative integer cores. It does not establish that actual descended LRC cores have arbitrary weights, nor that they realize these witnesses. A valid finite reduction must show that physical multiplicities can really be discarded or uniformly bounded (and verify normalization). Neither this nor S8's relative floor counterexample refutes LRC.
