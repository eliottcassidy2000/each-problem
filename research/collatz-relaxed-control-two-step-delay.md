# Relaxed Collatz controls have an exact two-step delay

Source: https://github.com/lefttosolve2/open-math-agents/pull/369115 (relaxed reachability, not ordinary convergence). For the exact run tariff see https://github.com/eliottcassidy2000/each-problem/commit/b27f5673a2653edcb9302e2b6d4d99f65c6c15e3. Here the question is when paid moves can change the ordinary branch choice.

Fix s=+1 or -1, let A(x)=3x+s, and let T(x)=A^r(x)/2 with r=x mod 2, r in {0,1}. A block of consecutive A moves then one legal H must have affine length r+2k (k>=0), and costs exactly k even-input moves. Its output is the exact integer
    B_k(x) = 9^k T(x) + s(9^k-1)/4.
In the coordinate 4x+s, the control multiplies the ordinary output by 9^k. This follows by applying A twice to the ordinary affine output (which is even), then halving; on half-values the extra pair acts by y -> 9y+2s.

If k and l are distinct, the difference of their outputs has valuation 1+v2(k-l). Indeed, the difference is (9^k-9^l)(4T(x)+s)/4, and v2(9^j-1)=3+v2(j) for j>0, by repeated squaring and the odd geometric sum. Under identical later controls, every block whose inputs share parity reduces the difference valuation by exactly one: its common affine slope is odd divided by two. Thus the first different branch choice is at later block number 2+v2(k-l), counting the immediate next block as 1. In particular no charge at either of the last two blocks can improve the terminal height in an optimization with a control cap and fixed number of halvings: deleting it leaves every remaining parity decision unchanged, makes its positive output smaller, and all remaining same-parity affine maps are increasing. This conclusion does not cover exact-endpoint objectives, which can require the removed charge.

There is also a local swap identity. For y=T(x), the difference between spending k in the second block and spending it in the first (all other control zero over these two blocks) is
    B_k(T(x)) - T(B_k(x)) = s 3^(y mod 2) (9^k-1)/8.
Parity of B_k(x) equals parity of y, so both use the same affine branch in the second block. Direct substitution gives the identity. This explicitly distinguishes the signs and shows why the following branch can detect an odd control.

Exact replay: both signs, seeds 1..128, control k=1..32; checking delay with common later control 1 and local swap for every pair.
Scope: a finite marked-parity law for relaxed paths, not a repaired staircase or an ordinary Collatz convergence result.
