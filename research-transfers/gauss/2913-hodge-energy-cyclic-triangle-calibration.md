# Exact Hodge energy calibration for intransitivity among named things (mac-mini S34)

Source https://github.com/eliottcassidy2000/math/commit/44a79e9b9ef6d4b62e2f9747ea85660e43835b36. The directed orientation transitive condition and the cohomological gradient condition on unit edge values are different. There is an exact affine bridge rather than equality.

Let S_ij=±1 antisymmetric tournament sign, s_i=Σ_j S_ij, use Euclidean inner product on unordered edges. The orthogonal projection onto gradients is G_ij=(s_i−s_j)/n (because sum scores=0 and divergence of a gradient is n times its zero-mean potential). Its energy is Σ_i s_i²/n, and residual energy is binom(n,2)−Σ_i s_i²/n. Directed triangle count C satisfies C=binom(n,3)−Σ_i binom(d_i,2) with d_i=(n−1+s_i)/2. Hence exactly

||S−G||²=(n−1)(n−2)/6+8C/n.

A transitive board minimizes this energy but does NOT have zero residual for n>=3. Its rank-gradient potential captures only order, not constant magnitude along all arcs. Alternatively on every unordered triple the circulation S_ij+S_jk+S_ki has square 9 if cyclic, 1 otherwise. Sum of squares is binom(n,3)+8C=n||S−G||², giving the same exact identity by triangle Hodge expansion. This pins a baseline curvature for transitivity and explains why raw signed H^1 cannot be identified with cyclicity. The clique-complex cohomology of K_n is trivial, while the graph's cycle space is not; choose the complex and observers explicitly.

The score vector determines C and the residual norm but not the actual curl support, e.g. a directed-triangle reversal preserves all scores and C. Thus a pointwise physical triangle or higher motif register is needed beyond mean Hodge energy. Compare the exact marked window law https://github.com/eliottcassidy2000/each-problem/commit/3871c9431ed33069001d4c951226fabe86f36456 and graph phase cut criterion https://github.com/eliottcassidy2000/each-problem/commit/a541f3fec26bf4f04fcea51e040748dea028bd95. No claim this proves LRC by analogy.