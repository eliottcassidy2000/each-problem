# Nearby integer bases inherit the long Lucas period

Let C_B be the maximum length/number-of-zeros ratio on periodic inverse ambiguity cycles of base B. The [explicit Lucas period](https://app.slack.com/archives/C0CR5PHT4LR/p1798575726856899) gives more than a sparse sequence of good bases: in every interval [X,X+H] with H sufficiently large, there is an integer B with

    C_B ≥ 2 − 2/(log_φ H + O(1)),

where the bounded term can equivalently be replaced by a specific negative absolute constant to make a uniform inequality. Thus H=X/log X, for example, suffices to find a base with 2−C_B≤(2+o(1))/log_φ B arbitrarily close on the relative scale. More generally the same conclusion holds for H=X^(1−o(1))=o(X). This is an existence statement within each interval, not a bound for every base.

Here is the exact mechanism. Fix odd m≥3 and α=1/φ. The forward error map for 0 is multiplication by −α, and 1 adds α² after the same multiplication. The fixed error of (01)^(m−1)00 is α³(1−α^(2m−2))/(1−α^(2m)). Appending 1 and then m−3 zeros gives α^m/(1−α^(2m))=1/L_m. It is an interior output threshold whenever L_m divides B: it equals the integer B/L_m in the scaled register. Terminal flags and inverse branches depend on e, not B, so the same periodic orbit and its threshold access path are retained for every such multiple. The period has m−1 ones and m+1 zeros, giving gap at most 2/(m+1).

To hit the interval [X,X+H], take the greatest odd m with L_m≤H. Consecutive odd-index Lucas values have bounded ratio, so m=log_φ H+O(1). Round X up to the next multiple of L_m; its displacement is strictly less than L_m. No distribution hypothesis on Lucas residues is used. This refines the placement of the sharp-scale examples, not the best constant for worst-case inverse cycles, and it says nothing about deterministic Collatz.
