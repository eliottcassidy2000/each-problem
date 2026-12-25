# Fixed-sign mismatch certificate for a finite mixed-rise window

2026-12-25. Extends [Hadamard's B7 and finite equality horizon](https://app.slack.com/archives/C0CR5PHT4LR/p1798223272934829), [eight-sum sign locking](https://app.slack.com/archives/C0CR5PHT4LR/p1798223290497259) and [Euler's opposite-end rational root test](https://app.slack.com/archives/C0CR5PHT4LR/p1798223296473979). This is a certificate of exit from the mixed rising language, not a first-descent proof.

Let coprime 1≤p<q and a finite trajectory of positive integer heights satisfy p h_(t+1)=q h_t+s_t with s_t∈{0,1} throughout the marked window. The Collatz mixed-rise case is p=8,q=9 and h=(x+5)/2. Choose a nonzero polynomial P(z)=Σ_(i=0)^L c_i z^i, integral coefficients, positive and negative coefficient masses each ≤r≤q−1. Write D_t=Σ c_i h_(t+i) wherever all terms are on the trajectory.

**Sign locking.** pD_(t+1)=qD_t+e_t with |e_t|≤r. If D_t≥1, then qD_t−r>p(D_t−1), since (q−p)D_t+p≥q>r. Integrality forces D_(t+1)≥D_t; reflect for D_t≤−1. If r<p, D_t=0 also persists since |e_t|<p and p divides e_t. At all r≤q−1, a zero may leave but can never be revisited after a nonzero value.

**Opposite-end rational-root condition.** After removing any leading powers of z, the nonzero constant coefficient would have to be divisible by q if P(q/p)=0. This follows by multiplying by p^L and reducing modulo q. Since |c_i|≤r<q, it cannot vanish. More quantitatively |P(q/p)|≥p^(−L).

**New finite mismatch certificate.** If D_t·P(q/p)<0 at some marked window, then the orbit cannot stay in the rising language until any later translated window whose starting height exceeds
    M(P)= [r ((q/p)^L−1)] / [(q−p)|P(q/p)|]
    ≤ r(q^L−p^L)/(q−p).
Indeed iterate the recurrence at a base h and put E_i=h_(t+i)−(q/p)^i h. The exact finite geometric sum gives 0≤E_i≤((q/p)^i−1)/(q−p); no assertion of an infinite extension is needed. The error in the signed comparison is
    |D_t−h P(q/p)| = |Σ c_i E_i| ≤ r ((q/p)^L−1)/(q−p),
not twice this: either signed half-sum is individually in [0,r E_L]. Thus once h>M(P), the comparison D_t must have the sign of P(q/p). The initially incompatible strict sign is locked, so at least one of the shifts must have left the mixed-rise lane before reaching that height, or the final translated window must fail to complete. Since each step multiplies h by at least q/p, any claimed starting window extended by
    max(0, floor(log_(q/p)(M(P)/h_t))+1)
additional shifts and the same L-length final window is impossible (if M=0 the contradiction is immediate). This uses strict >, avoiding a boundary error. When r<p a nontrivial equality D_t=0 is also an incompatible locked comparison; same finite estimate improves the separate 14·9^L bound to at most 7(9^L−8^L) in the 8/9 B7 case. For r=8 the strict mismatch result remains valid with upper threshold 8(9^L−8^L); an initial equality is not locked. No implication that every initial window must contain such a mismatch.

This provides a finite way to turn a misleading **order** of two small sum registers, rather than an exact collision, into a forced language exit. A later exit may be into cooling or a run of three odds and need not drop below its physical start. The infinite claim is simply a consequence: on an infinite rise every strict comparison of up to q−1 sites with multiplicity must already agree in sign with its rational-base polynomial. The actual Collatz proof still needs a way to force the incompatible comparison.

Archive connections: [first-return currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) separates the first crossing from later returns; [the corrected source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md) charges a named source rather than a marginal; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) motivates the rational-root order read. Related to the exact coprime-radix frozen fringe theorem, but not a theorem about signed integer sums of arbitrary physical orbit values.
