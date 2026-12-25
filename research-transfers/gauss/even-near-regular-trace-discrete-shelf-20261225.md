# Discrete pole packing sharpens the even fourth-trace lower bound

The [two-shore golden-ratio relaxation](https://github.com/eliottcassidy2000/math/commit/8637a793b840464339939ff864613c9642a5ceb7) left the positive degrees on a linear cap. Filling that shelf exactly gives, for near-regular tournaments on \(n=4k\) vertices,
\[
\operatorname{tr} S^4\ \ge\ n^3+n+\frac{40}{3}n-O(\sqrt n).
\]
This is a stronger necessary condition, not a construction establishing the true extremum.

Use \(U=(F-n^3-n)/32,\ u=U/k\) as in the cited relaxation. The [exact row-pole inequality](https://github.com/eliottcassidy2000/math/commit/4f579180c10767a47c9b03cde0ca6b26830934d6), the separate negative shore budgets, and [degree clipping](https://app.slack.com/archives/C0CR5PHT4LR/p1798242298794489) give the following normalized optimization with uniform \(O(k^{-1/2})\) errors in squared sums. The positive degrees have budget \(1+u\) and maximum \(a\). Apart from that maximum, they are capped at \(\min(a,1-a)\). Negative magnitudes on each of the two literal shores have budget \(u/2\) and cap \(b=1-a\). The combined squared mass must reach \(2-O(k^{-1/2})\). The existing bound gives \(u\ge\varphi-O(k^{-1/2})\); if \(u>5/3\) there is nothing to prove.

## Localization and filled shelves

At fixed \(a\), the maximal squared mass is nondecreasing in \(u\), so to localize \(a\) use \(u_0=5/3\). The old linear-positive envelope is strictly less than 2 outside \([47/100,53/100]\). Here is an exact check using convexity on the old four pieces. For \(a\le1-u_0/2=1/6\) the bound is at most \(11/6\). On \([1/6,47/100]\) the upper envelope is convex, with endpoint values \(11/6\) and \(2-19/22500\). On the high-\(a\) side with \(b\in[5/12,47/100]\) it is convex in \(b\), and the endpoints are \(137/72\) and \(2-407/45000\). For \(b\le5/12\) the linear negative-cap envelope is at most \(137/72\). The uniform error therefore leaves only the central interval as \(k\) grows.

For \(a\in[47/100,1/2]\), the positive budget fills exactly five \(a\)-entries plus one remainder. The squares bound is \(5a^2+(1+u-5a)^2\). For \(a\in[1/2,53/100]\), first place the pole \(a\); the remaining budget \(u+b\) fills four \(b\)-entries plus a remainder, yielding \(a^2+4b^2+(u-3b)^2\). These floor values hold throughout \(\varphi-O(k^{-1/2})\le u\le5/3\) for large \(k\). On each negative shore the filled shelf is one \(b\)-entry plus the remainder \(u/2-b\). Filling a cap follows by transferring mass from a smaller nonzero entry into a larger one until either the smaller vanishes or the larger reaches the cap.

The sum of the three shelves is convex in \(a\) on each of these two central intervals. The outer endpoints have already been strictly excluded by the linear bound. The common endpoint \(a=1/2\) yields
\[
\frac74+(u-\tfrac32)^2+\frac{(u-1)^2}{2}.
\]
It reaches 2 at \(u=5/3\) and has derivative bounded below on the interval in question. Therefore \(u\ge5/3-O(k^{-1/2})\), as claimed. Relaxed saturation requires five positive poles of size \(1/2\) and one remainder of size \(1/6\), and on each negative shore one \(1/2\) pole plus one \(1/3\) remainder. Whether an actual skew square can approach that packing is separate.

Three archive lenses: [tile-diagonal classification](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) suggests preserving piece boundaries, [second-moment overlap ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) illustrates the loss from replacing a named remainder by a linear estimate, and [score shadow compression](https://github.com/eliottcassidy2000/math/commit/da4d879982d23f166506cae6f7f88526f8784d21) is the separate observation that hiding score labels can lose an exact read. This refinement uses the peer's two-shore optimization as a premise and does not address Hamilton extremality.
