# S161b — Sharp integral turnover of a single exact-order cyclic spectral kernel

Read actual S161b log [L47455–47482](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47455-L47482), HYP-2978/2979 and the related reflection. The source's original Murty URL now redirects; the actual [2013 Hardy–Ramanujan Journal survey](https://hrj.episciences.org/180/pdf) is available at the journal. Its primitive-frequency orthogonality motivates a marked physical lattice question: how many integer runner units must change before a spectral kernel can be realized? We give an exact theorem for every single missing order, not only the orders 2 and 4 found in the prior prime bank.

## Theorem: primitive-order physical price

Let a cyclic group have order L and let e>1 divide L. Consider nonzero integer vectors f on Z/L whose discrete Fourier spectrum is supported entirely on characters of exact order e. Define physical turnover as
```
t(f)=sum_x max(f(x),0)=1/2 sum_x |f(x)|.
```
Then the exact minimum is
```
min t(f) = (L/e) · 2^(omega(e)−1),
```
where omega(e) is the number of distinct prime divisors. In particular a nonnegative integer histogram of fixed total m is uniquely recoverable from any linear convolution observer with exactly this kernel iff m is less than that threshold. At or above it there is a pair of distinct nonnegative histograms with equal observation.

**Proof.** Exact-order e characters on Z/L have period e, so f is e-periodic; its full positive mass is L/e times its mass over Z/e. Reduce to L=e. By CRT write e=product p_i^{a_i} and the cyclic group as the product of these prime-power factors. A primitive character of the total product is exactly a product of primitive characters on every factor.

For a prime-power coordinate Z/p^a, Fourier support restricted to primitive chars is equivalent to the p-point line sums over each coset modulo p^{a−1} being zero (the eliminated lower-order characters are exactly the pullback from Z/p^{a−1}). In the product, therefore, for each coordinate and each fixed tuple of the other coordinates, the corresponding p-point coset sum vanishes. Partition the full array into blocks by the lower residues on each prime-power factor. In each block the array is a tensor of zero-sum line conditions along omega(e) independent axes. A nonzero array obeying these conditions has at least 2^omega(e) nonzero entries: induct on the number of axes, since a nonzero slice must contain at least 2^(omega(e)−1) entries, and the last-axis sum forces at least a second nonzero slice. Each entry is an integer, so the L1 norm is at least that support, and total sum is zero. The minimum is attained by choosing one lower residue block and taking a tensor product of two-site vectors (1,−1,0,...,0) along each axis, zero elsewhere. This proves the exact price and constructs a minimizing collision.

For two nonnegative histograms with the same observation, their difference is an integer kernel vector and positive/negative mass is at most the common total m. Conversely split the minimizing kernel vector into its positive and negative parts and pad both with any common mass. This proves the sharp threshold.

## Multiple lost orders: rigorous bracketing and failure of single-order extrapolation

If the lost order set is D, none equal to1, let e0=lcm(D) and r=sum_{e∈D}φ(e). All kernel vectors are e0-periodic, giving turnover at least L/e0. Finite Fourier uncertainty adds |supp f|·|supp hat f|≥L, so turnover ≥ceil(L/(2r)) for integer vectors. (Proof by the Cauchy/DFT sup norm inequality and Parseval.) Thus
```
max(L/e0, ceil(L/(2r))) ≤ min t(f) ≤ min_{e∈D}(L/e)2^(omega(e)−1).
```
The upper bound is by a pure-order witness. It need not be attained by a pure order: for L=6 and D={2,3,6}, the kernel is the entire zero-sum lattice; a difference of two delta masses has turnover1, whereas the pure orders have turnovers3,2,2. Hence combining lost orders may create genuinely cheaper physical collisions. This is a precise mixed-mode obstruction, not a rank argument.

## Connection to the S161 real versus physical census

The earlier [prime-period inversion](https://github.com/eliottcassidy2000/each-problem/commit/0a8dc04b1b3ff69f7c7c773af203b1e3836a8117) showed that at primes 17..2000 the complete labelled strict danger count on signed units had only nine spectral deficiencies, each a *single* exact lost order (2 except order4 at p41). Apply the theorem with L=(p−1)/2. It recovers precisely turnover7,9,5 at p29,37,41 and turnover≥93 at the six larger primes. For a future larger sector whose only lost order is e=30, the exact price would be 4L/30; for e=12 it is 2L/12, not merely the inverse dimension of the spectral kernel. This makes the quotient admission criterion depend on physical integer mass.

Illustrative tensor tests for e=2,4,6,10,12,15,18,30,60,105 construct the positive and negative unit histograms with exact turnover 1,1,2,2,2,2,2,4,4,4 respectively before repetition. Their CRT line sums vanish by construction. The Ramanujan projection criterion says the primitive-order component is fixed by convolution with c_e/e; the same tensor identity is an exact integer certificate, not a numerical Fourier test.

A finite marked divisor clock or periodic guard table can similarly lose a narrow spectral band without permitting a small physical perturbation; this is a transferable warning for the fixed-multiplier cover network, not a proof of prime occurrence. The theorem concerns cyclic additive character order and nonnegative integer histogram mass, not arbitrary unlabelled arithmetic energy or LRC height reconstruction.
