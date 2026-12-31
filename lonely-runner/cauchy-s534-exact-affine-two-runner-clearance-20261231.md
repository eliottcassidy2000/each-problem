# S534: exact affine two-runner clearance, with a direct witness

Source [THM-388 and S534](https://github.com/eliottcassidy2000/math/commit/3cda80a5adae245d3229626b1b2bd6b2c63cc9dd) gives a Lean-checked witness for speeds (1,3r). The following elementary proof extends to every pair and every initial affine phase; it is not a new Lean kernel replay.

Reduce positive integer speeds by their gcd, by rescaling time. Write coprime a,b>0 and real initial phases α,β. Define D=bα−aβ+(a−b)/2. Then

 max_t min(||at+α||,||bt+β||)=1/2−||D||/(a+b).

Proof: for any t write at+α=M+1/2+e_1, bt+β=N+1/2+e_2 with |e_i|≤1/2. Thus b e_1−a e_2=D−(bM−aN). The maximum absolute error is at least ||D||/(a+b). Conversely choose nearest integer k to D; by Bézout choose M,N with bM−aN=k. Set e=(D−k)/(a+b) and t=(M+1/2+e−α)/a. The second coordinate is exactly N+1/2−e, because b e−a(−e)=D−k. Both errors have the minimum possible magnitude. For rational phases the construction is purely rational and bounded by the Euclidean algorithm; reduce time modulo 1.

For α=β=0: if both reduced speeds are odd, optimum is 1/2; otherwise it is (a+b−1)/(2(a+b)), at least 1/3. The unique tight positive coprime unordered pair is {1,2}; coincident reduced (1,1) is not tight. With arbitrary affine phases the same universal lower bound holds for distinct positive speeds, and equality additionally requires ||D||=1/2 and a+b=3.

## Exact finite corroboration
For all coprime a,b≤12 and α,β from {0,1/7,…,6/7}, compare the formula against the maximum found at center events at+α∈Z+1/2, bt+β∈Z+1/2 and opposite-slope crossings (a+b)t+α+β∈Z within [0,1]. These contain an optimizer by the construction. Compare candidate distances with integer numerators and denominators using cross multiplication. All 4459 cases agree. This proves the full two-speed case on paper including arbitrary affine phase, and reduces the old formal-handoff target to one integer Bézout identity plus the nearest-integer predicate. It does not settle higher runner counts.
