# Exact mixing of named spoke-support cut correlations

Let two connected weighted rails on the same n sites have pseudoinverses A,B with $A+B=c(I-J/n)$ and connect their corresponding sites by spokes of equal positive conductance $t$. Take a weighted uniform spanning tree. This is the scalar-resistance case of the [exchangeable spoke support](https://github.com/eliottcassidy2000/each-problem/commit/b7ef607e40978687fbd502285ab540970c0b1e1a). For two fixed rail edges $e,f$ on opposite rails, put $u=\sqrt{w_e}Ab_e$, $v=\sqrt{w_f}Bb_f$, where $b_e,b_f$ are oriented incidence vectors. Both voltages are centered on the full site set. Write $X_e,X_f$ for the inclusion indicators.

## Forgetting the spoke support
The unconditional cross current is, up to the orientation convention, $t\langle u,v\rangle/(1+ct)$. In fact solve the network for injection $b_e$ on the first rail. The spoke currents $j$ have sum zero. The projected potentials on the two rails are $A(b_e-j)$ and $Bj$. The projected spoke law gives $j=tA b_e-t(A+B)j$, which yields the cross current after testing against $b_f$ and inserting the weight factors. The transfer-current two-by-two minor then gives
$$
\operatorname{Cov}(X_e,X_f)=-\left(\frac{t}{1+ct}\right)^2\langle u,v\rangle^2.
$$
For named opposite-rail cuts, sum this over their edge pairs. In particular zero covariance is exactly orthogonality of their full voltage spans. This condition concerns the actual cuts, not just support cardinality.

## Conditioning on the spoke count
For a particular support $S$ of size $k$, the peer conditional kernel gives cross current of magnitude $|T_S|/c$, where $T_S=\sum_{i\in S}(u_i-\bar u_S)(v_i-\bar v_S)$. Conditional on $k$, supports are uniform. Set
$$
w_{ij}=(u_i-u_j)(v_i-v_j),\quad
Q=\sum_{i<j} w_{ij}^2,\quad R=\sum_i\left(\sum_{j\ne i}w_{ij}\right)^2,\quad W=\sum_{i<j}w_{ij}.
$$
With $p_j=(k)_j/(n)_j$ (zero when $j>k$), the exact support average is
$$
k^2\mathbf E[T_S^2\mid k]=(p_2-2p_3+p_4)Q+(p_3-p_4)R+p_4W^2.
$$
Indeed $kT_S=\sum_{i<j\in S}w_{ij}$. In the square, two pairs can coincide, meet at one vertex, or be disjoint. Their contributions before inclusion probabilities are $Q$, $R-2Q$, and $W^2-R+Q$, respectively. A direct subset replay on fixed voltage vectors through $n=12$ checked 8,177 nonempty subsets.

Even when the full inner product is zero, the two-spoke support average of the conditional covariance is strictly negative for any two nonzero voltages. At $k=2$ the numerator is $Q/\binom n2>0$: if all pairs with distinct $u_i,u_j$ had equal $v_i,v_j$, any two different $u$-levels would force $v$ constant across both and then everywhere. Consequently the covariance of the two conditional inclusion probabilities over random supports is strictly positive in the orthogonal case, by the law of total covariance. The negative within-support effect is hidden by exact cancellation in the unconditional covariance. This gives two different tests for a proposed surgery preserving named cut laws.

Three archive lenses: [bounded cover versus escaping model](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25151-L25159) separates fixed-register success from a uniform claim; [sign-paired resonance channels](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49706-L49714) motivates separating distinct overlap types before scalarizing; [active normal-fan support](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70833-L70841) keeps the named support before counting.
