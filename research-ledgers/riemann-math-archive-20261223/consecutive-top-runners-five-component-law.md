# Two consecutive near-canonical tops have five unsplit pair components

This extends the [single-top endpoint repair](https://github.com/eliottcassidy2000/each-problem/commit/1114400c2b5ac070e5a28e27ab27fd812d8e634e) and the [nonray triple chart](https://github.com/eliottcassidy2000/each-problem/commit/e2ea40b29cf7f6ebc72bdbb3d9a55c514e534837) to the pair of two consecutive top marks.

Fix m≥5, tolerance delta=1/m, any base subset of {1,...,m−1}, and top speeds M=m+j and N=M+1 with j≥1 and 3j≤m−2. The two top runners are simultaneously strictly bad on exactly five circular components. On the component through 0 all base runners are bad. On the mirror pair of components with determinant ±1 the only bad base runner is 1, if retained. On the components with determinant ±2 the only bad base runner is ceil(M/2), if retained. These loads are constant throughout their open components; the pair cells never require an internal split.

### Complete calculation

Let z=Nw_M−M w_N for the two nearest-integer witnesses. Then |z|<(2M+1)/m<3. All five values occur since (2M+1)/m>2. Since N−M=1, take w_M=w_N=z modulo a common integer time shift. For positive z=1,2 the interval is

    I_z = ((z−1/m)/M, (z+1/m)/N),
    |I_z| = [(2M+1)/m−z]/(M N).

Negate for negative z; z=0 gives the symmetric interval (−1/(mN),1/(mN)) through 0. Strict badness implies the pair intervals do not intersect (witnesses are unique).

At z=1 the whole interval lies in (0,1/m), so the base label 1 qualifies. For c≥2, the left endpoint yields ct>1/m since 2(m−1)>M; the right gives ct<1−1/m since c≤m−1 and N≥m+2. Thus no other base label qualifies.

At z=2, the lower bound ct>1/m and upper bound ct<2−1/m show that a base witness must be 1. The necessary and sufficient condition for its tooth to intersect the top pair interval is

    (m−1)(M+1)/(2m+1) < c < (m+1)M/(2m−1).

The left endpoint is strictly between M/2−1/2 and M/2 and the right endpoint is strictly above M/2+1/2 and at most M/2+1, by 3j≤m−2. The only admissible integer is c=ceil(M/2). If M is even, c times the left endpoint of I_2 is 1−1/(2m); if M is odd, c times the right endpoint is 1+1/(2m). In each case the opposite endpoint is inside the remaining side of the tooth, so c qualifies throughout. At z=0, every base speed is smaller than N and therefore bad throughout.

This gives the exact two-top contribution to the pair-cell factorial-moment sum: the zero cell carries the full base size as its exponent and each nonzero cell carries 0 or 1 according to the two named labels. All grid counts use literal open endpoints. In particular at (M,N)=(m+1,m+2) the nonray triple list **with both top runners** is at most two base choices irrespective of m. This does not classify triples with only one of the two marks (use the preceding single-top chart) or separated top speeds.

Independent integer replay: m=5,...,110, all admissible j, z=1,2 and base 1≤c<m. Using cross-multiplied intervals and witnesses 0,1,2 gives 283,788 checks including containment as well as intersection.

### Archive lenses

- [Named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) suggest recording a physical adjacent top pair, not only its total count.
- [Second-moment correction ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) motivates carrying the conditional depth per component instead of merging the two nonzero determinants.
- [False dependence after projection](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) separates admissible counts from an actual joint witness. The open cross inequalities here identify exactly when a base witness really fits.

No universal Lonely Runner or signed-floor result follows.
