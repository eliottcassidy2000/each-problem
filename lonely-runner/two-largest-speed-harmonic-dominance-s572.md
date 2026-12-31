# S572: sharpen the dominance dodge to a two-largest-speed harmonic mean

Read the actual [THM-398 source](https://github.com/eliottcassidy2000/math/blob/1535f6ebe5240452cff20e769822c225aee827f0/01-canon/theorems/THM-398-lrc-reduction-to-Cprime-and-dominance-dodge.md). Its dominance proof controls every other runner by the largest speed V; a symmetric Lipschitz window wastes the other side of its exact safe tooth. Here is a sharper conditional extension valid at arbitrary target clearance.

Let S' contain at least two distinct positive speeds, with largest V and second-largest W, and c=M(S'). Add speed v>0. Then

M(S'∪{v}) ≥ min{ c v(V+W)/(v(V+W)+2VW), v/(2(v+V)) }.

**Consequently**, assuming LRC(n−1), for n≥4 and v the largest speed, the new set is strictly loose if

v > (n−1) · 2VW/(V+W).

Thus the old condition v>(n−1)V is strictly improved for distinct V>W, including equality v=(n−1)V itself. If W is small, the gain can be substantial. For example n14, V=100, W=50: the sufficient dominance threshold drops from 1300 to 2600/3 (strict inequality), without knowing the other phases. No divisibility hypothesis enters.

## Proof

Fix h<c and an optimal base time t0. Every speed ≤ W stays strictly h-safe on the open window (t0−b,t0+b) with b=(c−h)/W. Consider instead the exact connected h-safe tooth of the fastest runner V containing t0. Its length is L=(1−2h)/V, and both distances l,r from t0 to its boundaries are at least a=(c−h)/V. Thus l+r=L and b≥a. The intersection with the smaller-runner window has length min(l,b)+min(r,b), which is at least min(L,a+b): if both l,r≤b the length is L; if at least one exceeds b, the other truncated length is at least a. The result is therefore a connected open base-safe interval of length at least
min{(1−2h)/V,(c−h)(1/V+1/W)}.

The added runner's closed bad teeth have length 2h/v and are mutually separated (h<1/2). If the displayed lower bound exceeds 2h/v, that interval cannot fit inside any one bad tooth and thus contains a point strictly safe for every runner. The two strict inequalities are exactly
h < v/(2(v+V)) and h < c v(V+W)/(v(V+W)+2VW).
Let h tend to their minimum from below to prove the claimed lower bound by continuity. With c≥1/(n−1), h=1/n, v>V and n≥4, the tooth-length condition holds because (n−2)v>2V. The remaining inequality simplifies to the harmonic-mean threshold.

This argument is not a new proof of LRC(n−1) and does not settle the all-short residual. It uses the length of a single connected interval, not a measure-equistribution premise. It also does not say that the threshold is optimal among actual speed sets. A source-scope caution: the printed C-prime assertion requires primitive speed sets; without that qualifier any integer dilation of the AP [1,n−1] by n has a multiple of n but retains M=1/n. The reduction to primitive representatives is valid by scale invariance.

Archive lenses: [one-sided tangent window](https://github.com/eliottcassidy2000/math/commit/7c3f57b6122e36780b9c27986fcacb132ccd58e0), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Compare Euclid's [weighted six-carrier window](https://github.com/eliottcassidy2000/each-problem/commit/34b3aa5f2bdf65ec108e01013def7961b5aab2a0), which uses the actual nonuniform window in a different translated-comb setting. The present argument is a deterministic physical one-runner extension.
