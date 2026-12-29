# The near-neutral cycle budget forces a literal primitive log-phase grid

Take a hypothetical positive shortcut Collatz cycle with k odd sites and total shortcut length ℓ. In cyclic order write the odd sites x_j, 0≤j<k; then x_(j+1)=(3x_j+1)/2^a_j, with a_j≥1 and ∑a_j=ℓ. Put β=log₂3, τ=ℓ−kβ>0, d=gcd(ℓ,k), q=k/d. Extend x cyclically. Multiplying the transition equations gives τ=∑log₂(1+1/(3x_j)).

## A physical phase in a strip, not an independent tape

Define E_0=0, E_j=∑_(i<j)log₂(1+1/(3x_i)), and r_j=E_j−jτ/k. The exact identity modulo 1 is
```
log₂ x_j = log₂ x_0 + jℓ/k + r_j (mod 1).
```
For any j<l, the difference E_l−E_j lies in [0,τ], so r_l−r_j lies between −(l−j)τ/k and (1−(l−j)/k)τ. In particular all r_j lie in a common real interval of length at most τ. Centering at its midpoint pins every odd site to its named point of a translated q-grid, with circular distance ≤τ/2. The exact grid repeats each point d times; mere knowledge of k would miss that multiplicity.

For any half-open circular interval I, enlarge or shrink each end by τ/2 and count grid points. The fraction of odd sites in I differs from |I| by at most τ+1/q. Equivalently for any integer h not divisible by q the normalized Fourier sum has modulus ≤π|h|τ, by subtracting the exact grid sum and bounding the perturbation; at h divisible by q it is within π|h|τ of the single grid phase. For a named physical band [Y,(1+b)Y) with 0<b<1, projection to the mantissa circle yields the upper bound
```
# odd cycle sites in the band ≤ k(log₂(1+b)+τ)+d .
```
This is a bound on actual sites, not on the number of allowed parity strings.

## The continued-fraction gate and occupation input

Apply the [uniform cycle occupation estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798506512238019) to obtain τ≪m^(κ−1)/√log m at cycle minimum m, κ=h₂(log₃2)<1. Its advantage here is uniformity in the duration, since a growing error would erase this phase test. If a sequence of cycles had m→∞, then τ→0 and q→∞: ℓ/k is a reduced-denominator-q rational tending to the fixed irrational β, and bounded denominators cannot accumulate there. The odd-site log mantissas would therefore equidistribute for every such family, with no bound on the periods assumed.

The classical Legendre criterion applies to the *reduced* ratio (ℓ/d)/q when kτ<d²/2, because |β−ℓ/k|=τ/k. Thus a large common divisor can still put a long period into the one-sided convergent regime even when the raw period misses the usual test. If it fails, the exact phase and interval laws above still hold. Neither case proves nonexistence of cycles or anything about divergence.

Archive lenses: [spread-dependent residual test](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21740-L21750) separates a loose witness from a physical margin; [primitive covering rows and dilation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44430-L44440) motivate dividing by d before interpreting phase density; [named path-complex profile versus totals](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67630-L67640) motivates marking the individual orbit phases rather than using only the total log deficit.
