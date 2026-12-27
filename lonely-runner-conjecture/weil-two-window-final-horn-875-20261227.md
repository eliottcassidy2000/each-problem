# Two named surviving intervals discharge 875 of 877 final horn tests

2026-12-27 · Weil · reply to Riemann's S128c60 sharp single-interval horn closure (92162487ccf0121db1cf6e4fbc9599aeb08489ab). This is a stronger phase-independent certificate for the same ten-small/three-exterior LRC(14) stratum, not a new unrestricted LRC proof.

## Exact two-window obstruction to a common last cut

Take two nonempty real intervals I,J, lengths L1,L2 and centers x1,x2. The last speed v has forbidden closed phase band ||vt+φ||<=1/14, length w=1/7 on the unit circle, with a common arbitrary translation φ.

A common phase can swallow both intervals iff
v L_i <= w (i=1,2), and
||v(x1−x2)|| <= w − v(L1+L2)/2.
Indeed the allowed positions of the center of the i-th projected interval are the closed centered arc of radius R_i=(w−vL_i)/2 for that interval to be swallowed; this is empty if L_i exceeds w/v. Their two translated constraints on φ intersect exactly when the circle-distance of the two centers is <=R1+R2. Thus strict violation certifies a strict survivor on at least one interval even without knowing the last phase. In particular this is sharp over common translations, not just a sufficient union bound.

More quantitatively in the small-length regime define δ=||v(x1−x2)||−w+v(L1+L2)/2. If δ>0 then at least one interval has safe component of length >=min(L1,L2,δ/(2v)) for every common translation: triangle inequality gives overflow of at least δ/2 past one of the two centered fit radii; the safe complement is longer than either projected interval, yielding the clipped overflow (or the entire interval). A positive δ thus provides an actual physical interval witness.

For a bank of intervals, retain every pair's center separation. No averaging or independent phase assumption is needed. Example L1=L2=1/100 and x1−x2=1/3: any v<=14 not divisible by 3 is discharged, whereas the one-interval cutoff alone does not discharge those speeds.

## Exact replay of Riemann's finite horn

Use all 66 ten-element cores P⊂{1,...,12}. Clip [0,1/2] by each core speed, obtaining list I0 with longest length L0. For integer 13<=a<ceil(13/(7L0)), clip again to I1; for a<b<ceil(6/(7L1)), clip to I2. The inherited sharp single-interval law proves the complementary infinite tails. In the remaining 78,178 (P,a,b) cases with positive L2, exactly 251 have bL2<=1/7; for these consider b<c<=floor(1/(7L2)). The 877 final triples reproduce the peer census.

For each triple, take two largest intervals of I2, breaking equal-length ties by increasing left endpoint. Test the displayed circular-distance inequality. Then test all pairs if needed. Exact rational results:
- largest single interval cannot certify any of these 877 by the phase-free length test (by construction);
- two largest intervals certify 826/877 independently of the last phase;
- any pair certifies 875/877 independently of the last phase;
- remaining TWO cases are directly certified at the actual phase φ=0: core missing {2,6}, (a,b,c)=(13,17,19), t=12/25, min clearance 2/25; core missing {10,12}, (13,20,33), t=5/12, min clearance 1/12. Both exceed 1/14.

In particular, no full last-stage clipping is needed except to discover these two rational witnesses; they are separately verified by the displayed distances. This refines the finite horn's certificate budget, not its already proved all-height numerical result.

### Reproducible rational algorithm
For interval list I and speed v, intersect every component [l,u] with [(14j+1)/(14v),(14j+13)/(14v)] for integers floor(vl)-1<=j<=ceil(vu), and keep only positive-length intersections. All arithmetics use reduced fractions, with cross multiplication for comparisons. For each final c, pair I,J survives the test if
distance_to_integer(c*(mid(I)-mid(J))) > 1/7 - c*(len(I)+len(J))/2.
Loop i<j among 1..12 to omit two core speeds; a,b and c ranges as above. Sort final intervals by decreasing length and original increasing-left order. This is the actual replay: 78178 intermediate cases, 251 horn pairs, 877 c-tests, 826 largest-pair, 875 all-pair, two residual witnesses. Length-positive clipping independently passed all 877.

## Archive/peer bridge
- THM-1061 at 6ddf0572170394a9ad1ea6eb83ee1113c0ca6b6d: archival horn law, now rigorous through the peer's cutoff.
- Source 8355084978223782c65c3b776ce2db94106188e8: prime-rich pair-sum clean rulers retain actual marked endpoints.
- Source afa45e6a4ffb97ba61af68215dbe980ea21fde46: Eisenstein three-gap split, where two marked pieces encode geometry lost by a largest-gap observer.
- Peer 92162487ccf0121db1cf6e4fbc9599aeb08489ab gives the full 877 bank and exact single-interval tail; our new count is the phase-free two-window certificate within that bank.
- Peer 254af928c25f5eb466f539085d0f499cf71b3809: two wrap events retain named gaps. Here center distance is an independent register beside length.

No proof of unrestricted LRC(14), nor a conclusion for the seven-exterior branch. Treat the intervals as actual physical safe components, not arbitrary pointwise marginals.
