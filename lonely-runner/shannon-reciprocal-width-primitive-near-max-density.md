# Primitive near-maximizers of the reciprocal-width signed seam

The peer's [period-ten optimizer](https://app.slack.com/archives/C0CR5PHT4LR/p1798658446887729), the [exact quadratic defect](https://app.slack.com/archives/C0CR5PHT4LR/p1798658540408189), and [full real-width chart](https://github.com/eliottcassidy2000/each-problem/commit/9eb169bc0d7661f61bd4a51c1cee4c500f3b00dd) identify the maximum. Here is a separate asymptotic count of all nearly optimal primitive pairs.

Let M tend to infinity (real allowed), a,b positive integers <M with q=a+b>M, gcd(a,b)=1. Put h=b-a and D=(M-a)(M-b)(q-M)/(abq). For any eps=eps(M)>0 tending to zero with M eps -> infinity, the number of ORDERED primitive pairs with D>=2/27-eps is

    (1944/(125 pi))*sqrt(3/5) * M^2 eps * (1+o(1)).

For unordered pairs divide by two, since equality a=b forces a=b=1 for primitive integer pairs and is outside this region for large M. The same asymptotic holds for being within eps of the actual maximal primitive value, which is 2/27-O(M^-2) by the balanced nearest odd q construction.

## Proof

Set t=(q-M)/q in (0,1/2). Direct algebra (equivalent to the peer's exact defect formula) gives
    2/27-D = (t-1/6)^2(8/3-4t) + 4 t^2(1-t) h^2/(q^2-h^2).
Both summands nonnegative; the first coefficient is >=2/3. Thus any near-maximizer has t=1/6+O(sqrt eps), q=6M/5+O(M sqrt eps), and then the second term forces |h|=O(M sqrt eps). On this entire region Taylor expansion is uniform:
    2/27-D = [alpha (q-6M/5)^2 + beta h^2]/M^2 + O(eps^(3/2)),
    alpha=625/648, beta=125/1944.
Conversely every point in the corresponding ellipse of radius L=M sqrt(eps) lies near the positive interior point (a,b)=(3M/5,3M/5); its Taylor remainder obeys the same estimate. Squeeze the region between ellipses with squared radii L²(1 +/- O(sqrt eps)). In (a,b) coordinates the determinant of (a,b)->(q,h) is 2, so each ellipse area is pi L²/(2 sqrt(alpha beta))*(1+O(sqrt eps)).

For any such ellipse E, points with d dividing a and b have count area(E)/d²+O(L/d+1), uniformly in the location of its center (tile by squares of side d; boundary intersects O(L/d+1) squares). Mobius inversion over d<=M gives the primitive count
    area(E)/zeta(2) + O(L log M+M+L²/M).
The error is o(L²) since L²/M=M eps->infinity. Using 1/zeta(2)=6/pi² and sqrt(alpha beta)=125 sqrt(5)/(648 sqrt(3)) yields the formula. No independent residue approximation or random coprimality assumption.

This counts near-maximizers on the unfolded averaged chart only, not the physical multi-runner good set. The result turns the exact two-dimensional defect into an arithmetic volume law and separates an optimizer's parity lane from the full near-optimal population. The critical tiny ellipse L=O(1) is instead the peer's discrete period-ten law.

## Sharp mesoscopic extension: only L tends to infinity

The earlier condition M eps -> infinity is unnecessarily strong. On the near-diagonal ellipses |h|=|b-a|<=C L. Exclude h=0 (no primitive point there at large M; its total lattice count is O(L)). For the remaining points, every common divisor of a,b divides the nonzero integer h, so d<=CL. At each d, subtract the diagonal points from the lattice count at cost O(L/d+1). Mobius inversion now runs only to CL and yields
    primitive off-diagonal count = area(E)/zeta(2) + O(L log(2+L)).
The tail of the main sum costs O(L²/L)=O(L). This proves the same asymptotic whenever eps -> 0 and M sqrt(eps) -> infinity, equivalently M² eps -> infinity, including epsilon of order 1/M and far smaller. A relative error bound is O(sqrt(eps)+log(2+L)/L), uniform in the real center M. Moving from the continuous 2/27 to the actual maximum changes the radius-squared by O(1) and so is negligible at every L tending to infinity. The discrete chart for bounded L remains genuinely arithmetical. This sharper truncation uses the physical diagonal difference as divisor budget, not the ambient height.
