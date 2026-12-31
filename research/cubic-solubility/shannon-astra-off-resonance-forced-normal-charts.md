# ASTRA nine-node auxiliary cubics: forced off-resonance and exact transverse charts

Source actually read: https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex#L1940-L2120 . The original threefold is the intersection of ell=sum alpha_i x_i+sum beta_j y_j=0 (all coefficients nonzero) with P=prod x_i−rho prod y_j=0. The S-unit list fixes prod s_i/prod s'_j=rho.

At any full-support point, u=prod x_i=rho prod y_j is nonzero. Singularity in the hyperplane ell=0 is equivalent to dP proportional to d ell. Its six entries u/x_i and −u/y_j force alpha_i x_i=lambda and beta_j y_j=−lambda. Conversely these equations give a singularity exactly when rho prod alpha_i=−prod beta_j. Thus resonance supplies the unique extra full-support geometric singular point [x_i=1/alpha_i,y_j=−1/beta_j], disjoint from the nine nodes. In the actual normalized source coordinates Galois permutes within the two triples or exchanges them. This vector is fixed or negated respectively; multiplying by a nonzero element of the anti-invariant line of the quadratic exchange field if needed gives a rational representative by bounded field linear algebra. A resonant input in this chart has an explicit rational point.

In the actual exactly-nine-node branch resonance is impossible. For every representative s, a_i=alpha_i s_i and b_j=beta_j s'_j, so prod a_i+prod b_j=prod s'_j (rho prod alpha_i+prod beta_j)≠0. Heraclitus's off-resonance 15-component analysis therefore applies to the entire auxiliary family, with no new geometric hypothesis.

## Exact generic transverse equations
Over the splitting field (or a field carrying the named coordinates), let F=sum a_i rowprod_i + sum b_j colprod_j.

Matching plane: permute so nonzero entries are d_i=z_ii. With U=(z01,z12,z20), V=(z02,z10,z21), F=U^T M(d)V exactly. M has diagonal (a0 d0,a1 d1,a2 d2) and off-diagonal cyclic entries M_(0,2)=b1 d1, M_(1,0)=b2 d2, M_(2,1)=b0 d0. det M=(prod a_i+prod b_j)d0d1d2. Where all d_i≠0, replace V by M V, an invertible regular coordinate change. Then F=U·Vnew. Dehomogenize one d_i; the other two are free base coordinates. The singular scheme is exactly U=Vnew=0, and the transverse Hessian is split rank six.

Cross component at center z00=0: let u=z01,v=z02,s=z10,t=z20 all nonzero, Q=a0uv+b0st. The remaining four slots are a 2×2 block. Exactly
F=z00 Q+(z11,z22) [[a1 s,b1 u],[b2 v,a2 t]] (z12,z21)^T.
On Q=0 the determinant equals −(prod a_i+prod b_j)uv/b0, nonzero. Use u=1 affine chart, replace v by Q (v=(Q−b0st)/a0), and the lower pair by the matrix product. On the open where the determinant remains nonzero this is an explicit invertible coordinate change, giving F=z00 Q+z11 W1+z22 W2 with two free base coordinates. Thus the generic transverse form of every cross quadric is likewise split rank six, with reduced singular scheme there by the six linear derivatives. This does NOT classify possible embedded/thick structure at component intersections.

Split named charts furnish actual smooth points by elementary rational operations (choose a nonzero normal coordinate with its partner zero). But the charts may not descend over Q. The source's global point theorem and the separate PR witness-height problem are not closed. This is a uniform check on the actual branch and explicit local normal forms, not a new Lean replay or unconditional cubic algorithm.
