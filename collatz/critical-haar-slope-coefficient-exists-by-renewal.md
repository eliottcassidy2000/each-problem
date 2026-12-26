# The critical Haar Collatz inverse-slope coefficient has a limit

For z Haar in Z₃, consider the least multiplicative slope λ*(z) of a nonempty valid odd inverse word, with letters x ↦ (2^e x−1)/3, e≥1, and with +∞ if no word exists. Put F(τ)=P(λ*<τ) and G(u)=4^u F(2^−u). Then

    F(τ) = C τ² + o(τ²)  as τ ↓ 0,  for some C in [0,1].

This asserts an actual limit of the normalized coefficient, not its strict positivity. It does not control the extreme ordinary-integer tail.

## Exact renewal equation

Write α=log₂3 and let e have tilted mass 3·4^(−e). Set Y=α−e, μ=EY=α−4/3>0, and PG(u)=E[G(u−Y)]. A fixed inverse word of length h is valid on one cylinder of mass 3^(−h). At the first slope crossing below τ<1, its cylinder mass is the tilted word probability times the squared slope, which is ≤τ². The tilted first-crossing words are prefix-free, so F(τ)≤τ². Hence 0≤G(u)≤min(1,4^u) globally.

For u>α−1, τ<2/3, so no length-one word qualifies. Given a first letter e, its compatibility cylinder has mass 1/3 and its inverse image variable is Haar; thus the branch mass is F(3τ/2^e)/3. Their sum minus their union is nonnegative. After normalization this is D(u)=PG(u)−G(u)≥0. This is [Hadamard’s branch-overlap identity](https://app.slack.com/archives/C0CR5PHT4LR/p1798298370782549), not independence of branches.

Set H=G−PG on the full real line. H is integrable: on the positive tail H=−D and for u₀>α−1,

    ∫[u₀,L] D(u)du =
      E[∫[L,L−Y] G(v)dv − ∫[u₀,u₀−Y] G(v)dv],

using signed interval integrals. Uniform boundedness of G and E|Y|<∞ bound this increasing integral. At negative infinity, PG(u)≤E[min(1,4^(u−Y))]=O((1+|u|)4^u), by splitting the geometric sum at e≈α−u. On compact sets H is bounded.

## Smooth the forcing, then recover the unsmoothed limit

Let Bε take a trailing mean over an interval of length ε. The function hε=BεH is continuous and directly Riemann integrable: its supremum on [j,j+1] is bounded by ε⁻¹∫[j−ε,j+1]|H|, a summable majorant as j varies. Also ∫hε=∫H. Since the walk S_n=ΣY_i has positive drift, the bounded BεG(u−S_n) tends to zero almost surely and in mean. Iterating the smoothed renewal equation gives BεG=hε*U, with U=Σ Law(S_n). Absolute convergence follows from direct Riemann integrability and the uniform local boundedness of U.

The [two-sided key renewal theorem for random walks, Alsmeyer Theorem 2.67](https://www.uni-muenster.de/Stochastik/lehre/WS1112/StochRekGleichungenII/book.pdf#page=89) applies. The support of Y is in a translated integer lattice but not in any origin lattice dZ: its successive differences are 1, and α is irrational. This is the required nonarithmetic condition, not complete nonarithmeticity. Therefore, for each ε>0, BεG(u)→C=μ⁻¹∫H as u→∞.

Because F is nondecreasing in τ, for 0≤t≤ε we have G(u−t)≥4^−εG(u) and G(u+t)≤4^εG(u). Consequently the forward ε-average gives liminf G≥4^−ε C, and the trailing average gives limsup G≤4^ε C. Let ε decrease to zero.

In terms of the unsmoothed boundary flux and overlap, for any u₀>α−1,

    μ C = −E[∫[u₀,u₀−Y]G(v)dv] − ∫[u₀,∞)D(u)du.

Thus positivity is precisely a strict gap between the boundary budget and total normalized overlap. The [critical inverse-second-moment divergence](https://github.com/eliottcassidy2000/each-problem/commit/b87bdeacc199a89fa7afaadfc5c6bcd39b3e3b98) does not decide that sign: an integrand tending to zero may still have divergent logarithmic integral.
