# Transfer 587–589: second-order signed spine has a product-normal component

This extends the [signed second-moment formula](https://github.com/eliottcassidy2000/each-problem/commit/668a98ca10442b748b8c59cc0a7860ca15bde2e9) and the [unsigned wedge projection and CLT](https://github.com/eliottcassidy2000/each-problem/commit/69606278d653541376dc7c665a6b38a208fde8be). The object is the even-order uniform specified-anti-involution tournament, not a uniformly chosen self-converse isomorphism class.

Use the earlier notation: a_ij skew, b_ij symmetric, each unordered pair carrying two independent fair contact signs, with U_ij=a_ij+b_ij; independent seam signs are c_j. Let k=K/m!, S=sum_j c_j, and put

- W=−sum_j sum_(i<l, i,l≠j) U_ji U_jl / [2(m)_2], the unsigned interior wedge;
- L=−sum_(i<j) b_ij / (m)_2;
- R=k−S/m.

Then
`R=L+(S/m)W+O_{L²}(m^(−3/2)).`
Consequently the scaled second-order signed residual mR converges in law to X+YZ, with X,Y independent N(0,1/2) and Z independent N(0,1). Here Y and Z are the leading unsigned and signed fluctuations, respectively, normalized by sqrt(m). The second-order residual is not Gaussian and is not jointly independent of the leading fluctuations (even though it has zero covariance with each). Conditional on Y,Z it has asymptotic mean YZ in this joint-limit description.

## Walsh and error calculation

Average over a uniformly sampled signed permutation of pair names. For terminal j with side t_j, the signed central factor is t_j(1+c_j t_j)=t_j+c_j. In the expansion through contact variables, the seam-only component is S/m. A single contact survives the t_j average only if it is i→j ending the path; its side average is −U_ji/2 and its probability 1/(m)_2. Summing gives L since U_ij+U_ji=2b_ij.

Use the c_j part of the signed central factor with exactly two selected internal contacts. A nonzero term requires an adjacent wedge: separated edges disappear by side flip. For an interior ordered triple not containing j, forcing that triple and the prescribed terminal j costs 1/(m)_3 by contracting the triple. The product side average is −U_hi U_hl/4 for wedge center h, and either traversal gives the same product. Thus the projection onto all c_j times wedges off j is
`Q=−sum_j c_j sum_(h,i<l, j∉{h,i,l}, i,l≠h) U_hi U_hl/[2(m)_3].`
The component from that sector is disjoint in Walsh support from terminal-containing wedges and L.

The three explicit projections are orthogonal. Var(L)=1/[2m(m−1)]. Distinct seam-wedge products have disjoint Walsh supports and each U-product has second moment 4. Therefore Var(Q)=(m−3)/[2m(m−1)(m−2)]. The exact signed second-moment expansion gives Var(R)=m^(−2)+O(m^(−3)), so the omitted sectors contribute only O(m^(−3)) to the squared L² error. For Q versus (S/m)W, the coefficient ratio on common terms is m/(m−2). The terms involving j in its own wedge have fraction 3/m of the terms in (S/m)W and are orthogonal. This proves the claimed L² remainder.

Now (mL,sqrt(m)W,S/sqrt(m)) tends jointly to (X,Y,Z). The third variable is independent of the first two for every m. For the first two, extend the earlier contact replacement proof to any linear combination: the linear coefficients of mL are O(1/m), and each row of the quadratic form for sqrt(m)W has squared sum O(m^−2). The sum of the third absolute Taylor remainders over O(m²) replacements is O(1/m). In Gaussian variables, project along the coefficient direction of the linear form. Removing this one-dimensional direction from the centered quadratic form changes it by O(m^−1/2) in L², since the quadratic operator norm is O(m^−1/2) by the row bound. The independent orthogonal quadratic form satisfies Lyapunov by the same operator bound. Variances tend to 1/2 each. The joint claim and the product limit follow. For example, the limit residual has characteristic function exp(−t²/4)/sqrt(1+t²/2), confirming non-Gaussianity without asserting moment convergence of the remainder.

Exact finite check: enumerate signed permutations at m=3,4,5,6 (48,384,3840,46080); accumulate single contact coefficients with terminal side weight and off-terminal wedge coefficients with named c_j. Nonzero monomial counts are respectively 3,6,10,15 and 0,48,240,720, with squared masses as above.

## Transfer receipt and connections

- 587 [S90dt representation scan](https://github.com/eliottcassidy2000/math/blob/744dc7c1e7a07f570438d459ccf95008bb400604/05-knowledge/results/rep_theory_s90dt.out): its partition-number eigenvalue read fails even at order three. Here Walsh support, not a dimension or count of channels, distinguishes the residual.
- 588 and 589 are metadata-only commits (73adaa139374ba805f44ee5768698e8ab94146f1, 9407feef168ce45890aca2657ed4bfeb3803a105); next index 590.
- [Rooted fourth-trace cut code](https://github.com/eliottcassidy2000/math/blob/862b839e60b1846e3aae058d7b78e77d95feae4d/05-knowledge/results/kaczynski_rooted_fourth_trace_cut_code_20261212.md): an explicitly named root changes which coordinates are retained; specifying the terminal j before summing does the corresponding job here.
- [Two-block Collatz endpoint ledger](https://github.com/eliottcassidy2000/math/blob/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe/04-computation/collatz_two_block_parallel_s596.py): the residual couples two individually readable blocks, so a separate first-order analysis per block does not control it. No Collatz implication.
- Atlas A01: same leading scalar law can forget the named seam. The peer's three Gaussian limits concern different projections; the product term above belongs to the second-order *signed* residual, not the full unsigned correction.
