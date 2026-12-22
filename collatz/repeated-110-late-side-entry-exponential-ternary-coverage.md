# Late side entries along a repeated 110 Collatz ascent have exponentially small ternary coverage

This takes the next marked rail after the [all-odd side-entry ceiling](https://github.com/eliottcassidy2000/each-problem/blob/ebeca75b14d773f8b593c302f3af42aaf6f70862/collatz/late-side-entry-unbounded-budget-ternary-coverage-ceiling.md). It covers arbitrary inverse tail lengths and interleavings, with no bound on the even budget.

Let T be (3n+1)/2 on odd n and n/2 otherwise. Let n≥100 with n+5 a 3-adic unit and divisible by 8^k, so its first k shortcut blocks are 110. A marked side entry leaves a specified vertex of the ascent via an inverse edge different from the marked predecessor and follows any legal reverse word to a smaller positive source. At the two odd-step positions of block j (starting blocks at j=0), all assertions of such a side entry lie in a union of 3-adic cylinders in n+5 of conditional unit Haar measure
```
O((j+1)^0.708 · 0.898^j),   j≥64.
```
The constant is absolute. There is no alternate incoming edge at a completed block whose shifted coordinate is a multiple of 9. Thus pooling all departures in blocks j≥J has the same exponential upper bound with J replacing j, uniformly in k. This is an obstruction to a particular certificate strategy, not nonconvergence, absence of an integer join, or a natural-density claim.

## Ghost prefix at the two odd phases

Write u=n+5. On the marked rail each full block multiplies u by 9/8. After p=1 or 2 odd steps of block j, let r=2j+p. The coordinate is 3^r 2^{−r−j} u+c_p with c_1=−2, c_2=−5. Reverse E acts U→2U−5 and inverse O acts U→(2U+4)/3 when legal. In the first r inverse O letters write the evolving coordinate as
```
U = 2^(e+o-r-j) 3^(r-o) u − v
```
with e even and o odd inverse letters completed. The ghost starts v=−c_p, then E:v→2v+5, O:v→(2v−4)/3. The latter legality is exactly the ghost legality for o<r: the coefficient term is divisible by 3 (and integral by the original 2-adic condition). In w=v+5 these are the ordinary positive minus-rail inverse maps. An alternate first edge E leaves the cycle 5→7→10→5 through 7→14 or 10→20 in the inverse graph. Subsequent ghost states are distinct, since a deterministic forward orbit reaching this cycle cannot repeat a state before reaching it.

If o ghost odd letters have occurred, distinct positive odd-step sources imply
```
1 ≤ w ≤ 20 sqrt(o+1) · 2^e (2/3)^o .
```
Indeed each ghost odd multiplication is (2/3)(1+1/(2w)), and the product of the correction factors is at most exp((1+log o)/2); the initial cycle label is at most 10. Thus for every prefix through o=r, its coefficient S=2^(e+o-r-j)3^(r-o) satisfies S≥(9/8)^j/[20 sqrt(r+1)], and v/S≤20 sqrt(r+1)(8/9)^j. The latter is <1/2 at j=64 and decreases thereafter. Hence U=S(u−v/S)>u, so no actual descent can occur before all r ghost-certified O letters are spent. This guards against finite-height counterexamples to a mere slope test.

## Total tail mass, not just a minimum word

Take the prefix through just before the (r+1)-st O; it has exactly r odd letters and e even letters. All such prefixes at given e have different integer ghost endpoints; the displayed bound gives at most C sqrt(r+1)·2^e(2/3)^r of them, and none for e below r log₂(3/2)−log₂(20 sqrt(r+1)).

Before an actual first drop, each reverse E multiplies U by at least λ=39/20 and each reverse O by at least 2/3, since U≥n+5≥105. The initial shifted coordinate at the marked vertex is at least (20/21)3^r 2^(−r−j)u. Consequently a drop after total E even and r+h odd inverse letters requires
```
λ^E (2/3)^h < (21/20) 2^j .
```
In the tail, stop at the first such inequality beginning with the (r+1)-st O (even if the weaker barrier already holds before that O). These words are prefix-free and start O. Every h odd letters after the exhausted ghost pins at most one residue of u modulo 3^h, because the input coefficient is a ternary unit before each fresh divisibility condition. Assign probabilities x=3/8 to E and y=5/8 to O. With θ=3/2 we have x≥λ^(−θ), y≥(3/2)^θ/3. The first-passage inequality implies the cylinder measure 3^(−h) is at most (21/20)^θ 2^(θj) x^e times the tail's Bernoulli mass. Summing the prefix-free tails costs at most y.

Sum over all e using 2x<1 and the threshold from the ghost. With a=log₂(3/2), the result is bounded by an absolute constant times
```
(r+1)^(−(log₂ x)/2) · 2^(3j/2) x^(a r).
```
Conditional unit measure only adds a factor 3/2. Since r=2j+p, the decay base is 2^(3/2)(3/8)^(2 log₂(3/2))=0.8978287823..., and the polynomial exponent is 0.7075187496.... At a completed block u≡0 mod9, the alternate inverse O is illegal because 2u+4 is not divisible by 3. So all eligible late departures are included.

This rules out relying on broad 3-adic coverage by these late smaller-source joins. It does not rule out early joins, a different forward segment, or direct descent after the spill. As with the all-odd bound, one cannot turn the open-cover Haar bound into a claim about actual integers without controlling the countably many cylinders uniformly.

Archive lenses:
- [Signed 110 spill clock](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/research/collatz-signed-110-spill-synchronization-clock.md): distinguish the two odd vertices from the completed-block spill.
- [Negative-cycle shadow](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/05-knowledge/results/collatz_negative_cycle_shadow_20261004.md): use its actual positive minus-rail inverse tree, not a guessed residue alias.
- [First-spill aliquot double inverse](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/research/collatz-first-spill-85-frontier-and-aliquot-double-inverse.md): hold the first departure fixed even when the rest of the inverse word is unconstrained.
