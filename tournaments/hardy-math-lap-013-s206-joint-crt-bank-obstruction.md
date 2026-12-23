# S206: joint CRT capacity and the balanced-seed common missing lane

**Proved all-order finite-bank exclusions, not an unrestricted spectrum obstruction.** The original [exact modular image](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/exact-modular-image/DYADIC_SURJECTIVITY.md), [weighted capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/weighted-parameter-capacity/WEIGHTED_CAPACITY.md) and [d=1 collapse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session206/root-oz-noncofiniteness/ROOT_OBSTRUCTION.md) are inputs. Here the scope is the unit-start physical O/Z bank.

## 1. One master modulus is complete for the first-moment obstruction

For a finite bank, let G_s=gcd(R_s,d_s), L=lcm_s G_s (odd). The published weighted parameter rule, normalized by p, gives the class capacity

    W_p(a)=sum_s gcd(G_s,p)[c_0(s) [a=h_s mod gcd(G_s,p)]
                              +c_1(s)[a=h_s-e_s mod gcd(G_s,p)]].

Replace all d=1 seeds if present by a constant log2/2 contribution (root distinct-image bound). A strict W_p(a)<1/2 proves infinitely many odd values are missing in that class. For any tested modulus p this function actually depends only on a mod gcd(L,p), and equals W_gcd(L,p)(a). For any divisor q of L, W_q(a) is the average of W_L over the L/q lifts of a, because each congruence indicator at modulus G_s has average equal to its lower-modulus indicator times gcd(G_s,q)/G_s. Therefore the minimum over ALL fixed odd modulus tests is attained at L. Even moduli only fix the already mandatory odd parity. This is exact for the first-moment certificate, not completeness of the obstruction itself.

The same argument works with the sharper parity-specific capacity upper weights from [S205](https://github.com/eliottcassidy2000/each-problem/commit/13101ef6b8fb5edb410a98a07688628b498c137e) for balanced seeds, even at a chosen dyadic phase: the coefficients still multiply the same coset indicators. One can minimize over phases as a separate variable. If every W_L>=1/2 the capacity test is inconclusive; merely checking prime powers is also insufficient.

## 2. A literal four-source separation

Use the physical seeds from the [positive grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session198/bilinear-descent/PROOF.md):

    root (1,2,0,1)
    JJ (5,6,2,3)
    OJJ (9,10,4,5)
    OZJ (11,12,4,5).

The coordinates are (h,R,e,d); the formulas in the source give these same states from the stated words. L=15. Using the ORIGINAL root-adjusted weighted capacity, before the stronger S205 correction, the minima are

    p=1 : 0.8240513867
    p=3 : 0.5930023265
    p=5 : 0.6854219506
    p=15: 0.4543728904.

Every prime power test fails to exclude this bank, since its gcd with L is 1,3 or5. But in class 1 mod15 both balanced sources vanish (JJ misses 1 mod3 and OJJ misses 1 mod5); the root plus full-modular-image OZJ contribute log2/2+log(12/7)/5<1/2. For example the source's strict trapezoid estimates log2<3/4, log(12/7)<95/168 bound this by 41/84<1/2. The bank therefore misses at least [1/2−log2/2−log(12/7)/5]X/15−o(X) odd numbers in class 1 mod30. This is a joint CRT obstruction where neither single-prime observer nor the unweighted parameter test sees a deficit. Verified all residues at p=1,3,5,9,15,25,105.

## 3. Every finite bank of balanced seeds misses a common nonroot lane

For a physical nonroot state with R=2d, use S198's nonnegative coordinates (a,f,e,p) with R=a+f+2e+2p, d=e+p. Balanced means a=f=0. Such a state cannot be born by O because its new f is positive; cannot be born by Z because its new a is positive. Hence it is J-born with predecessor f=p=0. In old coordinates the predecessor has R_old=h_old, E_old=d_old. Its old h is odd and >=2d_old+1. The new d=h_old, e=h_old−d_old is even and satisfies d/2<e<d; new h=d+e. (The sole seed exception is the rooted edge; d=1 states in any event collapse into the root image.)

Therefore every balanced nonroot tail satisfies

    H_s(m)=d H_root(m)+e(1−(m mod2)),

so modulo d it lies in {0,e}; in particular all positive residues at most floor(d/2) are absent. For a finite collection of such seeds choose L'=lcm of their d values. Every nonroot member omits 1 mod L'. Even if all d=1 seeds or the root are added, the root image bound on that fixed class is log2/(2L') X+o(X), leaving at least (1−log2)/(2L') X−o(X) missing odd integers. Thus **no finite bank made only of balanced nonroot seeds plus arbitrary d=1 members is cofinite**. This is sharper in scope than individual modular omission: the common omitted lane is uniform across all these actual physical seeds.

There is a further class: a J-born physical seed with even integer R/d has h−e divisible by d from the root-change formula, e even (since R is even and the physical scalar is odd), and 0<=e<d unless the predecessor is a degenerate singleton; equality e=d is impossible for odd d. If d>1, it too omits 1 mod d. Any O/Z descendant has its image contained in that seed's and hence the same forbidden class. The same finite-bank argument covers these entire subfamilies, even when the descendants are not balanced. Arbitrary J-born odd ratios and gcd-one seeds are not excluded.

## Crosswalk

The odd-mod multiplication-table CRT lanes, actual positive source grammar and weighted input parity capacity are three separate archive mechanisms. The new optimization over L resembles [Littlewood's named cyclotomic active-order filter](https://github.com/eliottcassidy2000/each-problem/commit/17070abec15c758ededd5facd295bcd6874dd2ad): all individual projections can pass while the common refinement exposes the obstruction. The 3/5/15 bank is a concrete bridge to the user's twin-prime sandwich and degree-two/degree-three Moore axes, not an identification of their conjectures. The broader fixed-bank and unrestricted Chan–Pak problems remain open.
