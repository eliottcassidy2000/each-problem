# Transfer 1711 — Exact maximum after repairing the last AP speed by a multiple

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59680. The small-denominator sieve repairs the missing q=n-1 via H=lcm(n,q)=nq. Compute its actual critical radius, and generalize to every multiple, connecting the archived and peer single-killer results rather than reporting a new unrestricted bound.

Let q>=3, H=kq, k>=1, and V={1,...,q-1,H}. Then
M(V)=H/[q(H+1)]
with exactly two maxima t=H/[q(H+1)] and 1-t mod1 when k>1.

Proof. Bracket t by neighboring fractions a/b<c/d of Farey order q-1. Their determinant bc-ad=1 and b+d>=q. The old core distance F(t) is <=min(bt-a,c-dt), and thus <=1/(b+d). If M(t)>1/(q+1), the bracket must have b+d=q. Its tent maximum is 1/q at m=(a+c)/q. Write delta=|t-m|. On either side F(t)<=1/q-u delta, with u=b or d, respectively. Since H is a multiple of q, Hm is integral, so the new speed has ||Ht||<=H delta. Taking the minimum gives at most H/[q(H+u)]<=H/[q(H+1)]. Values <=1/(q+1) cannot exceed this bound either. Equality attained at t=H/[q(H+1)]: 0<t<1/q and every old speed v satisfies t<=vt<=1-t, hence F=t; H(1/q-t)=t, so the new speed also gives t. Reflection yields the other maximum. For k>1, strict inequality over 1/(q+1) forces b+d=q,u=1, hence the interval adjacent to 0 or1 and the indicated t. For k=1 V is the AP1..q, whose max 1/(q+1) occurs at all units a/(q+1), not just those two; this is the sole exception to the maximizer count. To see the AP maximizers, the q+1 points 0,t,...,qt must have all cyclic gaps exactly 1/(q+1), so they are exactly that grid.

For H=nq the radius is n/(n(n-1)+1). At n14 it is 14/183, at n15 15/211, n18 18/307. For all k>=2 there is positive surplus over 1/n, increasing strictly as k grows. In particular the sieve-completing *last-speed* repair cannot be arbitrarily close in normalized surplus at fixed n. This recovers the previously reported single-killer case, gives a simple all-order proof in this special family, and does not cover general multi-swaps. The argument is a literal residue alignment: the old mediant center is killed exactly, but moving slightly costs only the smaller old slope. This is analogous to the peer crossed-shell lifting register preserving one marked exponent across CRT factors: the named alignment, not just divisibility coverage, drives the result.

Exact integer replay using the candidate denominators from transfer1709: q=3..17, k=1..8, 120 checks, all match.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/bbf953fb21378a22384bcf2c3a706c4ddb482e36 — opus-2026-03-22-S176: coset space tower — tournament theory as nested quotients, staircase = S_n quotient
- https://github.com/eliottcassidy2000/math/commit/fffdeb2fccdf8f59a3757105114b53fd3d1a8c1b — opus-2026-03-21-S117: session close — universal k-nacci identity
- https://github.com/eliottcassidy2000/math/commit/ff553e0172529e0feb603165ffc7a1ec184c9450 — mac-mini-2026-07-09-S64: NON-STRICT criterion dissolves 7-structured hardness (dissociated tight case = wraparound boundary spread=6V/7, closed by j=1 non-strict); session log + close-out letter
The coset-tower projection separates labeled from scalar data; the k-nacci recurrence suggests preserving the two-sided endpoint slopes; the non-strict wrapping criterion distinguishes a boundary equality from a positive margin.