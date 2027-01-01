# The binomial alternating torsion chart: sharp moment endpoint and its entire limit interval

2027-01-01. Extension of [Hadamard's actual alternating chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798825330401519), his [uniform torsion-depth bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798825367728759), and [Parmenides's precision transition](https://app.slack.com/archives/C0CR5PHT4LR/p1798825363413289). It sharpens the weighted-tail issue in our [half-ladder/topology/rank bridge](https://github.com/eliottcassidy2000/each-problem/commit/2d062ff56522f55bd5d593f7271a4224c603f0e2). This is a theorem about that explicit binomial matrix model, NOT elliptic Selmer or Sha statistics.

On the unequal-core branch put B_m~Bin(m,1/2), V_m=v_p(B_m) when B_m>0, with the zero branch excluded (it's rational rank excess, not finite torsion). Define

    M_m(s)=E[p^(s V_m) 1_{B_m>0}], s>=0.

The p-primary torsion pair has order p^(2V_m).

## Theorem

For every fixed prime p:
1. For 0<=s<1/2, M_m(s) converges to (1-p^(-1))/(1-p^(s-1)).
2. At s=1/2 the moments are uniformly bounded, but do not converge. Their exact set of subsequential limits is the entire interval

    [ 1+p^(-1/2), 1+p^(-1/2)+1/sqrt(pi) ].

3. For s>1/2 the moments are unbounded along m=2p^h.

Thus the critical exponent for moments of the full paired p-primary order is 1/4. Boundedness at the critical endpoint does not imply uniform integrability there, and weak convergence of each finite-depth residue read does not imply convergence of the critical torsion-weighted mean.

## Proof

For q=p^h, summing a unimodal probability mass function at spacing q gives

    Pr(q divides B_m, B_m>0) <= 1/q+2 max_b Pr(B_m=b)
                             <= 1/q+C/sqrt(m).

For completeness, partition the integers into intervals of length q. On either monotone side of the peak, the sampled values are bounded by adjacent block averages except at the block adjoining the peak. Removing those two exceptional sample points costs at most twice peak mass. The last bound follows from the central binomial bound. When q>m there is no positive divisible value.

Discrete summation by parts gives
    M_m(s) = Pr(B_m>0) + sum_(h>=1)(p^(sh)-p^(s(h-1))) Pr(V_m>=h, B_m>0).
The first term of the tail bound above contributes <= a constant geometric sum for s<1. The second contributes O(m^(s-1/2)) for fixed s>0, since h<=floor(log_p m). At s=0 the formula is trivial. In particular M_m(1/2) is uniformly bounded.

For fixed h, the exact Fourier congruence law shows Pr(V_m>=h,B_m>0)->p^-h. For s<1/2, the tail past fixed H is bounded by O(p^((s-1)H))+O(m^(s-1/2)); taking m->infinity then H->infinity proves convergence to the geometric expectation in (1).

For s>1/2 take m=2p^h and B_m=p^h. Its probability is asymptotic to 1/sqrt(pi p^h), whence M_m(s)>= (1+o(1)) p^((s-1/2)h)/sqrt(pi).

## Critical endpoint: precise excess, not just a bound

Write G=1+p^(-1/2), the limiting geometric expectation at s=1/2. The expectations of the truncated moment min(p^(V_m/2),p^(H/2))1_{B_m>0} converge to the corresponding geometric truncation, tending to G as H->infinity.

Fix 0<delta<1. For H<h<=floor(log_p(delta*m)), the same summation bound shows the tail contribution is at most O(p^(-H/2))+O(sqrt(delta)), uniformly after taking m large. The remaining contribution comes from integers B_m divisible by some p^h>delta*m. These integers are all multiples of the *least* such p-power, hence separated by >delta*m. On the central window |B_m-m/2|<=m^(2/3), at most one such value appears for large m. Away from that window, a Hoeffding bound gives total probability <=2 exp(-2m^(1/3)); the moment weight is at most sqrt(m), so this contributes o(1).

For the possible one retained value b in the window, p^(V_m/2)<=sqrt(b)=(1+o(1))sqrt(m/2), and the largest point probability is (1+o(1))sqrt(2/(pi*m)), by Stirling. Hence this part is <=1/sqrt(pi)+o(1). This proves limsup M_m(1/2)<=G+1/sqrt(pi) by letting H->infinity and delta->0. The truncations give liminf>=G.

For each fixed real a>=0 take m_h nearest integer to 2p^h+a sqrt(p^h). On the window of width m_h^(2/3), the only potential large-depth value is b=p^h, since every large divisibility modulus is a p-power and any multiple of the least such modulus different from p^h is at distance Omega_delta(m_h). The standard local Stirling approximation gives

    sqrt(p^h) Pr(B_(m_h)=p^h) -> exp(-a^2/4)/sqrt(pi).

The truncation contributions at that point vanish for H fixed; the part between H and delta m is bounded by the uniform estimate above. It follows that

    M_(m_h)(1/2) -> G+exp(-a^2/4)/sqrt(pi).

These values fill (G,G+1/sqrt(pi)]. To attain G itself, take m_h nearest to sqrt(2)*p^h. For fixed delta>0 every p-power >delta*m_h is p^(h-j) with j from a bounded integer range, and no integer multiple of any of these powers is within the central window: the normalized center tends to sqrt(2)/2, irrational and strictly away from all the finitely many rational multiples in this bounded range. The large-depth contribution therefore vanishes, and the H/delta bound gives M_(m_h)(1/2)->G. This proves the whole interval and sharpness.

## Structure

The critical excess survives because a single arithmetic atom can carry a weight of order sqrt(m), despite its probability O(m^-1/2). This is the exact same failure mode distinguished by the analytic-rank paper's separate weighted-tail estimate, but with an explicit finite torsion chart instead of genuine ranks. The rational nullity itself has no such divergence here: the B_m=0 event has exponentially small probability and adds just two directions. A valid arithmetic transfer must identify which statistic is weighted, not equate a finite-precision kernel with Mordell-Weil rank.

Archive lenses: [sparse exception charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sparse-exception-charging/README.md) separates a compact boundary from a sparse weighted tail; [occupancy at saturation](https://github.com/eliottcassidy2000/math/commit/50539f3c09859efc552ff8f149eee5f6bb131afd) keeps a deterministic critical contribution; [row thinning](https://github.com/eliottcassidy2000/math/commit/e4e5ef1c496213328ac9e52685bc59fee1860b9b) charges literal witness labels. Here the critical central atom provides the entire nonconvergence interval.

## Update: arbitrary fixed bias, even irrational

[Nemenyi's biased central-maximizer result](https://app.slack.com/archives/C0CR5PHT4LR/p1798825458192799) suggests an immediate extension. Replace Bin(m,1/2) by Bin(m,theta) for any fixed 0<theta<1. The fixed-depth geometric limit and the critical s=1/2 are unchanged. The peak bound becomes (1+o(1))/sqrt(2*pi*m*theta*(1-theta)), while central b=(theta+o(1))m, giving exact critical limit interval

    [G, G+1/sqrt(2*pi*(1-theta))].

For m nearest to p^h/theta+a sqrt(p^h), the high atom b=p^h contributes

    exp(-theta^2*a^2/(2*(1-theta)))/sqrt(2*pi*(1-theta)).

For m nearest to sqrt(2)*p^h/theta, avoid all the large-depth central multiples as above. This proves the entire interval by the same argument. No rationality or nearest-integer gap is needed because the conclusion concerns asymptotic moment limits, not the exact finite maximizing m. Moment convergence below half and unboundedness above half remain valid. This is still the explicit binomial chart, not an actual arithmetic rank or torsion law.
