# Transfer 601 (S110): real-rooted component law for every Hamilton Walsh shell

Read [S110](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3) in full. It identifies the exact even-path block coefficient and flags the failure of its scalar partition identity at level six. We use the full occupation number instead, not the failed extrapolation.

For n labels and even Walsh degree 2k, 1≤2k≤n−1, set g=n−2k≥1. Let R be the number of connected components of the random named monomial chosen with probability proportional to its squared Walsh coefficient on that degree shell. The exact law is
  Pr(R=r) ∝ 2^r binom(g,r) binom(k−1,r−1), 1≤r≤min(k,g).
Indeed, contract r unoriented even paths: the number of labeled supports is (n)_{2k+r}/(2^r r!) binom(k−1,r−1), because the ordered half-lengths compose k and each path has two readings. Its squared normalized coefficient is 4^r/(n)_{2k}² (each path's two orientations have the same Walsh sign precisely when its length is even). Multiplying gives the displayed weight up to common constants. Thus component-size compositions conditional on r are uniform ordered positive compositions of k after randomly ordering the components. This is an exact joint marked shape model, not assuming independent physical arcs.

## Real rootedness and independent representation
The unnormalized generating polynomial
  B(z)=sum_r binom(g,r) binom(k−1,r−1) z^r
is the elementary symmetric polynomial e_k on g copies of z and k−1 copies of 1. Equivalently B(z) is coefficient x^{g−1} in (x+z)^g(x+1)^{k−1}. For nonreal z the Gauss–Lucas theorem places all roots of its (g−1)-st derivative in the convex hull of −z and −1, which cannot contain 0 (only possible real point is −1). Therefore B(z)≠0 there. Its coefficients are nonnegative, and its lowest power is z^1, so all other roots are strictly negative. Factor B(2z)/B(2) as z times factors 1−p_i+p_i z with 0<p_i<1. Thus R is exactly distributed as 1 plus independent Bernoulli variables, even though the physical paths overlap as possible supports. This is a distributional independent representation, NOT an independence claim for named path lengths or positions. It gives ultra-log-concavity of the coefficient sequence by Newton inequalities and variance ≤mean−1. With k,g≥2 it is nondegenerate.

## Linear-shell limit
Suppose k/n→α∈(0,1/2), g/n→β=1−2α. Let r_*=g+k−sqrt(g²+k²), v_*=[1/(g−r_*)+1/(k−r_*)+2/r_*]^{-1}. Then r_*,v_* are positive linear functions of scale, E[R]=r_*+o(sqrt(n)), Var(R)~v_*, and (R−r_*)/sqrt(v_*)→N(0,1).

Proof: the consecutive-weight ratio is
  w_(r+1)/w_r=2(g−r)(k−r)/(r(r+1)).
Away from endpoints, log ratio differs by O(1/n) from log[2(g−r)(k−r)/r²]. The latter is zero at r_* and derivative −1/v_* there, second derivative O(1/n²) on an interval of linear radius around r_*. Consequently log(w_r/w_floor(r_*)) = −(r−r_*)²/(2v_*)+O((1+|r−r_*|)/n+|r−r_*|³/n²) for |r−r_*|=o(n). On the smaller interval of radius n^{3/5} the error is o(1). The derivative is negative, bounded above by −c/n throughout the support since each reciprocal is positive and r≤n; summing the ratio gives a global Gaussian upper envelope C exp(−c'(r−r_*)²/n). This gives Riemann-sum normalization and convergence of all fixed centered rescaled moments by dominated summation. In particular variance and stated mean follow. This separately controls the component-count distribution given degree 2k; it is not a high-degree bound on the actual deterministic Hamilton polynomial.

The [marked-deletion Walsh result](https://github.com/eliottcassidy2000/each-problem/commit/41092a6796e419bc1aea2fbe922bffa609b1fcf8) multiplies every coefficient in a shell by one common falling-factorial factor, so conditional on degree the same component law survives arbitrary named-subset projection. The shell weights change, but the component shape mixture within the shell does not. 
