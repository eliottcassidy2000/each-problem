# Every named color pair must mix: a finite-obstruction merge polytope

2027-01-02. Full personal manuscript §§4–5 pp9–19 incl. contents pp12–13 and transition to §6. No additional figures beyond Fig2 seen at the preceding pass. Reading covered finite obstruction/density, rational-direction distinction, weak-star field compactness, support reassignment, continuous averages, stationary regular cover and local-event persistence/recurrence. This note extends the actual averaging argument of §4; no explicit finite seven-chromatic witness or independent proof of the source's main theorem is claimed.

## Named pair mixing in weak measurable seven-colorings

Fix any finite unit-distance witness F requiring seven colors, in radius R, with n vertices and m unit edges. For r<=6 let a_r be the minimum deleted vertices needed for a proper r-coloring, b_r the minimum monochromatic edges in a full r-coloring. In particular a_6,b_6 are the source's constants and positive. Let c be ANY weak measurable seven-coloring and Q a square of side L>2R. For each color i let h_i be its area fraction in Q. For each unordered pair i,j let p_{ij} be the normalized area x uniform in Q and direction u uniform on S1 probability x+u in Q and colors of the endpoints forming {i,j} (both orderings included).

Merge colors i and j, leaving other colors unchanged. The resulting full six-coloring's only monochromatic edges, up to product-null sets, are the original i-j pairs. Therefore the source inequality (2) applies exactly to give

p_{ij} >= (b_6/m)(1-2R/L)^2,

for EVERY one of the 21 named pairs, in ANY large square, without invoking independence of color classes. Erasing color i likewise gives h_i >= (a_6/n)(1-2R/L)^2, as in the manuscript. This generalizes the source's individual color occupation to an explicit joint unit-contact lower bound. In particular every named pair occurs on an open arc of unit directions: the summed cross-correlation of Q-supported indicator functions is continuous by L1 translation continuity, and its circle mean is positive. The arcs may differ by pair and coloring; no common angle is asserted.

Since sum p_{ij} <=1 for a weak proper coloring, letting L increase shows b_6/m<=1/21. The same inequality follows even on the finite witness: fix a proper7-coloring of F; every merge must create >=b_6 monochromatic edges, all from that one named pair. Thus the 21 pair counts individually >=b_6 sum to m. Similarly a_6/n<=1/7. These are checks on ANY proposed finite witness and defect number, not estimates of their actual unknown size.

## Simultaneous erase/merge inequalities

Erase a subset A of the seven colors and partition the surviving colors into r nonempty merged groups, r<=6. Define h_A=sum_(i in A) h_i and p_P=sum of p_{ij} within groups. This is a measurable partial r-coloring apart from its new merged edges. The original proof of (2) works unchanged with a_r,b_r:

n h_A + m p_P >= a_r(1-2R/L)^2,
and for A empty, m p_P >= b_r(1-2R/L)^2.

The first bound is obtained on the rotated/transplanted finite graph by counting deleted vertices and selecting at most one endpoint per monochromatic edge. Thus all erase/merge partitions yield a finite outer polytope of seven area fractions and 21 marked edge frequencies. A sharper tradeoff comes from the finite graph's weighted cost curve: for t>=0 define D_r(t)=min over partial r-colorings of F of t*(uncolored vertices)+monochromatic edges. For any such erase/merge,

t n h_A+m p_P >= D_r(t)(1-2R/L)^2.

Same averaging proof as (2), with nonnegative weights. D_r(t) is the minimum of finitely many affine functions, concave piecewise-linear. D_r(0)=0 for unrestricted partial colorings, and D_r(t)=b_r for t>=b_r (any uncolored vertex then costs at least b_r). At t=1 it is a_r: deleting one endpoint per defect proves lower bound, deleting a minimal set realizes equality. This retains the full partial/full tradeoff without assuming independent failures. It cannot be numerically evaluated from the source's abstract witness existence alone.

The seven-color ideal lattice construction in the earlier note supplies a concrete proper Borel coloring to which these necessary inequalities apply. They are incidence constraints, not a proof that the distribution polytope is attained by any coloring or that the geometry is determined by frequencies alone.
