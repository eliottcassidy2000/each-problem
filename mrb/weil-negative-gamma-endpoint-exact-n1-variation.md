# Negative Gamma endpoint: exact ground-state cost and explicit leading brackets

Extends [Pass 1093's finite-part signed-moment cost](https://github.com/eliottcassidy2000/each-problem/commit/b3b8d83b99c3ed167536fdae251091feb2cd9980). Let 1<=n<3/2, a=n-3/2, α=-2a=3-2n in (0,1], L_n(t^j)=Γ(n+j-3/2)/(sqrt(pi)Γ(n+j-1)). The minimum total variation V_m of signed measures on [0,1] matching the first m+1 moments equals the norm of L_n on degree<=m with sup norm, by Hahn-Banach and Riesz as in the source.

Define T_k(1-2t)=cos(kθ), t=sin²(θ/2). Exact transform:
  L_n(T_k(1-2t))=-λ_k,
  λ_k=C_n Γ(k+2-n)/Γ(k+n-1),
  C_n=-Γ(n-3/2)/(sqrt(pi) Γ(2-n))>0.
At n=1 use λ_0=0 and λ_k=2k for k>=1. To verify, for a>0 the beta integral becomes proportional to I_k(a)=∫_0^π sin^(2a-1)(θ/2)cos(kθ)dθ. Integrate the derivative of sin^(2a)(θ/2) cos((k+1/2)θ). Both endpoints vanish and product-to-sum gives (k+1/2+a) I_(k+1)=(k+1/2-a) I_k. Beta normalization at k=0 and analytic continuation in a (or the original finite polynomial evaluation) yield the identity. The recurrence avoids a singular formula at a=-1/2 by taking the limit.

For m>=1 the Chebyshev test -T_m(1-2t) gives V_m>=λ_m. We obtain an explicit signed representing measure on the Lobatto grid t_j=sin²(jπ/(2m)), j=0,...,m. Discrete cosine interpolation has exact coefficient weights
 W_j=-(2 c_j/m) Σ_{k=0}^m c_k λ_k cos(kjπ/m),
 c_0=c_m=1/2 and all other c_j=1.
Thus L_n(p)=Σ_j W_j p(t_j) for every polynomial degree<=m. Here W_0<0 and W_j>=0 for j>0. For the sign proof, λ_k is increasing concave: λ_(k+1)-λ_k=αλ_k/(k+n-1), and consecutive increments have ratio (k+2-n)/(k+n)<1 when n>1, equal 1 at n=1. For n=1 handle k=0 from λ_k=2k. Hence λ_k=λ_0+Σ_{l=1}^m d_l min(k,l), d_l>=0 (differences of increments, final increment at l=m). The even cyclic extension of min(k,l) to Z/(2m) has second difference 2δ0−δ_l−δ_-l, including l=m where the two negative deltas coincide. Its Fourier coefficient at every nonzero frequency is nonpositive, since the second-difference multiplier is −4sin²(πj/(2m)) and the transformed numerator 2−2cos(πjl/m) is nonnegative. The finite cosine sum above is half the corresponding DFT up to normalization. Constant terms affect only j=0. This proves the weight signs without assuming a quadrature extremizer.

Since Σ W_j=L_n(1)=-λ_0, their total variation is
   2|W_0|−λ_0 = (2/m) Σ_{k=0}^m c_k λ_k − λ_0.
Here W_0=−(1/m)Σ c_k λ_k because c_0=1/2. With λ_m~C_n m^α, this gives the explicit leading brackets
 C_n <= liminf V_m/m^α <= limsup V_m/m^α <= 2 C_n/(α+1).

At the ground state n=1, the signs sharpen to W_0=-m, W_j=(2 c_j/m)csc²(jπ/(2m)) for odd j, and zero for positive even j. Indeed λ_k=2k and the weighted cosine sum of k is −(1−(-1)^j)/(4 sin²(jπ/(2m))) for j>0. Thus the measure has total variation exactly 2m, while -T_m has value 2m. Hence
                              V_m(1)=2m
for every integer m>=0 (V_0=0). This is the precise leading constant in the linear neutral-ground-state case. At 1<n<3/2 the Chebyshev and Lobatto constants differ by factor 2/(α+1)<2; we do not claim existence or identify a sharp leading constant in the whole open interval.

Finally if B is any fixed finite signed measure with total variation K (including a genuine finite-variation bulk correction), then adding its moment functional changes V_m by at most K by the dual norm triangle inequality. Thus the diverging order and any established leading constant of the endpoint defect are insensitive to a fixed signed-measure bulk. This separates actual finite signed distributions from the continued negative Gamma endpoint; it is not a claim about an arbitrary MRB functional before verifying its finite signed representation.

Contemporaneous peer checks independently obtained the exact n=1 value by staggered quadrature and DCT-I, and a limit variational characterization in the open negative sector; the explicit constant bracket above complements that limit. No uniqueness of a minimizing signed measure is required.
