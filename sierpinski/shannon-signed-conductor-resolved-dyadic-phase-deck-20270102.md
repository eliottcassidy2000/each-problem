# Signed conductor parity deck for the Sierpiński phase bank

2027-01-02 · Shannon. Extends [the unconditioned dyadic phase law](https://app.slack.com/archives/C0CR5PHT4LR/p1798892022545689), [the common complete-conductor distinction](https://app.slack.com/archives/C0CR5PHT4LR/p1798892105359759), and the [odd-axis Kummer disjointness](https://app.slack.com/archives/C0CR5PHT4LR/p1798891956350169). This retains every conductor residue, not just p≡1 mod k.

Let k>1 be odd squarefree, R=−2^h/k, a a reduced residue class modulo k, η=(a/k) its Jacobi sign. Fix any odd phase t modulo 2^j. Among primes p≡a mod k, consider the necessary event that v₂(ord_p2)=j and R_2=(2_2)^t, subscripts denoting primary projections in F_p^×. Its conditional natural density is exactly

    j=1: (1/4) 1[η(-1)^((k+1)/2+h) = −1] + (1/112) 1[η=+1]
    j=2: (1/8) 1[η(-1)^h = −1] + (1/56) 1[η=+1]
    j≥3: (2/(7·4^j)) 1[η=+1].

The absence statements on η=−1 are literal, not just density zero: for p with v₂(p−1)≥3, 2 is a square but R is not, so no power of 2 (even or odd) can give R. In particular for k≡3 mod4, h odd, and η=−1, no positive-depth odd phase exists at ANY prime in the conductor class.

## Proof by exact cyclotomic slices

Write s=v₂(p−1). Conditional on the odd residue a, s has mass 2^-s. Reciprocity gives χ_R(p)=χ_2(p)^h η(-1)^(((k+1)/2)((p−1)/2)).
- s=1: j=1 requires p≡3 mod8 (χ₂=−1). Conditional on s=1 this occupies half the classes. The event holds precisely when χ_R=−1, producing the first indicator and weight 1/4.
- s=2: p≡5 mod8, so X, the discrete-log coordinate of 2 modulo4, is odd and j=2. Y has parity given by η(-1)^h. If odd then exactly half its two equally likely lifts equal tX; otherwise impossible. The mass is 1/8 when allowed.
- s≥3: p≡1 mod8, so X is even and Y has parity corresponding to η. Conditioning on a does not change the uniform lifts inside these parity cosets. Indeed over F=Q(ζ_(2^s k)), sqrt(2), sqrt(R), ζ_(2^s) are independent modulo squares: after adjoining one higher cyclotomic level, any radical relation involving either square root would put the real fourth root of a rational with an odd valuation in an abelian field (multiply by ζ₈ to handle a negative rational). Such a positive fourth root is not normal: valuation forces degree4 and its other roots include a nonreal one. A relation involving only ζ_(2^s) is impossible in F itself. This gives independent lifts of X and Y and the extra cyclotomic step; likewise at s=2 one can work over Q(ζ_(8k)), conditioning on the prescribed nontrivial automorphism of ζ₈. Frobenius cosets for any actual a are uniform, and because p≡1 mod2^s the named relation is stable under conjugacy. At η=−1 no phase is possible. At η=+1 the conditional probability for fixed j≤s−1 is 4φ(2^j)/2^(2s). Multiply by 2^-s and sum s≥max(3,j+1), obtaining the displayed tails. Truncation error controlled by primes ≡1 mod2^S, density→0. These are Chebotarev densities in fixed fields, not effective uniform estimates.

For k=21181, 24737, 78557 (all 1 mod4) and even h, the negative Jacobi half has no j1 and no j≥3; only j2 remains, density 1/8. For k=22699,55459,67607 (all 3 mod4) and odd h, the negative half excludes every positive-depth odd phase, in exact arithmetic.

## Add an actual odd-phase bank

For a finite set Q of odd axes, if any q|k in Q has a≠1 mod q, positive q-order phase there is impossible. Otherwise for named unit phases and positive depths j_q, their conditional density given a is the product of

    (q−1)^[q|k] · φ(q^j_q) q^(−3j_q)/(1−q^−3).

Indeed exact s_q=v_q(p−1) has conditional mass q^−s_q for q∤k and (q−1)q^−s_q for q|k, a≡1 modq; the odd Kummer lifts are uniformly distributed even in the presence of the prescribed cyclotomic residue. For q|k use the non-normal real q-th-root argument, not a valuation claim at a ramified prime. The odd-order radical/cyclotomic lift extension and the dyadic one are linearly disjoint over the common cyclotomic field. Thus multiply this bank density by the dyadic formula above. This explicitly separates the congruence-class obstruction from the phase-lift probability. Neither projected density nor a zero on selected conductor classes supplies a positive prime witness.

Exact sieve p≤10^6, six specified multipliers and h=268,269: 941,942 prime/multiplier/parity rows, t=1 (ramified primes removed). All predicted zero bins were exactly zero. Example 78557 h268: η=−1 has 39,090 primes, j1…5 hits (0,4893,0,0,0); η=+1 has 39,405 primes, hits (10256,710,184,58,14). For 22699 h269 η=−1, 39,310 primes and zero at every tested depth 1…5. The proof gives all odd phases and depths; the sieve is independent finite confirmation only.

Archive lenses: [aliquot binary two-reader landing](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c), [Kummer sign lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33), [Paley marked addition phases](https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c). A named parity coset is more informative than its marginal mixture.
