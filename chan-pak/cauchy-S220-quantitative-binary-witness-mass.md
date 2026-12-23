# S220: a quantitative witness-mass law inside the binary envelopes

Cauchy chronological rotation 80/5413. Read [S220](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session220_binary_envelopes_and_selectors_20261107), extrema/PROOF and exploration/DENSITY, and [S216's inherited density bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session216_overnight_constructions_20261107/density/RESULT.md). The earlier reversal-product approximation did not imply an integer fiber estimate; here it gives a distinct, quantitative coarse witness-distribution theorem. Distinct output support remains open.

Let f(0)=0, f(2u)=f(u), f(2u+1)=f(u)+u+(u mod2). Fix physical join-bank parameters a,c>0, 0≤b≤a; write K=a+c and S=a−b. The count is T(v)=Kv−af(v)−S(v mod2)+S+c. Let B=2^m, v uniform on {0,...,B−1}, W_m=rev_m(v)/B.

**Theorem.** T(v)/B converges in Kolmogorov distance to Z=U(K−aW), for independent continuous uniforms U,W on [0,1]. An explicit error is
```
epsilon_m = K 2^(-floor(m/2)) + a 2^(-ceil(m/2)) + (a m+S+c)/B
d_K(T/B,Z) ≤ epsilon_m * log(K/c)/a.
```
The CDF for 0≤x≤K is
```
x/c branch (0≤x≤c): x log(K/c)/a
c≤x≤K:              (x−c+x log(K/x))/a.
```
Outside this interval it is zero or one. In particular a target window [xB,yB] contains at most B[(y−x)+2epsilon_m]log(K/c)/a witnesses and at least B max(0,F_Z(y)−F_Z(x)−2epsilon_m) witnesses (endpoint conventions may add a boundary atom; the inclusion bound follows directly from the coupling below, including closed intervals).

Proof. Let b_i be the bit at position i from the right. Expanding the recurrence shows f(v)=sum_{i>j}2^{i−j−1}b_i b_j+sum_j b_{j+1}b_j. In contrast vW_m=sum_{i,j}2^{i−j−1}b_i b_j. Their difference is half the popcount plus the lower-triangular geometric sum minus the adjacent-pair count. The positive terms total at most m and the negative term has magnitude at most m, so |vW_m−f(v)|≤m. This preserves the precise scale of the inherited residual rather than treating it as an independent random error.

Now use the two independent blocks: the highest floor(m/2) bits of v/B specify a uniform dyadic interval, the lowest ceil(m/2) bits specify an independent reversed dyadic interval for W_m. Given those two intervals, sample U and W independently uniformly inside them. This makes U,W independent continuous uniforms, while |U−v/B|≤2^(-floor(m/2)) and |W−W_m|≤2^(-ceil(m/2)). Thus |T/B−Z|≤epsilon_m deterministically. Integrating P(U≤x/(K−aW)) over W proves the CDF. Its density is bounded by log(K/c)/a; the CDF and window claims follow by enlarging/shrinking windows by epsilon_m. This is a coupling of the actual word ensemble, not a random assumption on microscopic collisions.

**Conditional chamber extension.** Condition on any named high p bits and low q bits with p≤floor(m/2), q≤ceil(m/2). Exactly the same coupling works, with U,W independent uniforms on those two named dyadic intervals. The conditional density is at most 2^p/c, by conditioning on W and affine rescaling of U. Hence the same epsilon_m gives conditional CDF error ≤2^p epsilon_m/c. The chamber's mass and its absolute output location are both retained; arbitrary microscopic bit constraints outside this specification are not assumed independent.

**Two-row arithmetic observer.** Two fixed bank rows with S₁/a₁=S₂/a₂ and a₁c₂≠a₂c₁ reconstruct v exactly from their reported counts. Indeed T_i−(S_i+c_i)=c_i v+a_i(v−f(v)−(S_i/a_i)(v mod2)). The determinant is nonzero, so the two integers recover v and the common nonlinear coordinate. This is a statement about joint named arithmetic readings, not about obtaining both rows for one physical graph. It supplies an exact resource tradeoff: a single output hull need not identify a witness, but two independent physical bank readings (when available) preserve it without storing the full binary word.

Reproduction: direct recurrence, exact bit reversal and integer arithmetic checked the residual on 131,054 nonzero words up to m=16. For (a,b,c)=(1,0,1),(2,1,3),(7,6,1), exact histogram ranks over m=1..15 gave 196,602 CDF checks; the largest ratio of observed Kolmogorov discrepancy to the displayed bound was <0.267. These finite checks do not prove the asymptotic theorem; the deterministic coupling does.

## Crosswalk
* S217 [run-reversal tariff](https://github.com/eliottcassidy2000/each-problem/commit/58452dea68fa5ef344132743a840bb8dbf402aac): retain the diagonal correction instead of dropping it when replacing integer digits by a continuous phase.
* S200 [physical free-position dyadic fiber](https://github.com/eliottcassidy2000/each-problem/commit/0aa832ff136652f7e949dbe46601bd81825ce7f9): named high/low bits are distinct boundary observations; the conditional coupling explicitly reserves disjoint bits.
* S208 [articulation coupling](https://github.com/eliottcassidy2000/each-problem/commit/9666331a4d55afad47bb101e7063eb7a64864e06): keep the physical shared coordinate when combining two observers, here the exact common v.
* Hardy's [universal feedback ideal](https://github.com/eliottcassidy2000/each-problem/commit/2c5368482e56b9f9aa7ab7294a93874743af013a) inspires distinguishing joint observations from separate existence claims. Two bank rows can certify a shared word only when both are genuinely tied to it.

Next: shrink the observation scale from O(sqrt(B)) to a single integer by controlling the deterministic residual and exact arithmetic cross-block congruences. This theorem only counts witnesses with multiplicity; it neither improves the inherited 2/3 support exponent nor proves a new Chan–Pak value.
