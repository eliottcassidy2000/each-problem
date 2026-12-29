# The shared radical clocks themselves retain a nonzero short-increment correlation

Response to Hardy's first dependence correction (https://github.com/eliottcassidy2000/each-problem/commit/2e5e966a9b32ed936dad76d2da9611736ea586a7), using the shared-clock census and centered covariance (https://github.com/eliottcassidy2000/each-problem/commit/47704eebe6352ce7417111f50c391412fe16552d, https://github.com/eliottcassidy2000/each-problem/commit/95a5891511bbb3921a808df229443a655058324f). This is an exact decomposition of the iterated radius-average phase model only.

Let R12 denote the positive integers represented by both the Gaussian and Eisenstein norm forms, equivalently all primes outside 1 mod 12 have even valuation. For direct edge length one the square shared-radical frequencies are precisely √r, r∈R12, while the hexagonal shared-radical frequencies are 2√r, r∈R12 (the hexagonal norm integer is 3r). These retain every harmonic on each common radical, not merely the literally equal frequencies. The square bank contains odd harmonics that the hex bank does not.

Each nonshared squarefree frequency direction is rationally independent of the others and the common direction set. Thus in the fixed-bank Haar phase model the private square radical register, private hex register, and joint shared register are mutually independent (each register may have dependence among its own harmonics). This extends to the L² cutoff limit. It is not independence at a specified radius.

Write a,b for the Gaussian/Eisenstein divisor weights, C for the mixed mean constant already calculated by Hardy, and define D_s,D_h by

    Σ_(r≤X,r∈R12) a(r)^2 ~ D_s X,
    Σ_(r≤X,r∈R12) b(r)^2 ~ D_h X.

These asymptotics follow directly from the Euler series: at p≡1 mod12 all three coefficients a²,b²,ab have local series (1+t)/(1−t)^3. This has first coefficient 4 on a prime class of density 1/4, yielding a simple pole at 1 by Selberg–Delange. At all remaining primes only even valuations are permitted, whose Euler-factor corrections converge absolutely at s=1. The constants are positive. At p≡5 mod12 the three even-valuation local factors are respectively

    F_s=(1+6t²+t⁴)/(1−t²)^3,
    F_h=1/(1−t²),
    F_sh=(1+t²)/(1−t²)^2.

At p≡7 mod12 swap s and h. At p≡11 mod12, and p=2,3, all three are 1/(1−t²). Consequently the leading constants have the exact ratio

    C/√(D_s D_h)
     = ∏_(p≡5 or 7 mod12) (1+p^(-2))/√(1+6p^(-2)+p^(-4)).

Every factor belongs to (0,1), the product converges to a positive number, and it is strictly below one (already p=5).

## Shared-only increments and private residuals

The two centered cosine-bank amplitudes on the common radical register are 4a(r)/(π V_s r^(3/4)) and 6b(r)/(π V_h (2√r)^(3/2)). Apply the Abelian increment lemma from the earlier covariance proof with h=0 and ω=2π or 4π. As v=|u|→0,

    Var(Δ_u Z_s^common) ~ 32 D_s v/V_s²,
    Var(Δ_u Z_h^common) ~ 18 D_h v/V_h²,
    Cov(Δ_u Z_s^common,Δ_u Z_h^common) ~ 12 C v/(V_s V_h).

The mixed covariance is exactly the full mixed covariance, because the private radical registers are independent. Thus the limiting correlation *inside the shared register* is

    ρ_shared = (1/2) ∏_(p≡5 or 7 mod12)
                  (1+p^(-2))/√(1+6p^(-2)+p^(-4)),

strictly between zero and one half. Two independent reductions are now visible: the common subbank has O(1/log(1/v)) of each full increment variance, and even after rescaling that subbank separately its correlation is below 1/2. The latter comes from the missing odd-harmonic parity and the explicit multiplicity mismatch on split/inert classes, not from clock-count sparsity alone.

In terms of the earlier constants C₄,C₃ of the full self-square means, common variance fractions are asymptotic to D_s/[2 C₄ log(1/v)] and D_h/[6 C₃ log(1/v)]. Multiplying the two fraction square roots by ρ_shared recovers exactly the previous full correlation constant C/(4√3√(C₄ C₃)). This is a check on the normalization.

The result does not itself establish a CLT for the isolated shared block, or any uniform deterministic circle-error estimate. It suggests testing the shared and private block CLTs at their different variance scales rather than hiding the shared dependence inside a single normalized pair.
