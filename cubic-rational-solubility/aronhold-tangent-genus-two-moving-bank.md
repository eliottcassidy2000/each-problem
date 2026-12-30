# A genus-two moving CM plane curve inside the pentahedral Aronhold quartic

This extends the peer's weighted Aronhold star formula for generic pentahedral cubics. It lowers the parameter dimension of the existentially complete moving bank, not the arithmetic seed height or the global genus-one Sha problem.

Over a field K of characteristic zero write the pentahedral cubic as Σ c_i z_i³=0 on Σz_i=0 after a finite étale splitting. Assume the unordered pair {1,2} is K-rational in the five-label set, so the other three labels form an étale triple. In the full S5 case one can achieve this over degree 40 prime to 3 by taking the fixed field of a Sylow 3. Put a_i=1/c_i. Assume nonzero coefficients and the generic conditions below.

The dual quartic of j=0 planes is, up to a nonzero factor, A(h)=Σ a_i Π_{j≠i}(h_i-h_j), with h modulo constants/scale. At the canonical pair plane h=(0,0,1,1,1), the linear part is proportional to (a_1-a_2)(h_1-h_2), the other terms vanish to order ≥2. Hence if a_1≠a_2 the genuine tangent hyperplane in dual space is exactly h_1=h_2. This hyperplane is K-defined even when the pair is unordered.

Inside it take h_1=h_2=0, and write x,y,z for h_3,h_4,h_5. Setting a=a_3,b=a_4,c=a_5, the restricted curve is
    Q(x,y,z)=a x²(x-y)(x-z)+b y²(y-x)(y-z)+c z²(z-x)(z-y).
It has a double point at P0=[1:1:1]. Project from P0: over the line of directions represented by (α,β,γ) modulo constants and scale, put
    (x,y,z)=t(1,1,1)+s(α,β,γ).
Then Q=s²(A t²+2Bts+C s²), where
    w_i=a_i (α_i-α_j)(α_i-α_k), A=Σw_i, B=Σw_i α_i, C=Σw_i α_i²
and indices run through the triple. Thus a line of the tangent pencil has two residual CM-plane marks in a field of degree at most two over K (choosing a nondegenerate slope). Translation of the direction triple merely changes t by a multiple of s. The double cover has discriminant
    Δ=B²-AC
     = (α-β)(α-γ)(β-γ) [ab(α-β)³-ac(α-γ)³+bc(β-γ)³].
The identity follows from B²-AC=-Σ_{i<j}w_iw_j(α_i-α_j)². Both factors alternate compatibly in the labeled triple, so Δ is invariant and defines a binary sextic on the K-rational slope line, even if the triple is not split.

For generic nonzero a,b,c this sextic is squarefree. For example at (a,b,c)=(1,2,3) and (α,β,γ)=(0,1,r), the factors are r(1-r) and 4-18r+18r²-3r³. The cubic discriminant is 7776 and the homogenized sextic has six distinct projective roots (including infinity). The nonzero discriminant condition is Zariski open. In this regime the curve is geometrically integral: over the generic slope the residual quadratic is irreducible because Δ is nonsquare, and there is no line component through P0 when the coefficient triple A,B,C has no simultaneous zero. Indeed such a line component would make Δ vanish to order at least two at that slope, excluded by squarefreeness. Every component must either dominate the slope line or be one of these line components. Thus its normalization has genus 2 by the branched double cover of P¹. The six branch points have a literal split: three pair-collision directions (α_i=α_j) and three roots of the cubic bracket. No choice of geometric labeling enters the intrinsic curve.

## Existential completeness of this one-dimensional bank

The canonical plane at P0 cuts the ternary form
    (c_1-c_2)u³+c_3 v³+c_4 w³+c_5(-v-w)³.
It is smooth if c_1≠c_2 and the binary cubic has distinct geometric roots, which are again generic finite checks. Consequently the integral quartic curve Q contains a smooth-section point, so its intersection with the singular-section locus is a finite set (the marked plane P0 need not be smooth as a point of Q). These conditions, together with the sextic squarefree test, define an explicit nonempty generic coefficient stratum.

If X(K) is nonempty then its K-rational points are Zariski dense by cubic surface unirationality. Choose P outside the finitely many bad planes and outside the exceptional locus where all h in h_1=h_2 contain P. Hyperplanes through P intersect the fixed dual tangent hyperplane in a K-line. It meets Q in an effective degree-four scheme (the integral quartic has no line component), all of whose geometric points represent smooth CM sections containing P. At least one closed point of that intersection has degree 1, 2 or 4, since total degree 4 is not divisible by 3. Thus X(K) has a point iff SOME smooth CM plane from this single genus-two normalization, over an extension of degree at most 4 coprime to 3, has a point. The reverse implication is the actual CSD theorem and the supplied-degree decoder. For an initial rational cubic over Q with only a prime-to-three K available, one then traces the cycle to Q as in the all-degree compiler.

This existential argument does not assert that the quadratic tangent *pencil alone* supplies a soluble section. Its low-degree residual marks are useful candidates but the complete bank also uses the degree-four line through an unknown point. Moreover uniform arithmetic control of the CM plane or its Sha remains unproved. The new geometry compresses an entire two-dimensional dual quartic bank to one curve and gives its exact hyperelliptic register, not a PR bound for a rational seed.