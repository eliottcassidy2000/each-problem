# L377: Pairing physically consecutive even runs improves the floor tariff

Use the notation of the read-only [L377 source](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L377_u1_residual_collapse/_proof.md). Assume a u=1 mantissa return with all values at least X>1. Let c=ceil(O log₂3), γ=c−O log₂3 and s=N′−c≥0. Then
```
Λ < [7(c+s)+3]/[32(X−1)],
X < 1 + (7c+3)/(32 γ log 2).
```
The leading coefficient 7/32 improves 1/4 from the [single-run tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798513886839039), at the price of a small endpoint correction. This is again only the L377 return regime.

**Exact cost.** Label the maximal even runs by length ℓ_i≥1 and odd exit z_i. Put d_i=v₂(z_i+1). The first odd tower spends d_A steps before the first even run; each intermediate tower spends d_i; after the last even run the segment ends partway through the tower and spends d_R−d_B. Thus O=d_A+Σ_i d_i−d_B. The positive log carry of a run is log((z_i+1)/(z_i+2^(−ℓ_i))) < α_i/(z_i−1), α_i=1−2^(−ℓ_i). The total budget is exactly Σ_i(ℓ_i+d_i)=N′.

**Consecutive pair bound.** A run is called good if d=1 and ℓ=1 or 2. Singles that are not good have α≤7(ℓ+d)/32; if d≥2 they in fact have α≤[7(ℓ+d)−3]/32 (check ℓ=1,2,3; for ℓ≥4 the right hand sides already exceed 1). A lone good run overspends the paired tariff by at most 3/32 before dividing by X−1.

If the first run of a pair exits with d=1 and the second has length k, the two odd exits satisfy z′=(3z+1)/2^(k+1), so z′−1≤(3/2^(k+1))(z−1). Thus the two carries together are <[3·2^(−k−1)α_first+α_second]/(X−1), instead of evaluating both at the floor. The sum is bounded by 7/32 times their joint budget, divided by X−1:
* Two good runs: the four normalized ratios for lengths (1,1),(1,2),(2,1),(2,2) are 7/32,3/16,17/80,11/64.
* A good run and a run with depth at least two: the latter's 3/32 credit pays the former's overspend, regardless of order.
* A good run followed by depth one and length≥3: numerator ≤(3/16)(3/4)+1, budget ≥6.
* Depth one and length≥3 followed by a good run: k=1 gives numerator ≤3/4+1/2 and budget≥6; k=2 gives ≤3/8+3/4 with budget≥7.
* Two non-good runs pay separately.

Pair neighboring runs consecutively; the one possible unpaired run costs at most the 3/32 correction. This gives the first inequality. The exact identity Λ=(γ+s)log2 and decreasing ratio [7(c+s)+3]/(γ+s) in s give the second. A sufficient test eliminating s≥1 is (X−1)log2≥[7(c+1)+3]/32, by dropping γ and dividing by s. Under L376's fenced γ>1/(57O), substitution gives the uniform necessary bound X<1+[57O(7O log₂3+3)+7]/(32 log2). The resulting high-floor O² coefficient is 7/8 of the single-run one. 90,000 finite upper-bound ratio checks (1≤ℓ,k≤25 and 1≤d,e≤12) agreed with the exact pair proof. No claim about unbounded O or ordinary convergence.

Archive lenses: [guarded packet versus route-mixing collision](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23120-L23128) motivates keeping the next physical exit; [exact near/far split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47563-L47571) separates a paired estimate from a crude single upper bound; [signed adjacency on the named defect](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68840-L68848) emphasizes that the local count misses interaction with named neighbors.
