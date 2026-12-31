# Exact geometric helix maximum, Fermat clock witnesses, and an integer-ratio tree lower bound (S588)

Actual [S588 source](https://github.com/eliottcassidy2000/math/commit/a0be48ceb6e986e0a61ce9a1a1d124bb544908d6) samples geometric powers and suggests that sparse/exponential configurations have a larger lonely maximum. The logarithm's universal cover is indeed useful, but the complex plane itself is not a helix. Here are exact arithmetic statements replacing the finite sampling.

## Exact all-length geometric maximum

Let b≥2 be integer and k≥2, with speeds 1,b,...,b^(k−1).
- If b is odd, every speed is odd, so t=1/2 gives M=1/2, the universal upper bound (and is the only maximizing time modulo1 because the speed1 is present).
- If b is even, then M=b/[2(b+1)] for EVERY k≥2 and the maximizing times are exactly ±b/[2(b+1)] modulo1.

Proof for even b: put h=b/[2(b+1)]. By reflection take 0≤t≤1/2. Any t<h fails the speed1 test. For t≥h, the speed b lies at distance at most b(1/2−t)≤b(1/2−h)=h from the integer b/2; the inequality is strict if t>h. Hence only t=h or its reflection can attain at least h. At t=h, b h≡−h mod1 and b(−h)≡h mod1 because (b+1)h=b/2 is integral. Thus every power speed has distance exactly h, proving the exact maximum.

When b=2^(2^j), its winning reduced clock denominator is F_j=b+1, with numerator b/2 coprime to F_j. Multiplication by b acts as −1 on this primitive cyclotomic clock, independently of whether F_j is prime. In contrast the full multiplier 2 has order 2^(j+1) modulo F_j (the [S585 exact Fermat cycle law](https://github.com/eliottcassidy2000/each-problem/commit/09a314e995a9f4e25328b5d1eae8bc47834feb26)). This is a literal dynamical relation between the Fermat modulus and the sparse geometric runner extremum. It does not yield a primality test: the winning clock and maximum are independent of the primality of b+1.

## Variable integer ratios: a rigorous universal lower bound

Let v_0=1 and v_(j+1)=a_j v_j with integers a_j≥B≥2. Then the whole finite chain has a time when all runners are at distance at least (B−1)/(2B) from an integer. Take I=[h,1−h] where h=(B−1)/(2B). Its length is 1/B. For every a≥B the map x↦a x mod1 sends I ONTO the entire circle: in its lifted coordinate aI has length≥1. Choose any target phase in I for the last runner and pull it backwards one ratio at a time, always choosing a preimage in I. The initial phase t∈I then has every required phase in I. Multiplying all speeds by a common integer changes no maximum.

This is a consequence of a full local covering property: the admissible histories form a backward-choice tree with no empty branch for any allowed target. It is not an assertion that each local choice can be made independently of future phases. The result is a real positive lower bound for all such variable-divisibility chains, not a numerical trend across a few exponential examples. It does not apply to arbitrary sparse sets lacking the integer divisibility chain.

One must not simply apply the exact constant-base maximum to varying ratios. Example (1,2,6) has maximum 2/7, less than 1/3 for powers of2 even though the ratios are 2 and 3. Indeed if a reflected t∈[0,1/2] has all three distances≥2/7, the first two phases require t∈[2/7,5/14]. For t in that interval, 6t∈[12/7,15/7], so ||6t||≤2/7 with equality only at t=2/7; at that point all bounds hold. This exact counterexample prevents a stronger bound by blindly composing the constant-base two-cycle.

Archive lenses: [separate Lucas/Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [macro-cylinder energy](https://github.com/eliottcassidy2000/math/commit/10f14831b966aacfe46248fcd66e9e2772cd2bb9), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352). The precise connection to the tree principle is local surjectivity onto a shared state constraint. A Collatz proof would need an actual integral backward/forward reachability property, not the circle's automatic interval-surjectivity.
