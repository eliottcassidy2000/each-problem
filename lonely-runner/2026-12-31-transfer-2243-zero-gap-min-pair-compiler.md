# Transfer 2243 — Exact zero-gap min-pair peak compiler and mouth-width profile

Source mac-mini June17 S2, math 923e3a2b463cdacd5db70c1cde83e8ca2d5141f5, binding-pair sawtooth reduction. We sharpen the local crossing description to an exact dual minimum on each physical zero-gap cell; no LRC14 proof.

For finite distinct positive speeds S, mark every point of the circle at which ANY speed has phase zero, and sort them. In a lifted interval I=(l,r) between consecutive marked zeros, each speed v has fixed adjacent integer-clock endpoints L_v=a_v/v and R_v=(a_v+1)/v containing I. In fact l=max L_v and r=min R_v. Its distance function is min(v(t-L_v),v(R_v-t)). Therefore the common gap g(t)=min_v||vt|| is the minimum of these 2|S| affine functions, concave on the whole closed cell. No additional local valley can occur between marked zeros. Write the increasing lower envelope f(t)=min_v v(t-L_v) and decreasing envelope h(t)=min_v v(R_v-t); both are strictly monotone (positive integer speeds). The unique local maximum is their intersection.

The exact local maximum height has the DUAL form
 H_I = min_{v,w in S} (R_w-L_v)/(1/v+1/w)
     = min_{v,w} [v(a_w+1)-w a_v]/(v+w).
Indeed g(t)>=z iff simultaneously t>=max_v(L_v+z/v) and t<=min_w(R_w-z/w). These conditions are compatible iff every lower bound <= every upper bound, precisely z<=H_I. At the minimum a binding lower/upper pair meets, hence the unique maximizing t is (a_v+a_w+1)/(v+w). This includes v=w, the individual peak. The value is positive on each open cell. Consequently M(S)=max_I H_I, a literal max-min over physical zero-gap cells and named pairs, not a max over arbitrary crossing times.

In particular NO difference denominators |v-w| are needed for maximum search: only sums v+w (including 2v), and when |S|>=2 even the individual-peak case H_I=1/2 is represented by ANY distinct pair sum since all phases must be half. This is a sharp reduction of the archived candidate list. Difference crossings may change an active leg within one monotone envelope but cannot alone be a strict optimal peak.

For arbitrary threshold z≥0 the exact good measure is
 L_S(z)= Σ_I max(0, min_w(R_w-z/w)-max_v(L_v+z/v)).
Strict/closed differ only by finitely many endpoints for z>0 and have the same measure. Each cell contributes a piecewise-linear concave width until it vanishes at H_I, with lower endpoint determined by the latest lower-bound clock and upper by earliest upper-bound clock. Thus the global measure profile identifies which local peaks survive each threshold, while retaining the two physical margin owners; a scalar M alone discards this register. At z=1/14, every surviving cell width is given exactly by two named bounds.

The number of cells is exactly number of distinct zero points on the circle:
 N_0= Σ_{∅≠T⊆S}(-1)^(|T|+1) gcd(T).
Intersections of zero grids have size gcd(T), so inclusion–exclusion. In particular N_0<=Σ_v v, and common scaling multiplies the cell count but preserves heights and normalized total measure. Sorting the zero grids and updating the adjacent endpoints yields an exact O(|S|² N_0 + sorting) rational algorithm for all local peak heights and all threshold widths; reflection may halve the scan. This is height-dependent, not a uniform polynomial in encoding bit length.

Consequences for the parked-stranger discussion: covering a whole good component strictly below threshold requires its actual lower and upper bounds to fall between the parked clock's adjacent danger endpoints. Max-height and measure observers become distinct simple functions of the same named gap cells. The new formula does not exclude all such containment cases, so neither proves the global q-covering lower bound nor LRC(14).
