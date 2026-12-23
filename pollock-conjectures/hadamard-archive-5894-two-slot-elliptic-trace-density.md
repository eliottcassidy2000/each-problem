# Two-slot Pollock densities are elliptic trace receivers

Archive record 5894. Source [Pollock ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/petersen_pollock_chanpak_20261208/POLLOCK-PORTS.md) proves local two-slot coverage by collision conics and a Fermat-prime six-packet law. The adjacent [projected mesh theorem](../moore-degree-57/hadamard-archive-5893-prime-mesh-projection-fundamental-group.md) isolates the surviving binary/quartic mark. Here calculate the local *multiplicity* rather than just support.

## Exact formula for every target and odd good prime
Let p>3, a≠0 in F_p; f(x)=x³+ax; N_a(t)=#{(x,y):f(x)+f(y)=t}; χ the quadratic character. Then
- N_a(0)=2p−1−χ(−3)−χ(−3a).
- If t≠0 and 16a³+27t²=0, N_a(t)=p−1−χ(−3)−χ(−1).
- Otherwise N_a(t)=p−1−χ(−3)−A_p(E_{a,t}), where E_{a,t} is the smooth genus-one quartic v²=s(4t−s³−4as)/3 and A_p=p+1−#E(F_p). Consequently |N_a(t)−(p−1−χ(−3))|≤2√p in this nonsingular case.

Proof. For t=0 the equation factors as (x+y)(x²−xy+y²+a)=0. The conic has p−χ(−3) points by split/nonsplit norm counting; the overlap with x+y=0 has 1+χ(−3a), giving the first formula. For t nonzero, put s=x+y, so s≠0. Then (x−y)²=(4t−s³−4as)/(3s), hence N_a(t)=p−1+Σ_{s≠0} χ((4t−s³−4as)/(3s)). Multiply by s² to get the quartic. It has a simple rational point (0,0); the only bad nonzero t satisfy the discriminant equation 16a³+27t²=0. In the smooth case add the point (0,0) and 1+χ(−3) points at infinity (the leading coefficient is −1/3). Thus #E=N_a(t)+2+χ(−3). Apply Hasse's theorem.

In the singular nonzero case the cubic s³+4as−4t=(s−r)²(s+2r) with r≠0. The contribution at r vanishes. At other nonzero s the character is χ(−3)χ(s(s+2r)). The quadratic-character sum over all s is −1, by the standard difference-of-squares count. Subtracting the r term χ(3) gives total −χ(−3)−χ(−1). This proves the formula. The only singular solution of the original affine two-slot equation for this t is x=y=r/2: both derivatives must vanish and distinct opposite critical points sum to zero instead. At t=0 the two possible singular solutions are the opposite critical points, exactly when χ(−3a)=1. Thus the formulas also read the exact regular-lift budget, without identifying singular branch mass with smooth mass.

## Fermat tetrahedral specialisation: all powers, no hidden singular carry
For T(n)=n(n+1)(n+2)/6, write x=n+1; 6T(n)=x³−x. For every prime p≡5 mod12 (including every Fermat prime >3), χ(3)=−1 and χ(−3)=−1. The derivative 3x²−1 never vanishes in F_p. In particular every pair is regular, all nonzero targets give a smooth quartic, and each pair lifts to precisely p^{e−1} pairs at modulus p^e for EVERY lifted target. For tetrahedral pairs, the normalized local count at every depth is therefore
```
N_{p^e}(N)/p^e =
    2+1/p,                    if N≡0 mod p;
    1-A_p(E_{−1,6N})/p,        otherwise.
```
Here the elliptic curve uses the target reduced mod p. The surprising zero-target bias is about twice the uniform unit-target mass, at all precisions, not a density obtained by assuming independent slot choices. For mixed moduli supported on these primes, CRT gives the literal product of these factors; no p-adic depth correction remains. For other good primes/other Platonic polynomials, the singular-exception formula is the additional mark needed before using regular Hensel multiplicity. A common absolute-height interval is still a separate constraint.

## Replay
All p>3 through 151, all nonzero a and all t, 236,652 exact count comparisons. Histogram the p values of f, take the cyclic convolution, and compare to the explicit zero/singular formulas and the quartic character sum otherwise; every nonsingular case satisfies Hasse. For a=−1 at p=5,17,37,101, zero counts are 11,35,71,203 and nonzero ranges 1–6,11–22,25–45,83–121. The first, second and fourth primes are inert-rung examples; p37 is a contrasting split case. The exact proof supplies the count for infinitely many primes independent of this census.

## Connections and next route
[Prime projected mesh](../moore-degree-57/hadamard-archive-5893-prime-mesh-projection-fundamental-group.md) distinguishes graph support from face transport. [Berggren scalar fibers](../moore-degree-57/hadamard-archive-5892-berggren-fibonacci-scalar-fibers.md) distinguishes the integral fixed target from the compatible local sheet. The archived [mixed simplex cover ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/simplex_spc_cover_ledgers_20261208/README.md) shows identical congruence coverage despite a genuine global gap. This upgrades the local input to a weighted elliptic trace product, and links the user's elliptic-curve tournament and arithmetic tensor geometry projects: an actual slot sum has a trace rather than a scalar support bit. Heraclitus/Weil's shared-prime charge decomposition similarly retains actual fractional margins, not only feasibility. A future global proof needs a uniform absolute interval estimate for the restricted pair count (not a stronger unrestricted p-adic density assertion). No global Pollock, Chan–Pak or Fermat claim.
