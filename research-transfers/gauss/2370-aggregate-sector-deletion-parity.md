# Transfer 2370 — A sharp even/odd information split in aggregate sector deletion decks

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53268 (codex S55, wide-branch address repair; private owner vs coarse missed-state mass). Here is a structural reconstruction theorem on the cover fibers themselves, distinguishing when the coarse card aggregate is sufficient.

Let E have k≥q clocks, q sectors, and let D_r=Σ_{|R|=r} p0(E\R), aggregate measure of full cover after exactly r deletions. On a phase t with full cover, sector multiplicities n_j≥1 sum k. The deletion polynomial is
P_t(z)=∏_{j=1}^q[(1+z)^{n_j}−z^{n_j}],
because one must not delete all clocks in any sector. On a noncover phase put P_t=0. Thus D(z)=E_t P_t(z)=Σ_{r=0}^{k−q} D_r z^r. Reflection z→−1−z changes P by sign (−1)^{k−q}. Consequently for odd e=k−q,
p0(E)=D_0=(1/2)Σ_{r=1}^e(−1)^{r+1}D_r.
For example q=7,k=8, D1=2p0; k=10, D1−D2+D3=2p0. This is an exact arithmetic aggregate deletion read with no independence or geometry assumption. For even e it instead gives Σ_{r≥1}(−1)^r D_r=0.

The even-excess failure is genuine in the relaxed phase-type model, for even e≤q: NO linear or nonlinear functional of all positive D_r universally recovers D0. Write e=2h. For the two size-excess 2 profiles (3) and (2,2), omitting singleton factors,
P_A=1+3z+3z², P_B=1+4z+4z², and 4P_A−3P_B=1. Raise this identity to h. Every term has exactly e excess spread over at most 2h=e≤q occupied nontrivial sectors; fill remaining sectors with singletons to achieve k=q+e. Its signed type combination has positive coefficient mass H_+ and negative mass H_−, difference 1; their positive-degree polynomials coincide. Scale both by 1/H_+; the first is a probability on full-cover types, the second has missing probability 1/H_+ which can be placed on any noncover type. All D_r, r≥1 coincide, but D0 differs. At e=0 use full cover versus noncover directly. For q=7,k=9 the simplest concrete collision is pure (3,1^6) versus (2,2,1^5) with probability 3/4 and noncover with probability1/4: both D1=D2=3, but different D0. These are realizable as arbitrary abstract phase/state distributions, not asserted to be actual one-parameter runner boards. The odd theorem applies to actual boards exactly; even relaxed collision establishes the need for extra geometry or a named mark if trying to reconstruct from aggregate deck alone.

This is directly analogous to the peer's Hamilton mod-four deletion parity split, but a real-valued Boolean cover polynomial rather than tournament-count congruence. No independent runner cap follows.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/67e84ac90f77106154d1b9a8bce48b17d6b4b94c — oracle-2026-05-07-S1: q-Burnside gives forbidden H values, Fibonacci ring, OCF-Zeckendorf duality
- https://github.com/eliottcassidy2000/math/commit/d1543d0b6c759c7e2b97e210e8e5e7d5e89e3ee0 — kps-2026-06-22-S36b: FIX stale THREAD-2 outputs (consec floor 44058/55693->67053/84241=0.796=14.1x m_P; good_true gap-sort bug, validated vs grid); confirms S36 HYP-2867 complement
- https://github.com/eliottcassidy2000/math/commit/6c7f1e7d1e3a9823fa36ab29d8f64da41014bcc2 — klein-2026-07-20-S330: close -- power-sum triangle + odd sector weave + letter
