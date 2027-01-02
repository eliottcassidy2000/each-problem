# One-cluster simultaneous interval peeler with literal phase-gap margin

2027-01-02 archive transfer2466, codex June22 S117b actual2202. Read [one-large interval peeler script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_one_large_interval_peel_codex_s117.py) and accompanying output at the pinned archive. The source gives one-speed threshold v>(n−1)m from a smaller LRC witness. Here is a simultaneous clustered extension which does NOT assume independent fast phases or separated new scales.

## Theorem: one center, an entire cluster

Let the fixed core have all distances >=h on a closed interval [tau−r0,tau+r0], with 0<h<1/2. Add positive speeds v_1,...,v_k, write v=min v_i, D=max v_i−v, F=v+D/2, e_i=v_i−F, so |e_i|<=D/2. Compute the largest circular gap g among the literal offsets e_i tau mod1 (g=1 if all coincide). Assume g>2h. If

    2 v r0 >= 1−g+2h,
    2 v (g−2h) >= D(1−g+2h),

then a common h-safe point exists for the core and the whole cluster. Weak inequalities are permitted for the inclusive threshold. No need to know joint distribution of far clocks.

Proof. Choose r=(1−g+2h)/(2v)<=r0. When |t−tau|<=r each offset phase e_i t moves by at most Dr/2 from e_i tau. Erode the chosen empty gap of length g by h+Dr/2 at both ends. Its remaining closed subarc J has length L=g−2h−Dr>=0 by the second condition. If −Ft mod1 lies in J then all ||v_i t||>=h, by triangle inequality on the circle even at a gap endpoint. On the seed interval [tau−r,tau+r], the lift of −Ft traverses an interval of length 2Fr=(2v+D)r=1−g+2h+Dr=1−L. Any closed interval of this length projects to a set meeting J (its complement is an open arc of length 1−L). This gives the required actual t. The phase center F may be half-integral; only the local lifted interval is used.

For a singleton D=0,g=1 this becomes v>=h/r0, recovering the archived peeler and INCLUDING equality because unsafe teeth are open. For k speeds g>=1/k, so if k<n/2 and h=1/n, the weaker universal conditions using g=1/k suffice. With a seed witness of margin alpha>1/n and seed max m take r0=(alpha−1/n)/m by Lipschitz. If the smaller-case premise supplies alpha=1/(n−k) (n−1−k seed speeds), then sufficient are

    v >= m (n−k)[n(k−1)+2k]/(2k²),
    v >= D [n(k−1)+2k]/(2(n−2k)).

For n14, k1..6, the ratios to m are 13,27,187/9,125/8,297/25,82/9; ratios to D are 1/12,9/10,17/8,25/6,33/4,41/2. For one new speed D=0. These are proved conditional peel gates when the required smaller-case witness is available, not statements that all hard rows meet either gate. A large common F alone does not suffice for independent generic phase models; the named gap at tau is the needed register.

## Explicit two-speed near-cluster LRC14 family

Seed B={1,...,10,12}, eleven positive speeds, tau=1/11. Every seed distance at tau is >=1/11. At h=1/14, max12 gives r0=1/616. Add the pair v,v+D for 1<=D<=10. The largest gap at tau is g=1−min(D,11−D)/11, and the two inequalities certify the following least v in the gate:
- D=1, g=10/11, v>=72.
- D=2, g=9/11, v>=100.
- D=3, g=8/11, v>=128.
- D=4, g=7/11, v>=156.
- D=5, g=6/11, v>=184.
- D=6, g=6/11, v>=184.
- D=7, g=7/11, v>=156.
- D=8, g=8/11, v>=128.
- D=9, g=9/11, v>=100.
- D=10, g=10/11, v>=72.
Thus many nearly equal far pairs are certified even though the two new scales never separate. These are sufficient thresholds, not asserted exact minimal thresholds.

Replay: for each D test the first 100 consecutive v beginning with its gate, all 1000 exact rational witnesses. Construct the gap at tau using the offsets ±D/2 (subtract D/(2·11) from the gap for offsets 0,D). Erode by h+Dr/2, solve a linear overlap between the lifted −Ft interval and a translate of J, take the left overlap endpoint. Modular distances for all thirteen integer speeds satisfy the inclusive threshold exactly. No approximate equidistribution or independence assumption. This is a restricted explicit family and conditional general cluster criterion, not a proof of LRC14.

Connections: [prime-square aperture](https://github.com/eliottcassidy2000/each-problem/commit/ef962961bd1bfe96cee523d3fcd1a1020b6c550e), [partial-gap phase tariff](https://github.com/eliottcassidy2000/each-problem/commit/c9ee7581ab192e104f30bd3fb58ebb4cbdd51c92), [literal endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Here the phase erosion and carrier interval are priced jointly; widening the interval increases phase travel but also erodes the common gap.
