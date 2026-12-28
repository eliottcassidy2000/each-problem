# Ordinary Collatz: uniform exponential same-terminal banks at every prescribed halving depth

[Euler's exact average across odd-step lengths](https://app.slack.com/archives/C0CR5PHT4LR/p1798475341944049) sums the composition count to (1/2)(4/3)^(E−1), removing the logarithmic overhead in [the existential depth-cost tariff](https://github.com/eliottcassidy2000/each-problem/commit/2a58305a0aed3ed0ec7b5c3357ba8e94d7edefed). This short new extension removes the dependence on choosing a favorable terminal, at the price of a slightly larger leading coefficient. It also obtains a prescribed total halving depth, rather than merely one of a bounded range of depths.

## 1. Finite renewable unit-backward menu

For a unit terminal y (3∤y), define G_k(y) as Σ z^E over k backward valuations e_i∈{1,…,40} such that every reached predecessor is again a 3-unit. This is a purely arithmetic condition, and y may be any *positive odd* integer in its residue class; inverse steps (2^e y−1)/3 that are integral are positive odd automatically. Indeed their numerator is positive odd and divisible by 3.

For z=19/25 the following exact lower bound holds:
**min_(3∤y) G_13(y) ≥ 1.041652.**
It is a finite residue computation, since G_k depends only on y mod 3^(k+1). Here is the directed-rounding dynamic program with Q=10^6 and all values integer. Start A_0(y)=Q for units mod3, zero otherwise. Put w_e=floor(Q (19/25)^e), calculated with integer powers. For y mod3^(k+1), if y is a unit, set
A_k(y)=floor(Σ_(1≤e≤40; 2^e y≡1 mod3; x_e unit) w_e A_(k−1)(x_e)/Q),
where x_e=(2^e y mod3^(k+1)−1)/3 modulo 3^k. Other y receive zero. Each floor and the truncation of the valuations only reduce the true weighted count, hence A_k/Q is a lower bound for G_k. For exact replay iterate v←2v mod3^(k+1) forty times for each unit y, check v≡1 mod3 and (v−1)/3≠0 mod3, add the indicated integer product. Scale, sum and arithmetic fit exact integers; no floating comparison with critical weight 1 is needed.

Recorded minimum lower numerators divided by Q for k=1,…,13:
0.651930, 0.633410, 0.635553, 0.658124, 0.689192, 0.724387, 0.761476, 0.800328, 0.842302, 0.887382, 0.935527, 0.987024, **1.041652**.

The thirteen-layer residue bank ranges over all units mod3^14, not a sample of terminal integers. Thus every unit has a renewable menu of thirteen-step inverse words of total cost between 13 and B=13·40=520, whose weights sum to at least one.

## 2. Weighted stopping tree, exact depth correction

Fix any prescribed positive odd 3-unit terminal y and any integer E≥B+7. Grow an inverse tree of thirteen-step blocks, expanding each node using its literal unit menu while its accumulated halving cost is ≤E−B−7. The tree is finite since each block costs at least 13, and every leaf has depth d in (E−B−7,E−7]. The sum of leaf weights z^d is ≥1: each expansion replaces a positive parent weight by total weight at least as large. Every leaf weight is at most z^(E−B−7), so the number of leaves is at least z^(−E+B+7).

We can now bring *each leaf to exactly the same total halving depth E*, rather than partitioning the leaves by d. The remaining cost c=E−d satisfies 7≤c<B+7. For its current 3-unit terminal a, choose first inverse exponent e with parity required for 2^e a≡1 mod3, from {1,3,5} or {2,4,6}. As e increases by two among these three options, its integral predecessor (2^e a−1)/3 runs through all three residues mod3: multiplication by 4 cycles the three lifts 1,4,7 modulo9. The second exponent c−e is positive and has the same parity for all three choices. Exactly one first choice makes the predecessor a unit in the required residue so the second step is also integral. Its final predecessor need not be a unit, and both steps are literal positive odd inverses. Thus every remaining cost c≥7 can be paid by exactly two inverse steps.

The stopping words form a prefix-free inverse tree, so distinct leaves, even after their individually chosen two-step padding, yield distinct inverse words. Since every completed word has total halving depth E and terminal y, they also have distinct **starting integers**: for one initial integer the deterministic accelerated orbit has strictly increasing cumulative halving depths, so the checkpoint of depth E, if it exists, is unique even when a cycle occurs.

We have proved for every positive odd terminal y coprime to 3, and every E≥527:

# {distinct positive odd sources reaching y at total halving depth E} ≥ ceil[(25/19)^(E−527)].

The individual valuation exponents in all constructed words are bounded by 526 (in the renewable blocks by 40; in the final correction by the remaining cost, at most 526). To get 2^r literal sources at **any prescribed** unit terminal, it suffices to use
E ≤ [log2/log(25/19)]r+528 = 2.5257074311… r+528.
For comparison the universal lower cost from the earlier uniform weighted bank is 2.3123817…r−O(1), and the best existence-by-averaging upper price is 2.4094208…r+O(1) (Euler's refinement). The new theorem gives all terminals at all sufficiently large exact depths, not just existence or some compatible depth.

## 3. Interpretation and next quantitative target
This is an actual positive inverse construction, not a statement about a 3-adic orbit becoming physical in a limit. Every backward step is a verified positive integer. In particular setting y=1 constructs many certified convergent positive starts at every large halving depth. The result gives no coverage assertion about arbitrary starting integers and no guarantee that a source enters a preassigned height interval below its original value. For a deterministic positive source the forward first-hit time is still a separate mark; our common terminal need not be its first visit to y.

The critical weight z=3/4 has exact unit-average normalized branching; experimentally for uniform unrestricted G at depths up to ten the minimum appears bounded away from zero (~0.49), but this is not established uniformly. Proving a subexponential lower bound at that critical weight would allow any z>3/4 to furnish a sufficiently long renewable menu and, by truncation of the geometric tail, reduce the all-terminal leading tariff towards the optimal averaging price 2.4094208… . The 13-layer computation above is sufficient for the unconditional statement at z=19/25.

Historical direction: the exact unit guard and final two-step correction price both a common residue address and the cost mark; a residue-only count cannot assert that all those words have the same total depth. The two-step tail is what repairs that mismatch.

Credit Euler's exact unequal-length average, Shannon's compensated ternary joins, and the previous 13-layer uniform upper bank. Ordinary Collatz remains open.
