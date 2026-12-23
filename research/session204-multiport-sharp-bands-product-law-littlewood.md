# Exact finite extrema and two-ended distribution of the Session204 three-port family

Source [Session204 multiport-inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/multiport-inverse/RESULT.md), with [physical control theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session204/multiport-control/RESULT.md). The inverse packet gives width bounds but explicitly does not claim sharp endpoints. We compute exact extrema at every word length, uniqueness, and the actual address-weighted limit distribution. All constructions retain its fixed seed, operations, closing context, s=1. B is the source's rooted profile B=h+L−s, not necessarily H itself.

For a word b_1...b_n, V its binary value, K_j=15·2^j−V(prefix_j),

    B(w)=12K_n+7+2T(w),
    T=7b_1+sum_(j>=2)b_j(K_(j−2)−b_(j−1)).

## Exact adjacent swap and Ferrers extrema

Expand T as a linear term of coefficient 7 at j=1 and 15·2^(j−2) at j>=2, minus a nonnegative quadratic pair interaction: coefficient w_d is 1 at distances d=1,2 and 2^(d−2) for d>=2.

At fixed Hamming weight, change adjacent chronological 01→10 at positions i,i+1. The binary value strictly increases, so K_n strictly decreases. The linear contribution to T decreases by 15·2^(i−2) for i>=2 and by 8 for i=1. Interactions with preceding ones become less negative, but their total refund is at most sum_(d=1)^(i−1)(w_(d+1)−w_d)=w_i−1, strictly smaller than the linear decrease. Interactions with following ones become more negative; the adjacent pair's own interaction remains zero. Thus T strictly decreases too, and B strictly decreases. This proves a global order property, no assumption about general lexicographic ordering. For a fixed k ones, UNIQUE minimum is 1^k0^(n−k), UNIQUE maximum 0^(n−k)1^k.

Direct substitution gives the minimum at that weight,

    B_min(n,k)=168·2^n+12·2^(n−k)+14·2^k−7, 0<=k<=n.

For the maximum at that weight, when 0<k<n,

    B_max(n,k)=195·2^n−13·2^k−15·2^(n−k)+21.

At k=0 or n, the latter boundary formula differs by one; the exact homogeneous outputs are 180·2^n+7 and 182·2^n+5. To verify the suffix run formula put l=n−k>=1. Its first 1 pays 15·2^(l−1), later ones contribute (15·2^l−1)(2^(k−1)−1). Prefix-one T is 7·2^k−7. These give the displayed values.

Minimize 12·2^(n−k)+14·2^k by adjacent k difference: it switches sign at 2^(2k−n)=3/7, hence k=floor(n/2). For the maximum minimize 13·2^k+15·2^(n−k), switch at 15/26, hence k=ceil(n/2). For n>=2 both endpoints of the weight range cannot maximize: k=1 beats all-zero and k=n−1 beats all-one (direct substitution). None of the switches is an exact equality. Therefore with m=floor(n/2):

    minimum B = 168·2^n + (26 if n even, 38 if n odd)·2^m −7,
    maximum B = 195·2^n − (28 if n even, 41 if n odd)·2^m +21  (n>=2).

At n=1 the two outputs are 367 and 369. The unique extremizers are the balanced nested sorted runs above. Thus every gap between consecutive length bands is bounded by ACTUAL witnesses at both ends; the crude earlier missing interval (195·2^n−9,336·2^n+19) extends inward by Θ(2^(n/2)), with explicit parity-dependent endpoints. Earlier and later lengths cannot enter the interval because the extrema are strictly increasing and the bands disjoint (already follows from the inherited crude bounds).

## Address distribution

Write x=V(w)/2^n and z=V(reverse(w))/2^n. For j>=2,

    K_(j−2)=(15−x)2^(j−2)+O(1),

uniformly over the word. The sum of the resulting errors and the b_(j−1) terms is O(n), and ∑ b_j2^(j−2)=2^(n−1)z+O(1). Hence

    B(w)/2^n = (15−x)(12+z)+O(n/2^n).

For a uniform binary word, couple the leading floor(n/2) bits and the trailing floor(n/2) bits with independent fair infinite tails. The first yields x near U uniform[0,1], the second z near V uniform[0,1], with absolute errors at most 2^(-floor(n/2)) (couple to U,V separately; unused middle bit if n odd immaterial). Hence the normalized rooted read converges in Wasserstein-1 at explicit O(2^(-n/2)) rate to product of independent uniform [14,15] and [12,13] variables. Its density at t is

    0 outside [168,195];
    log(t/168) on [168,180];
    log(15/14) on [180,182];
    log(195/t) on [182,195].

Indeed integrate 1/u for u in [14,15] and t/u in [12,13]. Mean 181.25, variance 4399/144. These are address weights, NOT distinct reachable values. The support interval limit is continuous while the finite bands have large omissions and potential collisions; the exact extremizers describe the joint two-ended constraint that one marginal misses.

## Controls and archive connections

262,142 literal register words at lengths1..17, plus 983,041 adjacent-swap comparisons, all agreed with unique finite endpoint formulas. First bands [367,369], [717,745], [1413,1499], [2785,3029], [5521,6097], [10953,12277]. The all-word proof depends only on the already-audited physical register realization; no claim of a fresh full forest proof.

S149 Ferrers sorted word extrema, S198 radial reversal, S201 two-ended height and KPS S12 boundary compression combine. Peer Shannon's S149 fixed-weight extremals and the S183 two-ended product law are particularly apt: the min and max here REQUIRE opposite leading/trailing phases even under a fixed-weight constraint. No threshold F(8,137), full spectrum proof, or universal finite-control obstruction is claimed.
