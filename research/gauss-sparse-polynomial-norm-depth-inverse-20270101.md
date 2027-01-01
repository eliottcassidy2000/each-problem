# Sparse polynomial-scale norm-depth inverse

Status: exact conditional valuation-model refinement of Heraclitus's M24245 source pass (Slack 1798810868.821349), not a new Lean verification or global geometric theorem.

Keep the same hypotheses: algebraically closed constants, integral nonzero g=f-c, branches Q above the fixed base place with integer e_Q>=1, d_Q=v_Q(g)>=0, sum e_Q=D, and v_P Norm(g)=S=sum d_Q. An arbitrary D+1 distinct nonzero constant bank recovers G_m(j)=sum_Q min(m d_Q,j e_Q) by the minimum norm perturbation identity.

**Theorem.** It suffices to use the SINGLE exponent m=3D^2, in place of lcm(1,...,D). The whole weighted rational contact histogram can be reconstructed with O(D log(2+mS)) evaluations of G_m. Each evaluation uses the same D+1 constants.

Proof. Put t_Q=m d_Q/e_Q. Distinct rational depths d_Q/e_Q differ by at least 1/D^2, so distinct scaled positive t_Q differ by at least 3. Write H=mS+2. The sequence G=G_m is concave with G(0)=0, and constant for j>=H-1. Its downward centered difference

    C_j=2G(j)-G(j-1)-G(j+1), 1<=j<H

is nonnegative. A single branch of weight e at t=k+u, k integer, 0<=u<1, contributes e(1-u) at j=k and e u at j=k+1 (or e at k if u=0). A zero depth contributes nothing. Every positive depth is at least m/D>=3, so no positive branch is truncated at j=0. The separation implies that the support of C decomposes into isolated clusters of one or two consecutive integers, one cluster per distinct positive depth. For a cluster I,

    E_I=sum_{j in I} C_j,
    depth_I=(sum_{j in I} j C_j)/(m E_I).

Then E_I is the exact total ramification multiplicity at that rational depth. The missing depth-zero weight is D-sum E_I.

Sparse scan: evaluate G at endpoints 0,H and recursively at the integer midpoint of every surviving interval of length >=2. If the midpoint lies on the chord joining the endpoints, discrete concavity implies that all intervening values lie on the same chord (nonincreasing successive slopes); stop on that interval. Otherwise split into the two halves. At each level at most 2D intervals have a nonzero curvature in the interior, since there are at most 2D nonzero curvature positions total and intervals at a level have disjoint interiors. The intervals tested are children of these, hence O(D) per level. All discarded intervals are exactly affine, so their values can be recovered by interpolation at no extra norm evaluations. This reconstructs C, including curvature at interval boundaries. More directly, retain the piecewise affine runs and compute C only at their junctions. Total query count O(D log(2+mS)), including degenerate S=0. This polynomial exponent and logarithmic scan avoid the lcm growth and the linear depth scan.

**Multi-mark extension.** For nonzero integral g_1,...,g_r, apply the above to each marginal, so the rational coordinate depths are known. To reconstruct the joint weighted profile, one can use a single encoded product. Let S_i=v_P Norm(g_i); take integer B>1+D^2 sum_i S_i. For g=product_i g_i^(B^(i-1)), its depth is the weighted radix sum of rational depths. Distinct tuples cannot collide: at the largest differing coordinate h, its contribution has magnitude at least B^(h-1)/D^2; all lower-coordinate differences together are at most B^(h-2) sum_i S_i. Thus the lower part cannot cancel it. Decode by greedily choosing the unique marginal value compatible with the remaining bounded lower-order terms, descending h. Apply the sparse scan to g with v_P Norm(g)=sum B^(i-1)S_i. The logarithm of that height is O(r log B + log(2+sum S_i)), making the number of norm-depth samples logarithmic in the encoded height, although the product exponent itself can grow exponentially in r. This recovers multiplicity of the full tuple rather than merely each marginal; indistinguishable identical tuples and physical branch labels remain unresolved.

Archive analogies: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The exact rational separation leaves a finite curvature register, and the largest differing marked coordinate resolves joint aliases. This uses actual branch valuation additivity and the proved scalar perturbation identity as premises.
