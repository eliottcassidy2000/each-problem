# Periodic safe windows give a gcd-sensitive cutoff for missing runners

Extend the [four-replacement interval-budget search](https://github.com/eliottcassidy2000/each-problem/commit/1b9202d19d29b914c3a1007beb1fe303c9e7f131) and its whole-window aperture. Let α=2T∈(0,1). Suppose a positive-measure residual safe set A is a union of q translates of A₀⊂[0,1/q), a union of c intervals, by shifts j/q. For B_v={t:||vt||≤T}, put g=gcd(v,q), m=q/g, β={mα}. Then

    | μ(A∩B_v)−α μ(A) | ≤ c g² β(1−β)/(q v).

If β=0 the deviation is exactly zero. This replaces the crude q c separate component errors by an exact physical cancellation among the phases of the q copies. The hypothesis occurs whenever all already chosen speeds are multiples of q; it also applies to any periodic sub-bank of the safe set.

## Orbit sum proof

For a fixed base phase t, the q values vt+vj/q visit the m equally spaced points on the circle, each g times. Their number in the bad arc of length α is floor(mα) or ceil(mα), aside from finitely many endpoint phases. In fact its exact form is

    Σ_(j=0)^(q−1) 1_(B_v)(t+j/q)
      = g (floor(mα)+ 1_(arc of length β)(m v t+shift))

almost everywhere: after multiplying interval endpoints by m, counting the grid points is a difference of two floors with length mα. The periodic primitive of an arc indicator minus its mean has oscillation β(1−β). Integrate over each of the c base intervals and divide by m v, giving the bound. If all q shifts of A₀ are covered by h future speeds, summing gives the necessary bounds

    (1−hα) μ(A) ≤ (c/q) Σ_i (gᵢ²/vᵢ) βᵢ(1−βᵢ),
    Σ_i gᵢ ceil(mᵢ α) ≥ q.

The second bound is pointwise over almost every base phase and does not depend on speed height once the gcd profile is fixed. If hα<1 it requires a runner with βᵢ≠0; more quantitatively Σ_(i:βᵢ>0) gᵢ(1−βᵢ) ≥ (1−hα)q. At threshold T=1/14, if 7^a divides q exactly with a≥1 and h≤6, at least one future speed must be divisible by 7^a. Otherwise every mᵢ is divisible by seven and all bad masses equal μ(A)/7 individually. No claim that satisfying the divisibility gate suffices to cover.

## A finite signed ledger for arbitrary rational windows

Without rotational periodicity, choose a common denominator Q for the endpoints of a safe union E of intervals (a_l,b_l). Let Hα be the periodic primitive of 1_(bad arc)−α. Set Δ_E(r)=Σ_l[Hα(r b_l)−Hα(r a_l)], where r is an integer modulo Q. Then

    μ(E∩B_v)=α μ(E)+Δ_E(v mod Q)/v

exactly. Thus (1−hα)μ(E) must be at most the sum of the h largest positive values of Δ_E(v mod Q)/v among eligible distinct v above a trial height. In each residue class only the first h eligible heights need be examined, as positive weights decrease and negative values can be replaced by zero for an upper bound. The same applies to any rational sub-window E'⊂E. This uses the endpoint signs rather than charging each component independently. Q may be large: this is an optional pruning certificate and not a complexity or unrestricted Lonely Runner claim.

Exact integer-grid replay: all q=1,...,14, v=1,...,35 and α=1/z for z=3,...,12, with a base interval of length 73/(100q) at zero (4,900 configurations). Interval lengths were scaled by a common denominator and compared without sampling.

Archive lenses: [the fixed-height achievability gauntlet](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25505-L25512); [a genuine no-multiple sieve versus a residual kernel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58621-L58628); [valuation coordinate versus a sequence shadow](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70246-L70253).
