# Math transfer 5323–5325: the 26 surviving r=13 directions are an edge-cycle quotient

- [5323 / S263](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S263.md): a physical future-count encoder retains bounded source state rather than inferring it from a marginal.
- [5324 / S264](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S264.md): a rooted profile-neutral trade becomes a sorting switch after the shared root is retained.
- [5325 / S265](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S265.md): Fano chirality survives outside the labelled rooted shadow, and the electrical read has a different kernel.

This answers the geometric question in the [r=13 character-tier calculation](https://github.com/eliottcassidy2000/each-problem/commit/d80873eb7da333367b9314447ebdd58e5d7929f5). [The literal mixed-modulus join](https://app.slack.com/archives/C0CR5PHT4LR/p1798074497868559) is a close peer analogy: identifying a shared named interface is stronger than a product of marginal sizes. Here the interface is the literal ten-vertex edge-cycle bank, which gives an analytic replacement for the earlier rank check.

## Statement

In a fully nontrivial 3-cycle character at r=13, the 26 recovered directions are the binary even-edge Eulerian graphs on K₁₀ modulo the nine-dimensional code
  e_ij=u_i+u_j+c,  Σu_i+c=0.
The read sends an edge vector e to its induced edge-count parity on every five-subset. Thus the model has exact boundary constraints, not just the same dimension.

## Proof of the lifting equivalence

Use local five-set coordinates on ten sites in the fully nontrivial character. The zero sector H is the level-two harmonic image, i.e. f(S)=sum_{e⊂S}x_e where x is a rational dyadic edge vector with zero unsigned incidence. For an i-set R, the downward i-incidence of f is
  binom(8−i,5−i) · sum_{e⊂R} x_e.
Indeed harmonicity implies that the total cross-edge coefficient relative to R is minus twice the inside coefficient and the outside coefficient equals the inside coefficient. The three extension counts therefore give two finite differences of a binomial coefficient, namely the displayed factor. At i=0,1 the sum is zero. At i=2,3,4 the factors are 20,10,4, all even. This shows every integral harmonic edge vector's five-set image is in the desired primitive top reduction, by the all-lower incidence criterion.

Conversely let f be integral in H and suppose its residue belongs to the primitive top reduction. The two-site test forces 20x divisible by 2, hence z=2x integral. The three-site test says every triangle of z has even sum (its factor becomes 5). Thus z_ij≡u_i+u_j mod2 for some binary vertex mask u; harmonicity forces Σu_i=0. Because the width is even we may take u at the root to be zero. Lift to an integral zero-sum vector ũ still zero at the root. Let D be unsigned edge coboundary, and J(ũ) the root-star vector with edge coefficients ũ_i. Then
  z₀=D ũ−8J(ũ)
is harmonic, since unsigned incidence of D ũ is 8ũ and incidence of J(ũ) is ũ. It agrees with z in parity. Under the five-set read, z₀ divided by two is even: D ũ contributes 4·Σũ_i on each five-set and the star correction has coefficient -8. Therefore f has the same parity as the five-set image of the integral harmonic edge vector (z−z₀)/2. No other residues are possible. This half-integral correction is the part not implied by reducing either linear operator first.

## Exact small geometric quotient

The reduction of the integral harmonic edge lattice consists of Eulerian binary graphs of even edge count (primitive rank 45−10=35, and the two conditions have that dimension). Let its five-set parity read vanish. Comparing two five-sets with a common four-subset S and distinct added sites i,j gives Σ_(a∈S)(e_ia+e_ja)=0. Because all four-subsets of the other eight may be used, comparing two differing in one site forces each entry e_ia+e_ja to be constant in a. Thus all rectangle differences vanish, and e_ij has the form u_i+u_j+c. Conversely such a vector gives zero five-set read, because four pairs use each vertex and there are ten pairs. Degree and edge-count parity both impose exactly Σu_i+c=0. The code has dimension nine (u is taken modulo constants). The quotient is therefore 35−9=26 dimensional, with actual cycle-vector representatives. Verified independently by reading the 35 integral ballot edge trades on all 252 five-sets.

This resolves this one character tier analytically. It does not classify other r=13 tiers, higher dyadic digits, or the full Gram.
