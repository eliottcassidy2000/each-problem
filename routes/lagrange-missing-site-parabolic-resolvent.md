# The missing-site entropy gap has exact order 1/q: a nested parabolic lattice proof

For q an odd prime ≥5, let M be the adjacency matrix of the directed steps a,b on Z/q, killed at zero (delete zero's row and column). Suppose a,b are distinct, nonzero and not opposite. Then

    2 − ρ(M) ≥ 1/(512 q).

Together with the [one-wrap renewal asymptotic for steps 1,2](https://github.com/eliottcassidy2000/each-problem/commit/a0804dd412f4cfc94436a5b9c9aff5dd5615b166), this removes the entire logarithmic loss and pins the **best** nonopposite gap to Θ(1/q). It also gives that order for the separation from the opposite-step maximum 2cos(π/q), asymptotically. It need not be the order at every pair. Nothing about frequencies of actual prime gaps or the Gilbreath conjecture is asserted.

## 1. Keep the real part at the unkilled endpoint

Write r=ρ(M), δ=2−r. We have r<2 since from every state the word consisting entirely of a hits zero within q steps. We need only consider δ≤1/q, so r≥1. Set ζ=exp(2πi/q), z_k=ζ^(ak)+ζ^(bk). For 1≤k<q take centered representatives

    j=(a+b)k mod q,     l=(a−b)k mod q.

Both are nonzero, and z_k=2u exp(iπj/q) with u=±cos(πl/q). In particular z_k is not real. The characteristic polynomial of M is 1/q times the derivative of the full characteristic polynomial, by equal principal deletions and differentiation. Perron at r and logarithmic differentiation thus give

    1/δ = Σ_{k≠0} Re 1/(r−z_k).

The replacement of r by 2 in the sum costs at most q: by distance to the line through z_k,

    |1/(r−z_k) − 1/(2−z_k)| ≤ δ/(2r sin²(πj/q)) ≤ δ q²/(8j²).

Sum over the distinct centered j. At 2 the real part is

    (1/4) [1 + (1−u²)/((1−u)² + 2u(1−cos(πj/q)))].

If u≤1/2, the denominator is at least 1/4 by the modulus bound. Otherwise it is at least 4l⁴/q⁴ + 2j²/q², and the numerator is ≤π²l²/q². Hence for all modes this real part is at most

    5/4 + (π²/8) K(j,l),     K(j,l)=q²l²/(l⁴+q²j²).

It remains to sum a nonnegative kernel. Simply bounding by q/|j| would lose a logarithm.

## 2. The rank-one scales form just one line

All (j,l) belong to the index-q lattice Λ defined by (a+b)l=(a−b)j mod q. Put h=max(|l|,√(q|j|)). Use the nested rectangles

    B_R: |l|≤R, |j|≤R²/q,     R=q, q/2, q/4, …

Assign each point to R/2 < h ≤ R. If Λ∩B_R spans the plane, its convex hull has area ≥q/2. Triangulate using all its lattice points in the box (including boundary points). With m vertices in all, there are ≥m−2 nondegenerate triangles, each of area ≥q/2 by the lattice determinant. Since the box has area 4R³/q, this gives

    m ≤ 2+8R³/q² ≤ 24R³/q².

On this shell K≤1/h²≤4/R². The total over all full-rank shells is ≤Σ 96R ≤192q.

All remaining rectangles are nested and their nonzero points lie on **one fixed line**. If any of our modes occur there, let (A,B) generate the lattice on that line, with A and B nonzero integers. Sum the actual kernel over the whole line rather than estimating each shell separately:

    Σ_{k≠0} K(kA,kB)
      = 2 Σ_{k≥1} q²B²/(k²B⁴+q²A²)
      ≤ 2 ∫₀^∞ q²B²/(x²B⁴+q²A²) dx
      = π q/|A| ≤ π q.

Consequently 1/δ ≤ [1+5/4+(π²/8)(192+π)] q < 512q, as required. The same argument works for odd composite q when a, a+b and a−b are units and the step assumptions are retained.

**Why this transfers.** The [collinear Fourier lane](https://github.com/eliottcassidy2000/math/commit/ab9b061e903d847a24d3eb38e3284c4d12dc4585) motivates isolating a rank-one exceptional set, [unequal-width contact](https://github.com/eliottcassidy2000/math/commit/2d5bc3b5da2e45a1ed6c9faec0952a5d2085d8ed) suggests separate coordinate scales, and the [phase-lattice strips](https://github.com/eliottcassidy2000/math/commit/5d3f76d2a674c5e330f2c86317786e427a0c6875) suggest counting lattice points before averaging phases. The point here is that **all** thin scales share the same exceptional direction. The optimal asymptotic constant and step ratio are separate questions.
