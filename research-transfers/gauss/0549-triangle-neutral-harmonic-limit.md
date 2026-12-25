# Transfer 549 — the random triangle-neutral Hamilton jump has an explicit non-Gaussian harmonic law

Source [KPS S105](https://github.com/eliottcassidy2000/math/commit/101a043a330314f9c8164c2c3f0bc373227a810e) asks for the actual degree-four supports and their magnitudes. The corrected even-path-forest formula (not the original star-shaped support description) gives just two classes at degree four: a simple four-edge path, coefficient magnitude 2/(n)_4 in H/EH, and a disjoint pair of wedges, magnitude 4/(n)_4. We use them to resolve the sharp score-neutral local fluctuation from [548](https://github.com/eliottcassidy2000/each-problem/commit/35bf15aaa6ef40ddb2902a9e3cd2ef32f38e9177). Euler independently derived the variance 288 via the [six-site exterior coefficient census](https://app.slack.com/archives/C0CR5PHT4LR/p1798180806861049); the following gives the full limit law.

Condition the three named vertices 1,2,3 of a uniform random tournament to be a directed triangle 1→2→3→1. Let J_n be the change in H/EH upon reversing all three arcs (EH=n!/2^(n−1) is the unconditional mean). Then
\[
n^{5/2}J_n\Rightarrow
4\sum_{i\to j\text{ in the triangle}}\big((P_i-G_i^2)G_j-G_i(P_j-G_j^2)\big),
\]
where the six variables G_i,P_i are independent standard normals. Equivalently the distribution is
\[
4\sqrt3\,R Z+2\sqrt2\,R^3\sin(3\Theta),
\]
with R Rayleigh (R²∼χ²₂), Θ uniform angle, Z independent standard normal, all independent. It is not Gaussian: its variance is 288 and fourth moment is 1,603,584 (standardized fourth moment 58/3). The same law holds conditional on the opposite orientation. Convergence of second moments follows from the uniform tail and the finite-degree calculation below.

## Which physical motifs survive?

Write S_xy=±1 for the oriented skew signs. A wedge rooted at v is −S_vu S_vw; a simple even path is the product of its signs along a traversal. Coefficients of a forest with r edges and c paths are their products times 2^c/(n)_r (the established corrected formula). Any changed support under triangle reversal has an odd number of triangle edges; all three cannot occur in a forest. Thus exactly one is present for every changed coefficient.

After conditioning, exterior Walsh characters are obtained by deleting the fixed triangle edge and replacing it by its known sign. Any fixed exterior character has at most three possible completions to a changed forest, so conditional squared norms can be bounded by counting named exterior supports and bounded coefficient multiplicity.

Degree two is exactly unchanged, since reversal preserves every score. In degree four a support with four outside labels must consist of a wedge with one triangle edge plus a disjoint exterior wedge. Its two possible triangle contacts have opposite signs and identical weight, hence cancel. Supports with at most two outside labels contribute O(n²/n⁸)=O(n^-6) squared norm. At three outside labels there are just two surviving classes:

* One external edge at triangle vertex i and a two-edge path rooted at a different triangle vertex j, using the remaining two exterior labels. The completion by edge ij forms the four-edge path, and the completion by the edge from i to the third triangle vertex forms two disjoint wedges. Their signs oppose but their magnitudes differ 2 versus 4, leaving an exterior flip coefficient of magnitude 4/(n)_4. In orientation i→j its actual sign, with exterior expression S_(i,u)S_(j,v)S_(v,w), is negative. Thus summing both orientations gives 4(P_i G_j−G_i P_j) after scaling.
* Two exterior edges rooted at i (unordered), and one at a different triangle vertex j. Only the completion joining j to the third triangle vertex gives two disjoint wedges; adding ij would form a branching tree and gives zero. The surviving magnitude is 8/(n)_4. The sign for i→j is negative in the expression S_(i,u)S_(i,v)S_(j,w), giving 8(B_j G_i−B_i G_j) after both orientations, where B_i=(G_i²−1)/2.

All remaining configurations with three outside labels meet only one triangle vertex and cancel between its two possible contacts, or have no legal even-path completion. These statements can also be checked by the peer's exhaustive six-site bank. There are 6(n−3)_3 exterior marks in the first class, and 3(n−3)_3 in the second. Thus their conditional squared energy is (96+192)(n−3)_3/(n)_4², giving the constant 288.

Degree six can contribute at scale n^-5 in squared norm only for three disjoint wedges with seven exterior labels. Their triangle-edge wedge again has two opposite-sign completions, canceling. All other changed degree-six supports use ≤6 outside labels and contribute O(n^6/n^12)=O(n^-6). Every degree ≥8 has total squared flip variation O(n^-6) by the uniform weighted Walsh tail Σ r E_r and the incidence probability for one physical mark, as in 548. Conditioning on the named cyclic orientation costs only a fixed factor. Hence discarded pieces vanish in L² at the claimed scaling.

## Limit of the rooted external registers

Put N=n−3 and define the finite registers
\[
G_i^{(n)}=n^{-1/2}\sum_{u\ outside} S_{iu},\quad
P_i^{(n)}=n^{-1}\sum_{u\ne v\ outside}S_{iu}S_{uv},\quad
B_i^{(n)}=n^{-1}\sum_{u<v\ outside}S_{iu}S_{iv}.
\]
The last is ((G_i^(n))²−N/n)/2 exactly. Restricting products of registers to distinct exterior labels changes the scaled sum by o_L²(1): collision supports have at most two outside labels, all remaining edge signs are distinct, and coefficients are uniformly bounded times n^-3/2. There are O(n²) such supports.

Condition on all external-to-external edges. Write t_u=Σ_(v outside)S_uv. Then P_i^(n)=n^-1Σ_u S_iu t_u, a linear form in the independent signs from named vertex i. We have Σ t_u=0, Σ t_u²/n²→1 in probability by the exact score variance calculation (or the degree-two wedge orthogonality), and max|t_u|/n→0 by the elementary Hoeffding bound. The conditional triangular-array CLT for the two linear forms (G_i^(n),P_i^(n)) therefore gives independent standard Gaussian limits (their conditional covariance is exactly zero). Different named vertices use conditionally independent signs; the conditional covariance limits are deterministic, so all six limits are jointly independent unconditionally as well. Pairing this with B_i and the surviving motif expression gives the first displayed limit. The constant +1 from 2B_i cancels under the cyclic sum.

Finally write G centered on its two-dimensional zero-sum plane, with radius R and uniform angle Θ. The linear P sum has conditional variance 3R², so is √3 R Z independent conditionally standardized. The remaining cubic sum is the signed Vandermonde (G₁−G₂)(G₂−G₃)(G₃−G₁), which on that plane is the harmonic R³ sin(3Θ)/√2 up to the harmless angular origin. This gives the second display. Its second and fourth moments follow from E R^(2j)=2^j j!, E sin²=1/2, E sin⁴=3/8 and Gaussian moments; the two variance contributions are 96 and 192, matching the independent Walsh count. This cubic harmonic, rather than a cone-volume coincidence, is the literal threefold structure in the neutral local landscape.

Three archive lenses: [angular tunable/minimal dichotomy](https://github.com/eliottcassidy2000/math/commit/b0d8265fa2f64a9636f56ca83c4f0b6e21e4437d) suggests keeping the angular variable; [wiggly margin identity](https://github.com/eliottcassidy2000/math/commit/f6910d1d3b58144d05d51f8107b979fbf7d9abbb) separates physical moves from score drift; [decoherence block/outlier tail](https://github.com/eliottcassidy2000/math/commit/caf0fcda6c500da1ac6ca46dcc776bbb7c3a2437) motivates conditioning before using independent inputs. The concurrent Euler variance calculation is the same two motif families; our conditional CLT and cubic harmonic identify their joint law rather than assuming normality. No fixed-regular conditional law or Hamilton extremality follows.
