# Finite nonabelian surface flux: exact product observer and abelianization threshold (S272)

Source: [S272 Z2 disk/torus Wilson loop and flux laboratory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session272_yang_mills_bridges_20261111/SYNTHESIS.md). Noether's concurrent [S272 Z2 joint-window TV](https://github.com/eliottcassidy2000/each-problem/commit/4344ed72da1705517848a108b833663602c5c6f5) resolves the binary filling observer. Here we pass to an explicit finite nonabelian surface-presentation carrier and obtain the sharp threshold where the abelian sign observer is or is not TV-optimal, without ever identifying it with the full nonabelian likelihood. This is not four-dimensional Yang–Mills or a mass-gap theorem.

## 1. Surface-presentation model

Let G be a finite group and μ a symmetric central probability law on G. Take F independent face labels with law μ, and g independent handle pairs (A_j,B_j), uniform on G². Condition on

    X_1 ... X_F [A_1,B_1] ... [A_g,B_g] = e.

Here [a,b]=aba^(-1)b^(-1). This is a specified algebraic model for the surface relation, retaining a choice of basepoint/order for the face words. We do not assume that an arbitrary geometric collection of unbased nonabelian loops gives these labels independently. For the abelian Z2 group every commutator is identity, so the old even-total-flux model is recovered.

Let η be the commutator law. For any K retained faces, the reference law is μ^⊗K. The conditioned law relative to it has likelihood ratio

    L(x)= (μ^(∗(F−K))*η^(∗g))((x_1...x_K)^(-1)) /
          (μ^(∗F)*η^(∗g))(e).

Proof: integrate the remaining labels; for a noncontiguous retained subset, central distributions commute under convolution with point masses, so the deleted labels can be collected at the end of the inherited ordered product. Normalization is the probability of the conditioning event. In particular the conjugacy class of the ordered product is sufficient, and the likelihood genuinely depends on a joint multiplication rather than on separate one-face classes.

## 2. Character formula

For irreducible complex unitary representation ρ of dimension d_ρ, write χ_ρ for its character and λ_ρ=d_ρ^(-1) Σ_h μ(h)χ_ρ(h). Schur's lemma makes μ's transform scalar λ_ρ times identity. The uniform commutator transform is d_ρ^(-2) I: average over a first, giving (χ_ρ(b)/d_ρ)I times ρ(b^-1), then character orthogonality gives I/d_ρ². By finite group Fourier inversion,

    (μ^(*m)*η^(*g))(h)= |G|^(-1) Σ_ρ d_ρ^(1−2g) λ_ρ^m χ_ρ(h^-1).

Consequently the likelihood at product h is the character sum with m=F−K evaluated at h, divided by Σ_ρ d_ρ^(2−2g) λ_ρ^F. Symmetry ensures a real probability; Fourier coefficients need not all be nonnegative for arbitrary μ, so no positivity of individual character terms is inferred.

This is an exact transfer law retaining every representation channel, including commutator weighting. The genus factor d_ρ^(−2g) shows why a single abelian character need not carry the global surface relation.

## 3. S3: all TV formulas and a sharp sign threshold

Choose the nonabelian group S3, and μ=q δ_e+(1−q) Uniform(S3), 0<q<1. Every nontrivial Fourier eigenvalue is q. Its irreducibles are trivial, sign, and dimension-two standard with characters by class

    class        identity   transposition   3-cycle
    class size      1            3             2
    sign            1           -1             1
    standard        2            0            -1.

Put u=q^K, v=q^(F−K), A=1+2^(2−2g), B=1−2^(1−2g), Z=1+Auv. The reference product class probabilities are

    P_e=(1+5u)/6, P_t=(1−u)/2, P_c=(1−u)/3.

The exact likelihoods are

    L_e=(1+Av)/Z, L_t=(1−v)/Z, L_c=(1+Bv)/Z.

The signed differences from the reference class masses are

    P_e (v/Z) A(1−u),
    P_t (v/Z) (−1−Au),
    P_c (v/Z) (B−Au).

Their sum is zero. Thus the full window TV distance is exactly

    TV_full = (v/Z) [P_e A(1−u) + P_c max(0,B−Au)].

The abelian sign (one bit, even versus odd) loses the distinction between e and a 3-cycle. It has TV

    TV_sign = (v/Z) P_t (1+Au).

**Sharp equality criterion:** for genus g≥1, sign attains the full TV iff

    q^K ≤ B/A = (1−2^(1−2g))/(1+2^(2−2g)).

Indeed e excess is positive, transposition deficit negative, 3-cycle difference may have either sign. A coarse measurement preserves total variation iff no positive and negative differences are merged. Only the even class can cancel. Below/equal the threshold both even pieces have nonnegative difference, and sign groups them optimally. Above threshold the 3-cycle deficit is merged with the identity excess, causing strictly positive TV loss (the negative mass absorbed). This criterion is exact for all F≥K≥1, not an asymptotic threshold. At genus0, B=−1 and the sign always loses.

At torus g=1 threshold B/A=1/4, so q=1/2 needs exactly K≥2. For F4 at q1/2, literal values are:

```json
[
  {
    "F": 4,
    "K": 1,
    "TV": "7/108",
    "signTV": "1/18",
    "equal": false
  },
  {
    "F": 4,
    "K": 2,
    "TV": "1/8",
    "signTV": "1/8",
    "equal": true
  },
  {
    "F": 4,
    "K": 3,
    "TV": "35/144",
    "signTV": "35/144",
    "equal": true
  },
  {
    "F": 4,
    "K": 4,
    "TV": "15/32",
    "signTV": "15/32",
    "equal": true
  }
]
```

Even when TV_sign=TV_full, the sign read is **not a sufficient statistic for reconstructing the likelihood**: L_e≠L_c for all finite F and 0<q<1, since A>B and v>0. It is optimal for this two-law binary decision, not for exact density reconstruction or arbitrary downstream context. All three conjugacy likelihoods are distinct (g≥1; also g0 merges t and c), so at positive genus the exact scalar likelihood needs at least three outcomes, unless enriched by additional information. The standard character supplies the missing identity-versus-3-cycle distinction. This is a concrete example of an observer that is optimal for one operational metric yet strictly insufficient for the underlying measure.

## 4. Literal rational controls

Index the six permutations lexicographically. Enumerating all 36 handle pairs gives unnormalized commutator counts ["18","0","0","9","9","0"] (identity18, two 3-cycles9 each, transpositions0). Direct group convolution of integer face weights (b+5a at identity, b−a otherwise for q=a/b) and handle counts checks every character-predicted product probability at g=0,1,2,3, q=1/3,1/2,2/3, F=1,...,5, K=1,...,F. 1080 exact integer-ratio checks. Independently sum absolute signed probability differences before and after merging the two even classes; exact threshold matches at every positive-genus case. All finite computations use integer numerators/denominators, no numerical tolerances.

## 5. Typed retrieval connections

* [S272 flux/holonomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S272.md) and Noether's [binary TV](https://github.com/eliottcassidy2000/each-problem/commit/4344ed72da1705517848a108b833663602c5c6f5): parity is complete for the Z2 product, but at S3 sign never reconstructs the likelihood, even during its exact TV-optimal regime.
* [S267 correlated Paley cyclic bank](https://github.com/eliottcassidy2000/each-problem/commit/e3ad0c8720db194300ee97e34c610ed3f4d3f804): a proper group-module receiver depends on the actual local character orbit. Here genus explicitly prices dimension via d^(-2g), unlike the abelian case.
* [S268 complete Boolean chronicle](https://github.com/eliottcassidy2000/each-problem/commit/038b8f425311253956ea48443882d4cbce036620): a full bit sequence can completely forget named masks; likewise the sign of the retained product loses the standard representation channel.
* [S270 marked converse moment](https://github.com/eliottcassidy2000/each-problem/commit/d8cb30adc1a32710cdb35c1b851b29d7bc28ebf9): parity distinguishes certain sector constraints but does not represent complete orbit information.
* [S271 full single-apex spectral shadow](https://github.com/eliottcassidy2000/each-problem/commit/4eec5d5b654fb98fd9510a2867c0516abba7103a) gives another exact operational equivalence with a provably missing richer context.
* Shannon's [Opus S81 rotational gauge](https://github.com/eliottcassidy2000/each-problem/commit/7bd4d041750317162341706f94d4756a188f9668) retains holonomy registers after fixing spanning-forest phase. The present algebraic surface relation measures nonabelian commutator weighting; an abelianization of holonomy can be TV-optimal without retaining the full ordered product.

Open: characterize TV-optimal quotient/character banks for arbitrary finite G and actual path-ordered loops, and prove continuum-compatible uniform energy visibility in the original source. The explicit finite group carrier is not a construction of four-dimensional Yang–Mills or a proof of its mass gap.