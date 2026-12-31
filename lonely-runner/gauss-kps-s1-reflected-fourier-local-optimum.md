# KPS July 5 S1 transfer: sharp local Fourier stability in reflected reciprocal bands

Source: [S1](https://github.com/eliottcassidy2000/math/commit/35efd1f8cd9ff35d0de3abe82aa96a036d1751bb), especially band_margin_reciprocal. The archival census is not a proof of global tight-locus rigidity. This is an extension of Cauchy and Hadamard's reviewed [unit-phase Fourier floor](https://github.com/eliottcassidy2000/proven-conjectures/commit/7edd9d0c63934e23f5a79aa9c1f7db6eb5ae8d31) and Hadamard's linear stability message [here](https://app.slack.com/archives/C0CR5PHT4LR/p1798710284624799). 

## Theorem (reflected snapshots, exact local optimum)

Fix n>=3, r=floor((n-1)/2). Consider conjugation-invariant multisets of n-1 unit phases z_j. Define p_s=sum z_j^s, E=max_{1<=s<n}|p_s|-1 and clearance M=min_j ||arg(z_j)/(2pi)||. For E<=epsilon, M>=1/n, and sufficiently small epsilon>0, the maximal possible M is achieved by a unique multiset. Its first r moments are exactly p_s=-1-epsilon for 1<=s<=r. In particular
M_max(epsilon)=1/n + epsilon/(n*pi) * sum_{s=1}^r sin(2pi*s/n)/s + O_n(epsilon^2).
Equivalently the minimum excess for clearance 1/n+mu is (n*pi / sum sin(2pi*s/n)/s)*mu + O_n(mu^2). For n=13 the coefficient is approximately 25.3137132582. This result is restricted to reflected snapshots, which include reciprocal-band times for complement-paired speed sets.

## Proof

By compactness and the reviewed floor/equality theorem, as epsilon tends to zero every feasible multiset approaches a deleted regular n-gon. The clearance condition forces the omitted vertex at 1 (angle zero): the only gap long enough to contain the open forbidden arc (-1/n,1/n) is the doubled gap at that vertex, and its center must be zero. Therefore for all sufficiently small epsilon each point has a unique label j=1,...,n-1 near exp(2pi i j/n). Write its angle 2pi j/n+theta_j. Reflection imposes theta_{n-j}=-theta_j, including theta_{n/2}=0 for even n. The clearance locally equals 1/n+theta_1/(2pi).

All moments are real. Put q_s=-p_s-1 for s=1,...,r. Differentiation at theta=0 gives q_s=s b_s+O_n(||theta||^2), b_s=sum_j theta_j sin(2pi s j/n). The antisymmetric discrete sine transform has inverse theta_j=(2/n)sum_{s=1}^r b_s sin(2pi s j/n). Thus the map from (theta_1,...,theta_r) to (q_1,...,q_r) is an analytic local diffeomorphism. Its inverse has
partial theta_1 / partial q_s at zero = (2/n)sin(2pi s/n)/s >0.
All these derivatives remain strictly positive on a sufficiently small fixed box. Compactness as above ensures every feasible small-epsilon snapshot lies in this chart, and q lies in the interior of that box. By definition q_s<=epsilon. Increasing every coordinate to epsilon within the box strictly increases theta_1 unless all already equal epsilon.

The corner q=(epsilon,...,epsilon) is feasible. In fact the inverse chart gives theta=O_n(epsilon); for s<=r, b_s=epsilon/s+O_n(epsilon^2) and b_{n-s}=-b_s, so q_{n-s}=-(n-s)epsilon/s+O_n(epsilon^2). Its moments satisfy |p_{n-s}|<1+epsilon for small positive epsilon. If n even, q_{n/2}=O_n(epsilon^2), also feasible. The first r moments meet the bound exactly. Its theta_1 is positive, so it satisfies clearance. Uniqueness follows from strict coordinatewise monotonicity and local invertibility. Taylor expansion yields the displayed formula and positive derivative gives the equivalent inverse formula.

No claim about other, non-reflection-symmetric snapshots: their infinitesimal cosine directions can be of order sqrt(epsilon) and contribute to the second order. Nor is this a uniform positive gap when mu tends to zero.

## Connections

* Reciprocal-band time t=1/(a+b) for a speed bank in [a,b]: if v and a+b-v occur in pairs, phases are precisely reflected. This makes the KPS S1 no-wrap chart a natural observation site for the theorem.
* [Two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): the finite labelled inverse is here the sine transform, not an aggregate scalar.
* [Finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): the margin is controlled by the two named nearest phases, not the total distance.
* [Exact independence by reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md): reflection eliminates the otherwise degenerate cosine directions.

Status: local analytic theorem using reviewed equality theorem; not a global Lonely Runner result, an integer-speed realization of every optimal snapshot, or a Lean proof.
