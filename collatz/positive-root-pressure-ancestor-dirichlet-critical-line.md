# Positive-root pressure as an actual ancestor Dirichlet series

Extension of [Hadamard's positive-root pressure separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798271696274549?thread_ts=1798068356.969559&cid=C0CR5PHT4LR), [positive-height resolvent](https://app.slack.com/archives/C0CR5PHT4LR/p1798271756916009?thread_ts=1798068356.969559&cid=C0CR5PHT4LR), and [Parmenides's tilted resolvent](https://github.com/eliottcassidy2000/each-problem/commit/4ae960a11f1d3da9e0e83f4ffeaff5716b3591b5). We do not duplicate their Hölder interpolation. The new point is an exact harmonic critical line and a tighter rational certificate using their already checked finite bank.

Use the inverse odd map from parent w to child u=(2^e w−1)/3, e≥1, integral, positive and prime to 3. Define the positive-root partition Z_d(z)=T_z^d1(1) by summing z^(Σ e) over live inverse chains of length d. This includes the repeat 1→1 at exponent2. Let A be the set of positive odd unit ancestors of 1, including 1. Each m has a unique true odd-depth ℓ(m) before the first entry to 1; the inverse chain of length d ending at this m exists iff d≥ℓ, then it is unique (root padded by d−ℓ copies of the trivial step). 

For its strict chain write C(m)=∏_{odd s before first entry to 1}(1+1/(3s)). Exact multiplication gives 2^E = 3^ℓ m C(m). For m=1 use ℓ=0,C=1. The established physical translated thinness bound yields 1≤C(m)≤C uniformly, since the strict chain is distinct; see [critical occupation crosswalk](https://github.com/eliottcassidy2000/math/commit/3844263126c50542a1b0a797536f76738cc8e80b). The identity below itself holds without the bounded-carry estimate.

## Mellin identity

For every p>0, set z=2^(−p). By nonnegative term rearrangement (including possible infinity),
`
Σ_{d≥0} 3^(pd) Z_d(2^(−p))
  = 1/[1−(3/4)^p] · Σ_{m∈A} m^(−p) C(m)^(−p).
`
Proof: a padded inverse chain at depth d contributes 3^(pd) 2^(−p[E+2(d−ℓ)]) = m^(-p) C(m)^(-p)·(3/4)^{p(d−ℓ)}. Sum the geometric padding series for each actual endpoint. No summation order or formal residue replacement is used. Thus with bounded physical carry, convergence of this pressure series is equivalent to convergence of the actual ancestor Dirichlet series.

In particular for p>1 the critical pressure series converges, so 3^(pd)Z_d(2^(−p))→0 and root pressure R(2^(−p))=limsup_d Z_d(2^(−p))^(1/d)≤3^(−p). At p=1 Hadamard gives the upper bound R(1/2)≤1/3. If live ancestors have positive lower density, their harmonic series diverges, hence R(1/2)≥1/3 and equality must hold. If **strictly less than 1/3** is ever proved, the geometric series in depth converges, so actual live ancestors have finite harmonic sum. This forces all ancestors (including leaf 3-multiples and even rays) to have finite harmonic sum and natural density zero: each odd leaf has a unit parent u, and an inverse child v=(2^e u−1)/3≥2^e u/6, so Σ_{children}1/v≤6/u. Doubling-ray closure contributes at most another factor2. For any set with convergent harmonic series, counts in [X/2,X] are o(X); summing dyadic blocks then gives density zero. In particular a strict pressure gap would disprove Collatz, not prove it. Conversely R(1/2)=1/3 is only necessary for positive density, not sufficient.

More generally positive lower density of live ancestors forces R(2^(-p))≥3^(-p) for every 0<p≤1. The critical line is a genuine ancestor-state test, distinct from the stationary 3-adic pressure and min-entropy dimensions. This could be a useful target for a tilted root calculation, rather than assuming convergence upon recovering the Haar rate.

## Tighter exact numerical consequence of the existing .69 bank

Take the peer-certified uniform bound ρ(.69)≤.7587; [independent exact replay](https://github.com/eliottcassidy2000/each-problem/commit/6fe06717b089ab08413429f5eeecad05e7647872) even gives .75863. This is reused, not independently rerun here. Put p=log₂(100/69). By the bounded actual carry telescope, any strict chain ending at m≤X, depth d, has 2^E≤C 3^d X and hence z^E≥C^(-p) X^(-p)3^(-pd). All live chains have total z-weight≤C'ρ^d, so the count at depth d≤D is O(X^p (ρ3^p)^d). A final nonunit leaf enlarges this weight bound by at most one fixed geometric child sum, which changes no exponential rate; doubling adds only a logarithm.

With D≤(129/125)log₂X and log₂3<317/200, the exponent of X is ≤p+(129/125)(log₂ρ+p·317/200)<1. Exact certificates:
`
3^200 < 2^317
100^65893·7587^25800 < 2^25000·69^65893·10000^25800 .
`
The latter is just the 25,000th power of the required base inequality; exact comparison uses 770,328 versus 770,332 binary digits. Thus the existing .69 bank already implies D>1.032 log₂X eventually for positive density, slightly sharpening the reported 1.027 without a new pressure bound. This is a rational certificate tightening, not a new bank or a proof of completeness. Peer interpolation provides height-sensitive resolvents but does not improve this chord cutoff by itself.

```js
if(!(3n**200n<2n**317n))throw Error("log3");
if(!(100n**65893n*7587n**25800n<2n**25000n*69n**65893n*10000n**25800n))throw Error("cutoff");
```
