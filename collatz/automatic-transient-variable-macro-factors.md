# Transient automatic variable-clock factors exist for positive Collatz

The [reversible macro obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798274990817299) does not extend to arbitrary transitions. The [CRT-disjoint example](https://app.slack.com/archives/C0CR5PHT4LR/p1798275124242179) already occurs as a literal factor of ordinary positive Collatz.

Use the shortcut T(n)=n/2 on even n and (3n+1)/2 on odd n. Let color A mean 3 divides n and v2(n) is even. Let B mean every other n. Set r(A)=1, r(B)=2, and F(A)=F(B)=B. For A, the one step either strips one 2 and changes even valuation to odd, or is an odd step into a 3-unit. For B, every 3-unit remains one. If B is a multiple of 3, its valuation is odd; two steps either subtract 2 from the valuation or, at valuation 1, perform one halving and one odd step, ending at a 3-unit. Thus the literal equation f(T^r(f(n)) n)=F(f(n)) holds for every positive n. The coloring is 2-automatic: keep the residue mod 3 and the parity of the current trailing-zero run. Both colors occur (A has natural density 2/9). Its recurrent boundary clocks are even from B and odd from A, precisely the disjoint phases in the CRT condition. It uses a state-dependent stopping length, not a finite factor for the one-step map.

## Any finite rooted transition tree occurs

Let there be h≥2 states, with root index h−1 and other indices 0 through h−2. Number the nonroot vertices so that a nonroot parent has strictly smaller index than its child. Define f(n)=root if n is a 3-unit, and otherwise use the color v2(n) mod h. At the root set r=h. For a child j with nonroot parent k, use r=j−k; for a child j of the root use r=j+1. Set F to the parent map, fixing the root.

- If j has a nonroot parent k, the starting valuation is j+qh and there are at least j even steps available. The clock subtracts j−k and lands at valuation k+qh.
- If j has root parent, q=0 exits to a 3-unit in j+1 steps and q≥1 lands at qh−1, a root residue.
- From the root a 3-unit always stays a unit. A multiple of 3 at valuation h−1+qh either exits in h steps (q=0) or subtracts h (q≥1), still root.

The same binary DFA stores mod 3 and the trailing-zero count mod h. Every color is occupied on positive density; for a nonroot j that density is `2^(-j-1)/(3*(1-2^(-h)))`. The construction realizes arbitrary depth and branching but has exactly one recurrent state. It does not assert that a nontrivial recurrent cycle coexisting with a transient part can occur, nor does it say anything about convergence within the recurrent color.
