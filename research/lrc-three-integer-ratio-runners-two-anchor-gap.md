# Every three-runner integer-ratio chain has an exact two-anchor gap formula

Speeds (1,p,pq), integers p,q≥2, with arbitrary independent shifts. The width w=1−2λ is the length of the closed safe arc at clearance λ. The threshold w* is the smallest w at which all phases admit one common safe time; minimax clearance is (1−w*)/2. This extends the [mixed-base two-piece first example](https://github.com/eliottcassidy2000/each-problem/commit/bbc9be8bb97c5728f77000fb859c68d4c0d77854) beyond the injectivity fence.

If w<1/(p+1) the first two runs alone can miss. If pw≥1 their image in the second phase is the entire second safe arc, and the final worst gap is max(0,1−qw). Hence for p≥q+1, w*=1/(q+1): necessity holds because the entire second safe arc cannot suffice below that width.

For 1/(p+1)≤w<1/p set T=q((p+1)w−1) and d={qw}. The largest complementary gap over all first-pair phases, after mapping by q, is exactly

    G = max(0, 1−T, d−T, 1−d−max(0,T−2d)).
     
Thus w* is the first w with G≤w, using the other regimes as above. This is a rational piecewise-linear calculation; split only at integers qw and at the linear comparisons in the formula. It treats the endpoint anchors as occupied even if their individual pieces have zero length.

Proof: normalize the second arc to [0,w]. The first image has length pw. Their intersection is either one interval of length at least (p+1)w−1, whose minimum length is attainable, or two end pieces totaling (p+1)w−1, with all allocations between the ends attainable. The first case gives max(0,1−T). For the second, map the end pieces by q: one extends clockwise from 0 by x, the other counterclockwise from d by y, where x+y=T. On the arc 0→d the leftover is max(0,d−T). On d→0 they can cover only by first crossing the other anchor, leaving max(0,1−d−(x−d)_+−(y−d)_+). Its maximum is obtained by minimizing the sum of overflows, which is exactly (T−2d)_+. The formula includes wraparound if an image covers the whole circle. A closed third arc of width w cannot fit in an open complementary gap of length at most w, while a longer gap allows a phase making the third intersection empty.

## Two residue families

Put M=p+1, and take q≥p. For q≡p mod M the one-interval threshold w₀=(q+1)/(Mq+1) works: at w₀, z=q(w₀−1/M) lies in [0,1/M), d=p/M+z, and 1−d≤w₀. It is sharp by the one-interval case. For q≡0 mod M, w*=1/M+p/[M(pq+1)]. Indeed at that threshold d=z, T=Mz and the split condition is T≥1+z−w, with equality. Just below the threshold 1−d>w and the split condition fails; the one-interval constraint is strictly weaker there. Monotonicity in w follows directly from nesting the original safe arcs at fixed phases. The special (p,q)=(2,3) gives 3/7, while (2,6) gives 5/13. At fixed p the scaled excess q(w*−1/M) tends to p/M² on the first residue and 1/M on the second. The oscillation is therefore real even though the first-order limiting clearance agrees.

Replay: 6,688 integer-grid checks for p=2,…,14, q=2,…,17 and w=W/N, 4≤N≤44 in the two-piece regime. Enumerate integer allocations x in scaled units, count uncovered unit gaps separated by both anchors, and compare with the formula. Integer breakpoints suffice in this replay because all moving endpoints have slopes 0 or 1 in x. The all-real proof is independent of the grid.

Three archive analogies: [hidden Zeckendorf wraps](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea) retain marked gap lengths; [the singleton-three Pollock rail](https://github.com/eliottcassidy2000/math/commit/b4a4b19e865ee8281c21f5d15ac4a9e50fa1fe38) separates a fixed explicit chart from a general solution; [torus repair windings](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b) demonstrate why the wrap index cannot be erased. This proves the stated three-runner family, not higher arbitrary phase banks or unrestricted LRC.
