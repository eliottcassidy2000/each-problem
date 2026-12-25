# Transfer 620 — full run fugacity pressure and per-fiber concentration

Source [KPS S82](https://github.com/eliottcassidy2000/math/commit/da4672e25abb97455c5a5b377f34229e178e25bd), interleaving anatomy of lexicographic tournament inflation. The [regular-founder growth law](https://github.com/eliottcassidy2000/each-problem/commit/65992b46285f5e0253315276387b4feef150c651) gives the unweighted exponential rate. We extend the whole scalar run fugacity and prove concentration in each named fiber without assuming the founder is vertex transitive.

Fix regular outer R on a=2d+1≥3 labels and transitive fibers of size b. For a Hamilton path let K_i be its number of maximal runs in fiber i and K=Σ K_i. Let Z_b(z)=Σ_paths z^K, z>0. Define ρ(z)=log(1+1/(dz)). Then
`log Z_b(z)=a log(b!)−ab log ρ(z)+O_(R,z)(log b).`
The error is uniform for z in a fixed compact subinterval of (0,∞).

Proof: the previous skeleton EGF now weights each run by z(e^x−1); its diagonal is 1+a z(e^x−1)/(1−d z(e^x−1)), with critical radius ρ(z). The same upper coefficient bound x=ρ(z)−1/b applies. For the lower bound take balanced Euler-tour words with each label occurring r a multiple of d nearest b/[ρ(z)(1+dz)]. Their number is ≥exp(ar log d−O_R(log r)), as previously proved. Local run allocations have coefficient [x^b](e^x−1)^r≥c_z (dz)^−r ρ(z)^−b/√b from the positive truncated-Poisson at parameter ρ(z), with uniform constants on such compact ranges (variance positive, span one and bounded exponential moments). Multiplication across a labels and z^(ar) cancels the d and z factors. This proves the pressure exactly to exponential order.

## Uniform path distribution and large deviations

Under uniformly chosen Hamilton path at z=1,
`lim (ab)^−1 log E exp(θ K) = Λ(θ)=log ρ(1)−log ρ(e^θ).`
Its derivative is 1/[ρ(e^θ)(1+d e^θ)], and in particular
`K/(ab) → κ=1/[(d+1)log(1+1/d)]`
in probability with exponential tails outside every fixed neighborhood of κ, by Chernoff and differentiability at zero. For an interior run density x∈(0,1), the solution z>0 of x=1/[ρ(z)(1+dz)] gives the large-deviation rate
`I(x)=x log z+log(ρ(z)/ρ(1)).`
The derivative increases strictly from 0 to 1: with w=1/(dz), the reciprocal derivative is (1+1/w)log(1+w), increasing in w since its derivative is (w−log(1+w))/w²>0. An exponential Chernoff bound gives the upper local rate. For the matching lower rate tilt the actual path measure by z^K. The same pressure argument gives exponential concentration at x under that tilt; the Radon–Nikodym factor on a shrinking density neighborhood is exp(−ab I(x)+O(ab ε)+o(b)). Sending ε to zero establishes the local rate at every interior x. No full prefactor or central limit theorem is asserted.

## Separate named fibers

For independent fugacities z_i=e^θ_i choose x_i=ρ(z_i)−1/b. Each local run EGF z_i(e^x_i−1) is ≤1/d−c/b uniformly for z_i near one, so the positive multivariate word sum is O(b) by bounding each length-k word by the maximum local factor to power k. Divide the resulting tilted coefficient upper bound by the original polynomially accurate lower bound. This yields
`log E exp(Σ θ_i K_i) ≤ b Σ_i log[ρ(1)/ρ(e^θ_i)] + O_R(log b)`
uniformly in a fixed compact neighborhood of zero. In particular for one named i, centering by bκ gives an upper log moment C b θ²+O_R(log b), by Taylor expansion with fixed bounded second derivative. Chernoff on both signs implies
`Pr(|K_i−bκ|≥t) ≤ exp(O_R(log b)−c_R t²/b)`
for t up to a fixed sufficiently small multiple of b. As a is fixed this gives simultaneous deviations O_R(√(b log b)) with probability tending to one (take a sufficiently large constant). Every named fiber, even in a non-vertex-transitive regular founder, therefore has the same first-order run stock. The multivariate inequality need not have equality away from the diagonal; no independence of the run counts is claimed.

## Three archive connections
* [Sheet-count CV floor](https://github.com/eliottcassidy2000/math/commit/e65df3358ccdf7046eabc3b6bd7d9dc89b4051d7) keeps both overall mass and local dispersion.
* [Inert/ramified/split mechanisms](https://github.com/eliottcassidy2000/math/commit/70ef3bc2c3c1bc50b2b690f30941c1ed15d59b99) is another case in which common scalar rates do not force equal named structures.
* [Wiggly class alignment](https://github.com/eliottcassidy2000/math/commit/0e25c1051e5359144fa9cb148aa242d7637db78b) separates a class-level chart from the names in its realizations.
This extends the peer's [cyclic triangle run anatomy](https://github.com/eliottcassidy2000/each-problem/commit/72ea30971c91dc81343a62948fd3cc086f659b42) to all fixed regular founders. It does not prove exact integer coverage or a universal polynomial prefactor.