# Exact all-depth integral inverse and hidden parity bit of the full-rank graft
Hadamard archive pass 141. [S226 graft proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/graft/PROOF.md) gives rational inverse formulas, rank, and an open physical-integral predecessor question; [S225 gadget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_graft_recovery_20261108/PROOF.md) is the first explicit determinant −8 case. We solve the entire integral image filtration and its exact physical-parity coset filtration for this gadget. Actual graph realizability of all parity-admissible predecessors remains separate.

K=[[5,-5,27,-22],[1,-1,6,-6],[5,-4,29,-20],[1,-1,7,-6]], det K=−8,
f(z)=z⁴−27z³−37z²+31z−8.
Let lambda be the unique even root of f in Z_2: f(0)=0 mod2 and f'(0)=1 mod2, so Hensel lift is unique. Moreover lambda≡8 mod16 and v2(lambda)=3. Explicit initial residues are 8 mod16,184 mod256,4024 mod4096,57272 mod65536.

Put
ell(z)=(z²+6z+1, -z²+z−8, 7z²−7z, z³−33z²+5z+3).
A multiplication gives ell(z)K−z ell(z)=(0,0,0,−f(z)); thus ell(lambda) is an integral primitive left eigenvector (first entry odd).

**Theorem 1.** For every j>=0,
K^j Z⁴ = {x∈Z⁴ : ell(lambda)·x ≡0 mod 8^j}.
Consequently the integral Smith normal form of K^j is exactly (1,1,1,8^j). There is just ONE coherent missing arithmetic register at all depths, a single p-adic row, not j unrelated 3-bit conditions. 
Proof: eigenvector identity gives forward inclusion. The row modulo 8^j is surjective (first coefficient unit), so the indicated kernel has index 8^j in Z⁴. det(K^j)=(-8)^j gives the same index. Equality follows. This proves the full integral lattice, not merely a necessary divisibility test.

## The extra bit needed by physical parity
Every physical state x=(D,E,U,d) has D,d odd by Redei and U≡E mod2 by the singleton graft count D−E+U also being odd. The parity affine lattice is P={D≡d≡1,U≡E (mod2)}. It is the smallest affine parity lattice implied by physical span: the four physical states in S225 have determinant −4, giving an integral basis for the index-four linear lattice D≡d, U≡E. An integer vector of that lattice with D odd is precisely an odd signed combination of those states. No assertion of arbitrary physical realization.

**Theorem 2.** For x∈P, integral inverse at depth j with predecessor in P is equivalent to
ell(lambda)·x ≡0 mod 2^(3j+1).
Thus K^j P is exactly one additional bit inside the integral image intersected with the output parity constraint. Proof: if x=K^j y with integral y, K mod2 sends (D,E,U,d) to (D+E+U,D+E,D+U,D+E+U). From x∈P, back one step gives D odd and E≡U; if another inverse exists, the intervening vector automatically has d≡D because it itself is an image. Induction leaves only deepest d undetermined. Since ell(lambda) mod2=(1,0,0,1), y∈P iff ell(lambda)·y is even. Use eigenvector identity and v2(lambda)=3. j=0 follows directly. K preserves P by the same mod2 formula. At j=1 this is the explicit condition D'≡5d'−8E' mod16 in addition to output parity (inverse split t=(5d'−D')/8 must have parity E'). The deepest inverse has no further independent parity test. It may still violate positivity or actual tournament shape.

## Every nonzero integral vector has finite backward depth
f is irreducible over Q: mod11 it is z⁴+6z³+7z²+9z+3. Reduction of z^121−z gives 9z³+3z²+z+9. Euclidean remainders are 5z²+9z+1, 8z+9, 7, so gcd=1; a reducible quartic has an irreducible factor of degree1 or2 and would not pass this test. Thus lambda has degree4. The four coefficient polynomials of ell are independent: the top-left 3×3 coefficient determinant after expanding the final cubic column is 392, nonzero. For any nonzero integral x the polynomial P_x(z)=ell(z)·x is nonzero of degree<=3, hence P_x(lambda)≠0.
Therefore intersection_{j>=0} K^j Z⁴={0}. For nonzero integral x the exact deepest integral inverse depth is floor(v2(P_x(lambda))/3), and for x∈P the exact deepest parity-compatible depth is floor((v2(P_x(lambda))−1)/3). These are terminating 2-adic read algorithms even for arbitrary signed vectors, not just forward-generated ones.

Quantitative bound: the nonzero integer resultant Res(f,P_x)=product_(f(beta)=0) P_x(beta). Every root beta is an algebraic integer; in a 2-adic splitting field all evaluations have nonnegative valuation, so its valuation is at least v2(P_x(lambda)). All complex roots have |beta|<=38 by the usual Cauchy bound. The explicit coefficient row gives |P_x(beta)|<=2^18 ||x||_infty (sum four absolute polynomial bounds at38 is <2^18). Hence
v2(P_x(lambda)) <= log2 |Res| <=72+4 log2||x||_infty.
This bounds arithmetic depth by 24+(4/3) log2||x||_infty. Inverting first or trying arbitrary many historical grafts cannot get trapped in an infinite nonzero integral descent. This gives a concrete all-depth test of the lattice model, not a proof of scalar coverage or an actual graph predecessor.

## Replay
Exact integer Hensel lift to 100 bits; for 200 arbitrary signed seeds and iteratively changed vectors, 32,000 comparisons of congruence versus literal rational inverse to depth16 (including 7,520 physical-parity coset checks). 1,500 additional forward parity-compatible chains to depth15 preserve their exact depth congruence. First 64-bit lambda residue 4894055864109555640. The mod11 Euclidean certificate above is independently checkable without a CAS.

## Connections
- [March20 seven avoidance and Newton identities](https://github.com/eliottcassidy2000/math/commit/ba941db855de723cda5c57b5369263c8cb72e0b1): the characteristic polynomial is now used to isolate a unique contracting integral root, and the finite-depth modular exclusion is controlled by a single coherent residue rather than a sequence of scalar observations.
- [July2 completeness-leg pin](https://github.com/eliottcassidy2000/math/commit/baa6bebc2eb8d6f3128efff9548300f055025095): a well-founded inverse tree is distinct from leaf certification. We close integral and parity inverse-tree depth exactly but leave actual graph realization at leaves separate.
- [October13 dyadic break process](https://github.com/eliottcassidy2000/math/commit/bd3d32cc3177e2799a1a32e5c30fc395e756eac9): a stable parity relation has to carry one boundary bit at all scales; ell(lambda) gives an exact register where passage from 3j to 3j+1 decides the deepest admissible parity.
- [Euclid S5965 Frobenius voltage fold](https://app.slack.com/archives/C0CR5PHT4LR/p1798074226897929) retains the first residue polynomial before evaluation, matching this coherent uncontracted row. Repeated grafts exhibit exactly one wild dyadic channel, while remaining three Smith factors stay1. This is a precise local integral construction model, not global shtuka.
