# Erdős #142: linear pay-per-coarsening below double width

This sharpens the [extra-mark lower bound](https://github.com/eliottcassidy2000/each-problem/commit/87a465e881bdfc8275e071f9cfbbc5657d328690) away from width exactly 2q, without assuming singleton endpoint rows. Write r(n)=r₃(n). Let A⊂[0,qn+s) be AP-free, with 1≤s≤n and |A|>q r(n). Fix any ordinary occupied barrier on the marked chart, and let e_I be the number of other occupied interior sites. For any pairwise coprime proper divisors r₁,…,r_k>1 of q (for example the maximal prime powers when q has at least two distinct prime factors), put p_i=q/r_i. Then
```
e_I ≥ Σ_i max(0, ceil((2r_i−8−floor((s−1)/p_i))/8)).
```
In particular s≤(2−δ)q forces at least Σ_i max(0,δr_i/8−1) extra interior sites. Occupying extra endpoint sites cannot pay any of this bill.

**Proof.** For each i the [residue-lane dual](https://github.com/eliottcassidy2000/each-problem/commit/8d76a46fc86e23ea5a13f3892cc98e0ca28d02f9) supplies a coarse barrier sampled on rows 0,p_i,…,q. Of its r_i−1 interior marks, let h be the number that are not on the fixed ordinary barrier. The other marks break into at most h+1 runs of consecutive interior samples. Within a run, consecutive columns are strictly increasing: equality would force p_i+1≥3 vertically consecutive sites on the fixed ordinary barrier. Dividing the column increments by p_i gives a positive additive-square-free word. Subtracting one from every increment preserves additive-square avoidance.

The minimum total w(L) of a nonnegative additive-square-free word satisfies w(L)≥L−4. Indeed w(17)=17 by the [contiguous barrier replay](https://github.com/eliottcassidy2000/each-problem/commit/8bcc22f2ad9474db386b5af139f4dacfaa436909), and exact values for L=0,…,16 are 0,0,1,1,3,3,4,4,7,8,8,9,10,11,11,12,15. Split off 17-letter blocks. A run of a marks thus rises by at least 2a−6 in compressed column units. Along the whole coarse barrier the compressed column rise is nonnegative piece by piece and bounded above by floor((s−1)/p_i). The clean runs alone contribute at least
```
2(r_i−1−h)−6(h+1) = 2r_i−8−8h.
```
This gives the charge for i. By pairwise coprimality, lcm(p_i,p_j)=q for i≠j. An interior row cannot be sampled by two such barriers. The charged extra sites are therefore disjoint, and their sum is bounded by e_I.

For q a multiple of two large coprime prime powers and δ fixed, this lower bound is much larger than the earlier distinct-prime count. It remains a necessary occupancy condition for positive gain, not an estimate that typical extremizers satisfy the complementary upper occupancy bound. The [signed means](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) and the fixed-length asymptotic are still open.
