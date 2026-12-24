# S20bt: sharp statistical cutoff for uniform staircase tilings versus uniform unlabeled tournaments

Chronological source [S20bt 2be8cdf](https://github.com/eliottcassidy2000/math/commit/2be8cdf498176fd92fb30d71903cd75786f8f3a8): read 173-line tiling_multiplicity_s20bt.py, 112-line output, MSG-472 and duplicate inbox. The final broadcast correctly proves the universal fiber identity |tilings(T)|=H(T)/|Aut(T)|, superseding the script's interim conjecture H=tilings and its mistaken phrase about (n−1)! base paths. We combine it with the independently established [exact even-forest Walsh spectrum and Hamilton path CLT](https://github.com/eliottcassidy2000/math/blob/334e2d31a7efeb4da1de82d94e513c6d39976d51/05-knowledge/results/kaczynski_hamilton_path_even_forest_walsh_spectrum_20261212.md) to obtain a new sharp statistical comparison.

Let P_n be ordinary uniform labeled-tournament distribution projected onto isomorphism classes, U_n uniform unlabeled isomorphism classes, and Q_n the class of a uniform staircase tiling (with all spine arcs forward). Put M=binom(n,2) and μ=n!/2^(n−1). By literal fiber counts,
    dQ_n/dP_n = H/μ = R_n.
Indeed P_n(T)=n!/(|Aut(T)| 2^M) and Q_n(T)=H/(|Aut(T)| 2^(M−n+1)). Thus the tiling representation is an **exact Hamilton size bias**, even at nonrigid classes. No enumeration of isomorphism classes is needed.

The cited prior Walsh theorem supplies
    E_P R_n=1,  Var_P(R_n)=2/n+O(n^−2),
    sqrt(n/2)(R_n−1) => N(0,1),
and convergence of the second moments. We use this result as an inherited theorem, not a new CLT.

## One sample: sharp total variation

By uniform integrability from bounded second moments, E|sqrt(n/2)(R_n−1)|→sqrt(2/π). Therefore
    TV(P_n,Q_n)=1/2 E_P |R_n−1| ~ 1/sqrt(π n).
The uniform unlabeled distribution differs from P_n only exponentially: U_n is the |Aut|-size bias of P_n. For any nonidentity automorphism σ, every vertex cycle is odd (a tournament cannot have an involutory automorphism, as it would swap the ends of some arc). If its moved support has size s≥3, every unordered pair touching this support has orbit length at least 3 (otherwise some pair is fixed, or the orbit has even length, impossible). There are s(n−s)+binom(s,2) such pairs, so the forcing cost is at least s(2n−s−1)/3≥s(n−1)/3 independent binary arcs. With ≤n^s permutations of support s,
    E_P(|Aut|−1) ≤ Σ_(s≥3) n^s 2^(−s(n−1)/3).
This is exponentially small for large n. Since E_P|Aut|≥1, TV(P_n,U_n)≤E_P(|Aut|−1). Consequently
    TV(Q_n,U_n) ~ 1/sqrt(π n).

## Independent sample bank: sharp linear threshold

Let k=k_n independent isomorphism observations. For k/n→c∈(0,∞), the exact limit is
    TV(Q_n^k,U_n^k) → 2 Φ(sqrt(c/2)) − 1.
For k=o(n) the distance tends to zero; for k/n→∞ it tends to one. In particular a constant number of uniform tilings is nearly statistically indistinguishable from uniform ordinary classes, but order n repeated observations is exactly the threshold, not order sqrt(n).

Proof: first use P_n as reference, let X_i=R_n(T_i)−1. Then E X_i=0, variance 2/n+O(n^−2). The convergence in distribution and second moments of sqrt(n)X_i implies uniform integrability of n X_i². For k/n→c the triangular array Lindeberg condition holds since
    k E[X_i² 1_{|X_i|>ε}] → 0
for every ε>0. Thus ΣX_i⇒N(0,2c), and max_i|X_i|→0 in probability by the same estimate. Also Σ X_i²→2c in probability: truncate the uniformly integrable variables nX_i² at a fixed constant, use the bounded-array law of large numbers, then remove the truncation by Markov and uniform integrability. Taylor expansion gives the log likelihood
    log L_n=Σ log(1+X_i) = ΣX_i−1/2 ΣX_i²+o_P(1) ⇒ N(−c,2c).
The remainder is bounded on the high probability event max|X_i|<1/2 by C max|X_i| ΣX_i². (R_n>0 by existence of Hamilton paths.)

The total variation of the product measures is E_P[(1−L_n)_+]. As a function of log L_n the integrand is bounded continuous, so its limit is E[(1−exp Z)_+] for Z~N(−c,2c), exactly 2Φ(sqrt(c/2))−1 by completing the square. No unproved uniform exponential-moment assumption is needed. For k=o(n), chi-square divergence is (1+Var R_n)^k−1=o(1). For k/n→∞, project to floor(c n) samples and take c arbitrarily large. Replace P by U at k=O(n) at total variation cost at most k TV(P,U), exponentially small; the sublinear and superlinear cases follow as above.

This is a statistical distinction between distributions of isomorphism observations, not a claim about the computational cost of computing H or a proof of Chan–Pak. It uses exactly the S20bt fiber identity together with the earlier CLT; the new contribution is the sharp one-sample constant and full product likelihood cutoff.

Three archive lenses: [S20ba central binomial random-walk return](https://github.com/eliottcassidy2000/math/blob/334e2d31a7efeb4da1de82d94e513c6d39976d51/04-computation/cross_field_s20ba.py) has a separate 1/sqrt(πn) scale, not an asserted identity; [fixed-core renewal grammar](https://github.com/eliottcassidy2000/math/blob/334e2d31a7efeb4da1de82d94e513c6d39976d51/05-knowledge/results/renewal_tournament_limit_laws_20261021/session23-root/RENEWAL_LIMIT_LAWS.md) distinguishes class count vs neutral padding; [tournament edit spectrum](https://github.com/eliottcassidy2000/math/blob/334e2d31a7efeb4da1de82d94e513c6d39976d51/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md) retains physical marked data. The [Collatz exponent-bank partial coverage law](https://github.com/eliottcassidy2000/math/commit/2e16db437141a570504bb24d711e454c2a36f143) is a complementary example of sample-size dependence, but its cover threshold concerns deterministic finite group translates, not likelihood discrimination.
