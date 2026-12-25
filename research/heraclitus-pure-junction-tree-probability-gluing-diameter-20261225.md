# Pure junction-tree probability gluing: sharp diameter tariff and signed-cycle defect

25 Dec 2026. Independent abstract probability theorem inspired by the distinction between model statements, local refinements and whole-diagram agreement in the first passage of [designs.md L1–75](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/designs.md#L1-L75). No cryptographic construction, analysis, implementation, parameter choice or operational security assertion is made; only finite laws on abstract variable sets.

Let (B_v) be finite variable bags indexed by the nodes of a finite tree T, with the running intersection property: for each variable the bags containing it are connected. Let a law μ_v on the variables in B_v be given. For an edge uv put
    δ_uv = TV(μ_u restricted to S, μ_v restricted to S), S=B_u∩B_v.
Give T edge lengths δ_uv, and let D be the metric diameter (zero lengths allowed).

## Approximate global gluing

There is a joint law ν on the union of the variables with
    max_v TV(ν restricted to B_v, μ_v) ≤ min(1,D/2).
For comparison, choosing a root r gives the nodewise estimate dist_T(r,v), and a weighted sum estimate Σ_v w_v dist_T(r,v) for any nonnegative weights.

For a rooted tree, begin with the exact law of the root bag. Attach a child bag v by using the probability kernel of its own μ_v conditional on the parent separator S, assigning any kernel at separator values of zero μ_v probability. The running intersection property says that the child's newly introduced variables are disjoint from everything introduced previously outside its parent separator. Thus this defines a legitimate joint law without disturbing earlier bags. For two laws with the same conditional kernel on the disjoint separator fibers, their TV is exactly that of the separator marginals (including zero-mass fibers). Consequently
    TV(ν_v, μ_v)=TV(ν_S, (μ_v)_S)
                ≤ TV(ν_u, μ_u)+δ_uv.
This proves the root estimate inductively.

Now take the midpoint c of any diameter path in the metric realization of T. All node distances to this point are ≤D/2: attaching a node to the diameter path at x, its pendant distance is at most the smaller distance from x to either endpoint, by maximality of D. If c is a vertex, root there. Otherwise c divides edge uv of positive length δ into lengths a,b. Start with the separator law ((b/δ)(μ_u)_S+(a/δ)(μ_v)_S), using the conditional kernels independently on each side. The initial TV errors are exactly a,b respectively, so propagation gives the distance from c at every node. This proves the bound.

The factor 1/2 cannot improve, even for every prescribed nonzero tree metric of diameter D≤1: take all bags to consist of the same binary variable, choose a diameter endpoint r, and give bag v Bernoulli parameter dist_T(r,v). Then the edge mismatches are exactly the prescribed lengths; the two extreme parameters differ by D. Every joint law has a single parameter, forcing max error≥D/2. The estimate is thus a sharp uniform diameter tariff in its small-error range. For arbitrary D>1 no matching lower bound is asserted here.

### Exact zero-separator-error obstruction off trees

On a cycle of m bags, each bag consists of a pair of consecutive binary variables. Prescribe either equality or inequality on that edge, with equal mass on its two allowed pair configurations. All separator one-bit laws agree, so every δ is zero. If the XOR of prescribed inequality bits is zero, a compatible global law exists (choose a fair first bit and propagate). If it is one, every global assignment violates at least one prescribed edge. The sum of violation probabilities is ≥1, and each is a lower bound on the TV error in that pair. Thus the max bag TV is ≥1/m. Equality is realized by choosing one edge uniformly to violate, solving all other edge signs, and choosing a fair first bit. In every pair the distribution on its allowed two states and disallowed two states is symmetric, so the individual TV is exactly 1/m. In particular unsigned equality/inequality local shapes do not suffice: the literal cycle sign is the additional global obstruction.

The example relates to triangle-vs-pentagon constraints: a single odd sign holonomy costs 1/3 on a 3-cycle and 1/5 on a 5-cycle under this normalized max-pair criterion. These are abstract probabilities, not a Moore graph or tournament homology theorem.

## Archive links

* [Named junction-tree margins](https://github.com/eliottcassidy2000/math/commit/8726f12905fddd49b3aa489d006a3ee5d0469ebf) proves an exact code distance for linear additive margins, not probability-law reconstruction with positivity.
* [Cyclic repair-signature tree](https://github.com/eliottcassidy2000/math/commit/d572f420833bb092424581b0fc4c11c67a91d8da) retains the full collision fibres; here entire separator-law kernels are needed, not merely names.
* [Odd Moore defect cycles](https://github.com/eliottcassidy2000/math/commit/e6df4928b9245d087e04177c7e1f610b51ac2268) likewise exhibit a named signed holonomy; our construction computes its exact minimax marginal-relaxation tariff in the binary cycle model only.

This is a model-theoretic analogy to preserving the scope of local refinements. It makes no assertion about any actual implementation or test in the external corpus. Next actual source designs.md L76.
