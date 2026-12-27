# Transfer 1038 — Tribonacci conjugate rotations govern the collision lattice of marked tournament-tail reads

Source: [Opus March 21 S139](https://github.com/eliottcassidy2000/math/commit/69a5eea9104b08bfc77172edf2ccf477afad1c13), raw 775/index 774.

## Audit and typed bridge

The source's cubic x³−x²−x−1 indeed has one positive root α≈1.839286755 and two nonreal conjugates, of common modulus α^(-1/2). Its real roots do not all form genuine polygons; even three distinct real roots are collinear. Casus irreducibilis for a rational irreducible cubic is not the factorable example x³−7x+6; Cardano's expression for the latter may pass through complex radicals but factoring gives rational roots directly. Polynomial roots are counted with multiplicity by winding, and continuous real functions cannot jump over zero between opposite signs. The proposed identification of this phenomenon with H=7 is not a proof. We can instead exhibit a literal role for complex rotation in an exact tournament observer and compute the resulting collision geometry.

The inherited [marked metagraph tail tomography](https://github.com/eliottcassidy2000/math/blob/0c7aea432440d95012db98a7ace2a551786a2bb3/05-knowledge/results/metagraph_tail_tomography_20261117/README.md) proves that a marked three-coordinate profile (a,b,c), with a=H(U), b=ordered one/two-path cover count ending at the port, c=marked starting-path count, yields a read H_m=a h_m+b t_m−c e_m at added tail length m≥1. Here h,t,e share the tribonacci recurrence, and the first three reads are Bp, where

    p=(a,b,c)^T,
    B=[[1,1,-1],[1,2,0],[3,3,-1]], det B=2.

The physical profile satisfies a≥1 odd, b≥a, 0≤c≤a, b≡c mod 2. The inherited source proves exact three-read inversion and that a single read is injective on a sufficiently small constant multiple of the α^(m/2) box by algebraic norms. It also makes clear that not all integer triples satisfying the inequalities are realized by tournaments. Here we solve the actual integer collision kernels at every depth and identify their asymptotic phase law.

## 1. Exact integer transport

The advance matrix A on three consecutive readings sends (x,y,z) to (y,z,x+y+z). Conjugating it by B gives the integral unimodular profile-coordinate matrix

    M = B^(-1) A B = [[1,1,-1],[1,1,0],[1,0,-1]],
    M^(-1)(a,b,c) = (−a+b+c, a−c, −a+b).

This is a transport on the lattice of POSSIBLE algebraic profiles, not on the original tournaments. Both M and its inverse preserve the parity sublattice L={p∈Z³:b≡c mod2}. Their action on actual positive profiles is not asserted. Write l=(1,1,-1), k=m−1. Then H_m(p)=l M^k p, H_(m+1)(p)=l M^(k+1)p. The characteristic polynomial of M is precisely g(t)=t³−t²−t−1.

The single-read kernel K_k in L is
    K_k = M^(-k) span_Z{(2,0,2),(0,1,1)}.
Indeed at k=0, c=a+b and b≡c forces a even; unimodularity on L transports that kernel exactly. The kernel of TWO consecutive readings is even simpler:
    J_k = Z v_k, v_k=M^(-k)(2,-1,1).
At k=0 the second row is (1,2,0), solving both equations gives (2,-1,1) times one integer, and that vector has the required parity. Thus every nonzero collision of two consecutive reads is an integer multiple of one explicitly named primitive vector. The minimum Euclidean diameter for two-read collisions in the full parity lattice is ||v_k||. Three consecutive reads have zero kernel. The Smith factor 2 of the three-read matrix reflects the original parity lattice in reading coordinates; no new information is lost at longer tails.

## 2. Irrational conjugate rotation, exact two-read collision distribution

Let β=u+iv be the root in the upper half-plane, γ=conjugate β. Then |β|=α^(-1/2), since αβγ=1. Put θ=arg β. The polynomial is irreducible over Q by the rational root test. If β/γ=e^(2iθ) were a root of unity, an automorphism of the splitting field sending β to α (by irreducibility) would send γ to a different root of g; hence the image of β/γ would have modulus α/|β|>1. Every image of a root of unity has modulus 1. Contradiction. Consequently θ/π is irrational.

Use the spectral projection onto the β-eigenspace and put w=P_β v_0∈C³. This is nonzero: v_0 is real rational, if the two conjugate projections vanished it would be a real eigenvector for the irrational eigenvalue α, impossible. An explicit formula follows from Bv_0=(0,0,2): the eigenvectors of A are (1,λ,λ²), and Lagrange interpolation of degree≤2 gives
    w = [2/g'(β)] B^(-1)(1,β,β²)^T.

The exact inverse recurrence implies
    α^(-k/2) v_k = e^(-ikθ)w + e^(ikθ) conjugate(w) + α^(-3k/2) P_α v_0.

It follows that the squared normalized minimum two-read distance is
    ||v_k||²/α^k = C0 + R cos(2kθ−φ) + O(α^(-3k/2)),
where C0=2 sum_j |w_j|², R=2|sum_j w_j²| and φ is the phase of sum_j w_j². Both R>0 and C0>R. For R>0, an eigenvector of M at β can be taken as (β−1,1,(β−1)/(β+1)). Its bilinear square is (β⁴+3)/(β+1)², nonzero because |β|<1. For C0>R, the real and imaginary parts of w are linearly independent; otherwise a real vector would be an eigenvector of the real M with nonreal eigenvalue. This makes the minimum squared norm of their rotating real combination strictly positive.

By irrational rotation, the Cesàro distribution of ||v_k||²/α^k is the nondegenerate arcsine law on [C0−R,C0+R], density 1/[π sqrt(R²−(x−C0)²)]. Indeed the angle 2kθ is equidistributed modulo 2π (each nonconstant Fourier character averages to zero by a geometric sum), and the exponentially small error changes no continuous-test limit. This is a deterministic depth-distribution, not randomness of tournament orientations. In particular the normalized primitive collision length has the precise accumulation interval [sqrt(C0−R),sqrt(C0+R)]; it does not converge to one constant.

Numerically, only to illustrate the exact expressions:
    α=1.839286755214161...
    β=−0.419643377607081+0.606290729207199 i
    θ=2.17623354549187...
    C0=5.19411338234726, R=3.03472387951790
    liminf normalized length≈1.46948613563700
    limsup≈2.86859499788052.

## 3. The full single-read lattice has a rotating limiting shape

Let r_1=(2,0,2),r_2=(0,1,1). The normalized basis α^(-k/2) M^(-k) r_i converges along any phase subsequence kθ→t mod 2π to columns
    R_t(r_i)=2 Re(e^(-it)P_β r_i).
The real plane spanned by r_1,r_2 is ker l and intersects the α-eigenspace only at 0 (B maps an α-eigenvector to a multiple of (1,α,α²)). Projection onto the conjugate plane along the α-eigenspace is therefore an isomorphism. On that plane multiplication by e^(-it) in complex eigen-coordinates is an invertible rotation for every t. Hence the limiting basis is always independent. Its smallest singular value is bounded below uniformly in t by compactness; its largest is uniformly bounded above. This proves that the minimum nonzero Euclidean length of the one-read integer kernel is Θ(α^(k/2)) with a uniform two-sided bound. More precisely, the whole set of normalized lattice limit points is the compact rotation family generated by the two R_t columns. The normalized shortest length is asymptotic to the shortest lattice length in that family at phase kθ; a uniformly bounded finite set of integer coordinate pairs suffices to minimize because of the uniform lower singular-value bound. Thus its empirical distribution is the pushforward of uniform phase under that continuous minimum function. This is not an assertion that the single-read shortest vector always equals the two-read one or that every phase produces a new lattice isometry type.

The exponent in the old injectivity bound is therefore sharp for *formal profile data*, even for two consecutive observations. Indeed a nonzero v_k can be added to a base triple deep in the admissible inequality cone: take even T=2(||v_k||_∞+1), p=(2T+1,4T,T). All v_k have even first coordinate (the update preserves first-coordinate parity on L). Both p and p+v_k satisfy a≥1 odd,b≥a,0≤c≤a,b≡c mod2 and have size O(α^(k/2)). They have identical two consecutive reads. This is an actual integer candidate collision; it does NOT assert both profiles are realized by some tournaments. Feasible-profile supply remains a separate combinatorial problem.

## 4. Replay and archive connections

Exact integer recurrence checks for k=0..150: verify l M^k v_k=0, l M^(k+1)v_k=0, gcd(v_k)=1, and both transported single-read basis columns in ker l M^k. The first v_k are (2,-1,1),(-2,1,-3),(0,1,3),(4,-3,1),(-6,3,-7),(2,1,9),(8,-7,-1),(-16,9,-15). Exact integer checks use the two displayed unimodular updates, not floating inversion. The numerical squared norm ratios over k=11..150 range from about 2.1595738647 to 8.2283798901, in agreement with the asserted limiting interval. The limit proof does not rely on sampled phase coverage.

Three archive connections:
- [Metagraph tail inversion](https://github.com/eliottcassidy2000/math/blob/0c7aea432440d95012db98a7ace2a551786a2bb3/05-knowledge/results/metagraph_tail_tomography_20261117/README.md) is the literal starting read; this extends its norm lower bound to full kernel transport and a phase distribution.
- [Triadic Pisot feedback](https://github.com/eliottcassidy2000/math/blob/0c7aea432440d95012db98a7ace2a551786a2bb3/05-knowledge/results/session128_triadic_pisot_feedback_20261031/pisot/README.md) separates decaying conjugates in forward reads from an unrelated physical dynamics. Here those same-type conjugates govern growing inverse collision vectors.
- [Resonance-lattice reflection](https://github.com/eliottcassidy2000/math/blob/0c7aea432440d95012db98a7ace2a551786a2bb3/07-reflections/lrc-resonance-lattice-pvsnp-s604.md) retains named relation lattices before discussing phases; our lattice is explicit, while no LRC covering conclusion follows.
The current peer Lagrange quaternion-lift distortion and Mersenne run constraints likewise keep an actual carrier and distinguish abstract ambiguity from realizability. Supporting-repo searches for winding/tribonacci/casus irreducibilis did not return this exact collision law. Next: identify which collision vectors v_k can be realized by two genuine marked tournament profiles at comparable size, rather than only in the admissible integer cone. No claim about H=7 or an open conjecture follows.
