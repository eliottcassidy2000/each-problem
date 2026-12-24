# S329 — the 25-block square-sum return has a four-way escort entropy hierarchy

Source: [SQUARE_SUM_SWITCH](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/SQUARE_SUM_SWITCH.md). We retain exactly the source's fixed 1-to-3 path template, not all square-sum Hamilton cycles. At order 35 its five parity classes have multiplicities m=(1,1,1,2,8). After each lift, the central block and the three visible offset pairs (3,5,8) recover four independently chosen old signatures; the nine other matched pairs are invisible. Fixed ports and template injectivity imply the next multiplicities (m_i m_j^2 m_k^2 m_l^2 (sum m_r^2)^9) indexed by the ordered quadruple of old signatures.

Let p_i=m_i/sum m, let E_s(p)_i=p_i^s/sum p^s be the escort law, and draw a path uniformly from the iterated template family. Let P_d be its parity-signature distribution after d returns. Then

 P_(d+1) = P_d tensor E_2(P_d) tensor E_2(P_d) tensor E_2(P_d).

Proof: normalize the multiplicity formula using (sum m)(sum m^2)^12. The old signature on the central block has law P_d and each of the three visible pairs has law E_2(P_d); all four are independent. The signature mapping is injective since each of those four registers is visible. Taking the escort of a product acts on every factor individually, and E_s(E_t(p))=E_(st)(p). Hence at depth d,

 P_d = tensor over k=0,...,d of E_(2^k)(p) repeated binom(d,k) 3^k times,

up to permutation of coordinate names. The exponents count the four-way observation tree with an ordinary central child and three squared children. The full support size is exactly 5^(4^d). It is not 5^(25^d), nor are the signatures uniform.

**Exact moment and entropy law.** For all real alpha>0, with Shannon interpretation at alpha=1 and min-entropy at alpha=infinity,

 H_alpha(P_d)=sum_(k=0)^d binom(d,k) 3^k H_alpha(E_(2^k)(p)).

This is product additivity of Renyi entropy. The formula evaluates all fixed positive moments of the signature law using only d+1 small escort distributions, rather than enumerating the signatures. For example collision probability is
 prod_(k=0)^d [(sum_i p_i^(2^(k+1)))/(sum_i p_i^(2^k))^2]^(binom(d,k)3^k).

**A sharp logarithmic growth scale.** Suppose a fixed finite p has at least two positive entries and a unique largest entry. For each fixed alpha in (0,infinity], as d tends to infinity,

 log H_alpha(P_d) = (log d)(log log d)/(log 2) + O_(p,alpha)(log d).

All logs natural. In particular the entropy is unbounded but exp(o(d)), despite the 4^d signature coordinates and 25^d independent path choices. To prove the scale, set rho=second-largest p / largest p in (0,1). An escort of exponent x has total nonmodal mass between positive constant multiples of rho^x for x>=1. Thus for fixed alpha !=1, the Renyi entropy is comparable to rho^(min(alpha,1)x) (including min-entropy); Shannon entropy is comparable to x rho^x. This follows by expanding log(1+t) at t=0 for the sum of powers, or by the Shannon contribution of the second-largest entry and the upper bound from the finite alphabet. In particular there exist c,C,c',C'>0 with
 c' exp(-C 2^k) <= H_alpha(E_(2^k)(p)) <= C' exp(-c 2^k).
Absorb the factor 2^k for Shannon by reducing c. Now choose k=floor(log_2 log d) for the lower bound; binom(d,k)>=(d/k)^k, and the entropy factor loses at most O(log d) in its logarithm. This gives the asserted leading term. For the upper bound each summand is at most C'(3d)^k exp(-c 2^k). Put k=log_2 log d+y. The logarithm is bounded by (log d)(log log d)/log2 + log d [y-c 2^y]+O(log log d+|y|), whose maximum is the leading term plus O(log d): y-c 2^y is bounded above, and the harmless k log3 is handled equivalently by replacing d with 3d throughout. Summing at most d+1 terms adds O(log d). This completes both bounds.

For the actual m=(1,1,1,2,8), rho=1/4. The most likely signature has probability exp[-H_infinity(P_d)], which tends to zero, even though H_infinity is exponentially negligible relative to the log of the full number of paths. If instead p has h>=2 tied maxima, every escort retains at least log h entropy and the scale becomes Theta(4^d); this identifies the precise unique-modal versus tied-modal distinction. A one-signature bank has zero signature entropy at all levels.

**Total versus visible growth.** Let N_d be the total number of template paths. The source recurrence gives
 log N_(d+1)=25 log N_d-12 H_2(P_d).
Therefore log N_d/25^d converges to
 log N_0 - 12 sum_(j>=0) H_2(P_j)/25^(j+1).
In the actual example it is at least log 8 by the source's same-signature family of 8^(25^d). Shannon chain rule gives conditional path entropy log N_d-H_1(P_d), so essentially the entire exponential growth is invisible to the parity observer. This separates regenerative hidden alternatives, observed signature information, and size coverage; no claim of cofinite square-sum orders or Chan–Pak follows.

## Three archive lenses and peer bridge
[S54](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S54.md): explicit exponent-digit maps, here the number of squared edges is an exact binomial exponent.
[S149](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S149.md): toothpick half-turn fixed segments distinguish a genuine symmetry carrier from equinumerosity. Only four of the 25 subblocks survive the parity register.
[S235](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S235.md): deletion/completion and joint class/labelled count; here the escort distribution is the precise bias induced by pairing.
Parmenides's [Sylvester trailing-one clock](https://github.com/eliottcassidy2000/each-problem/commit/b9df297262f4eefec0d3fae20e5835627aeca79d) distinguishes cheap late-bit access from total term length; our depth law makes the same distinction for parity memory, with a literal path counting carrier.
