# High-segment ordinal margin and uniform dyadic-mantissa rotation

This follows the independent [summable physical carry proof](https://github.com/eliottcassidy2000/each-problem/commit/2643063558d8af57c5d0937d53e81fe77aa4610a), stronger [Hadamard/Shannon visit bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798470482606609), and [Euler's height-based ordinal observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798470557219559). There are two distinct conclusions: a longer elementary short-comparison guarantee, and a uniform distribution law for dyadic mantissas along the actual nonrepeating odd path.

## 1. The short-comparison guarantee is stronger with the literal local cost

Let k be the number of accelerated odd transitions in a segment, all source sites ≥Y. The actual log ratio is k ln3−E ln2 + carry. For the carry on just that comparison, use the elementary local bound

0≤carry≤k/(3Y),

rather than the global bound O(Y^−δ) which is weaker at short k. An upward multiplicative comparison never reverses. In a downward comparison, the [Rhin estimate as used in the exact ordinal cutoff](https://github.com/eliottcassidy2000/each-problem/commit/fd32e2877a48ea7e034ccb651f7b265b48b41591) gives E ln2−k ln3>1/(500k^14). Hence **every comparison with k^15≤3Y/500 is strictly correct**. This does not even require nonrepetition. In particular any fixed exponent c<1/15 works for all sufficiently large Y, unlike the smaller exponent δ/14 obtained by using the total tail carry. If retaining the more precise cited exponent 13.3, replace 15 by 14.3 with its corresponding absolute constant.

The two valid carry bounds remain useful in different tasks: for each fixed comparison take min(k/(3Y),O(Y^−δ)), while the global bound controls arbitrarily long high segments' total phase drift. The former does not prove eventual descent.

## 2. Uniform equidistribution on any nonrepeating odd segment

Put α=log₂3, θ_i={log₂ u_i}, and d_i=Σ_(j<i) log₂(1+1/(3u_j)). The exact orbit identity gives

θ_i={log₂ u_0+iα+d_i}.

The carry theorem gives d_i nondecreasing with total variation bounded by an absolute constant V, independent of the segment, initial seed and length. On a high nonrepeating segment all sites ≥Y, V=O(Y^−δ) as well (δ>0 from any proved visit estimate).

For any integer h≥1, write z_h=e^(2π i hα), b_i=e^(2π i h d_i). The exponential sum over m sites is, up to a unit phase,
S_h=Σ_(0≤i<m) z_h^i b_i.
Summation by parts with the finite geometric partial sums gives exactly the bound

|S_h| ≤ [2+2π h V]/|1−z_h|.

For example multiply S_h by (1−z_h) and telescope; the endpoints cost ≤2 and Σ|b_(i+1)−b_i|≤2π hV. The dependence on m disappears for each fixed h. This is an orbit-uniform Fourier bound, not an ensemble identity.

Even without any quantitative linear-forms theorem, |1−z_h|≥c·3^(−h) for an absolute c>0: take E nearest to hα. The distinct integers 3^h and 2^E have ratio at most sqrt(2) in either direction, so |h ln3−E ln2|≥1/max(3^h,2^E)≥3^(−h)/sqrt(2). Divide by ln2 and use |1−e^(2πit)|≥4||t||. This proves the elementary exponential separation bound.

Apply the standard one-dimensional Erdős–Turán discrepancy inequality with H=floor(½log_3 m) (small m can be absorbed into constants):

D_m ≤ C(1/(H+1)+ Σ_(h≤H)|S_h|/(mh))
    ≤ C'(1/log(m+2)+(1+V)m^(−1/2)).

Here D_m is the supremum, over arcs J of the unit circle, of |#{i:θ_i∈J}/m−|J||. In particular D_m=O(1/log(m+2)) absolutely uniformly over **every finite nonrepeating odd orbit segment**. If a two-sided polynomial separation lower bound |1−z_h|≥c h^(-ν) is supplied, the same proof immediately strengthens this to O(m^(-1/(ν+2))) using bounded V; one-sided down-gap estimates alone have not been used to assert that stronger Fourier bound.

The uniform limit is the base-two mantissa law: writing M_i=u_i/2^(floor(log₂u_i))∈[1,2), the fraction of M_i in [a,b] is log₂(b/a)+O(1/log(m+2)). For example the second binary digit is 0 with limiting fraction log₂(3/2) and 1 with fraction log₂(4/3). This concerns the leading dyadic mantissa, not the least-significant parity or base-ten Benford law. It applies conditionally to any infinite divergent odd orbit, since all of its finite segments are nonrepeating. It does not assume such an orbit exists.

## 3. Named lag patterns are rotation correlations, not independent bits

On an infinite nonrepeating orbit the total carry converges to d_∞, so each θ_i asymptotically shadows the single fixed irrational rotation {log₂u_0+d_∞+iα}. For any fixed lags ℓ_1,...,ℓ_j and circle arcs J_1,...,J_j, the time frequency of θ_(i+ℓ_s)∈J_s for every s converges to the explicit length of ∩_s(J_s−ℓ_s α). This follows from the uniform equidistribution and the vanishing phase error; finitely many boundary points have zero circle measure. The law is generally not the product of its margins.

A finite high-segment version is quantitative: choose any fixed lags inside the segment, and let M be the number of allowable starting positions. Relative to the starting phase θ_i, each later phase differs from θ_i+ℓ_sα (mod 1) by at most the total carry V. Only starting phases in the union of the 2j boundary arcs of radius V can change membership. Using the discrepancy bound, their proportion is O(j(V+D_M)), and the empirical mass of the ideal intersection differs from its length by O(j D_M), by decomposing it into at most 2j arcs. Thus the joint lag occupation differs from the circle-intersection law by O(j(Y^−δ+1/log(M+2))). This preserves the actual named lags, rather than replacing them by fresh random phases. It suggests using a small phase register as a conditional observer in the high-tail analysis, but supplies no orbit convergence or nonterminal-cycle exclusion.

## Three archive lenses

- [S233 relation-lattice Kronecker constants](https://github.com/eliottcassidy2000/math/commit/f677686895cf1c62173a43a1747ed9fe336cb3d7): exact lag intersection keeps the relation between phases; shared circle origin cannot be replaced by independent samples.
- [S523 regular polygon clock](https://github.com/eliottcassidy2000/math/commit/85dc39e0cfc0c46989e13af3186f3dd6e8b130b5): the rotating order is the primary register here; its empirical circle law controls a tournament of normalized mantissa comparisons without supplying integer descent.
- [S76 one-window margin](https://github.com/eliottcassidy2000/math/commit/03549e208e7989f4541352fce7257b732b848c2e): local threshold and whole-window clearance must be priced separately. The factor k/Y certifies a short comparison, whereas summable carry certifies cumulative rotation shadowing.

This is a deterministic uniform distribution theorem for the dyadic mantissas of simple accelerated odd Collatz segments. The unsolved issue is how those mantissa states interact with the integer halving valuations to force descent.
