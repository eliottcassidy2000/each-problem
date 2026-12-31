# S5 transfer: exact local OMWU spectrum, polygonal stability threshold, and E7 limitation

Source [June 15 S5](https://github.com/eliottcassidy2000/math/commit/cc12c0547c135af801c828650c05f4976c835ac2) and its [literal code](https://github.com/eliottcassidy2000/math/blob/cc12c0547c135af801c828650c05f4976c835ac2/04-computation/tournament_game_omwu_lyapunov_kps.py). The script uses a uniform initialization for its regular games (already equilibria), and compares the *unweighted* skew spectrum and raw KL. [Orabona's preprint](https://arxiv.org/html/2606.11773v1) concerns global convergence with a sufficiently small step and an augmented mirror-descent argument, not a claim that raw KL is always monotone. This note gives an exact *local* nonlinear stability criterion away from its neutral boundary and its sharp finite-support spectral cap.

## Nash and the weighted infinitesimal carrier

Let S be the skew tournament payoff (off-diagonal ±1), and p a probability vector with Sp≤0, the symmetric zero-sum equilibrium. Existence follows from minimax and skew symmetry. On its support J, S_J p_J=0 by pᵀSp=0. Every even principal S submatrix is invertible: mod 2 it is I+11ᵀ, whose determinant is 1 at even order. Every odd principal submatrix has rank one less than its order, by skew symmetry and its even principal minors. Thus k=|J| is odd, the kernel on J has dimension one, and every inactive payoff (Sp)_i is strictly negative (otherwise extending p with zero at i gives a nonzero kernel vector for an even submatrix). Two different equilibria cannot exist: their average is an equilibrium with union support, on which both lie in the unique kernel line.

For η>0 use the archived update
x^+_i = x_i exp[η(2(Sx)_i−(Sy)_i)] / Σ_j x_j exp[η(2(Sx)_j−(Sy)_j)],
where y is the previous iterate. Let D=diag(p_J) and K=D^(1/2) S_J D^(1/2). This real skew matrix has kernel sqrt(p_J). On the active probability tangent, differentiate at (p,p):
u_(t+1)=(I+2η D S_J)u_t−η D S_J u_(t−1).
Indeed the normalization derivative involving p_JᵀS_J vanishes. Change coordinates by D^(-1/2) to restrict K to sqrt(p_J)^⊥; its eigenvalues are nonzero pairs ±iμ_j. The one-step doubled-state Jacobian has roots
r_± = (1+2ia ± sqrt(1−4a²))/2, a=η μ_j,
and conjugates. For 0<a≤1/2 squared moduli are (1±sqrt(1−4a²))/2. For a>1/2 the maximum squared modulus is 1/4+(a+sqrt(a²−1/4))². Hence both contract iff a<1/√3, and some expand iff a>1/√3. Inactive coordinates form a separate triangular block with one-step multipliers exp(η(Sp)_i)<1 and lag multipliers zero (their equilibrium x_i is zero, eliminating all first-order payoff derivatives).

**Theorem.** The equilibrium is locally exponentially attracting if η max μ_j<1/√3, and unstable along the active face if η max μ_j>1/√3. A pure equilibrium has no active tangent and is locally attracting for any positive η. We make no nonlinear assertion at the neutral equality. This is not a new global convergence theorem.

The actual carrier is weighted. For the explicit five-board
```
 0 -1 -1 -1  1
 1  0 -1  1 -1
 1  1  0 -1 -1
 1 -1  1  0 -1
-1  1  1  1  0
```
the equilibrium is (3,1,1,1,3)/9. The two positive squared frequencies of K are 1/3 and 1/27; those of S/5 are 7/25 and 3/25. Thus even the normalized unweighted spectrum cannot determine the local threshold (here η<1). In general the signed Pfaffian cofactor vector on J normalized by its positive sum Z gives p_J; if its positive entries are w_i then μ_1²⋯μ_((k−1)/2)²=Z²∏p_i. This follows by summing the weighted even-cofactor determinants, which are w_i² times ∏_{j≠i}p_j, and using w_i=Zp_i. Their sum is Z²∏p_i. Also Σ μ_j²=(1−Σp_i²)/2 by the squared Frobenius norm.

## Sharp finite-support cap from a planar polygon

For odd k≥3,
```
max μ_j ≤ cot(π/(2k))/k < 2/π,
```
with equality iff the induced Nash-support board is isomorphic to the regular cyclic interval (carousel) tournament.

Proof. Take a unit complex Rayleigh vector z for iK and write z_i=|z_i| exp(iθ_i). Set a_i=√p_i |z_i|, so Σ a_i≤1 by Cauchy–Schwarz. Then
|z* iK z| ≤ 2Σ_{i<j} a_i a_j |sin(θ_j−θ_i)|.
The last expression is twice the area of the planar zonotope obtained as the Minkowski sum of the segments [0,a_i exp(iθ_i)], a centrally symmetric polygon with at most 2k sides and perimeter at most 2. The area formula follows by adding one segment at a time (its cross-sectional width is the sum of the earlier perpendicular projections). The degenerate case has zero area. The [classical polygonal isoperimetric inequality](https://www.math.utah.edu/~treiberg/MixedAreaSlides.pdf#page=41) bounds area by P²/(4m tan(π/m)) for an m-gon with perimeter P, with equality only for a regular polygon; m tan(π/m) decreases with m. Applying m≤2k gives the stated bound.

Equality forces a regular 2k-gon, hence k distinct generator directions and equal a_i. Cauchy equality gives |z_i|=√p_i, so a_i=p_i and p_i=1/k. Sorting the phases modulo π, equality in the initial Rayleigh triangle inequality forces the tournament to be a sign switch of a transitive order (up to reversal). In the sorted order write S=diag(d) S_trans diag(d), d_i=±1. Regularity S1=0 gives S_trans d=0. Subtracting consecutive rows yields d_(i+1)=−d_i. This alternating switch is exactly the carousel when read in circular step-2 order modulo odd k: even positive index differences point forward, odd ones backward. Conversely for the carousel and p uniform, its first Fourier mode has μ=2/k Σ_{j=1}^{(k−1)/2} sin(2πj/k)=cot(π/(2k))/k, attaining the bound.

**Sharp universal learning-rate ceiling for local attraction:** η≤π/(2√3) is sufficient at every finite tournament's Nash equilibrium, and any larger constant η fails on sufficiently large odd carousels. For a fixed support size k≥3 the exact guaranteed strict threshold is η<k tan(π/(2k))/√3. At equality the worst board is neutral in the linear test, not asserted nonlinearly attracting.

## Two corrections to the original analogies

Raw KL need not be a Lyapunov function. For a strictly positive x on the active face, x≠p, and y=x, the first ordinary MWU step gives
KL(p||x^+)−KL(p||x)=log Σ_i x_i exp(η(S_J x)_i)>0.
Here pᵀS_Jx=xᵀS_Jx=0 and strict Jensen applies because S_Jx is not constant unless x=p. For initial mass outside the support the formula has another term and the strict increase is NOT asserted. Uniform initialization in a regular game is already the equilibrium, so the archived uniform runs do not test recovery from perturbations. Uniform Nash also does not determine H: the two regular order-seven boards with steps {1,2,3} and {1,2,4} have 175 and 189 directed Hamilton paths respectively, via exact subset DP.

For the speculative E7 56-dimensional symplectic pairing: a nondegenerate skew form on a 56-coordinate simplex cannot have a full-support equilibrium (that would be a nonzero kernel vector). In a weight basis where the form pairs opposite weights and no others, its actual blocks are 28 disjoint signed two-coordinate components, not a complete tournament. For this paired payoff, the symmetric Nash set is the simplex on the 28 winning endpoints (each loser mass violates the corresponding winner constraint). No Weyl-uniform Nash on all 56 sites follows; a Weyl action with signs does not preserve the ordinary coordinate simplex. Nor do E7 exponents supply frequencies for the OMWU tangent without a different actual payoff construction.

Independent audit checked the Nash support, spectral roots, weighted sample, finite zonotope inequality and equality classification, KL restriction and paired-model scope. This concerns precisely the local dynamics generated by the source's update, not all possible Lyapunov functions or a proof of global convergence.
