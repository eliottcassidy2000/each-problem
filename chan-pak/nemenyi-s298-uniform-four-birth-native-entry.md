# Four births give a native primitive return at every 2^m+1 for m≥3

Pass 316, S298 (2026-11-13). Source [exact-target marked preparation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/README.md). It proves primitive return along a suitable period for l=1, and balanced controller entry for odd m; the new result is a **uniform four-birth word for both parities**, no long exponent period.

Start with actual C3[TT_m, singleton, singleton], H=2^m+1. Fix root in TT_m at a position with l predecessors, r=m−1−l successors. Use the inherited state h,s,q,F; q=deletion count, and a=h−s,d=F−q,delta=d−a. A birth adjoins z with root→z→all other old vertices; R keeps root, N marks newborn. Source gives R^k N R output (b,t,t,b), t=2^k d+q−delta, b=3t+2delta. Native guard is t≡0 mod3 and b not≡0 mod3, and primitive iff gcd(t,2delta)=1.

Choose k=2 always, hence literal word R R N R. Choose l=1 if m odd, l=2 if m even. This is a neutral change of mark/total order within the source's transitive block, not a change of the initial H.

### Odd m≥3

Put z=2^(m−2) (odd exponent, z≡−1 mod3).
Source formulas give a=1+3z,q=1+2z,d=3+4z,delta=2+z.
Thus t=11+17z and b=37+53z.
t is odd and divisible by3, b unit mod3. gcd(t,delta) divides 23, by subtracting 17delta. If 23 divides delta, z≡−2=21 mod23. But 2^11≡1 and 21^11≡−1 mod23, impossible for a power of2. Therefore gcd=1.

### Even m≥4

Choose l=2 and z=2^(m−3), again odd exponent. h=1+8z,s=z,q=1+4z,F=8+18z. Hence a=1+7z,d=7+14z,delta=6+7z.
t=23+53z and b=81+173z.
Again t odd, divisible by3, and b≠0 mod3. Any odd common prime of t and delta divides 7t−53delta=−157. Prime157 would require z≡−6/7≡44 mod157. Yet 2^52≡1 and 44^52≡12 mod157 by repeated squaring, so no power of2 can equal44. This proves gcd=1 at every even m≥4.

Consequently all m≥3 admit a native primitive physical marked exit after EXACTLY FOUR births in this construction. In particular there is no need for the unbounded multiplicative order clock in the older sufficient argument. At m=2, the four possible roots of the strong4 source have (d,delta)=(3,0),(6,2),(6,2),(4,0), q=3,3,1,1 respectively; none gives primitive balanced entry using R^k N R for any k≥1. This is a boundary of this particular word and source, not impossibility of another preparation for H=5.

Literal subset DP replay m=3..9, rebuilding all birth arcs and recomputing h,s,q,F directly (not by applying transfer formula) gives (b,t)=(143,45),(427,129),(461,147),(1465,447),(1733,555),(5617,1719),(6821,2187). All native, primitive. Fermat-like arithmetic obstruction excluded by the concrete subgroup failures at 23 and157, not by density.

Cross-links: KPS S26 joint 7/13 prime controller (actual residue class selection), S293 joint prime-context obstruction (primitive source must be checked after actual gluing), S295 sharp selective cutoff (actual four births rather than an unbounded algebraic relaxation), S282 neutral padding and finite-core rays. This supplies uniform entry across the dyadic family, not an entry theorem for arbitrary target or complete proof of Chan–Pak.