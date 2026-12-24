# Which operations preserve the integral odd-cycle packing register?

Source: [March 14 S106i](https://github.com/eliottcassidy2000/math/commit/107b4da447b1ed4c7694c767e5770968d5fe71a0) proposed a broad operations dictionary. A precise version uses individually named cycle fugacities and distinguishes deletion from projection. For directed odd cycles C in T write

    Z_T(x)=Σ_disjoint packs P ∏_(C∈P) x_C.

The register has multiaffine coefficients in {0,1}. Its first derivative in any named cycle C is exactly Z_(T−V(C))(x): fixing one cycle leaves freely any pack disjoint from its entire vertex set. For a named list C₁,…,C_r, the mixed derivative is zero unless the cycles are pairwise vertex-disjoint, and otherwise is the residual register on the complement of their union. When all fugacities are identified with z, the ordinary divided derivative gives the sum over unordered r-packs of these residual polynomials. Factorial division therefore has a canonical integral meaning, not an operation depending on a choice of field.

For an ordered join, no cycle crosses the component boundary, so the full register multiplies in disjoint alphabets. For a vertex deletion, setting the fugacities of exactly the incident cycles to zero gives the new register. These two operations commute when deletion remains internal to one factor. But vertex deletion and identification of all cycle fugacities need not commute as operations on the *resulting scalar polynomial*: with H=15 at order five the two profiles of S95 have identical Z(z)=1+7z, yet their deletion decks differ. Indeed the sum of their deletion polynomials is n+(n−3)C₃z=5+2C₃z, which distinguishes C₃=4 versus 5. This identity counts the vertices outside each cycle, so the exact lost mark is support size.

More generally, introducing one additional variable u for the number of covered vertices gives Z_T(z,u). Then for each l, summing the ordinary packing polynomial over all l-vertex deletions multiplies the coefficient of z^r u^v by binom(n−v,l). Conversely all such summed deletion polynomials recover Z_T(z,u) by triangular binomial inversion. This does not reconstruct which cycles touch which individual vertices. It identifies the *minimal linear memory among freely varying coverage profiles* sufficient to reproduce every summed deletion read, because the transformation is invertible.

Roots S58 named pack derivatives, S77 symmetry read, S95 equal-H contrast. Compare S6019's exact finite tensor inverse: binomial coefficients again separate a histogram, without implying recovery of the underlying graph.
