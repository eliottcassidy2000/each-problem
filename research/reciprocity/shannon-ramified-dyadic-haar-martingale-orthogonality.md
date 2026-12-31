# Ramified dyadic diagonal: exact Haar cancellation and two orthogonal martingales

Input: Cauchy's [integral nonunit diagonal law](https://github.com/eliottcassidy2000/each-problem/commit/2f34861af73113a3491a9d30c470beaeafbd2212), building on the unit law of Fermat. This deduction assumes that checked local identity in Q_2(sqrt(2)); no global reciprocity implication.

Let c be normalized additive Haar-random in O, pi=sqrt(2), h=v_pi(c) (c=0 has measure zero). Then P(h=s)=2^(-s-1). Set J=floor(h/2), B=1 if h even, 0 otherwise. J and B are independent, P(J=j)=3/4*(1/4)^j, P(B=1)=2/3. Write E_k=D_(2k)/2^(2k+3), O_k=D_(2k+1)/2^(2k+4). The peer's formula gives limiting reads E=J+1+B, O=J+1-2B.

**Theorem.** Let F_k reveal h when h<2k and otherwise only the tail h>=2k. Then E_k=E[E|F_k], O_k=E[O|F_(k+1)]. Indeed in the tail J>=k the memoryless geometric shift gives conditional means E=k+2, O=k; outside it the limiting value is known. Consequently all finite degrees satisfy
- E[E_k]=2; E[O_l]=0;
- Var(E_k)=(2/3)(1-4^(-k)), Var(O_l)=(4/3)(1-4^(-l-1));
- Cov(E_k,O_l)=0 for *every* k,l>=0, including unequal truncation depths;
- Cov(E_k,E_l)=Var(E_min(k,l)) and Cov(O_k,O_l)=Var(O_min(k,l)).

Proof: E[J]=1/3, Var(J)=4/9, Var(B)=2/9, so E/O have covariance Var(J)-2Var(B)=0 and respective variances 2/3,4/3. Conditional covariance on each F_s atom is zero: below the tail both are known, on the tail the centered distribution is unchanged by the shift J↦J+s. The law of total covariance proves zero at equal filtration; nesting and the tower property give zero at different filtrations. Conditional variances vanish on the revealed atoms and equal the full variance on the tail of probability 4^-s. The remaining same-parity covariance identities follow from being projections to nested sigma algebras.

This is not independence: E-O=3B. The centered mixed third moments E[(E-2)^2 O]=8/9 and E[(E-2) O^2]=4/9 follow from independent centered J and B, whose third central moments are 20/27 and -2/27. Thus the first nonvanishing joint reads occur beyond covariance. Also the exact Haar mean generating function of the normalized diagonal is 2/(1-z^2), every odd coefficient canceling exactly. More generally the valuation-marked generating function (ordinary sum over h, not normalized Haar) is
  sum_(h>=0) t^h sum_(m>=0) d_m(h) z^m
    = [(2-z)/(1-z^2)+t/(1-t)*(2-z)/(1-z)]/(1-t^2 z^2).
Indeed G0=(2-z)/(1-z²), G1=(2-z)/(1-z), G_h=G1+z²G_(h-2) for h>=2. Substituting t=1/2 and multiplying by 1/2 gives the Haar formula. Here d_m=D_m/2^(m+3).

Exact replay: sum over h=0,...,H with H=2max(k,l+1), weights 2^(H-h-1) below H and weight 1 at H; divide by 2^H. The top atom has constant finite reads. All 196 pairs 0<=k,l<14 checked by integer first, second and cross-moment equalities. These are exact finite residue averages once precision is at least H. Analytic deduction is all k,l.

Archive connections: [Collatz valuation likelihood martingale](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/valuation_information_spectrum_20261005.md), [Gilbreath joint erasure geometric entropy](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-joint-erasure-exact-entropy-constant.md), [tournament score sign uncorrelated with even statistics](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/fermat_tournament_score_cumulants_determinant_and_exact_covariance_20261213.md). The exact conditional covariance on tail atoms is the shared mechanism, not a transfer of the prime, tournament, or Collatz claims. Next: test whether the analogue in a different ramified dyadic field preserves tail conditional orthogonality. 
