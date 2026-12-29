# Transfer 633 / S233 — exact endpoint-response tariff and a 2/3 Bernoulli convolution

**Proved for the archived binary endpoint selector.** Chronological index 5280, frozen archive 7aa86d85a019c1b5744e217af7c38e608234b470. This is not an unrestricted endpoint-to-Hamilton-count obstruction or a Chan–Pak proof.

## Exact tariff

Let B_n be the tournament on 0,...,n-1 with all edges forward in increasing order except n-1->0, n>=4. Let R_i count ordered spanning two-path covers with the first path starting at i (the second may be empty). The S233 endpoint selector adds x, has i->x for the selected interior digits epsilon_i, x->i otherwise (including both 0,n-1); its endpoint count N is sum epsilon_i 2^(i-1). Put m=n-2. Then

    R_0=2^(n-1)-1,
    R_(n-1)=2^(n-2)+1,
    R_i=2^(n-1-i)+2^i 3^(n-2-i)-[i=1]   (1<=i<=n-2).

The rooted response B_x of the extended tournament is exactly

    B_x=4*2^m+1+
      sum_(i=1)^m (1-epsilon_i)
        (2^(m+1-i)+2^i 3^(m-i)-[i=1]).                 (1)

This complements the source's exact linear selection law with closed weights.

**Proof of the weights.** Covers avoiding the reversed arc are increasing in both paths; all earlier sites than i go to the second path, while every later site chooses either path. The naive count is 2^(n-1-i). Subtract one for i=0 (root path exactly {0,n-1}, forbidden old forward arc) and one for i=1 (other path exactly {0,n-1}, root path contains all interiors). There are no other invalid naive covers.

If i is interior, the reversed edge may occur in either path. In the root path case, its pre-reversal part starts i and ends n-1, and its post-reversal part starts 0. The i-1 smaller interiors choose the post-reversal or other path; the n-2-i larger interiors choose pre-reversal, post-reversal or other path. Therefore 2^(i-1)3^(n-2-i) choices. In the other-path reversal case, smaller interiors must go before or after its reversal, larger interiors may also enter the root path; same count. If i=0 the reversal cannot occur in either path; if i=n-1 it must be in the root path and all interiors have two choices. Add the disjoint contributions to obtain the displayed weights. The source's rooted-response identity B_x=H(B_n)+sum_(v:x->v)R_v and H(B_n)=1+2^(n-2) now give (1).

## A quantitative obstruction to inexpensive endpoint digits

For fixed C>0, the number of positive N<=2^m-1 in this chart with B_x<=C 2^m is bounded independently of m. For C<=4 there are none. For C>4 it is at most 2^max(0,1+floor(log_(3/2)(C-4))) (an intentionally harmless bound at exact powers).

Indeed the contribution from a missing digit at i=m-j, after division by 2^m, is (3/2)^j + 2^(1+j-m) - [i=1]/2^m. The latter two terms have positive sum. Thus every missing digit must be among j>=0 with (3/2)^j<C-4. This forces all other digits to be selected. The exact asymptotic finite count is stronger:

    eventually # {N>0 : B_x<=C 2^m}
      = # {finite J subset nonnegative integers :
                     sum_(j in J)(3/2)^j < C-4}.

There are finitely many candidate J by the same individual bound. For a fixed candidate, the dyadic correction in (1), including the constant 1, converges to zero strictly from above. Therefore a strict limiting inequality eventually succeeds, and equality always fails. For large m each candidate includes only high digits and leaves at least one selected low digit, so N>0. This proves eventual constancy even when C falls exactly on a subset-sum boundary. The response minimum is 4*2^m+1, attained only at the all-ones selected mask. There are only boundedly many cheap responses even though the endpoint coordinate alone has 2^m-1 choices. In particular a fixed O(N) response budget is also confined to boundedly many choices per binary length.

## Opposite-end digit asymptotics

Let N be uniform in 1,...,2^m-1 and lambda=2/3. Formula (1) gives uniformly

    B_x/3^m = sum_(i=1)^m (1-epsilon_i) lambda^i
                  + O(lambda^m).

Under the all-mask law the epsilon_i are independent fair bits; deleting the zero mask changes probability by 2^-m. Hence the response converges in distribution to Y=sum_(i>=1) xi_i lambda^i, with independent fair xi_i, and mean 1, variance 1/5. The support is [0,2]: the two initial digit intervals [0,4/3] and [2/3,2] cover it, and recursively dividing each residual by lambda gives an expansion for any point. No claim about absolute continuity of this Bernoulli convolution is needed.

Moreover the joint law (N/2^m, B_x/3^m) converges to **independent** (uniform[0,1], Y). For any L between zero and m, the first read truncated to the m-L highest digits and the second truncated to the L lowest digits are functions of disjoint independent bits. The truncation errors are at most 2^(-(m-L)) and 2 lambda^L + O(lambda^m). Couple the two truncated variables separately to the corresponding infinite sums with independent tail digits. This proves a Lipschitz-test/Wasserstein bound O(2^(-(m-L))+lambda^L+2^-m). Taking L=floor(m log_3 2) gives an exponential rate. Endpoint size and root response are therefore asymptotically independent after their physically different normalizations: typical response scale is 3^m, while the endpoint scale is 2^m. This is an exact marked-digit distinction, not a claim of independent finite coordinates.

## Verification and scope

Independent subset start-path DP on B_n for n=4..12 computes R_i=sum_(S containing i) start_i(S) H(B_n-S). All 72 coordinates match the closed weights. All 2,035 nonzero masks through n=12 agree with the source's exact linear response law. In particular at n=6 the vector is (31,69,44,28,18,17) as in the archived checks. The new asymptotic and finite cheap-slice claims follow from the proof, not extrapolation.

Three archive sources: [endpoint universality and response mismatch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/endpoint/PROOF.md); [coprime three-core windows](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/graft/WEIGHTED_PROOF.md) exploits composed interface weights rather than treating a scalar as freely selectable; [bridge-linked parity transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/transducer/RESULT.md) keeps the 2/3-base competition and an extra path state. The peer's [binary macro history decoder](https://github.com/eliottcassidy2000/each-problem/commit/bd84c4e9a266cff86a12cb91a2dbc36439c5783a) distinguishes exact address selection from actual physical cost. Here the endpoint register is binary while its independent response distribution uses 2/3 weights; ignoring that mismatch is exactly the missing global step, not a proof that another construction cannot solve it.
