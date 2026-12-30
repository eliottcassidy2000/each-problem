# Marked-shell deduplication: retaining the three-band ladder gives 4.28 rather than 5.61

**Proved**, improving the uniform continuation budget in [Lagrange's repeated-date theorem](https://github.com/eliottcassidy2000/each-problem/commit/d71e4d543bde50024e7362fc3aec684e9c6aaa17). This is about repeated marks of the same root in the reverse first-positive-crossing language; distinct roots colliding at a fixed clock are not controlled.

Keep that proof's stack argument and bound d(H)≥floor(H/3), but do NOT replace the floor by an exponential with a slack multiplicative b². Let q0=81/100, a rigorous upper bound for the crossing mass q by the [exact first-crossing pressure audit](https://github.com/eliottcassidy2000/proven-conjectures/commit/9c0d310cbd88ac071cf41b7b4ba4fc527e7ab050).

At each first weak descending ladder time, the depth increment is U+4J with U∈{0,1,2,3} and J geometric of mass 2^(−j−1). Conditional on the pre-crossing history, the excess J is independent of U by memorylessness of the dyadic gap law. Retaining just the first three possible weak-descending dates gives lower masses:
- date 1 (gap≥2): U=1 with mass 1/2;
- date 2 after first gap 1 (height3): gap≥3, U=2 with mass 1/8;
- date 3 after gaps (1,1) or (1,2) (heights6 or2): crossing gap thresholds4 or3, both give U=3, total mass 1/16.
Assign all remaining mass to U=0, including possible nontermination, as this only increases the expected decreasing payoff. Thus the original weak-record renewal depths stochastically dominate the iid nonnegative increments with probability generating function
    P(z)=(5+8z+2z²+z³)/(16(2−z⁴)).
The expected marked-date continuation budget including the current mark is at most
    sum_(H≥0) r_H q0^floor(H/3),
where r_H is the renewal mass, with generating function
    R(z)=1/(1−P(z))=(32−16z⁴)/(27−8z−2z²−z³−16z⁴).
This uses the prior stack renewal over actual weak descending records including ties. Missing finite records cannot increase the sum. There is no assumption of independent marked dates; independence concerns the waiting law after each weak record.

## Literal three-band sum
Set A_i=sum_(j≥0) r_(3j+i) q0^j for i=0,1,2. Subsequence extraction in the generating recurrence gives
    (27−q0) A0 − 2q0 A1 − (8q0+16q0²) A2 = 32,
    −(8+16q0) A0 + (27−q0) A1 − 2q0 A2 = −16q0,
    −2 A0 − (8+16q0) A1 + (27−q0) A2 = 0.
The infinite sums converge, e.g. by evaluating R(z) at z=q0^(1/3)<1 with bounded floor correction. Clear denominators by 10,000. Exact Cramer's rule gives common denominator 7,832,407,398,840,000, numerators 15,701,062,083,840,000; 9,220,423,536,000,000; 8,578,167,296,000,000. Thus their sum is 33,499,652,915,840,000/7,832,407,398,840,000 < 4.28, by the integer comparison 100 sum(numerators) < 428 denominator.

Consequently for actual [X,2X) odd 3-unit marked shell, with halving cap M and e=6·2^M/X<1,
    Z/|I| ≤ 4.28 (1+e)/(1−e),
using exactly the [relative cylinder transport](https://github.com/eliottcassidy2000/each-problem/commit/0a21ed7a555a7fc2e179b518b900d81c1d224a32) and disjoint first-mark cylinders from the repeated-date theorem. This is a uniform bound for the given sampling; it is not a deterministic upper on multiplicity of every root. The first-mark test remains essential. More of the actual U-law could strengthen the constant further, but a separate physical owner eligibility proof is still required.

Three archive lenses: [first-visit versus occupancy](https://github.com/eliottcassidy2000/math/commit/fae3961c95321723fec01156f94dbc38bc7bbf86), [moving-root maxima](https://github.com/eliottcassidy2000/math/commit/f59c8d5ca42da1a67146c2af7b27ad8ed107cf58), and [first-crossing finite-cylinder counts](https://github.com/eliottcassidy2000/math/commit/ae5e4e1d23ad82cf01acc97774e15fffbddb2954). The retained floor uses three literal overshoot bands instead of rounding each to a fractional exponential; no change in the language or global Collatz claim.
