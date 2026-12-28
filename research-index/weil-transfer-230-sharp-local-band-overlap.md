# Sharp local periodic-band cover peeling (transfer230)
Source pinned math7aa86d85a019c1b5744e217af7c38e608234b470 index4875 Klein July23 S415. Improve its bound on the bad-band union over an existing safe interval.

Let h in (0,1/2), B_v={||vt||<=h}. For any interval I length l, write v l=k+u, k=floor(v l),0<=u<1. Strip k full periods; the remaining piece of length u intersects the bad arc in at most min(u,2h) units of the period. Therefore
meas(I∩B_v) <= 2h l + [min(u,2h)-2h u]/v <= 2h l + 2h(1-2h)/v.
The first inequality is sharp for each residual u by aligning intervals on a circle; the latter constant is maximized at u=2h. If k far speeds F cover a core lonely interval I, 2kh<1 gives
sum_(v in F)1/v >= l(1-2kh)/[2h(1-2h)].
In particular their smallest member is at most floor(k*2h(1-2h)/[(1-2kh)l]). This is strictly sharper than the archived coefficient2h/v, and requires no assumption of independent bands.

For k=1 there is an even more transparent statement: a connected safe interval must lie entirely in a single bad interval (unless it has zero length); its length is at most2h/v. Thus the general peeling bound exactly reduces to the geometric single-band width. The same proof applies to each connected component of the core safe region; choosing the longest gives the strongest single-component result. Distinct far speeds can be further charged by sum reciprocals of the first k available integers rather than k/min, but this extra numerical refinement is not needed below. This is a deterministic finite reduction, not unrestricted LRC.