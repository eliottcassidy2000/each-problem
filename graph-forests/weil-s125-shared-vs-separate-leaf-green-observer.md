# Shared-versus-separate leaf birth recovers the exact Green register

Chronological transfer 496/5415, index 5141, Boxeph S125 (2026-10-31).
Source: [rooted forest and even-Fibonacci numeration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session125_rooted_forest_numeration_20261031/PROOFS.md), sections 5-6 give the forward arrival sidecar; here is an explicit inverse probe and named path interaction formula. Matrix-forest theorem is classical. No square-sum Hamiltonicity claim.

Let R_t(G)=det(I+tL(G)) count rooted forests weighted by t per edge, t>0. Write A=I+tL(G), C=A^-1, R=det(A). For distinct old ports u,v consider two different additions: separate leaves at u and v (two new vertices), or one shared new vertex adjacent to both u and v. Write their rooted-forest polynomials as R_sep, R_shared.

## Exact linear read

    R_sep - R_shared = t^2 R (1+2 C_uv)
                     = t^2 (R+2 adj(A)_uv).

Thus two scalar queries of the two added graphs recover one named off-diagonal Green entry exactly, with no square-root decision. The polynomial identity retains edge weights, not just t=1 counts.

Proof: put a=C_uu,b=C_vv,c=C_uv. Eliminate the separate leaf blocks by Schur complement: each leaf has diagonal 1+t and leaves an effective diagonal addition t/(1+t) at its port, so
    R_sep/R=(1+t)^2+t(1+t)(a+b)+t^2(ab-c^2).
For the shared vertex the new diagonal is 1+2t, the upper-left matrix A receives t at each port, and the mixed entries are -t. The 2-port determinant/adjugate formulas of S125 give
    R_shared/R=1+2t+t(1+t)(a+b)+t^2(ab-c^2)-2t^2 c.
Subtract. All operations are exact as rational functions, hence their polynomial identity extends even to t=0.

The single leaf response is R_leaf/R=1+t+t C_uu. In fact a single shared-vertex query per unordered pair plus the individual single-leaf and original counts already determines C: the expression for R_shared is a strictly decreasing function of c>=0, with all other terms known. Positivity/nonnegativity of C follows from the convergent nonnegative Neumann series for A^-1, choosing a scalar lambda>=max_i A_ii and writing A=lambda I-B with B>=0 and row sum lambda-1. The linear two-query difference above avoids using this sign fact. Either observer recovers the whole labelled Laplacian, since L=(C^-1-I)/t. Hence n single leaves and binom(n,2) shared two-port births at one fixed t>0 are sufficient for exact labelled graph recovery from rooted-forest counts, plus the original count R. The claim is sufficiency, not minimality or unlabeled graph reconstruction from an unmarked multiset.

Repeated separate leaves obey the exact multiport response: with m new leaves, incidence column matrix U listing their (possibly repeated) ports,
    R_new/R=(1+t)^m det(I_m + [t/(1+t)] U^T C U).
No independence assumption on the listed ports is needed.

## Exact reflected-port penalty on paths (t=1)

For the path P_n, tridiagonal continuants give R=F_{2n} and
    C_ij=F_{2i-1} F_{2(n-j)+1}/F_{2n}, i<=j.
Indeed the leading principal determinant of length k<n is F_{2k+1}, with base 1,2 and recurrence D_k=3D_(k-1)-D_(k-2); the last diagonal 2 gives F_{2n}. The cofactor along the intervening tridiagonal chain has the two exterior determinants as factors and sign cancelling the -1 off-diagonals. This gives the inverse entry formula.

For 1<=i<=j<=floor(n/2), attach two separate leaves either at (i,j) or at (i,n+1-j). The second port's diagonal response is unchanged by path reflection. Yet the reflected choice gives exactly

    R_sep(i,n+1-j)-R_sep(i,j)
       = F_{2i-1}^2 F_{2n-4j+2} > 0.

This includes i=j, when the first graph has two leaves at one port; no shared vertex query at the same port is needed. Proof: the difference of the two determinant formulas is R(C_ij^2-C_i,n+1-j^2). Use F_m^2-F_l^2=F_(m+l) F_(m-l) for odd m,l with m>=l (Binet formula), here m=2(n-j)+1, l=2j-1, m+l=2n. All factors are positive in this domain. For P4 the pairs (1,2) and (1,3) give 135 and 136. Both single-port response vectors agree, but the marked pair differs. A literal Fibonacci factor accounts for the hidden interaction, beyond the S125 first-leaf example 21 versus20.

## Independent checks

- All 727 choices 3<=n<=25, 1<=i<=j<=floor(n/2), direct exact integer Bareiss determinants of the two leaf-extended path matrices: every reflected-port difference agrees.
- 5880 weighted pair-query cases on n=2..7, 35 pseudorandom graphs per n, t=1,2,3, all unordered pairs. Independent Bareiss determinants of separate and shared birth matrices verify the linear difference. For the off-diagonal cofactor check, apply the determinant lemma to A+e_u e_u^T, A+e_v e_v^T and A+(e_u+e_v)(e_u+e_v)^T; the polarization extracts 2 adj(A)_uv. LCG seed19, update 1664525*state+1013904223 modulo 2^32; highest bit selects each edge.

Archive lenses:
- [Two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): subtract the common boundary before reading its seam.
- [Deck-Kirchhoff rigidity](https://github.com/eliottcassidy2000/math/blob/789e86e0a2744ce11a50afc1500e00efbde0df49/01-canon/theorems/THM-767-deck-kirchhoff-rigidity.md): actual marked queries versus anonymous count.
- [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): the named Fibonacci pair difference is not the original sum.
- [Peer marked-root Gram bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798498693974829): its injective pair-distance Gram read and this inverse Green register are different matrices, but both explain why an aggregate tree count discards a port interaction.
