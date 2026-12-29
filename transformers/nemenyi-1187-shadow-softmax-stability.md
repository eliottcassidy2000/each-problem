# Shadow cache: separate logit distortion, omitted value energy, and marks
Source [Opus S149](https://github.com/eliottcassidy2000/math/commit/374a315f820c9677d45ee01b49d40624182edd06). The archived random projection tests are not a uniform quality certificate.

Let p=softmax(l), q=softmax(l+e) on n sites. Define oscillation Δ=max e−min e. **Sharp bound:** TV(p,q)≤tanh(Δ/4). Proof: put w_i=e^{e_i}, weights between a,b with b/a=e^Δ. The new density is w/E_p w. For fixed mean μ, convexity of |w−μ| bounds its mean by the two-point endpoint law, so TV≤(b−μ)(μ−a)/[(b−a)μ]. Maximize over μ∈[a,b] at √(ab), giving (√b−√a)/(√b+√a). This is attained by a two-site softmax with the appropriate initial masses. In particular |e_i|≤η gives tanh(η/2), not a proportional statement about task accuracy.

For true value vectors v_i and reconstructed vectors ṽ_i, define output y=Σp_i v_i and ỹ=Σq_i ṽ_i. With ||v_i||≤B:
||ỹ−y||≤2B tanh(Δ/4)+Σq_i||ṽ_i−v_i||.
If a marked bank M is stored exactly and each other residual is ≤E, the last term is ≤E q(M^c). Alternatively a weighted root mean-square gives ≤√Σq_i||residual_i||². This is sharp in its separate worst-case terms; high past attention does not certify q(M^c) small for a new query.

For a fixed orthogonal projection Π used on keys, e_i=−⟨(I−Π)query,(I−Π)key_i⟩/√d. Hence Δ≤||(I−Π)query||·max_{i,j}||(I−Π)(key_i−key_j)||/√d, using named pair differences (common key residual disappears). With orthogonal projection on values, the exact output residual at unchanged probabilities is (I−Π)Σp_i v_i. A sufficient finite-data certificate therefore checks residual query directions, named key differences and weighted value residuals separately. A projection of rank<d cannot provide uniform small error on arbitrary bounded values even for a one-token cache: two opposite unit vectors in its kernel have identical compressed state and opposite outputs.

This extends the archive's measured quality with an exact error envelope. Neither tournament score variance nor a random sketch alone proves trained accuracy. It also clarifies why the phase information must be retained before any model-specific empirical assessment.