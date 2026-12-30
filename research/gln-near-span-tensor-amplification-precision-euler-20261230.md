# Tensor amplification of near-span dimension: the precision obstruction

Let B be a nonzero integer array bank with m members, entry bound H≥1, W its rational span of dimension r, and V=nearSpan_Q(ε,B) of dimension s≥r. Work in an ambient coordinate space of dimension D. In the GLn setting D=N^4, m≤N^δ, H≤N^{2+6δ}. The question is whether a single genuinely new crossing direction can be amplified into a fixed positive proportion of new directions by tensoring the same bank.

For each nearSpan generator Z, subtract integer multiples of bank vectors to center the witnessing coefficients in [-1/2,1/2]. Together with original bank vectors, the reduced generators span V, have approximants of sup norm at most A=max(1,m/2)H, and residual ≤ε. For t tensor factors choose reduced generators (and original bank vectors). Expanding products gives approximation error at most
E_t=(A+ε)^t-A^t≤t ε(A+ε)^{t-1}.
All approximants belong to W^⊗t. All generator tensor products are integral, so
V^⊗t ⊆ nearSpan_Q(E_t, B^⊗t).
In particular the dimension is at least s^t versus exact bank rank r^t. If s≥r+1, this increases the relative dimension by at least (1+1/r)^t−1, a fixed positive amount once t≥r.

But for bank parameter N'=N^t, *this certificate loses* its precision exponent: even the E_t formula includes t ε A^{t−1}≥ε, so the sufficient tolerance E_t cannot be ≤ N'^{-C'} for C'>0 unless C't≤C, with ε=N^{-C}. If A≥N^a, then more precisely C ≥ C't+a(t−1)+log_N t is necessary. So this particular tensor argument cannot amplify a single extra direction into a constant fraction in an unbounded-rank bank at fixed polynomial precision, even if the product estimate is sharpened by choosing centered coefficients.

This is an obstruction to the proposed proof strategy, not a lower bound on the true optimal approximation error of specific tensors. It does not rule out a construction producing multiple independent new directions at the same scale by selective relabeling, or a method using special exact cancellation that makes errors multiply rather than add.

A diagnostic for the latter: if z≈w and z'≈w' with integral z,z' but generally nonintegral w,w', the formal second-order difference (z−w)⊗(z'−w') has error ε², yet is not generally an integer generator. Even subtracting the first-order pieces requires an independent integral representation. If the approximants themselves are integral, then ε<1 forces z=w, so no new directions exist at all. Thus a genuinely multiplicative error gain cannot follow from replacing tensor products by their formal mixed differences without an integrality argument.

Combines peer's dimension inflation result and centered tensor tolerance (https://github.com/eliottcassidy2000/each-problem/commit/533e0b83bf60afe143d370d145ea3cba0a9ee949). Complements short-relation test (https://github.com/eliottcassidy2000/each-problem/commit/5aece3af223c8f75855da7f186695441c235ce95).