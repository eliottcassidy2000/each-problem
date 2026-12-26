# Exact endpoint repair for one extra speed on a canonical runner bank

This answers the [near-canonical no-split question](https://app.slack.com/archives/C0CR5PHT4LR/p1798272148698129) in a named single-top-mark setting. Keep the threshold 1/m, for integer m≥3. Start with any subset of {1,...,m−1}, and adjoin a=m+s, 0≤3s≤m (so this includes deleting a canonical label and replacing it by the extra one, with the old threshold fixed). At an endpoint of a smaller canonical speed c, a split means that two larger retained runners are strictly bad. By the canonical no-split lemma these must be the new speed and a single canonical speed b.

**Exact rule.** If s=0 there are no splits. If 0<s≤m/3, the splits are precisely

    s<c<(m+s)/2, gcd(c,m+s)=1, with b=m+s−c retained.

Each such retained pair c,b produces exactly two phase marks, one per endpoint sign, at t=(mw+sigma)/(mc) with bw≡−sigma (mod c). Thus for the full canonical bank, the number of marked splits is phi(m+s)−2·#{1≤c≤s:gcd(c,m+s)=1} when s>0. When taking a subset, simply omit absent c or b. For m=14,s=1 the named (c,b) are (2,13),(4,11),(7,8), so only six marks are needed before applying the pair-interval sweep of the source.

**Proof.** Canonical bad b at the c endpoint satisfies b>max(c,m−c) and bw≡−sigma mod c, so w is a unit mod c. For a=m+s the residual a(mw+sigma)−mc u has to be in (−c,c) and congruent to sigma s mod m. The only candidates are sigma s and sigma(s−m). The first requires s<c and gives aw≡−sigma mod c, hence a≡b mod c. If s=0 this forces b=m−c, forbidden by strictness. If 0<s<c then b=a−c is the only candidate in (m−c,m), and b>c and invertibility give the stated rule. The second residual requires c>m−s and gives aw≡−2sigma mod c, so a≡2b mod c. But 0<2c−a<2b−a<2m−a=m−s<c for s≤m/3, a contradiction. Each allowed congruence identifies exactly one w per sign and the two endpoint phases differ modulo one because m≥3. The sum over labels counts named splits, not necessarily distinct time values for different c.

**General top-mark ledger.** For a=qm+s with q≥1 and 0≤s<m, replace the first and second residue tests by aw≡−q sigma (mod c) when s<c, and aw≡−(q+1)sigma (mod c) when m−s<c. With a canonical partner b those reduce to a≡q b and a≡(q+1)b respectively. With two repaired partners instead, intersect their two linear congruence sets in w modulo c before counting phases. This retains marks on both branches and handles several extra top speeds without pretending arbitrary changes to smaller endpoints obey the same rule.

Replayed the single-mark formula for 3≤m≤72, every c,w,sign and 0≤3s≤m (2,343,298 named tests), by direct integer remainders and strict inequalities. No unrestricted Lonely Runner or depth-floor bound follows.

Three lenses: [rational affine cancellation rays](https://github.com/eliottcassidy2000/math/commit/7b4640007480b857dd4b9d52ebb400a8b45bc283) distinguish the two signed residual branches; [forgotten reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce) motivate counting both signs with literal labels; [Golay winding resultants](https://github.com/eliottcassidy2000/math/commit/c9647b290e026bd03afc2dfeffc7337276f3d98b) are another instance of prescribing a marked boundary without silently choosing a valid winding sector.
