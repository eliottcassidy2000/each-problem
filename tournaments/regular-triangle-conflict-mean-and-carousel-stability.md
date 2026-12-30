# S71b: all-order regular triangle-conflict mean and carousel stability

Source [Opus S71b](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4), whose n=7 census observed that Paley's triangle conflict graph is regular of degree12, the carousel regular of degree11, and the third board irregular. We separate conflict mean, degree regularity, and homology.

For regular T of order n=2m+1>=3, write t=m(m+1)/2 for the number of directed triangles through each vertex, C=nt/3 for total triangles, and b_e for the number through directed edge e. Let Δ be the average degree of the directed-triangle intersection graph minus (3t-n). Then
    Δ=(2/C) sum_v c3(N^+(v))=(2/C) sum_v c3(N^-(v)) >=0.
Moreover the average degree equals 3t-3a-3σ²/a, where a=(m+1)/2 and σ² is the variance of b_e over all nm arcs.
The unique minimizer is the carousel, whose conflict graph is regular of degree 3t-n. The upper bound 3t-3a is attained precisely by doubly regular tournaments (when they exist); their conflict graph is regular. When n=1 mod4 the refined upper bound 3t-3a-3/(4a) is attained iff every b_e is floor(a) or ceil(a). This is an equality characterization, not a construction at every order.

Proof. At v the m out-neighbors send m²-m(m-1)/2=t arcs into its in-shore, each making a triangle. For triangle J inclusion-exclusion counting all triangles meeting J, excluding itself, yields deg_conflict(J)=3t-sum_(e in J)b_e. Average to get 3t-Σ_e b_e²/C. For v->u, b_e=m-d^+_(N^+(v))(u). On an m-vertex tournament Σ d_i=m(m-1)/2 and Σ binom(d_i,2)=binom(m,3)-c3. Therefore Σ (m-d_i)²=Σ_(j=1)^m j²-2c3. Sum over v:
    Σ_e b_e²=nC-2Σ_v c3(N^+(v)).
Use indegrees in the incoming shore at the terminal endpoint to obtain the same expression with N^-. If Δ=0 all shores are transitive; the [score-sorted carousel lemma](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) forces T to be a carousel. In the carousel b_e equals the forward step length in {1,...,m}, and every directed triangle has total step n, giving constant conflict degree. Finally Σ_e b_e=3C, so mean b_e=a and the variance expression follows. Equality in the upper bound means constant b_e, equivalent to double regularity via b_(v->u)=m-|N^+(v)∩N^+(u)|. The half-integral lower variance is 1/4 with equality only for the adjacent integers.

## Stability using the conflict observer
At some root the combined shore triangle defect is <=Δ C/n. The cited edit lemma gives distance to a carousel at most
    min(6 Δ C/n, 4 sqrt(2m Δ C/n))
    = min(m(m+1) Δ, 4m sqrt((m+1)Δ/3)).
Only the scalar mean is needed for this bound; it is not a Hamilton extremality theorem.

## H1-positive need not imply uniform conflict
Take C3[C3], a regular order-nine tournament. A module projection to C3 and section choosing one vertex per module give a split H1 class over Z: in degree<=2 the induced digraph chain morphism kills consecutive repetitions, whose repeated-face terms cancel. Thus H1 contains Z. Here t=10, each internal edge belongs to one triangle and each external edge to three. The three internal triangles have conflict degrees 27, the 27 external triangles have degrees 21. This explicitly distinguishes topology from conflict regularity. For n=7 the means in S71b reproduce the carousel/Paley extremes. Symmetry by itself gives divisibility of Euler characteristic, not the archived Paley concentration statement.

Archive lenses: [Erdős book overlap square](https://github.com/eliottcassidy2000/math/commit/203fbbe921ef5aae0e3ec9688469e90e455a1518) supplies the marked count-square motif; [full conflict graph versus induced universality](https://github.com/eliottcassidy2000/math/commit/b33134f59d8f60425dca52eeb17dfb5f02793f2a) gives the restriction warning; [odd-cycle XOR bank](https://github.com/eliottcassidy2000/math/commit/dcebba6b8bb5c16a00e22d2833788845b01da89f) illustrates how a conflict graph's named structure is stronger than its scalar mean. The new [heptagon adjacency marker](https://github.com/eliottcassidy2000/each-problem/commit/e868d4abb1694ba7ced3d667cc3662c5306cd8b8) offers a similar warning about geometry versus actual marked arithmetic.
