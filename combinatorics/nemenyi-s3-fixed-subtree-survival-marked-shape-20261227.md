# Exact marked surviving shape in the ternary S3 fixed-subtree law

Answers the [peer's question about iterated monodromy](https://github.com/eliottcassidy2000/each-problem/commit/8039d3a3a9efcdc251b015e98743ba313910d91d). Work conditional on the full iterated S3 wreath product at fixed depth. A uniform group element has independent uniform S3 local permutations at all vertices of the rooted full ternary tree. Its fixed vertices, including root, have the critical Galton–Watson law K=0,1,3 with probabilities 1/3,1/2,1/6. For exactly one fixed child its label is uniform among three, hence each specified one-child label has probability1/6. Three children have probability1/6. This gives actual labeled shape weights, not only leaf count.

Let f(z)=1/3+z/2+z³/6, Z_m number fixed leaves at depth m, s_m=P(Z_m>0). As in the peer's proof, s_m~2/m via u_{m+1}=u_m−u_m²/2+u_m³/6. Delete from the fixed tree every branch that has no descendant at terminal depth m. This *reduced tree* contains precisely the ancestors of fixed terminal leaves.

## Exact finite-depth reduced-tree transitions

At a surviving node with r further generations to terminal, each of its K fixed children independently survives the remaining r−1 generations with probability s=s_(r−1). Conditional on node survival, the reduced number J of children has PGF

    E[z^J | survive r] = [f(1−s+s z)−f(1−s)]/s_r.

This keeps actual branching rather than only expected population. Conditional on J, the selected child-label set is exchangeable (uniform among J-subsets), and the retained subtrees below those children are independent copies of the reduced tree with r−1 remaining levels. These facts follow from the independence of local permutations and the conditioning event for each subtree. In particular the reduced process is not a homogeneous GW law: probabilities vary with remaining depth. Explicitly

    P(J=3)=s³/(6s_r),
    P(J=2)=s²(1−s)/(2s_r),
    P(J=1)=1−P(J=2)−P(J=3).

Thus at long remaining depth, binary splits occur with probability asymptotic 1/r, ternary with O(r^−2). The macroscopic surviving genealogy is predominantly binary even though the unconditioned fixed tree never has exactly two children.

## Exact law of retained ancestral width and macroscopic limit

Let R_(t,m) count depth-t fixed vertices with at least one fixed descendant at depth m. For 0≤t≤m, conditioning on Z_m>0 gives

    E[z^R_(t,m) | Z_m>0]
      = [f^t(1−s_(m−t)+s_(m−t)z)−f^t(1−s_(m−t))]/s_m.

Here f^t denotes t-fold composition. This follows by independently coloring each member of generation t by terminal survival, then removing the zero count. Let t=floor(um), 0≤u<1 fixed. Put v0=s_(m−t)(1−z). The recurrence for v=1−f(1−v) above yields

    1/v_{j+1}−1/v_j = 1/2+O(v_j).

For fixed z∈[0,1), v0≈2(1−z)/((1−u)m), v_j≤v0, so the sum of O(v_j) through t is O(1). Consequently v_t/s_m→(1−z)/(1−uz). Since f^t(1−s_(m−t))=1−s_m, the conditional PGF converges to

    G_u(z)=(1−u)z/(1−uz).

Therefore the number of retained ancestors at fraction u of terminal depth converges to a geometric law on {1,2,...} with mean 1/(1−u), not the unconditioned critical process. The ancestral skeleton has a time-inhomogeneous binary splitting rate 1/(1−u) on every compact interval u<1, as witnessed by the exact transitions; no claim of a finite-field limit uniform in m is needed.

## Full finite-tree arity count

For completeness, a finite planar fixed tree with t0 leaves, t1 unary nodes, t3 ternary nodes has t0=2t3+1 and N=t0+t1+t3. The preorder cycle lemma from [the mixed Catalan triangle](https://github.com/eliottcassidy2000/each-problem/commit/42d31a5782de291c2594bf6c1f290beb12ccf5e0) gives (N−1)!/(t0!t1!t3!) distinct plane shapes, each unconditioned probability (1/3)^t0(1/2)^t1(1/6)^t3 (ignoring unary child labels). Named unary labels refine this by factor3^t1 and probability (1/6)^t1 instead. This is an exact marked arity distribution for total size, separate from the reduced survival law.

These statements hold for the uniform wreath-group model. Transferring them to finite-field fibers uses the peer's fixed-depth monodromy limit; no uniform growing-depth equidistribution, Keller conjecture or absolute shtuka conclusion is asserted.