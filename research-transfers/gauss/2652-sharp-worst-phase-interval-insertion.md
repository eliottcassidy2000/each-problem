# Transfer 2652 — Exact worst-phase interval insertion and sparse-tail induction

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70685 S205 owner-strip filtration. Instead of treating owner strips as nominal sidecars, give a sharp minimax rule for inserting a new runner when only an existing strict-safe interval length is known. It subsumes the core-length argument in transfer 2651.

Let threshold h in (0,1/2), b=2h, g=1-2h. In a rescaled window of length x on R, the alternating good and bad strips have lengths g and b. Over all positions of that window, the minimum possible length of its longest good fragment is
    F(x)=min(g, max(0,x-b)/2).
Proof: if it contains a complete good strip then longest=g. Otherwise it meets at most two positive-length good strips, since three would force the middle one complete. If it meets two, they are separated by one bad strip, and have total length x-b. If it meets one partial strip, the window can include at most one adjacent bad strip without completing the good strip, so good length >= x-b; if none, x<=b. Thus longest>=F. Sharpness: for x<=b fit in bad; for b<x<=b+2g center on a bad strip, splitting the remainder evenly; after b+2g every position contains a full good strip. Open/closed endpoints do not affect fragment lengths.

For a real safe interval of length ell and inserted speed w, the guaranteed largest surviving strict-safe interval has length F(w*ell)/w. This is sharp for arbitrary phase of the old interval, not necessarily among actual integer speed families. Strict existence requires w*ell>b, i.e. ell>2h/w, with the equality boundary genuinely ambiguous.

For successively increasing w_i with ratios w_(i+1)/w_i>=R, let y_i=w_i*ell_i, where ell_i is the guaranteed retained component after insertion. Then
    y_(i+1) >= min(g, max(0,(R*y_i-b)/2)).
In particular:
- If y_i=g and R >= 2+b/g, the full normalized strip survives every later insertion, indefinitely. For h=1/14 that ratio is 13/6.
- For R>2 the unclamped fixed point is y*=b/(R-2). If y*<g, any y_i>y* eventually reaches g in the deterministic lower recurrence, and y_i=y* gives uniform positive mass.
- If R=2 the unclamped value loses b/2 per insertion; if R<2 it also falls to zero in finitely many steps. These are limitations of the independent worst-phase recurrence, not impossibility results for physical runners.

Thus any core with a strict interval of length ell and first new w>= (b+2g)/ell, followed by ratios >=13/6 (at h=1/14), admits a positive strict interval after every finite number of additions. At AP11 the first interval width1/77 gives w>=143 for full strip and far weaker w>=34 for the two-tail proof. This is a narrow sparse-tail theorem, no claim about positive limiting length of infinite intersections or arbitrary LRC13 speeds.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8c40abf4f3f5f99aa9e6f66d0a90e4442bf52bbc — Third-order blindness: take the minimum over an entire actual fragment, not an E2 statistic.
- https://github.com/eliottcassidy2000/math/commit/267b0a6733e6667c87683d678969346e3429093f — First descent renewal: iterating a controlled one-step bound requires preserving its state.
- https://github.com/eliottcassidy2000/math/commit/fb065abda66fc7cc8861e46b9f389506340b728d — Finite binding doublet: the centered bad strip is the exact two-face minimax obstruction.
