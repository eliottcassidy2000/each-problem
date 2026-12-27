# Physical affine tooth slack tariff from translated simplex

Use the [translated six-simplex bound](https://github.com/eliottcassidy2000/each-problem/commit/92eb46cd2ca93415561d68640613026b45baae73) and the [exact equality classification](https://github.com/eliottcassidy2000/each-problem/commit/9422e8d74023ca88aa0c195802a04c0f3674988f). Let a physical tooth be parametrized by s in [0,1]. Suppose its three phase coordinates are
x_i(s) = {d_i s+phi_i + epsilon_i(s)}, i=1,2,3,
where d_i are distinct positive integers and the anchored origin is coordinate 0 with d_0=phi_0=epsilon_0=0. Assume sup_s |epsilon_i(s)|<1/14. Let
Delta_ij = sup_s |epsilon_i(s)-epsilon_j(s)|, 0<=i<j<=3.
Let S_phys be the fraction of this tooth where all four circular gaps are at most 2/7.

**Tariff:** S_phys <= S(d,phi) + 2 sum_(i<j) Delta_ij, hence <=2/21+2 sum Delta. For any ray other than 123 up to dilation/permutation subtract the uniform gap 2/1911 from this ceiling. This remains valid for arbitrary measurable within-tooth perturbations, not just a constant offset.

Proof: at a physically bad phase (in B), every one of the four gaps is >=1/7, because the other three sum to at most 6/7. Perturbations of size <1/14 cannot change circular order relative to the unperturbed model y_i={d_i s+phi_i}: lifts of the physical coordinates in (0,1) stay separated, and none can cross either anchored endpoint. If the model is outside B but the physical point is in B, at least one model gap between adjacent named labels i and j exceeds 2/7. The physical gap is <=2/7, while the two gaps differ by epsilon_j-epsilon_i in the same order. Thus the model directed difference lies in (2/7,2/7+Delta_ij]. For each ordered pair, the model difference mod1 is an affine integer-slope clock of slope d_j-d_i ≠0, so the measure of this interval is at most Delta_ij over a full unit parameter. Union bound both orientations of each pair proves the claimed tariff. This avoids guessing any independence between gap conditions.

### Physical affine version

If the actual phase increments across a tooth of duration L are L v_i=d_i+r_i (v_i actual slopes, r_i the signed integer-clock residuals), take phi_i as the model midpoint-aligned phase and epsilon_i(s)=r_i(s-1/2). Provided max |r_i|<1/7, normalized tooth mass satisfies
S_phys <= S(d,phi)+sum_(i<j)|r_i-r_j|, r_0=0.
Multiply by L for absolute measure. Thus for a bank of actual teeth of different lengths, sum their own L and actual pair residual tariff separately; there is no need to pretend offsets are constant or tooth lengths identical. In the generic ray, if sum of pair residuals <=2/1911, the original 2/21 ceiling survives that tooth. On the 123 ray, the offset must be a common time translate for equality at zero drift, while the above error only provides a one-sided bound when drift is present.

The hypothesis of small residuals is necessary for this particular named-gap proof. Without it one can still use a coarser Hausdorff bound: with uniform max perturbation delta, largest circular gap changes by at most 2delta, and the inflated model region costs at most 24delta by the same pair union count. This follows because each point of either finite circle set lies within delta of a point of the other, so an empty arc shrunk by delta at both ends remains empty. No labeled order is needed for that alternative.

Archive context: [KPS S128](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2159-L2175) supplies the exact slack simplex identity, [half-open orientation overlap](https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a) motivates distinct named boundaries, and [pure dilation quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49820-L49829) explains why normalized integer clocks are a real assumption. This is an explicit physical comparison-error bound conditional on actual tooth residuals; it does not assert they are small on the unresolved five-killer bank, and does not prove LRC.
