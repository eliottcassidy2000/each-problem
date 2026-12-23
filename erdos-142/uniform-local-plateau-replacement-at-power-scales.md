# Erdős #142: uniform local plateau replacement on the power scales

The [earlier plateau lemma](https://github.com/eliottcassidy2000/each-problem/commit/4762714985827aa80499cebde1ccce263f0b7790) gave density-one ordinary sizes, which by itself says nothing on a sparse power sequence. The following makes the estimate **uniform in the window location**. It permits replacement by nearby plateau sizes at every sampled power, with an o(1) error in either signed defect in [dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). It does not establish either mean.

Write r=r₃. For integers X,W,H≥1, at most

    H(r(X+W−1+H)−r(X)) ≤ H r(W−1+H)

of the W integers m in [X,X+W−1] fail r(m+H)=r(m). Indeed each failure crosses a unit jump of r, a given jump is crossed by at most H starts, and splitting the enlarged interval gives the last inequality. This does not require X to lie in a typical dyadic shell. Choose H=floor(sqrt(W/r(2W))), at least one. [Kelley–Meka](https://arxiv.org/abs/2302.05537) implies H→∞ and the displayed exceptional fraction tends to zero, uniformly in X; it also provides an explicit stretched-exponential choice of H when W is large.

**Power-scale replacement.** Fix 0<δ<1. At each size s=n,n^p,n^(p²), choose any plateau m_s in [s,s+floor(s^(1−δ))) using this W and H(W). Independently of the choice and uniformly even before imposing the plateau condition,

    |log(m_s/r(m_s))−log(s/r(s))| ≤ W/s + W/r(s) = s^(−δ+o(1)).

Here 0≤r(m_s)−r(s)≤W and the [Behrend–Elkin lower bound](https://arxiv.org/abs/0801.4310) gives r(s)=s^(1−o(1)). The added fixed shift d loglog s−B has negligible variation on the same window. For each fixed p, the unperturbed ratio f(n^p)/f(n) is bounded: use p digits with no carry from an optimal alphabet of length floor(n/2) in base n, giving r(n^p)≥r(floor(n/2))^p≥(r(n)/3)^p for large n; then apply the definition of f and its growth to infinity. Consequently f(x)^2/f(y) changes by o(1) under the displayed independent shifts of numerator and denominator, because both partial derivatives are bounded on the intervening segment. Thus both signed-mean tests are unchanged when evaluated on ANY such selected plateau representatives. No claim that the original powers are themselves plateaus, or that the replacements form exact powers of one chosen base, is needed.

**Near-extremal endpoint defects.** If m is on an H-plateau and A⊂[0,m) is nonempty and has size r(m)−D, let a=min A. Among h=⌊H/2⌋+1,…,H, call an offset unblocked if a−h can be added individually. There are at most D(2H−1)/r(H) unblocked offsets. In fact two chosen outside points in this farther half cannot make a progression with one old point: their extrapolated right endpoint is strictly below a. Select a 3-AP-free subfamily of the unblocked sites by translating a fixed optimal length-H alphabet. Across at most 2H−1 possible shifts, each site is hit exactly r(H) times, so one shift selects at least |U|r(H)/(2H−1). The union is progression-free and fits in an interval of length m+H, forcing this many new sites to be at most D. Reflection gives the same bound at the other endpoint. Thus if D=o(r(H)), near-maximal parents still force all but o(H) of these signed far-half defects.

This turns the “ordinary density cannot reach powers” obstacle into a controlled replacement rather than a statement about powers themselves. The remaining obstacle is comparison across different plateau alphabets (and, specifically, control of the signed square and cube defects). The archive analogies are the finite matching of actual source boards, the named timed repair cutoffs, and the exact one-unit geodesic budget: each one separates a valid local replacement from a claim that the whole state is unchanged.
