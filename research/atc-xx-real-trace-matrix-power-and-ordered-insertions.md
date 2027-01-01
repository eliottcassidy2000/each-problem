# One positive real Pell row for the complex power lemma and nonnormal matrix powers

This is a local replacement for the Gaussian grid step in [ATC XX, holomorphic sampling and grid lemma](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L2290-L2433), from the [December 31 release](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/history.md#december-31-2026). It uses the manuscript's earlier [operations on signed sums](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L1183-L1218), [real Fourier phase and nonnegative damping](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L1806-L1819), [prime powers](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L1980-L1995) and its **one-real-coordinate** holomorphic sampling lemma. It does not assume closure under reciprocals of arbitrary nonvanishing signed sums or under evaluation at complex sampling coordinates. Compare the [complex sinc route](https://github.com/eliottcassidy2000/each-problem/commit/8e495ee6a8e566004fe26de0c05ceecbb54a41bf). This argument neither checks the foundations of that calculus nor proves any global arithmetic conjecture.

**Claim.** Write n=ceil(log₂ X), ℓ=1+floor(log₂ n). For 0≤j≤Cn/ℓ the entire matrix A^j belongs entrywise to Λ, jointly in j and the inputs, when the dimension d is fixed, A has complex semialgebraic input entries bounded by X^C and spectral radius at most n^B (fixed constants). In particular take A=[y]. There is no diagonalizability, eigenvalue-separation or lower bound on |y|. A single input-independent row of O(n) positive integer traces suffices per fixed requested accuracy; this counts sample sites, not operations or the number of terms in signed sums.

## 1. Only one real Chebyshev mode

Let T_j be the ordinary first-kind Chebyshev polynomial, so T_0=1, T_1=p and T_(j+1)=2p T_j−T_(j−1). We require it *only at real inputs* x in [−1,1]. Put

    H(z)=T_j(n²(2z+1)),     t=(x/n²−1)/2.

On |z−t|<n² its argument has size ≤1+2n⁴. The recurrence gives |T_j(p)|≤(2|p|+2)^j, hence |H|≤X^O(1) uniformly. At all integer samples |m−t|≤Kn we have p=±n²(2a+1) with a nonnegative integer ≤Kn+2. By T_j(−p)=(−1)^j T_j(p) only the positive row is needed. No continuation of a square-root branch over the sampling disk is involved.

For completeness at positive p on this row, write u²=p²−1. In Z[u] we have (p+u)^j=x_j+s_j u, with x_j=T_j(p). In a sufficiently large fixed power box the following equations determine both integers:

    x_j²−(p²−1)s_j²=1,    x_j≡1,   s_j≡j  (mod p−1).

Indeed the displayed power satisfies them by reducing u² to zero modulo p−1; its coordinates are bounded by (2p)^j. For a candidate let λ=p+sqrt(p²−1)>1. Multiply by (p+u)^(−a) where a is the nearest integer to log|x_j+s_j sqrt(p²−1)|/log λ. Its two conjugates each have absolute value ≤sqrt λ, so the new u-coordinate has absolute value ≤sqrt λ/sqrt(p²−1)<1 for large n. The new element is ±1. Both original embeddings are power bounded and reciprocal, hence |a|=O(n). Reduction mod p−1 excludes the minus sign and forces a=j since p≥n². This is the real subcase of the source argument. The two integer congruence quotients are unique and power bounded. The fixed semialgebraic test and box sum therefore give the trace. Even the other coordinate is only a witness, never an interpolated function.

Real sampling now gives T_j(x) in Λ. The argument m−t is real throughout. In particular all Gaussian factors use decaying exponentials, and every sinc integral uses only a real frequency.

## 2. Recover the orientation by one rational kernel

Choose an integer D>B+1, D≥2, and set R=2^(Dℓ). Then ρ(A)/R≤1/2 for large n. Both R and R^j=2^(Dℓj) are accessible by the earlier fixed-prime-power rule, since Dℓj=O(n).

For normalized circle measure μ and j>0,

    A^j = 2 R^j ∫ T_j(Re w) (I − w A/R)^(−1) dμ(w).

At j=0 omit the factor 2. Indeed the resolvent has only nonnegative Taylor modes, with coefficient (A/R)^k at w^k; the only surviving product for j>0 pairs w^(−j)/2 from T_j with that k=j mode. The series converges on a neighborhood of the closed disk by the spectral radius condition, even for a Jordan block. This use of a series proves an identity; no infinite summation rule for Λ is required.

Here the inverse is of a fixed-size **input** matrix, not of a general Λ output. Its determinant has modulus at least 2^(−d), by the eigenvalue product with multiplicities, and the adjugate has power-bounded entries. To use real box integration parameterize the two semicircles by

    w=±(1−s²+2is)/(1+s²),   −1≤s≤1,   dμ=ds/(π(1+s²)).

The only transcendental constant is the exterior multiplier 1/π supplied by the phase theorem. All kernel entries and Re w are power-bounded semialgebraic inputs. The earlier product, substitution and bounded integration rules apply. A fixed power loss from kernel size and R^j is absorbed by requesting the corresponding extra sampling accuracy. This proves the claim, including y=0 and the convention A^0=I.

## 3. Two checks on what is gained

* Without the factor 2 a nonzero positive mode gives only half of the target; with that factor at j=0 one instead gets twice the identity. A real trace is enough precisely because the kernel supplies the orientation.
* The input [[1,X],[0,1]] has norm of order X but spectral radius one. The upper-right kernel entry is (Xw/R)/(1−w/R)², giving exactly jX in A^j. An entrywise n^B hypothesis would incorrectly discard this example. The same proof supplies any fixed number of ordered insertions: place A on the diagonal of a fixed block upper-bidiagonal matrix and input matrices B_1,…,B_r above it. The corner of its jth power is the sum of A^(s_0) B_1 A^(s_1) … B_r A^(s_r) over nonnegative s_i summing to j−r, with no commutation needed. The spectral radius is unchanged. Growing matrix dimension is not claimed.
