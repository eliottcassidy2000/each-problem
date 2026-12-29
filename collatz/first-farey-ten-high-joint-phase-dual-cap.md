# Exact numerical continuation of the joint pair/single phase dual at ten-high density

Conditional phase dual of [Gauss](https://github.com/eliottcassidy2000/each-problem/commit/0ecb62d961c2b7b561c2b98f1cc487a2f640adbe) now applies to the completed [ten-global and eleven-strip native certificate](https://github.com/eliottcassidy2000/each-problem/commit/68c17555ad45511260860bbf812bc3dc03f6a573). It improves the first Farey candidate cap to μ<1.206729·2^71. No new seed enumeration here.

Let H0=10/48, strip S0>.0164, and let H_eff=H0+.0164/48=.208675. A dual price λ∈[1/3,.35] charges each high once, discounted by its possible paired or single surplus. Pair endpoint density is p=log₂(16λ/5), single surplus density is s=log₂(3λ). Their total surplus is
 P+S=λ(2p+s)−[(2λ−5/8)+(λ−1/3)]/ln2
     =λ log₂(768 λ³/25)−(3λ−23/24)/ln2.
Choose optimal λ=(25·2^H_eff/768)^(1/3), so log term cancels against λH_eff. The compensated near-minimum premium is valid because strip singles cost>.49 and strip predecessors have pair price>.82, exceeding λ or 2λ by more than λ/48. Thus loss lower bound reduces exactly to (3λ−23/24)/ln2 minus the finite grid/phase correction. The eligible single surplus is allowed to extend from its ideal endpoint β=log₂3−1 by 10^-9, where the extra integral is bounded by 10^-9; the remaining grid and wrap perturbation errors are covered by 2·10^-8 via the earlier grid comparison.

For a rigorous numerical bracket, .693147180559<ln2<.693147180560 and the first six positive Taylor terms at H_eff times the lower bound on ln2 already show 2^H_eff> (768/25)·(.33506732)^3 (or use 20 terms). Thus λ>.33506732 and loss > (3·.33506732−23/24)/.693147180560−2·10^-8 >.0676171152. Compare the unpenalized upper mean .72135 and required .54174 μ/M to get μ/M<1.206729. The equality condition in the purely symbolic surplus optimization is not asserted to occur along an integer orbit; this price is a safe lower bound on the actual loss.
