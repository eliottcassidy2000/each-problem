# A first-repeat/first-crossing capacity fence for binary refresh/freeze Collatz

This links the [growing-context actual controls](https://github.com/eliottcassidy2000/each-problem/commit/0174384b1d2457e52ec67f91317c191b5ad53061) and the peer's physical carrier-density observation to an actual arithmetic restriction. No unconditional global Collatz claim.

Take β=log2(3), h=1−1/β=0.36907024642854247. Work with ordinary positive shortcut Collatz. Up to the first coefficient crossing k=ceil(βr), require odd positions i_j=floor(β(j−1))+1+d_j, labels d_j∈{0,−1}, frozen on baseline gap one and freely refreshed only on gap two. This is the literal binary-refresh carrier. As in the control proof, 1<=A_t=3^{#odds before t}/2^t<6 for every t<k, and A_k<1. Every state before k is >=x and is <=6(x+t/2), because the affine contribution to T^t/A_t from each odd step is 1/(2A_after)<=1/2. If T^k>=x then the endpoint also is at least x.

## First-repeat versus first-crossing capacity
Let T be the smaller of k and the first repeated-state time, if there is a repeat. Write L=ceil(log2(8(x+T+1))). All distinct states before T are in [x,2^L). The number of possible L-bit factors on ANY translated phase of this carrier is <=C(L+1)2^{hL}: the number of odd ranks in such a factor is L/β+O(1), each mechanical gap factor has at most O(L) possible phase words, and the number of freely refreshed gaps is (β−1)L/β+O(1). Initial label and physical endpoint alignments contribute bounded factors (the gaps are at most three). Thus all the distinct states before T−L have distinct parity factors by the exact residue-cylinder bijection. Consequently
T <= L+C(L+1)2^{hL} = O(log(x+T+2)(x+T+2)^h).
Since h<1, this first forces T<x at sufficiently large x (otherwise the RHS is o(T)), then T=O(x^h log x). This derives a height-versus-refresh-count restriction without assuming the absence of repeated states. The same argument works in any fixed bounded multiplier strip with translated-factor exponent h<1.

## A necessary upper continued-fraction convergent
Suppose the first coefficient crossing fails to drop, T^k(x)>=x.

Case A: no state repetition before or at k. Then k=T=O(x^h log x). The affine endpoint has additive error <=r/2, since suffix multiplier after every odd step is <=1. Therefore with δ=k−βr∈(0,1), x(1−2^(−δ))<=r/2. The elementary chord bound 1−2^(−δ)>=δ/2 gives 0<k/r−β<=1/x.

Case B: some repetition before or at k. Its first occurrence gives a positive cycle of period p<=T, with q odd steps, all cycle states >=x. Telescoping the actual height ratios around the cycle gives
p−βq = Σ_odd log2(1+1/(3u)) > 0.
As every odd u>=x, 0<p/q−β<=1/(3x ln 2)<1/x. Here q>0 and q<=p<=T.

In either case the rational upper slope, after reduction to P/Q, has Q<=O(x^h log x) and 0<P/Q−β<=1/x. Since 2h<1, Q²/x→0. Legendre's continued-fraction criterion therefore forces P/Q to be an UPPER convergent of β for all sufficiently large x. Denote its next denominator Q_next. The usual lower bound |P/Q−β|>1/[Q(Q+Q_next)] gives x<Q(Q+Q_next). Combined with the physical bound Q<=O(x^h log x), this requires
Q_next >= Q^(1/h−1−o(1)) = Q^(1.7095112913514554−o(1))
along any unbounded sequence of failed seeds in this carrier. Thus unusually large upper-convergent jumps, polynomial in their denominator, are NECESSARY. For example, a proof that upper convergent denominators obey Q_next<=Q^(1/h−1−ε) eventually for some ε>0 would exclude every sufficiently large failed first crossing in this particular binary-refresh family. The presently used effective irrationality bound is weaker; no such improvement is asserted here.

This is not the same as saying almost all windows must defeat a cheap observer. It uses the full factor language of a high-entropy but low physical-capacity carrier, and includes possible repeats rather than discarding them. Outside this carrier, or if a trajectory exits it before the coefficient crossing, the bound need not hold. Even within the carrier it does not close the continued-fraction gap or the small-seed check.