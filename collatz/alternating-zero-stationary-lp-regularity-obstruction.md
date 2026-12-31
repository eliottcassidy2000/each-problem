# Alternating-zero stationary law: a uniform regularity obstruction in every L^p

The [exact Haar collision shell transfer](https://github.com/eliottcassidy2000/each-problem/commit/f4fb7573d749584b5bd3aa98967a8008ab713752) gives a squared L² lower ratio 111/637. [Shannon's dissipation bank](https://github.com/eliottcassidy2000/each-problem/commit/6475f0b7b712400c5750eaab40d1f48c44e3af6f) records the actual detail-energy ratios near .43. Here the same literal three-site renewal has a stronger *uniform modulus obstruction*, in all L^p including the supremum norm. This is for the stationary alternating-zero inverse-address law, not ordinary Collatz or its physical root-4 enumeration.

Let X=1+3Z_3, f_n normalized cylinder density at depth n (n ternary digits beyond the fixed first digit), f_0=1, and let d_n=f_n-f_(n-1) with coarse functions pulled back by projection. For 1<=p<=infinity set

    c_p = (( (48/37)^p+(36/37)^p+(27/37)^p )/3)^(1/p),
    c_infty=48/37.

Then for every n>=2,
    
    (37/91)c_p ||d_(n-1)||_p <= ||d_n||_p <= c_p ||d_(n-1)||_p.

In particular ||d_1||_infty=11/37, hence ||d_n||_infty >= (11/37)(48/91)^(n-1), at EVERY depth. The measure does not have a locally constant density at any finite depth. More strongly, if the measure has a density at all, it cannot admit a uniformly Hölder-alpha representative with alpha>log(91/48)/log3=0.5822422543..., nor a little-o modulus at the critical exponent. This is a *negative* regularity theorem compatible with bounded L² and full dimension.

## Proof
The stationary law is mu=(3/4)A_*mu+(1/4)B_*mu, A(x)=x/4, B(x)=1+3x/2. In the multiplicative cyclic chart x=4^t (mod 3^(n+1)), B maps the previous level bijectively to one ternary phase (t=constant mod3); A is a cyclic shift. The chart is compatible under every quotient, and B is compatible after removing the single phase. Partition the chart into consecutive 3-site groups starting at an injection and following A. Within each group, the stationary recurrence enforces ratios 1:a:a² where a=3/4. Let h_n be the group-average density. Thus the three relative multipliers of h_n are 48/37,36/37,27/37 with mean 1, and h_n=(27/64) S h_n+(37/64) G_n, where S shifts cyclic groups and G_n is a permutation of f_(n-1). This is precisely the peer's actual group chart.

When n>=2, projection to depth n-1 preserves the phase and commutes with group averaging, with S, and with the B-induced permutation. Subtract the pulled-back lower equation. Writing e_n=h_n-h_(n-1), r=27/64, gives

    (I-rS)e_n=(1-r)P d_(n-1),

with P the digit-compatible permutation on the groups (Haar is normalized). The three local multipliers are unchanged under projection, so ||d_n||_p=c_p||e_n||_p, including p=infty. Both P and S are isometries. By the triangle inequality,

    (1-r)||d_(n-1)||_p <= (1+r)||e_n||_p.

Conversely the inverse (I-rS)^(-1)=sum_(k>=0)r^k S^k gives ||e_n||_p<=||d_(n-1)||_p. Since (1-r)/(1+r)=37/91, both bounds follow. The p=2 lower squared constant recovers exactly 111/637, but the p=infty lower constant is 48/91 and yields the stronger regularity obstruction. At depth one the densities are exactly 48/37,36/37,27/37 and hence maximum deviation 11/37.

If f existed with a Hölder-alpha representative, any two points in the same depth-(n-1) cell differ by 3-adic distance at most 3^(-n). The child and parent means can differ by no more than the oscillation of f on that parent. Thus ||d_n||_infty<=C 3^(-alpha n), which is inconsistent with the explicit lower envelope whenever 3^(-alpha)<48/91. The same argument prohibits a little-o bound at equality. Analogously a necessary condition for a density with L^p translation modulus O(3^(-alpha n)) is alpha<=log(91/(37c_p))/log3: conditional expectation difference can be written as a normalized average of translations inside the parent subgroup, then bounded by Minkowski. No L^p existence is implied.

The archive's [Rule 90 Fibonacci aperture modulus](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-rule90-aperture-tail-sharp-fibonacci-reset.md) distinguishes a uniform modulus from fixed-orbit estimates. The [Pascal dyadic cusp mantissa](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-pascal-repair-cusp-dyadic-mantissa.md) cautions against fitting one decay coefficient at different scales. The [unit-deficit one-sided curvature](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-gilbreath-deficit-unit-one-sided-regularity.md) is a distinct case where a scalar rate can be regular while its next derivative is not. In the present setting the lower bound is an actual all-depth obstruction and does not rely on the apparent .42-.44 ratio in the finite energy bank. The missing positive result remains an upper tail estimate for the actual stationary law or a suitable weaker integrability certificate.
