# Transfer 2674 — Fibonacci-cube gate fibers and the exact rank-one phase tax

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45250, S227, fibbinary words as independent sets of a path, Moser as even-coordinate subcube. Fixed-length bit indices 0,...,2m−1. Fibbinary set F consists of binary words with no adjacent ones; Moser subcube consists of words with odd coordinates zero. Define G_even(x) by zeroing all odd coordinates. This is a metric gate: for any y in the even subcube the Hamming distance d(x,y)=d(x,G_even x)+d(G_even x,y), since the two differences live on disjoint coordinates. The fibbinary path graph has Hamming metric (delete ones absent from target then insert target ones, every intermediate independent), so this is a literal gated isometric subcube.

For a retained even word s=(s_0,...,s_(m−1)), each odd bit independently free iff neither adjacent even bit is 1; last odd bit has only left neighbor. Hence
    |G_even^{-1}(s)|=2^{J(s)}, 
    J(s)=1[s_(m−1)=0]+Σ_{i=0}^{m−2}1[s_i=s_(i+1)=0].
This exact fiber distribution is the missing position-phase coordinate, not the scalar Fibonacci count. For uniform even words, J's polynomial is
    Σ_s z^{J(s)} = (1,1) [[z,1],[1,1]]^(m−1) (z,1)^T,
where states0,1; the last factor counts the free boundary bit. In particular at z=1 the sum is2^m, at z=2 the sum is F_(2m+2), recovering the Fibonacci-cube total. Every possible fiber is a cube of dimension J. For m>=2,
    E J=(m+1)/4, Var J=(5m+1)/16.
Proof: adjacent-zero indicators have mean1/4, variance3/16, covariance1/16 only when neighboring; terminal zero variance1/4 and covariance1/8 with the last pair. All disjoint read sets independent. For m=1, J is a single fair bit mean1/2 variance1/4. The mean fiber size is F_(2m+2)/2^m ~ φ²/(sqrt5) (φ²/2)^m, while E log₂ size grows only m/4. Large fiber mass and typical logarithmic defect therefore differ exponentially; an arithmetic count of extensions does not encode their information cost.

Parity exchange gives a second gate G_odd. The two exact gates jointly reconstruct x by union, and their possible joint image is all pairs of even/odd words satisfying the adjacent conflict constraints. One gate alone misses J(s) independent bits. Across all fibers no bank of fewer than m extra individual odd reads suffices in worst case: s=0 admits all 2^m odd words. This is the clean finite partial-cube counterpart of [Euler's sparse affine history budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798447915726419): price actual competing possibilities within one named fiber, not merely a count of all global states. It also separates disconnected coordinate sectors from doubled simplex-edge counts n(n+1), for which knowledge of a scalar size alone gives no gate.

This is an exact fixed-window Moser/fibbinary statement, not a relation between arbitrary Collatz iterates or an LRC proof.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d1543d0b6c759c7e2b97e210e8e5e7d5e89e3ee0 — Complement-even reframing: retaining parity phase prevents mixing the two gates.
- https://github.com/eliottcassidy2000/math/commit/71d6bbae1951177f9c9ab9add02e3372f7debfdb — Slot pairings and self-converse structure: distinct quotient fibers can be small or large.
- https://github.com/eliottcassidy2000/math/commit/81f9d14c7ee79472cddcf10466c4bc6130b5a38f — Metagraph spectral and edge-count chase: a gated subcube is a metric statement, not simply an edge count.
