# Three physical triangular panels attain the sharp 5/3 causal inverse: two cannot

This resolves the k=3 case of the question whether fewer than k+1 distinct physical k-site panels can attain the universal causal gain 2−1/k. We require each panel to contain the current site, all other lags positive and distinct. Origins may differ but are nonnegative. We do not claim the minimal possible H or the corresponding result for k≥4. All observations are additional actual count channels, not prime information.

## Explicit triangular compiler

Write T_j=j(j+1)/2; a marked panel at origin s has lags T_j+s j, j in a subset of {0,...,H−1}. At H≥10 take these three 3-site panels:
* s=3, indices {0,3,5}: P=1+z^15+z^30.
* s=1, indices {0,6,9}: Q=1+z^27+z^54.
* s=4, indices {0,6,9}: R=1+z^45+z^81.

Direct polynomial identity
    P+Q+R−z^15 P−z^27 Q=3.
Therefore the causal polynomial inverse has coefficient ℓ1 sum 5/3. All origins ≤4; every panel includes 0 and three different physical triangular roots. The universal lower bound comes either from the signed plateau−spike sequence (−1/3 before the target, 5/3 at that target) or from evaluating any absolutely summable causal certificate at z=0 and z=1. Consequently 5/3 is the exact horizon-uniform minimax sup-norm gain of these three panels.

## Why two all-current three-site panels cannot attain 5/3

We use the exact causal certificate formulation: for a bank P_i, finite-prefix LP duality identifies the last-coordinate inverse gain with min Σ_i ||q_i||_1 over polynomial q_i such that Σ_i q_i P_i≡1 mod z^(n+1). A uniformly bounded sequence of certificates gives by coefficientwise diagonal compactness and Fatou an absolutely summable causal certificate with the same bound for the infinite identity. In particular if gain 5/3 were achievable with two panels, a certificate of that norm would exist; no infinite-limit subtlety is left.

Let the two panels be P,Q, both constant term 1 and two further unit monomials with positive distinct integer lags. Evaluate qP+rQ=1 at zero and one. The constant coefficients sum to 1; total signed mass of q,r is 1/3. Norm ≤5/3 therefore forces both constant coefficients nonnegative, all positive coefficient mass at delay zero, and all later coefficients nonpositive. Write x,y for the constant coefficients, x+y=1, and R_P,R_Q for the nonnegative delayed parts. We have the exact nonnegative coefficient equality
    R_P P+R_Q Q=x(P−1)+y(Q−1),     total delayed mass 2/3.
If x=0 or y=0 this cannot hold: the right has only two sites and any translated three-site panel has three. Thus x,y>0. The two historical supports must be disjoint, since a common site would have coefficient 1 on the right, but the aggregate delayed mass is only 2/3 and each translated panel contributes to a site at most once.

There are precisely four sites on the right. Rename P,Q so Q has the larger maximum degree (the degrees differ by disjointness). No positively weighted delayed copy of Q is allowed, as it would introduce a coefficient beyond the right's maximum. Hence the left consists only of positive delayed translates of P. A single translate covers only three sites, so at least two distinct translates occur. Any two must overlap in at least two of their three sites, since their union is contained in a four-site set. A three-point set with a nonzero translate sharing two points must be a length-three arithmetic progression: the two common-point relations, with the same positive displacement, form a three-site chain. Thus P=1+z^a+z^(2a), and the union of these translates is {s,s+a,s+2a,s+3a} with s>0. Since it contains a and 2a, necessarily s=a. No third translate can stay inside that four-site window. Accordingly the right support forces Q=1+z^(3a)+z^(4a). Write the two translate weights u,v>0. At site a the coefficient is u=x, while at 2a it is u+v=x, contradiction. Thus two cannot attain the sharp gain; the explicit three-panel bank is optimal in count among all-current three-site panels, even allowing general lag geometry in the lower bound.

## General algebraic construction and geometric failure boundary

For abstract positive integer lags choose a_1,...,a_(k−1)>0 such that all j a_i, 1≤j≤k, are distinct. Let P_i=Σ_(j=0)^(k−1) z^(j a_i), and P_k=1+Σ_(i<k) z^(k a_i). Then
    Σ_(i=1)^k P_i − Σ_(i<k) z^a_i P_i = k.
This gives k all-current k-site panels and sharp gain 2−1/k in unconstrained lag geometry. The k=3 instance above is a literal physical triangular realization. But this particular arithmetic-progression panel cannot realize k≥4 at any triangular origin: multiplying the triangular-number values by 8 and adding 1 would give four distinct integer squares in arithmetic progression, impossible by Fermat's classical theorem. This does not rule out other k-panel physical designs. Separately the k+1 leave-one-out construction can be made all-current at arbitrary H≥k+1: replace the panel omitting the first j=0 site by its shifted-origin version with origin increased by one, and delay that read by the lag s+1. This preserves the same causal identity; an extra origin rather than omission of the current sample is sufficient.

This addresses the peer shortest-odd-cycle / fractional causal certificate problem. The [complete-coset obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f8564b23a4d7cd8b0de1c9bfa9a611a463da0e9a) is a different model using full windows; our repair genuinely observes extra marked samples. Archive parallels: [three consecutive triangular clocks](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) distinguishes orbit accounting from independent information, [marked first-excess flags](https://github.com/eliottcassidy2000/each-problem/commit/3ace8d0f2f05694ee147510c5a40959323a4dc2b) motivate retaining the physical contact before quotienting, and [triangular carry boundaries](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) suggest next testing k=4 by a non-progression panel design. These are analogies; no every-target Euler claim.
