# Exact top clearance profile for the fixed-core multiple-killer family

Take N≥3 and speeds 1,...,N−1,Nk. Let Λ(h) be the measure of phases whose clearance is at least h. The [exact maximum](https://github.com/eliottcassidy2000/each-problem/commit/0d527bdb39548eab30352e02a719572a7f2a16f1) is h*=k/(Nk+1).

For every 1/(N+1)<h≤h*, put X_q=k(1−Nh)/q and f_h(x)=floor(x)(1−2h)+min((x−floor(x)−h)_+,1−2h) for x≥0. Then
```
Λ(h) = 2/(Nk) * Σ_(1≤q<N, gcd(q,N)=1) f_h(X_q).
```
In this formula all new teeth and saturation points have exact heights: the j-th tooth begins to contribute when h<(k−jq)/(Nk+q), and saturates when h≤(k−(j+1)q)/(Nk−q), for j≥0. Only positive breakpoints in the stated window are relevant.

For a readily usable upper segment define q_0 as the smallest q≥2 coprime to N and let
```
b = max { 1/(N+1), k/(Nk+q_0), (k−1)/(Nk−1) }.
```
For k≥2 and b≤h≤h*, the profile is exactly 2(1+1/(Nk))(h*−h). In this segment the live set consists, up to endpoints, of two intervals exchanged by t→1−t. For integer k=1 the open upper-tail window is empty. At N=3,k=2, for example, b=1/4, h*=2/7, and the slope is −7/3.

**Proof.** Above 1/(N+1) the only core Farey gaps with surviving points have q+s=N. The mediant is a/N, where the added speed has integer phase. On the side adjacent to the denominator-q endpoint, the core permits distance u from the mediant between 0 and (1/N−h)/q. The added speed requires ||Nk u||≥h. This is exactly the union of intervals [j+h,j+1−h] at unit-scaled coordinate Nk u, which gives f_h(X_q). Each reduced q in the sum occurs on two sides: there is exactly one Farey gap with ordered denominators q,N−q, and one with the reverse order. The two ordered denominator pairs are distinct since N≥3 and gcd(q,N)=1. This proves the formula and the tooth thresholds by solving linear inequalities. In the top segment only q=1 has positive mass and its first tooth is unsaturated. Substitution gives the asserted linear profile and the two interval components. The bound b is sufficient; it need not be the first actual slope change if simultaneous breakpoints cancel.

This is an exact fixed-core profile, not an upper bound on general Lonely Runner speed banks.
