# The nine-cross-node chart: factored row pencils and both norm coefficients forced nonzero

30 December 2026. Work in the six *internal half-hyperplane* coordinate frame associated to a 3+3 partition of the intrinsic symplectic duad labels (not the six star-span hyperplanes). Assume this internal frame has rank six, the parent has isolated singularities, all half-sections have smooth RNC₄ contact, and the actual physical incidences of the duad model hold. The nine cross nodes are P_{ij}=e_i+r_{ij} f_j with r_{ij}≠0 and every 2×2 minor nonzero. The prior [four-parameter rank calculation](https://github.com/eliottcassidy2000/each-problem/commit/8ec75784f8cc694597ba0b5a68f0243c0446ab42) gives
F(x,0)=a ∏_{j}(Σ_i r_{ij} x_i)+c x₁x₂x₃,
F(0,y)=b ∏_{i}(Σ_j y_j/r_{ij})+d y₁y₂y₃.
We prove a sharper local factorization on each row Cayley surface, and then exclude a=0 OR b=0 using the six actual internal nodes. This is a new geometric constraint, not a rational witness.

## 1. Exact row pencil

Fix row i; on its coordinate P³ set all other x_k=0 and write x=x_i, y_j=r_{ij} z_j, S=Σ z_j, t=x−S. For the other two rows k,l define
u_j=r_{ij}/r_{kj}, v_j=r_{ij}/r_{lj}, U=Σ u_jz_j, V=Σ v_jz_j, W=Σ u_jv_j z_j,
R_i=∏ r_{ij}, A=aR_i.
The three row cross nodes are t=0,z=e_j. The pure-y part is b SUV+dR_i z₁z₂z₃. By the singular gradient equations at those three sites, the x²z_j coefficient is −2A+b u_jv_j and xz_j² coefficient is A−2b u_jv_j. The coefficient of xz_jz_k (j≠k) is 2A−b(u_j+u_k)(v_j+v_k): indeed the derivative in z_k at (x=1,z=e_j) is the sum of the x²z_k, xz_jz_k and z_j²z_k coefficients, and the last coefficient in bSUV is b(u_jv_j+u_kv_j+u_jv_k).

Combining terms gives the literal factorization
F_row = A x(x−S)² + b(x−S)(xW−UV) + dR_i z₁z₂z₃
      = A t³+t²Σ_j(A+b u_jv_j)z_j
        + b t Σ_{j<k}(u_j−u_k)(v_j−v_k) z_jz_k
        + dR_i z₁z₂z₃.
No probabilistic or independence step. The other-shore version interchanges a,b,c,d and uses reciprocal-transpose ratios. In particular d is the very same parameter on all three row P³ charts.

Each row P³ contains exactly four marked nodes (the three cross nodes and the internal node of A whose missing label is i). They are independent since they lie on a smooth contact RNC₄ of a half-section (in fact this P³ is the intersection of the two remaining internal half-hyperplanes of its shore). Thus the fourth node has t≠0 and may be normalized to t=1. Every y_j there is nonzero by the physical duad incidence.

## 2. Suppose b=0

The prior rank theorem and isolatedness exclude a=b=0, so A≠0 for every i. The fourth-node equations reduce to the trilinear affine polynomial
A(1+z₁+z₂+z₃)+dR_i z₁z₂z₃.
All derivatives vanish at the fourth node, forcing d≠0 and z₁=z₂=z₃=z because each product z_jz_k=−A/(dR_i)≠0. The cubic equation then becomes A(1+2z)=0, so z=−1/2 and dR_i=−4A. Hence d=−4a and every internal A-node is proportional to
P^A_i=e_i+Σ_j r_{ij} f_j.

Let H_ij be the cross half-hyperplane indexed by cross-duad (i,j), with covector coefficients p_k on e_k and q_l on f_l. The physical incidence with the cross nodes in its row and column is
p_i+r_{il}q_l=0 (l≠j),    p_k+r_{kj}q_j=0 (k≠i).
Its own cross node is not on it: p_i+r_{ij}q_j≠0. It also contains the two internal A-nodes P^A_k for k≠i. Evaluating the just-derived coordinates and canceling the column-j equation gives
Σ_{l≠j} r_{kl}q_l=0 for k≠i.
The two-by-two submatrix with rows k≠i, columns l≠j is invertible by the smooth-contact minor condition. Thus both q_l for l≠j vanish, and then p_i=0. Therefore q_j≠0, and the covector is proportional to
y_j − Σ_{k≠i} r_{kj} x_k.

Now choose an internal B-node P^B_l with l≠j. Its coordinates have only y_l nonzero on the y-shore, and all x_k nonzero (the incidence with all internal A-half-hyperplanes excludes it from each). For *every* i it belongs to H_ij because its duad shares label j. Thus all three equations Σ_{k≠i}r_{kj}x_k=0 hold. Subtracting them makes the three summands equal; since characteristic zero, their pair sums zero force all three zero. This contradicts the required nonzero x-coordinates. Therefore b≠0. By exchanging shores and replacing r by reciprocal transpose, also a≠0.

## 3. Consequence

Each row Cayley chart is now an explicitly constrained trilinear polynomial of three local axes with its nonzero quadratic coefficient b(u_j−u_k)(v_j−v_k) for every pair (distinct ratios from nonzero minors). Similarly each column has all nonzero a-side quadratic coefficients. The norm pencils cannot degenerate to a pure coordinate triangle on either shore. The remaining four parameters a,b,c,d are shared across all six Cayley charts. Their fourth-node condition can be encoded as the Cayley hyperdeterminant discriminant of each of the six affine trilinear equations; the genuine cross-hyperplane incidence remains necessary as witnessed by the preceding exclusion. No conclusion yet that these six discriminants force a soluble norm equation or a prime-to-three field descent.
