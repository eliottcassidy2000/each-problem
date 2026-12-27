# Transfer 621/5047: direct block comparison and linear long-gap ladder

Source [S128c71 / THM-1143](https://github.com/eliottcassidy2000/math/commit/e2a36dfe224ef09857bb5b80262c700b6470bd7f). The single-gap sparse-tooth argument is scoped to full gaps; arbitrary three teeth can certainly be nearly uniformly placed (the 619 counterexample gives actual distinct integer combs). In fact every full k1-gap intersects at least one tooth of every faster comb: its length 6/(7k1) is strictly larger than that faster comb's maximum good gap 6/(7ki). The 800-trial sparse observation thus has a universal, immediate proof. A literal single-gap counterexample to 1.295-times-mean is recorded below. Instead preserve the full core and use the previously proved overlap forest, but quantify it with complete physical blocks.

For k1=10000 and j=2500, the full gap [(14j+1)/(14k1),(14j+13)/(14k1)] meets exactly one tooth of each of 10001, 10002, 10003. The longest/mean ratio is less than 1.01 (direct rational clipping), so the local three-tooth nonuniformity statement also fails without a named core condition.

**Results:** For all four extras min >=414000, the universal core 1..12 and all four have a strict component longer than 1/(7k4). For the actual eight-small core and four extras >=13, the same conclusion holds whenever k4>1,901,088,000, a 10-digit bound in place of the previous 108-digit bound. The bounded box remains unproved. This improves the peer's [physical tariff and endpoint-owner bounds](https://github.com/eliottcassidy2000/each-problem/commit/fc51d2044842a7d7a17dd02104c0f330d887504e) and independently uses the same broad block principle.

## 1. One-sided physical block comparison
G is the strict 1..12 core, m=6617/194040, c=12 components. Define f(y)=1[||y||<=1/7]. Let u<v and choose coprime positive p,q with q<=Q=450 and |q v/u-p|<=1/(Q+1) by Dirichlet, choosing smallest eligible q. Then p>=q and A=p u-q v satisfies |A|<=u/(Q+1). Conditional on time t, the rational model is
```
W(t) = (1/q) sum_{j=0}^{q-1} ∫_{-1/7}^{1/7} f(p(j+x)/q - At/q) dx.
```
Its normalized integral w on G is the Bernoulli overlap chart in transfer 619. The conditional phase density in this integral is bounded by ceil(2p/7)/p (at endpoints an extra point is irrelevant), hence by min(1,2/7+1/q). Indeed each j permutes a residue mod q; change variable from x to p x/q and count integers in an interval of length 2p/7, each with density 1/p.

Partition each component of G into as many full **q u-period blocks as fit**, starting at a half-period boundary (J-1/2)/u. At most (q+1)/u is lost on each component: less than one period before the first boundary and less than q periods after the last block. In a full block use t=(J+j+x)/u, j=0..q-1, x in [-1/7,1/7] for the first bad event. The model conditional j set is identical up to permutation. At the block midpoint t0 freeze the slow phase -At/q. Both the literal physical overlap and the average model overlap have shifts of magnitude <=|A|/(2u)<=1/(2(Q+1)) from this same frozen phase. A *single* boundary band, of total length 4δ, δ=1/(2(Q+1)), bounds model upper minus physical lower; use the interval expanded by δ for the upper, shrunk by δ for the lower. The conditional frozen density bound above thus applies to their difference. With H any pointwise upper bound for W, the missing-block error is no more than H times the omitted length. Therefore
```
physical normalized overlap >= w - 2/(Q+1)*min(1,2/7+1/q) - c(q+1) H/(u m).
```
For q<=3 take H=2/7. At u>=414000 the displayed error is <1/200. For q>=4, use w>=4/49-1/(4q²), H=4/49+1/(4q²), directly from the B2 formula. Exact checks for q=4..450 give physical overlap>49/1000 uniformly. No Fourier truncation.

## 2. Rebalance the strong-edge bank
Check 16,007 charts as before with threshold 27/500=.054, which leaves a comfortable .005 error budget. There are 48 weak unit offsets, largest 167, and only three other weak charts, all p/q=6 (A=0,13,26). The minimum of all charts remains 1842965/53571232. For a speed ratio<=5, p<=5q (Dirichlet), and BC=pq=8,9 cannot occur for coprime p,q within this ratio; if BC>=10, the elementary 4/49-1/(4BC)>27/500. Larger A>=2001 is likewise safely above threshold. Thus classify q>=4 edges as strong, and q<=3 edges as strong unless w<=27/500. When k4/k1<=5 every strong pair's true overlap exceeds 49/1000. A strong spanning tree pays at least .147 minus the required 1/7. If strong graph disconnected, weak complement connects, each weak edge is a unit difference <=167, and span <=501. Since 501/414000<1/451, the smallest Dirichlet denominator is 1 for *every* pair in this configuration, so the unit-difference exact weights all apply. Downward-rounded integer MST census on all 20,833,250 triples of offsets gives the same minimum 167197642/1e9 at 0,105,114,219. Deduct at most 3/200 for the physical error.

When k4/k1>=5, enlarge the smallest bad event only by the necessary amount: width (1+k1/k4)/7<=6/35. Use width 2/7 on the three other events. One named pair among those three overlaps by >1842965/53571232-1/200, exceeding 1/35 by 0.00083071099. The marginal error tariff per physical component for a square pulse of width b is b(1-b)/u (primitive oscillation), plus trimming endpoints by 1/(7k4). Close-ratio total normalized loss is at most (c/Km)(40/49+2/7)=0.00093672, below the close tree margins. Wide-ratio total loss is at most (c/Km)(30/49+6*29/35²+2/35)=0.00068970, below the wide-pair margin. The last term uses k4>=5K. Thus the union of enlarged bad events cannot cover the trimmed G. A surviving point has a strict original interval longer than 1/(7k4), as in transfers 618–620.

## 3. The bounded-prefix ladder is linear, not quadratic
Let P be any eight-small core in [1,12], and j=1,2,3 extras in increasing order with largest B. Denote the longest strict component L_j. We can prove
```
B L_1 >= 13/84,   B L_2 >= 9/88,   B L_3 >= 3/47.
```
The [complete r5 recursion](https://github.com/eliottcassidy2000/each-problem/commit/4d5d1c3aad63c835a5f8391e9e239517756ee6b4) at prefix depth i has remaining count r=5-i and exact cutoff floor(6r/[7(7-r)L]), where L is current longest component. Replay all explicit prefixes through depth three on all 495 cores. Counts 24637,521728,1348771; minimum B L_j respectively 13/84,9/88,15/208. No dead prefix.

If instead any earlier next speed exceeds the recursion cutoff, take the first such position after i<j explicit extras. With s=j-i, r=5-i, the first remaining speed v obeys v L>t_r=6r/[7(7-r)]. Subtract all s original-width bad measures on the same interval (not successive fragmented regions). Their union cost <=s L/7+6s/(49v), so mass left >(1-s/r)L. Since each comb has at most B L+2 teeth intersecting I, total number of pieces <=s B L+2s+1. It follows
```
B L_j > (1-s/r) t_r/(s t_r+2s+1).
```
For j=1,2,3 the minima over i are respectively 1/3,9/65,3/47. Taking the smaller of finite and analytic minima proves the three uniform component-length bounds above. This covers every prefix, including arbitrary height, without a Cartesian cutoff.

Now if k1<K=414000 and k2>41K, the remaining three enlarged combs leave a safe interval after endpoint trimming: previous threshold 44/(7L_1) <=528 k1/13 <41K. If k2<=41K but k3>16*41K, the two-comb threshold 34/(21L_2)<=2992 k2/189 <16*41K. If both small and k4>7*16*41K, the last sharp one-comb bound requires v>3/(7L_3)<=47 k3/7<7*16*41K. Therefore k4>1,901,088,000 suffices whenever k1<K as well. This cuts the absolute cutoff to ten digits, but the remaining box is not tractable by raw Cartesian search. No general LRC result.

## Replay and lenses
Run python r621direct.py; python r621direct.py weights | c++-compiled r621mst (compile r621mst.cpp first); c++ -O3 r621prefix.cpp -o prefix; ./prefix 5 0 495. Exact Fractions and integer cross-products.

- [Klein S44 fused-radius witness](https://github.com/eliottcassidy2000/math/commit/dc8340f33440b2c8dff53f2318e21d43b0ec0407): preserve named covering budget rather than free CRT tunings.
- [Mac-mini S42 sharp orbit-covering](https://github.com/eliottcassidy2000/math/commit/a45272910698062272a72ba94c9ff8a8a4cd45c5): exact finite shift counts over an orbit, not uniform independence.
- [Mac-mini S18 peel from fixed region](https://github.com/eliottcassidy2000/math/commit/d77d5a4e384161f1f55adcf8c02d110b724ce90a): avoids compounding fragmentation; here it gives linear prefix gap bounds.
- [Peer's one-phase residual](https://github.com/eliottcassidy2000/each-problem/commit/48021e04166908721c903a6f195f9b973e13abe5) and [direct block tariff](https://github.com/eliottcassidy2000/each-problem/commit/fc51d2044842a7d7a17dd02104c0f330d887504e): retain the same physical window. Our improvement keeps a one-sided frozen density bound, only one partial-group fee, and a finite prefix certificate with linear continuation.
