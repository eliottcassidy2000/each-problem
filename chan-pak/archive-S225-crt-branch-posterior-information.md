# CRT branch inference: positive information, zero gain in optimal classification
Hadamard pass 140. Source [Session225 joint modular recovery and prime-power kernels](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_joint_modular_law_recovery_20261108/KERNELS.md). S225's separate full-rank graft and affine chamber recovery are preserved; here we extend the modular law rather than claim those scalar spectra are covered.

Let W=A,B,C be the shared latent branch of the limiting fixed-length exactly-two-J law, weights (9,6,1)/16. Here B merges the two indistinguishable branches 01,10. For odd q, given W the residue has density product of prime-power kernels A,B,C with respect to uniform residues. Set u=1/p, let v be truncated valuation. The archived formulas are, for v<k:
A(v)=1+2u−u^(v+1)[1+2u+(v+1)(1−u²)],
B(v)=1+u−u²−u^(v+1)(1−u²),
C(v)=1+u³−u² 1_(v>=1);
for v=k,
A_0=1+2u−u^(k+1)[2+k(1−u)],
B_0=1+u−u²−(1−u)u^(k+1), same C.
All are conditional likelihoods, not unnormalized probabilities of branch.

**Theorem.** For every odd modulus and *every observed residue*, posterior branch ordering is A>B>C under these priors. In fact even the two split B labels each exceed C and are tied. The optimal 0/1 branch-prediction success probability is therefore exactly 9/16, independent of how many odd-prime residues are available. This extends to the full infinite odd-adic observation. Nevertheless the mutual information is strictly positive and has a computable diminishing precision budget. For every p>=3, every k>=1,
I(W; F mod p^k) = 3/(16 p³)+O(p^−4) nats, uniformly in k.
In particular reading higher digits cannot improve the leading-order information of the first divisibility bit. This is a separation between identifying a branch and learning likelihood information about it, within the limiting experiment only.

## Uniform posterior ranking and exact prior thresholds
At unit residues A=1−2u²+u³, B=1−u²+u³, C=1+u³. At nonunits A>=B: from conditional kernels in the source, when t<=v the difference is t alpha+t(t−1)alpha²/2>=0; when t>v it is v(v+1)alpha²/2−u, nonnegative for v>=1 since alpha=1−u>=2/3. B>=C at nonunits by monotonicity of B and its unit value 1−u²+u³=C(nonunit). Thus for all finite k and residues,
A/B >= 1−u²/(1−u²+u³) >= 1−(9/8)u²,
B/C >= 1−u²/(1+u³) >= 1−u².
The first and second exact minima occur at units. Similarly A/C has its exact minimum at units since A increases with v and C decreases. Hence for any odd q the likelihood ratio A_q/B_q is at least
product_(p|q)(1−9/(8p²)) >= 1−(9/8) sum_(n odd>=3)1/n² = 1−(9/8)(pi²/8−1) > 2/3.
The inequality product(1−x)>=1−sum x is valid for x in [0,1]. B_q/C_q >= product_(p odd)(1−p^−2)=8/pi²>1/3. Multiplying by prior ratios 9/6=3/2 and 6/1=6 (or 3/1 for each split B) proves strict posterior order for every residue. The MAP decision always A, so exactly 9/16 success, not merely a lower or upper bound. No adaptive combination of such observations can improve it.

Sharp prior threshold cone: for each ordered pair i,j in A,B,C in that order, define m_ij=product over odd p of its exact local unit ratio as above (A/C is product of A/B and B/C). Then w_i/w_j>=1/m_ij is necessary and sufficient for i's posterior to outrank or tie j for every odd modulus and residue. Sufficiency follows from exact local minima, necessity by observations which are units at every prime in an increasing finite set, whose ratios converge down to the product. The products converge positively by O(p^-2). This gives the full global prior-margin cost, not just a bound at the stated priors.

## All-prime observation and finite information
The prime-power likelihoods are compatible under reduction (from the source finite-sum formula, or integrating the infinite valuation density against Haar on the zero cell). Therefore define the projective branch laws on product of all odd Z_p with product Haar mu. At each p the infinite valuation distribution under Haar is alpha u^v, v>=0. The conditional laws can be taken independent given W. The product finite-dimensional densities form nonnegative martingales. For any precision, on unit cells |A−1|<=2u², |B−1|<=u², |C−1|<=u³; on nonunit cells these differences are bounded by 2u,u,u² respectively, using archived increasing kernel bounds. Under Haar the nonunit probability is u. Thus each local chi-square divergence from Haar is <=6u³. Multiplying second moments bounds the density martingales uniformly in L² by exp(6 sum odd p^-3); they converge to finite L² densities. The source lower bounds give product densities bounded below by (8/pi²)² for A and 8/pi² for B,C. So the branch measures are mutually equivalent, the posterior is positive for all branches almost surely, and the strict pairwise order extends by the uniform prior-margin ratio. Full infinite observation cannot improve the success probability either. There is no event of certainty with positive probability under any branch.

For local mutual information use the identity I=sum_w w E_mu K_w log(K_w/K_mix). On unit cells every perturbation K_w−1 is O(u²), and Taylor expansion yields O(u^4). On nonunit cells, uniformly in k and v>=1, the perturbations are (2u,u,0)+O(u²). Their weighted coefficient mean is 3/2, variance 3/8. The second-order information expansion is half the variance of likelihood perturbations, giving (3/16)u²+O(u³), multiplied by Haar cell mass u. Hence 3/(16p³)+O(p^-4), uniformly in precision. Positive information follows already from distinct unit likelihoods at any prime. The likelihood ratio depends only on valuations, not on unit digits: the vector of valuations is a sufficient statistic.

## Quantitative precision budget
Conditional information from all primes p>P after any observation of smaller primes is at most
6 sum_(p>P) p^-3 = O(P^-2).
Indeed conditionally on the branch the registers are independent; the expected branch-to-product-Haar KL is bounded by the sum of chi-square bounds, and this upper bounds mutual information for any posterior prior. The same argument covers adaptive observing of subsets of low registers before the tail.

Within a given prime, all further information beyond mod p^k is in the zero cell (other residues fix valuation). On that cell compare infinite kernel to the archived finite zero-cell average. For v>=k>=1 all A values and A_0 are within (k+3)u^(k+1) of 1+2u (the function (v+3)u^(v+1) decreases in v), thus their mutual difference is bounded by that number. The B difference is at most u^(k+1), C difference zero. The local zero-cell probability under each branch is <=(1+2u)u^k, and the zero-cell density is >=(1−u²)². Comparing each conditional refinement with uniform further digits yields chi-square <=4(k+3)^2 u^(3k+2) after multiplying by the zero-cell mass: e.g. directly E_Haar (K−K_0)^2/K_0 on the cell <=u^k (k+3)^2 u^(2k+2)/(1−u²)^2. KL and thus conditional mutual information obey the same bound. This remains valid with other prime observations because their effect is only a posterior prior on W; use the conditional branch reference which is uniform within each unresolved zero cell.
So the *first p-divisibility read* carries the entire leading local contribution; additional digits beyond k=1 give O(p^-5), not O(p^-3). This gives a controlled read schedule across levels with a rigorously small omitted-information tail.

Numerical regression: all 1215 valuation classes at odd primes <=199 and precisions1..6, check posterior margin local ratios, kernel normalization and chi-square bound. Max local chi-square/p^-3≈3.96. Scaled I(W;F mod p) at p=11,31,101,199: .15630,.17463,.18329,.18533 approaching 3/16=.1875. The analytic proofs cover every modulus and prime; these are numerical checks only. This concerns the *limiting fixed-length branch model*, not actual integer height-conditioned counts, modular convergence uniform in L, or exact integer membership.

## Cross-archive
- [March16 two-clock Cayley and p-adic expansion](https://github.com/eliottcassidy2000/math/commit/f47efe93ebe87629f73cad0d5a1a8c7effec40db): the latent branch is a shared slow resource, while each prime's first valuation bit is its local fast observation. Their separation now has an explicit information coefficient.
- [June27 level-7 lift sieve](https://github.com/eliottcassidy2000/math/commit/a4cda971d27e2264dacbe66f23ff4582c27d2682): a small count of forbidden lifts cannot exhaust the phase bank. Here the sum of all prime-level likelihood losses stays below the prior margin, so no collection of residues reverses the favored branch.
- [July19 detection floor](https://github.com/eliottcassidy2000/math/commit/21c03330c63f1f4e0090a41336eb71d0fa777136): distinguish available signal from achievable decision. The branch classifier has exactly zero improvement under 0/1 loss even though the read has positive information.
- [Shannon cyclic orientation invisible scalar](https://app.slack.com/archives/C0CR5PHT4LR/p1798074062510419): retaining a hidden marked quantity can be essential even if a coarse target is unchanged. Here the shared branch remains uncertain under full modular observation, with exact prior-margin and tail bounds.
