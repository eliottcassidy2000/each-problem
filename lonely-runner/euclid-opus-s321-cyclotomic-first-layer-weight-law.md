# Opus S321: cyclotomic first-layer measure, not uniform heptagon tokens

Pass195, final index3906. [THM882](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-882-cyclotomic-face-coherence-scalar.md), [THM736 Farey far-peel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-736-far-peel-disc-certificate-via-farey-three-gap.md). S321's cyclotomic support is the tight AP face, and its proposed OPUC coordinate needs the actual limiting measure, not just support. Roots S177 AP occupancy, S125 physical midpoint cells, S123 endpoint phase capacity, S115 class-vs-labelled entropy. Peer KPS hidden ternary ancestors and Lagrange profile-vs-class TV motivate preserving the measure on the face.

## Exact global AP Farey compiler
For n=N−1 and speeds 1,…,n, let G_λ={t∈[0,1]:||j t||≥λ for all 1≤j≤n}. Between consecutive Farey fractions a/b<c/d of order n (bc−ad=1, b+d>n), the good set is exactly the interval
 [a/b+λ/b, c/d−λ/d]
 when nonempty, of length (1−λ(b+d))/(bd). Indeed the endpoint constraints are necessary. For any p/q outside the Farey gap, write (p,q)=r(a,b)+s(c,d) in the unimodular basis. On the left s≤0,r≥1 since q>0; hence q t−p=r(bt−a)+s(dt−c)≥λ. On the right symmetric. There is no reduced fraction with q≤n strictly between a/b and c/d. This proves sufficiency even for strict constraints with the corresponding endpoint convention. Every coprime ordered denominator pair b,d≤n with b+d>n occurs exactly once (solve bc−ad=1 with 0≤a<b, 0<c≤d). Thus exact total measure
 |G_λ|= Σ_{b,d≤n, gcd(b,d)=1, b+d>n} (1−λ(b+d))_+/(bd).
This is the full piecewise-linear distribution and breakpoints at reciprocals of denominator sums, extending the source's fixed Farey slice. Degenerate zero-length intervals may be valid tight phases even if their volume is zero. No claim arbitrary speed sets have AP structure.

## First layer at the tight cyclotomic face
For 1/(N+1)<λ<1/N, only Farey gaps b+d=N survive, all primitive fractions p/N at their mediants. Let ε=1/N−λ, and b the left denominator, d=N−b. The surviving component around p/N extends EXACTLY ε/b to the left and ε/d to the right. The left denominator is the inverse p^{-1} mod N (p b−aN=1). Hence Lebesgue measure conditioned on G_λ converges as ε→0 to atoms at primitive p/N with weights
  W_N(p)=[1/b+1/(N−b)]/(2 H_N^*),
  H_N^*=Σ_{1≤j<N,gcd(j,N)=1}1/j.
The total volume in this first layer is exactly 2 H_N^* ε, not simply degree φ(N) times an unweighted width. More generally the p-th component length is fixed by its inverse residue, and conditional displacement /ε is uniform on [-1/b,1/(N−b)]. This is a scale-sensitive phase coordinate missing from the root support.

At N14 the two-point weights p=±1:495/1666 EACH; p=±3:143/1666 EACH; p=±5:195/1666 EACH. Total 1. The source μ6 face Φ14 is correct for AP, but **its natural safe-volume limiting measure is not uniform**. TV from uniform =652/2499≈.260904. The stabilizer of this weight record under multiplicative relabeling by units is exactly ±1: the uniquely largest weights occur at ±1 and those two must be preserved; conversely reflection preserves them. This holds at every N≥3 (when only two units, ±1 is the whole group). Thus cyclotomic support has all unit automorphisms while this canonical real probability measure forgets that symmetry except for reflection.

In OPUC terms, on the six atoms the degree-six monic orthogonal polynomial is Φ14 independently of positive weights (it vanishes on all support); the earlier coefficients depend on actual weights. The last Verblunsky coefficient is −1 because the monic polynomial has constant term1. An ordinary finite Blaschke product cannot itself have zeros on the unit circle; one needs the support polynomial or a paraorthogonal boundary formulation, not a literal interior Blaschke zero list. This is an exact correction to the proposed dictionary.

## Asymptotic separation of uniform token counts and safe volume
For prime N, let H=H_{N−1}. Compare W_N to uniform on nonzero p; inversion is a permutation of units. A weight exceeds uniform iff b(N−b)≤N(N−1)/(2H). Let k be the largest integer b≤N/2 satisfying this (k~N/(2H)). Overlap of the two probability measures is exactly
  1−TV = 2k/(N−1)+(H_{N−k−1}−H_k)/H.
Proof: for b≤k and b≥N−k choose the smaller uniform mass, and sum the actual symmetric weights on all remaining b's. Hence
 1−TV = [log(2H)+1+o(1)]/H,
so TV→1, despite the two distributions having exactly identical support at every prime order. This is a true asymptotic class/probability distinction, not an assumed relation to BSD or absolute shtuka.

## Checks
At N14, inverse denominators 1,3,5,9,11,13 and common numerator weights495,195,143,143,195,495 directly yield the stated p-permuted weights and TV. The Farey interval formula may be verified using integer endpoints and the usual Farey recurrence; the unimodular argument proves it uniformly for every N and every λ≥0. The exact first layer extends S321's half-turn/heptagon correspondence with the missing metric sidecar. It does not classify all thirteen-speed tight loci, and the full LRC14 conjecture remains open.
