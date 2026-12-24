# Clipped basin-power panels tolerate a sparse set of wrong labels

This extends [the simultaneous panel decoder](https://github.com/eliottcassidy2000/each-problem/commit/186a3bad960773dee908d02adec1ddde20ab0228), not the ordinary Collatz theorem. The coupling need not get every queried relation right.

Let the same weighted points, of weights at most h, be queried in k panels on two partitions. These may be arbitrary equivalence relations on the queried points. Write X_i^a for the weight of class i in panel a. For 2 <= p <= k, define the clipped power read

    T_p(R) = Avg_{A subset [k], |A|=p} Sum_i Prod_{a in A} min(X_i^a,R).

Let D be any set of queried points whose removal makes the two equality relations identical on the same complement. Write W_D for the sum of their weights. Then

    |T_p(R;first) - T_p(R;second)| <= (p/k) R^(p-1) W_D.

Indeed, delete D in each read. The two reduced reads are exactly equal: they do not use globally named classes. One deleted point in panel a changes one class coordinate monotonically by at most its weight. It appears in a fraction p/k of the panel subsets, with all other factors at most R. Thus both original reads are above the common reduced read, and each excess, not their sum, is at most the displayed bound. This is why one need not pay twice. The coefficient is sharp already for one mark that joins otherwise R-saturated partner panels in one relation and is a singleton in the other (assuming the mark weighs at most R). This also holds with adaptive omissions and does not require independent errors.

For the limiting stationary Brownian interval partition, no clipping typically takes place at R=C_a sqrt(log(2+L))+2h for large enough C_a. A basin's empirical weight in any panel exceeds its true clipped length by at most 2h, since only its endpoint cells can contribute an excess. A clipped basin longer than R-2h>2 contains an integer point of [0,L], and the full width at any deterministic point has Gaussian upper tail (use the same-basin probability F_a(s)=erfc(s/sqrt(a)) at half the proposed width, to either side). The union bound over at most L+1 integer points therefore gives the claim. In particular, the power estimates on that reference partition retain the peer's joint O_a(h) normalized RMS sampling bound for the *unclipped* reads, with the clipped reads equal to them with probability 1-o(1).

For a fixed maximum power P=k and mesh h=o(1), a sufficient replacement for exact named-panel coupling is therefore

    W_D = o_P(sqrt(L)/(log(2+L))^((P-1)/2)) .

Under that hypothetical bound, the clipped physical estimator has the same joint fluctuations as the limiting estimator, with the same limiting reference centering and sqrt(L) normalization wherever the reference joint CLT is known. It is a result for the **clipped panel estimator**; passing to unclipped physical power sums still requires sampling/width control on the physical side. The inequality does not construct the coupling or bound its error in a physical Collatz octave. Query complexity remains k ceil(L/h), with h tending to zero as slowly as needed for a proposed coupling. The partition comparison uses weighted deletion distance of the restricted relations, not agreement of per-panel marginals.

Archive lenses:
- [Exact two-scale book-width inversion](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1): retain the cap's contribution R^(p-1), since a fixed-width Lipschitz estimate is not automatically a growing-window estimate.
- [Hidden Zeckendorf activity jet](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea): keep marked endpoint data through the comparison; here the marks are precisely the relation restricted to shared surviving queries.
- [Aliquot binary landing](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c): a correct common scalar read does not certify the second condition; here the clipped estimator transfer is separate from the physical unclipping estimate.
