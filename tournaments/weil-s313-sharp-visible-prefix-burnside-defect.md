# Sharp prefix visibility of the unlabeled-to-labeled Burnside defect (S273 transfer 683)

Source [S273](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/SYNTHESIS.md) gives exact boundary-conditioned growth and the uniform prefix TV bound delta_N/(1+delta_N). This sharpens the bound on growing prefixes, including microscopic n/N→0.

Let P_N be uniform labeled N-tournaments and Q_N uniform ordinary classes with uniform random labeling. Write delta_N=E_P |Aut(T)|−1. Let d_N=(N)_3*2^(-2N+4)/3, the contribution of single 3-cycles to delta_N. Let k≤N be a named prefix size, k→∞ as N→∞. Define

    v(N,k)=[binom(k,2)(N−k)+binom(k,3)]/binom(N,3).

**Theorem.** In total variation, uniformly along every such growing k,

    TV(Q_N|_k,P_k) = (1+o(1)) d_N v(N,k).

If k/N→c∈(0,1], the recovered fraction of the full discrepancy tends to 3c²−2c³. For k→∞, k=o(N), the visible fraction is asymptotic to 3(k/N)², not k/N. The full discrepancy at k=N is exactly delta_N P_N(rigid)/(1+delta_N) for delta_N<1.

Proof. Burnside as a mixture of fixed orientations: for each permutation g, the unnormalized term is weight P_N(g∈Aut(T)) times the uniform law on its fixed boards. Sum all these terms divided by 1+delta_N to obtain Q_N, since the resulting density relative to P_N is |Aut|/(1+delta_N). A permutation with an even cycle cannot fix a tournament (some power swaps an arc). The smallest nontrivial odd-cycle type is one 3-cycle. Its three internal arcs must form one of the two cyclic orientations, costing two bits; each external vertex has one common choice for its three interfaces, costing two bits per vertex. Thus d_N is the exact total mass.

For a uniformly situated 3-cycle support, inspect the number j of its sites in the prefix. When j=0 or1, all prefix arcs lie in distinct pair orbits and remain independent fair; restriction is exactly P_k. When j=2, the two inside sites have identical orientations against every other prefix vertex; their mutual arc remains fair. When j=3, the three inside sites form a directed triangle and a module. Write M_k for the mixture of the visible (j≥2) restrictions. Its conditional mixing probabilities are the hypergeometric j=2,3 weights normalized by v. Thus the leading signed difference is d_N v(M_k−P_k)/(1+delta_N).

The visible mixture is supported on event E_k = a twin pair (identical orientations against every other vertex), or a cyclic three-vertex module. Under P_k, union bound gives
 
    P_k(E_k) ≤ binom(k,2)2^(-(k−2)) + binom(k,3)2^(-2(k−3))/4 = o(1).

So TV(M_k,P_k) is between 1−P_k(E_k) and 1, uniformly in its mixing proportions. Let R_N=delta_N−d_N. The total TV norm of all remaining signed differences is at most R_N/(1+delta_N). S271's cited elementary pair-orbit defect bound gives R_N ≤ (N−4) max{N^5 2^(-5(2N−6)/3), N^N 2^(-N(N−1)/3)} because any other permutation moves at least five sites. Hence R_N/d_N decays exponentially, and R_N/(d_N v)→0 since v≥1/binom(N,3) for k≥3. Also delta_N→0. This proves the claim with explicit absolute error ≤[d_N v P_k(E_k)+R_N+d_N v delta_N]/(1+delta_N). At full order, density of rigid boards is 1/(1+delta_N), and every nonrigid board has aut order≥3, hence density >1 when delta_N<1; negative mass resides exactly on rigid boards, giving the formula. 

**Finite prefix version** without k→∞: the leading term is exactly d_N times the TV norm of the signed weighted combination p_2(M_{k,2}−P_k)+p_3(M_{k,3}−P_k), divided by 1+delta_N, up to at most R_N/(1+delta_N); p_j=binom(k,j)binom(N−k,3−j)/binom(N,3). For k=2 the distribution of all one arc is still uniform, so the growing-prefix statement cannot be specialized to 2. For k=3, both visible configurations contribute but twin restriction forces transitivity (j=2) and j=3 forces cyclicity: the signed cyclic probability change is (3p_3−p_2)d_N/[4(1+delta_N)] plus R_N error. The leading cancellation is N=4: p_2=3/4,p_3=1/4. This is consistent with the need to retain visible orbit TYPE, not just its hit count at fixed k.

**Scope and controls.** All formulas derived directly by orbit-bit counting, hypergeometric site sampling and the archived all-support bound. At k=N, TV asymptotic agrees with rare-automorphism estimate; at k=1,2 the prefix is exactly uniform by relabeling symmetry. At k=3 and N=4, the source's finite law is cyclic probability 1/4 for Q_4 vs 1/4 for P_3, not the separately uniform-class law Q_3 (1/2). No exact census or all-target Chan–Pak is inferred.
