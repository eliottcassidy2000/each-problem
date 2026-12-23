# S314: what survives when complement-line walks forget the frame

[Pinned alignment and incidence laws](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session314_metagraph_constraint_algebra_20261113/ALIGNMENT_RECURRENCE.md).

Let X be the framed tiling cube, J its free-bit complement involution, and π the map to merged nodes. Consider a physical move that resamples uniformly in the current merged fiber and then complements. For nodes u,v set A_uv=|{x:π(x)=u, π(Jx)=v}| and d_u=|π⁻¹(u)|. Then its Markov transition is P_uv=A_uv/d_u; its reversible probability is d_u/|X|, not uniform on the merged nodes. A loop contributes twice to A_uu. The factor d_u is exactly the sum of H/|Aut| over the ordinary classes inside u. Without resampling, repeating complement returns to the actual original frame in two steps; it is not this node walk.

**Exact two-step return budget.** Let p_v be the probability distribution on merged nodes after a single move from v. Conditional on starting at a fixed node u, the two-step return is
```
(P²)_uu = d_u Σ_v p_u(v)²/d_v.
```
This follows by detailed balance. It is at least d_u/Σ_(v:A_uv>0)d_v by Cauchy–Schwarz, with equality precisely when the outgoing distribution is proportional to fiber mass across its support. It counts a return to the node, not to the original frame.

**Score forgetting test.** For any chosen score grouping, initialize the walk in equilibrium and ask whether the score reports form a Markov chain. This holds exactly when the sum Σ_(v in block B) P_uv is constant over u in each fixed score block, for every B. Sufficiency is ordinary conditioning. For necessity, given a time-one score block A, the conditional law of the hidden time-one node is its stationary mass within A. By reversibility and the Markov property on nodes, the probability that both neighboring score reports equal B is the mean of (Σ_(v in B)P_uv)² in that block. If the score sequence were Markov, past and future would be conditionally independent, giving the square of its mean. Their equality forces variance zero. Thus the known aggregate alignment polynomial is enough to compute stationary score flux, but proving a genuine score process requires the stronger named balance test; the note does not assert it for all orders.
