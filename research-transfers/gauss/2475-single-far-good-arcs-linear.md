# Transfer 2475 — the literal GOOD arc count grows linearly in a single far speed

Source https://github.com/eliottcassidy2000/math/commit/9cedcd7d0650745db49e56bd42a99dd6dba2de66 (mac-mini S27 HYP-2838). The claimed uniform bound of roughly 15 GOOD arcs for the single-far family cannot hold for the literal measurable max-gap event. A compressed proxy may have bounded complexity, but its identity to the raw carrier requires proof.

Let B contain zero and be a fixed finite speed set; h∈(0,1/2). Call a base phase active if exactly one circular gap is >h and that gap is <2h. Then for f→∞, f outside B, the number of connected intervals in the literal open set GOOD(B+f)={maxgap>h} is
  f · meas(active B)+O_B,h(1).
A zero coefficient permits bounded complexity, but a positive coefficient excludes uniform boundedness.

Proof: split the base phase into finitely many chambers at all order changes and gap threshold hits h,2h. On a nonactive chamber, either the base is already good in the sense maxgap≤h (adding cannot worsen it), or one new point cannot repair its two large gaps / too-long gap. The GOOD indicator is constant there. On an active chamber exactly one gap (l,r) with h<r−l<2h must be subdivided by the new point. The repair interval on the phase circle is [r−h,l+h], a moving interval of length between 0 and h; choose continuous affine endpoint lifts on the chamber. For each integer j the solutions to r(t)−h+j≤ft≤l(t)+h+j are one interval (for f>V both endpoint differences are strictly increasing). A translate that intersects a chamber contributes one, except for at most O(1) translates at its boundaries. The number is f times the chamber length + O_B(1), because the endpoints move by bounded amounts. Between consecutive repair intervals the complement has positive length since repair width<h<1. Thus counting complement components costs the same up to O(1) per chamber. Threshold ties and chamber endpoints change the total by O_B(1).

For B=(0,1,2,3,4,5,6), h=1/7, active intervals are
 (50,60)/420, (156,160)/420, (260,264)/420, (360,370)/420.
Their total mass is 28/420=1/15. Exact enumeration uses the grid (7k+j)/(7d) for 1≤d≤6, j=−2,−1,0,1,2; common denominator 420; inspect midpoint gaps and require exactly one >1/7, itself <2/7. Consequently the arc count is f/15+O(1), not O(1).

Even without enumeration, on t∈(1/8,1/7) the six gaps t≤1/7 and wrap gap 1−6t∈(1/7,2/7) give a positive coefficient ≥1/56. At pf mod 1 =7/8 the extra point repairs the gap, while at zero it never does. Thus this is a literal one-tail obstruction, not a correlated two-tail complication. It does not negate bounded discrepancy of oscillatory integration or the Bonferroni floor; it prevents replacing arc count by a uniform constant in the raw carrier.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/3780cc7e547f8b532a3279d144584f5d8e6a36c4 — compression benchmark: a proxy's gain on one representation need not survive the literal data
- https://github.com/eliottcassidy2000/math/commit/049d0e54ae155a30a671382705ea2ff6350a0553 — Hunter circle-line bridge: actual components and their measure need separate compatibility
- https://github.com/eliottcassidy2000/math/commit/21c03330c63f1f4e0090a41336eb71d0fa777136 — run-count witness law: count physical intervals before invoking a scalar ceiling
