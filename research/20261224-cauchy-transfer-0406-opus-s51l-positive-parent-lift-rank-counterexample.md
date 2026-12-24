# Transfer 406 — S51l: positive-parent harmonic observer is NOT always surjective; exact three-module rank

Source [S51l](https://github.com/eliottcassidy2000/math/commit/5c0950213cc47eb2920c9ce0219c975d557667ea) correctly says the bound b≤3 depends on H1(parent)=0, but concludes that rank of the harmonic observer equals the number of H1-positive children for ALL tournaments. This stronger assertion is false. Here is an exact structural dictionary for the three-module family.

Take transitive nonempty modules A,B,C of sizes a,b,c, with all cross arcs A→B→C→A. Put n=a+b+c. The primitive harmonic cochain of the strong parent has constant cross values
   h_AB=c/n, h_BC=a/n, h_CA=b/n,
and zero internal values. These sum to1 on every cyclic transversal, and every directed transitive triangle reads zero. Divergence vanishes at each vertex because, e.g., b·(c/n)=c·(b/n). Thus it is the primitive harmonic character (H1=Z by integral classification). Deleting v in any module of size≥2 leaves the corresponding cyclic three-module tournament, with the same formula using the reduced sizes and n−1; deleting a singleton leaves an ordinal sum with H1=0.

Let k be the number of modules of size at least2 and d the sum of their sizes, exactly the number of positive children. For each positive child, extend its primitive harmonic vector h_v by zero on edges incident v, as in S51l. Then:

    rank span{h_v} = d−k+1    if k≥1; rank=0 if k=0.

In particular [2,2,2] gives n=6, all SIX children positive but the joint harmonic observer rank is ONLY FOUR. [2,2,1] gives n=5, four positive children but rank3. This directly contradicts the all-parent version of the numerical surjectivity assertion; it does not contradict the H1-zero-parent theorem of [transfer405](https://github.com/eliottcassidy2000/each-problem/commit/25691cda5ecebfec78e4f6f4ecbca34dfcd7568e).

## Proof and explicit kernel
Let coefficients α_v for positive children, with α_v=0 at inactive singleton sites. Let S=Σα; S_A,S_B,S_C the subtotals. A relation Σ α_v h_v=0 on any edge i∈A→j∈B has equation after multiplying by n−1:
  c(S−α_i−α_j) − S_C=0.
Analogously for BC and CA. Comparing equations with different i in A forces all α_i in that module equal; similarly every module. Write their respective constants x,y,z, with zero on inactive singletons. Now S=ax+by+cz and S_C=cz, so the displayed equation becomes c·((a−1)x+(b−1)y+(c−1)z)=0. The other two equations give the identical one. No internal edges impose further conditions, because all h_v are zero there. Thus the relation space is exactly the module-constant hyperplane
  (a−1)x+(b−1)y+(c−1)z=0
with k active variables. Its dimension is k−1. The stated rank follows. This holds over Q; positive child normalization by any nonzero scalars leaves rank unchanged.

At a=b=c=2, the relation says x+y+z=0: the sum of the two lifts over A equals the sum over B and equals the sum over C. The three module sums encode one surviving macroscopic direction; within-module vertex differences supply three additional independent directions. Explicitly the rank-four image can be read as one common block average plus three internal differences, not a fixed three-space. Larger equal modules grow rank as 3m−2. This distinguishes actual compatibility from the prior zero-parent independent case.

Three roots: S51l compatibility Gram matrices; [S51k exact zero-parent joint observer](https://github.com/eliottcassidy2000/each-problem/commit/25691cda5ecebfec78e4f6f4ecbca34dfcd7568e); [S51g harmonic energy](https://github.com/eliottcassidy2000/each-problem/commit/fb04ebbb16be24315ecb81e0b7405923ed62281e). This is a genuine group-theoretic mode decomposition: on each active module the trivial permutation mode merges into the same block sum, while the sum-zero standard representations survive separately. The exact defect k−1 is not an empirical SVD threshold. 
