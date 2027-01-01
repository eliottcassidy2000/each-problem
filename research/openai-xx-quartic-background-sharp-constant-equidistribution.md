# Exact quartic-graph background constant: nonlinear-root equidistribution

Source: [OpenAI December arithmetic tensor curve, XX quartic graph, lines 390–620](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L390-L620). The graph equation is w=1-P(x)+(t−1)(t−S(x)), S=sum_i x_i^3, P a sum of squared integral polynomials of degree at most two. The peers sharpened the t≥2 background exponent to k/3 for k>3 and identified the two different constants for P identically 0 and P identically 1. The remaining genuinely quadratic case has a third, universal constant.

Write alpha=k/3>1 and V=Gamma(4/3)^k/Gamma(1+alpha), the positive-orthant volume S≤1. Let N_P(R) count positive integral graph points with t≥2 and max coordinate at most R. Then
- If P=0 identically, N_P(R)~V(1+zeta(alpha)) R^alpha.
- If P is nonzero of degree at most two, N_P(R)~V zeta(alpha) R^alpha.
- If P has degree four, N_P(R)~V alpha/(alpha−1) R^alpha.

The source's actual P is a sum of squares, hence has only these possibilities for its degree (including constant). This result concerns the graph's background coordinates, not the encoded target series, the global cuspidal input, or a Lean replay.

## Nonlinear homogeneous equidistribution lemma

Let F be a real analytic homogeneous degree-one function on the positive orthant, not linear, and G a real analytic homogeneous degree-zero function there. For every compact box E in the orthant, as H→∞ the phases F(x)+G(x), for integral x/H in E, are uniformly distributed modulo one relative to Lebesgue in x/H.

Proof: there is a direction e_j for which ∂_j F is nonconstant. For any nonzero integer h and fixed positive integer a the difference of the h-phases at x+a e_j and x converges uniformly on E to h a ∂_j F(x/H), by homogeneity and Taylor expansion; the G-difference goes to zero. The normalized correlation converges by Riemann sums to the integral of exp(2πi h a ∂_jF) on E. Apply the finite-shift van der Corput inequality, first fixing the number A of shifts and taking H→∞. Equivalently bound the square of the mean by the limiting integral of |A^(-1) sum_(a=1)^A exp(2πi h a ∂_jF(y))|² times the volume normalization. Boundary errors from each fixed shift are O(A/H). The integrand tends to zero almost everywhere as A→∞: a nonconstant real analytic derivative has level sets of Lebesgue measure zero, and only ∂_jF in (1/h)Z could survive. Dominated convergence gives zero. Weyl's criterion on each box, and approximation by boxes, give the claimed joint equidistribution. The same proof permits an additive phase error uniformly o(1) on compact sets.

## Apply to the root of the actual graph

For t≥2 positivity forces t≥S. Write t=S+j, j≥0. On positive integer x, the lower cutoff for j is the nonnegative root r of
j(S−1+j)=P.
The upper cutoff from w≤R is the analogous root with P replaced by P+R−1. Put H=R^(1/3), y=x/H, s=S(y). On compact sets with 0<s<1, j=O(H) and hence t≤R automatically for large R. The allowed j interval has lower endpoint
r=H P_4(y)/S(y)+P_3(y)/S(y)+O(H^(-1)),
and length 1/s+o(1) uniformly on the compact set. This expansion follows from r=P/(S−1)+O(P²/S³) and P=O(H^4), S≈H³. The upper-root difference follows from the mean-value theorem with derivative S−1+2j.

Set F=P_4/S, G=P_3/S. If P_4 is nonzero, F cannot be linear for k≥3. Indeed P_4 is a sum of squares of quadratic forms and is nonnegative on all real x. If P_4=S L with a nonzero real linear form L, nonnegativity forces S to vanish on the hyperplane L=0 (otherwise S has constant nonzero sign near a point there while L changes sign). But S=sum x_i³ has no linear factor for k≥3: solve for one variable on L=0, substitute, and compare mixed cubic coefficients. At most one other variable can occur in the resulting linear substitution, so the cube of a third variable cannot cancel. An identity on the positive orthant is a polynomial identity globally. Thus F is nonlinear and the lemma applies.

The count of integers in an interval with uniform fractional lower endpoint and length l has mean l; this follows by integrating its indicator over translations by one. The discontinuity sets of the length-varying counting function have product measure zero. Apply the joint equidistribution lemma on a compact region, approximating these sets from both sides, to obtain the limit integral of 1/s. Trimming near coordinate planes, s=0, or s=1 loses vanishing normalized mass: away from s=0 the per-x count is bounded by 1+O(1/s); the lattice volume of thin boundary regions tends to zero. Near s=0 the same bound sums to O(epsilon^(alpha−1) R^alpha)+o(R^alpha) for S≤epsilon R, by the elementary estimate #x:S≤T=O(T^alpha) and dyadic decomposition. Here one may use derivative S−1≥S/2 since k≥4 and S≥k. Therefore the limit is the full integral
∫_(S(y)≤1,y>0) 1/S(y) dy = V alpha/(alpha−1).

## Lower-degree cases and discontinuous constant

For P of degree ≤2 the root r tends uniformly to zero on the compact regions. If P is nonzero, r>0 except on its polynomial zero set. The integral lattice points there are O(H^(k−1)) in each fixed bounded box (induct on dimension and use univariate root counts), so they do not affect the constant. Therefore integer j starts at 1 and the limiting count is floor(1/s), except at the measure-zero shells s=1/j. Integrate by summing indicators S≤1/j: V sum_j j^(−alpha). If P≡0, include j=0 as well. The same tail argument controls all three cases.

This explains the discontinuity from the two special templates investigated by Euclid: the genuinely quadratic tests erase the integer-root bias by homogeneous phase equidistribution. No generic equidistribution assumption on the tagged strings is needed.

Archive lenses: [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [physical boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The key is to retain the moving integer root, then show its phase loses memory, rather than treating all rows as a continuous volume from the start.
