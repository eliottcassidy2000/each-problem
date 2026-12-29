# S187: complete parametric double-period recurrence for two arbitrary charges and a linear radial term

The [archive S187 source](https://github.com/eliottcassidy2000/math/commit/6a9d8ad107b3da702b63956c9d9e022d74c07201) constructs integration-by-parts rows and fits a recurrence for specified coefficients of P=aZ+bZW+cW. Its stated all-coefficient leading-term conclusion is not justified merely by fitting finitely many m. Here is a formal all-degree construction, with the exact parametric recurrence on that support and the sharp horizon for much larger supports. The [S186 referee](https://github.com/eliottcassidy2000/math/commit/eb256dfcc1f9aabf6ff65a0f70949f8bd22203eb) warns against treating a radius-zero moment series as an analytic function. All series below are formal in t.

Use the source's Gaussian normalization E[Z^i W^j]=δ_ij 2^i i!. Let p,q≥1, g=gcd(p,q), r=q/g, s=p/g, L=r+s, D=pq/g. Take
    P=d+aZ^p+bZW+cW^q .
Set M(t)=Σ_{m≥0} E[P^m]t^m/m!. Then the exact formal identity is
    M(t)=exp(dt)/(1−2bt) · F(2^D a^r c^s t^L/(1−2bt)^D),
    F(x)=Σ_{k≥0} (Dk)!/[(rk)!(sk)!] x^k.
Indeed expand exp(tP) coefficientwise, the only surviving angular counts are (rk,sk), and sum over radial count j. Its factorial integral is 2^(Dk+j)(Dk+j)!, so the binomial series gives precisely the denominator power Dk+1. No interchange of an actually divergent analytic integral with an infinite sum is needed.

Writing θ=x d/dx gives the literal differential identity
    [ ∏_{i=0}^{r−1}(rθ−i) ∏_{j=0}^{s−1}(sθ−j)
      − x ∏_{h=1}^{D}(Dθ+h)] F=0 .
Coefficientwise this is just factorial cancellation. It has polynomial coefficients and proves formal D-finiteness and P-recursiveness of the moment sequence for each specialized parameter tuple, via rational substitution (constant x=0 is trivial), multiplication by a rational series and exponential, then coefficient conversion by factorial. It also constructs the recurrence, via chain rule and clearing denominators; its leading coefficient need not yield the same generic cutoff for all parameters. The exact nullity horizon below is independent of such degeneracies.

For p=q=1 and d=0, r=s=D=1, F=e^x. Logarithmic differentiation gives
    (1−2bt)^2 M'=[2b(1−2bt)+4ac t(1−bt)]M.
Thus the full parametric recurrence for m≥3 is
    μ_m − (4m−2)b μ_{m−1}
      +4(m−1)[b²(m−1)−ac] μ_{m−2}
      +4abc(m−1)(m−2) μ_{m−3}=0.
It has constant leading coefficient 1 at every specialization. At the source's displayed recurrence, b=−2/3 and ac=15/8: substitution gives all three coefficients, including −5(m−1)(m−2), matching its finite elimination. No extrapolation is used.

## Sharp moment horizons, all coefficients
For d=0, μ1=2b, so nullity forces b=0; the first possible mixed moment is μ_L=binom(L,r)a^r c^s 2^D D!, which forces ac=0. Hence the uniform horizon is exactly L (sharp: b=0,a=c=1). Zero polynomial or a one-sided monomial has all positive moments zero.

For arbitrary constant d:
* μ1=d+2b; if it vanishes, replace the radial part by b(R−2), R=ZW.
* If L>2 then angular cross terms cannot appear in μ2, so μ2=4b². Therefore b=d=0 and μ_L again forces ac=0. The exact uniform horizon is L.
* If L=2 then p=q=:h. After μ1=0, μ2=4b²+2ac 2^h h!. If μ2=0, the third moment is μ3=16b³+6abc·2h·2^h h! = (16−24h)b³. Since h≥1 it is nonzero unless b=0, forcing d=0 and ac=0. Thus the sharp horizon is 3: take b=1,d=−2,a=1,c=−2/(2^h h!) to make the first two moments zero but the third nonzero.
These exact coefficient conditions close the support class; they do not establish the general Gaussian moment conjecture.

## Replay
For all integer 1≤p,q≤8 and |a|,|b|,|c|,|d|≤2 one can verify each finite moment by the multinomial sum
    μ_m = Σ_{rk+sk+j+ℓ=m} m!/( (rk)!(sk)!j!ℓ!) a^(rk)c^(sk)b^j d^ℓ · 2^(Dk+j)(Dk+j)!.
In particular at p=q=1, d=0, this directly replays the recurrence without elimination or numerical guessing.

The archive's [double-period shift lattice](https://github.com/eliottcassidy2000/math/commit/6a9d8ad107b3da702b63956c9d9e022d74c07201), [Laguerre neutral-charge horizon](https://github.com/eliottcassidy2000/each-problem/commit/379f58e3b15043cdb88a9b711c816cdcbddf8d46), and [fixed opposite-charge resultant](https://github.com/eliottcassidy2000/each-problem/commit/5634eb36bbc59b4b1e529dc795bd511415e7aeaf) separate recurrence effectivity from the actual first nonzero moment. Unlike the integer primitive column gcd in the endpoint-transfer problem, the specializations here are complex polynomial parameters. The explicit moment argument eliminates the exceptional strata rather than assuming the fitted recurrence remains valid.
