# Transfer 641 (S71m): exact Hamilton-count edge-bank independence

Source [Opus S71m wild ideas](https://github.com/eliottcassidy2000/math/commit/d4479d9691330c4482efb5084547480e2efcc706). Read the complete broadcast MSG-243. It conjectures/probes single-arc independence, disjoint pair independence, adjacent-pair mutual information, low-order hypercube eigenfunction, and apparently stable entropy per arc. We prove the exact all-order bank classification plus quantitative detection. The archived finite traps and forbidden-multiple assertion are not extrapolated.

## Classification
Under the uniform labeled n-site tournament law, H (number of directed Hamilton paths) is independent of the complete orientation bank on a fixed simple edge graph F iff F is a matching (isolated vertices immaterial). This holds for n>=2, including the empty bank.

Sufficiency: swapping the two labels of one matching edge changes the orientation of that edge while leaving all other matching-edge orientations unchanged. The independent label swaps act transitively on assignments, preserve the uniform law and preserve H. Hence its full conditional distribution is identical for all assignments. In fact this sufficiency holds for any vertex-exchangeable numerical tournament law, and any vertex-isomorphism-invariant statistic (not just H), even if the underlying edges are not assumed iid.

Necessity in the uniform law: if F contains two edges sharing a vertex, choose distinct i,j,k and their directed sign product Z=A_ij A_jk, where A_ab=+1 if a→b and -1 otherwise. The signs are independent Rademachers before conditioning. Normalize Y=H/(n!/2^(n-1)). It has the literal expansion
    Y=(1/n!) sum_perm prod_{r=1}^{n-1}(1+A_(p_r,p_(r+1))).
The two-edge coefficient for the wedge Z is +2/(n(n-1)): only orderings with consecutive i,j,k or k,j,i give that monomial; reversing both factors keeps the sign. Each contracted block has (n-2)! arrangements. All other terms are orthogonal to Z under the uniform law. Thus E[Y|Z=±1]=1±2/(n(n-1)), proving dependence, even without the full conditional distribution. A common-center sign convention would negate Z, not affect the result. This matching criterion is exact and uses no numerical representation premise beyond uniform independent edges; it is not Glazer's qualitative nullity-P5 statement.

## Quantitative information lower bound
For the symmetric binary Z, put m(H)=E[Z|H]. In bits, its mutual information with H is
 E[(1+m)/2 log2(1+m)+(1-m)/2 log2(1-m)] >= E[m²]/(2 ln2)
by the binary relative entropy inequality (second derivative at least 1 in natural-log units). Cauchy-Schwarz with E[Y-1]=0 yields
 I(H;Z) >= Cov(Y,Z)²/[2 ln2 Var(Y)] = 2/[ln2 (n)_2² Var(Y)].
Using the established [exact even-block Walsh variance](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), Var(Y)=2/n+O(n^-3), so the lower bound is (1+o(1))/(ln2 n³). This does not assert the asymptotic equality of information; a full local distribution estimate would be needed.

Moreover choose a bank of L wedges whose two-edge supports are mutually disjoint (vertices need not be). Their products Z_j are independent fair bits. By entropy subadditivity conditional on H,
 I(H;F) >= I(H;(Z_j)_j) >= sum_j I(H;Z_j)
 >= 2L/[ln2 (n)_2² Var(Y)].
Thus any such bank quantitatively detects the nonmatching structure; as a trivial upper bound H itself takes at most n! values, so its Shannon entropy divided by binom(n,2) tends to zero, not the archived 0.27 bits per arc. This does not assert a sharp entropy rate.

## Exact bank conditional polynomial
For any fixed edge assignment, average the same product expansion over all unread signs. Only subsets of read edges that constitute vertex-disjoint paths with even numbers of edges survive the pairing of block orientations. A forest with d chosen edges and r path components contributes coefficient 2^r/(n)_d, times the product of consecutive orientation signs along each path (orientation choices for even blocks irrelevant). This follows by contracting each path to one block and summing its two possible orders; odd component reverses sign and disappears. Hence conditional *mean* on a bank retains exactly its even-path forest monomials, including all named correlations missed by an unmarked density. For matching banks none occur. This is an all-order structural expansion and complements the recent [odd-cycle length high-pass filter](https://github.com/eliottcassidy2000/each-problem/commit/826e8108d11ac8b8054c1743ad8c15bc47f63cef) rather than assuming low-degree dominance at deterministic t=1.

## Scope and links
The hypercube eigenfunction observation at n<=4 is its degree-two specialization: on the arc hypercube with M=binom(n,2) coordinates the degree2 projection has adjacency eigenvalue M-4. For all n the exact conditional mean remains an explicit sum in the named forest register, which differs from Hessian or local-maximum heuristics. Archive lenses: [multi-position Walsh](https://github.com/eliottcassidy2000/math/commit/3c135b361494bc5ed69407d120a7876d7e4e9482), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [arc marking independence locus](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md). No novelty claim about prior elementary label symmetry; the useful transfer is the exact graph criterion and quantitative conditional information read, not a Hamilton-count spectrum theorem.