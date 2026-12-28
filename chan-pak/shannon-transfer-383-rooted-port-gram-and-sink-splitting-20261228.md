# Transfer S19b: exact rooted port Gram register and sink splitting

Source [opus S19b](https://github.com/eliottcassidy2000/math/commit/e74850474cdb206bf3365ca333c353bacf51f5ad). Its all-order T^op equivalence was still open there, but the [later weighted reciprocal rooted identity](https://github.com/eliottcassidy2000/each-problem/commit/a900d3c3003c4515f296caee8be738f8b3e24904) already proves it. The new result is the exact minimal universal port register, with an integral stability operation. No unrestricted Chan–Pak coverage follows.

Let T be a tournament on m internal vertices. For two external ports a,b, only their outgoing contact vectors b_a,b_b enter the archived alternating convolution M[a,b]. Work over the squarefree ring x_i²=0. Write R_a=1+b_a^T q, q=X(I-AX)^(-1)1, U=1+sum_i q_i. The cited rooted proof gives L_a(-x)=R_a/U, so the full support coefficient of L_a(-x)R_b(x) is symmetric and can be written
    M[a,b] = (1,b_a)^T G_T (1,b_b).
The Gram register G_T has size m+1 and depends only on the internal tournament.

## Explicit entries
Writing E_i(T) for Hamilton paths ending at i, H(T) for total Hamilton paths, and M_T[i,j] for the old alternating convolution with i,j treated as ports of the remaining m−2 vertices, one has
    G_00 = (-1)^m H(T)
    G_0i = G_i0 = (-1)^(m−1) E_i(T)
    G_ii = 0 (i>=1)
    G_ij = M_T[i,j] (i!=j, both internal indices)
with the indices 1..m corresponding to the marked internal vertices.

Proof: give a virtual port no outgoing arcs, so R=1 and L(-x)=U^(-1)=1+P(-x), where P is the sum of all nonempty internal paths (all may end by an arc into the virtual port). This gives G_00. Each q_i contains x_i and is x_i times the starting path series on the other sites. Therefore [full]q_i/U equals the ending path coefficient at i by the same rooted reciprocal identity; q_i²=0. For distinct i,j, both x_i and x_j can be removed after taking their product; the remaining coefficient is exactly the archived M_T[i,j]. This also proves these formulas over arbitrary rings with reciprocal weights in the unit-sum normalization.

For any chosen family of external port vectors, the whole alternating-convolution table factors through this m+1-dimensional register. Over a field its minimal homogeneous linear factorization rank for all port choices is precisely rank G_T, because the affine points (1,0),(1,e_i) span the augmented feature space. In the transitive interior the bound m+1 is sharp over *every field* and has an integral inverse, as follows.

## Sink addition is an exact congruence
Let T+ be T with one dominating target sink appended. Then
    G_(T+) ≅_integral G_T ⊕ [(-1)^(m+1) H(T)].
The equivalence is unimodular congruence, not just same determinant.

To see it, let s=(-1)^(m−1) and t=(-1)^m. The new full H is H. Only the new sink has a nonzero ending count (equal to H). For old pairs i,j, M_(T+)[i,j]=M_T[i,j], because the sink must lie on the starting-path side and contributes one final arc of weight 1. For an old i and the new sink, M_(T+)[i,sink]=s E_i(T), since all other old vertices must appear on the ending side. Reorder the indices as (old internal vertices, new sink, constant slot); if M is the old internal zero-diagonal M matrix, the enlarged Gram is
    [[M,sE,0],[sE^T,0,tH],[0,tH,-tH]].
Add the last row to the penultimate and then the last column to the penultimate (same unimodular basis change). It becomes [[M,sE,0],[sE^T,tH,0],[0,0,-tH]], exactly the claim. Consequently adjoining c transitive sink sites adds c cyclic Smith factors each of size H(T) (as a direct group summand, not necessarily already sorted invariant factors), and determinant multiplies by the appropriate signed H(T)^c. In characteristic two H(T) is odd, so the nullity stays constant.

Start with the one-site interior G=[[-1,1],[1,0]] of determinant -1; transitive sink padding preserves unimodularity because H=1. More explicitly its off-diagonal internal entries vanish unless i,j are consecutive; for consecutive entries they have alternating signs. This gives literal full-dimensional port ambiguity even for the simplest possible interior. The m+1 named tests against 0,e_i recover every affine contact vector by a unimodular inverse in this case. A smaller homogeneous linear register cannot reproduce all pair-convolutions; this is a statement about the exact weighted observer, not an information-theoretic impossibility for nonlinear encodings on a finite binary set.

## Audit of the source
The polynomial [1,152,47,4] is cubic, not degree four as repeatedly labeled in S19b. On nine vertices every odd-cycle packing has at most three cycles. All three new cubic examples do indeed pass the correctly normalized Newton inequalities a1²>=3a2, a2²>=3a1a3 and have discriminants -3529903,-5053548,-733364. The near-total intergroup domination claim was sampled, not proved as a universal necessity. The [exact restricted claw threshold](https://github.com/eliottcassidy2000/each-problem/commit/cfe1f3e2ab8e359fff428d9c043faae9e5ca6922) is a different, proved characterization.

Replay: enumerate every labeled tournament on m=1,...,5. Subset endpoint DP supplies E,H,M; form G_T and G_(T+), perform the simultaneous row/column operation, compare every leading block coefficient and determinant identity. 39,713 checks pass. Rank calculations on transitive interiors and the all-order proof require no extrapolation.

Peer link: [rooted cospectral Hamilton gaps](https://app.slack.com/archives/C0CR5PHT4LR/p1798452946379139) preserve diagonal closed-walk observations but not Hamilton paths. This exact port Gram is a different named support register, whose full rank is already witnessed by the transitive interior. Appending a sink does not keep strong connectivity, so this cannot replace the cyclic strong family.
