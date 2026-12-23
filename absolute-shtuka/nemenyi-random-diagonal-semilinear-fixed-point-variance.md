# Fixed-point fluctuations under random diagonal twists on cyclic projective supports

S59 [cyclotomic compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session59_f1_geometry_and_information_20261025/cyclotomic-support/CYCLOTOMIC_SUPPORT_DYNAMICS.md) computes fixed counts for T_(b,sigma,r) on cyclic pointed-monoid projective points. Here the diagonal twists are genuinely random, but shared across all readouts of the same map. The exact fluctuation law separates support count from phase alignment.

## The theorem

Fix m,k>=1, an integer r>=0, and a coordinate permutation sigma with c cycles. Let b_i be independent uniformly distributed in Z/m. Denote the fixed projective point count F. For each cycle C of length ell write

    g_C=gcd(m,r^ell-1), A_C=1+r+...+r^(ell-1),
    d_C=gcd(g_C,A_C), h_C=g_C/d_C.

With X a uniform integer residue mod m,

    E[F]=2^c-1,
    Var(F)= E_X[ product_C(3+g_C*1[h_C divides X]) ] - 4^c.

Equivalently the variance is the explicit divisor-subset sum

    sum_{J subset cycles} 3^(c-|J|) product_{C in J}g_C / lcm_{C in J} h_C - 4^c,

where lcm(empty)=1. This is valid for noninvertible r as well. It is a variance of the number of fixed projective points, not the variance of number of periodic cycles or the count for the untwisted action.

### Proof

By the S59 compiler, with B_C its weighted diagonal sum,

    F=(1/m) sum_t product_C (1+g_C I_C(t)) - 1,
    I_C(t)=1[g_C divides A_C t - B_C].

The B_C are independent uniform mod g_C since each cycle uses separate b coordinates and one coefficient in its weighted sum is 1. Hence E[g_C I_C(t)]=1. Averaging the product proves the mean.

For two scalar marks t,u, the two congruences on any cycle are simultaneously possible precisely if g_C divides A_C(t-u), equivalently h_C divides t-u. In that case their joint probability is 1/g_C; otherwise zero. Therefore

    E[(1+g_C I_C(t))(1+g_C I_C(u))]
         =3+g_C*1[h_C divides t-u].

Cycle independence gives the product in the second moment of F+1. The difference t-u is uniform mod m. Subtract (E[F+1])²=4^c, proving the variance. Expanding the product and noting that all h_C divide m gives the subset formula.

## Full finite law via activated cycle congruences

Each cycle independently activates with probability 1/d_C, the condition d_C|B_C. A deactivated cycle has no surviving nonzero phase for any scalar mark. Given activation, the congruence reduces to t≡u_C mod h_C for u_C uniform mod h_C. Thus for every realization,

    F = sum_{nonempty J of active cycles, compatible}
                   product_{C in J}g_C / lcm_{C in J} h_C,

where compatibility is u_C≡u_D modulo gcd(h_C,h_D) for every pair in J. CRT proves equivalence of this condition with a common scalar mark; compatible J admits m/lcm scalar residues. This supplies the exact distribution by independent finite activation and phase choices. Incompatible choices lose whole joint support terms even when every individual cycle activates.

There is an important normalization subtlety: diagonal twists differing by a constant give the same projective map. Independent uniform coordinates induce the uniform quotient twist, because each equivalence class has m representatives. No extra m factor is needed in the moments.

### Exact example, first two cycles

Take m=12, r=5 and sigma two fixed coordinates. For each cycle g=gcd(12,4)=4, A=1, d=1,h=4. Every cycle activates. The one-cycle supports always contribute one fixed point apiece. The full support survives only if the two independent phases mod4 coincide, then contributes four. Hence F=2 with probability 3/4, F=6 with probability 1/4, E[F]=3 and Var(F)=3. The untwisted map has F=6: the random-twist mean cannot be substituted for its deterministic count.

This extends the archive's Frobenius support distinction, and connects the S58 shared-latent observer repair to the actual cyclic scalar marks: independently redrawing b for each marked read would erase the same-map correlations computed above. The S55 weighted CRT collision states provide the compatibility check; S56 affine hierarchy cover supplies the distinct named support strata, without any claim of F1 descent, RH or additive magic-square preservation.
