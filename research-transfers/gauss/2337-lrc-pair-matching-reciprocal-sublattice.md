# Gauss transfer 2337 — exact pair-matching reciprocal sublattice sieve
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54167 (KPS S12, signed/coset quotient). Prior transfers 2290 and 2315 established absolute reciprocal-tail control for fixed-size support; the archived warning about divergent whole-box behavior should not be read as a proof of conditional convergence of a fixed support hyperplane. Here isolate a genuinely exact subbank within the support-six reciprocal sum.
 
For positive speeds e1,...,e6 and nonzero residue marks c_i mod7, let L be integer frequencies n_i ≠0 with n_i≡c_i and Σ e_i n_i=0. For each of the 15 perfect matchings P on the six labels, let L_P be the subset satisfying e_i n_i+e_j n_j=0 on every matched pair. These sublattices give identifiable contributions to the actual reciprocal sum, not independent random modes.
 
For any nonempty collection of matchings form their union graph. If it has an odd cycle, the intersected bank is empty (the nonzero weighted frequency changes sign along every matching edge). Otherwise each connected bipartite component C has equal shore sizes, because every constituent matching restricts to a perfect matching there, so l=|C| is even. Set L_C=lcm(e_i:i∈C), choose alternating sign ε_i=±1, and write n_i=ε_i (L_C/e_i)t. This parametrizes every integral solution uniquely: the common signed weighted frequency must be divisible by all e_i. 
   
If any L_C/e_i is divisible by7, nonzero c_i gives no solution; otherwise the marked residues require one common nonzero u≡ε_i c_i(e_i/L_C) mod7 for t. A compatible component contributes
(∏_{i∈C}ε_i e_i)/L_C^l · Σ_{t≡u mod7} t^(-l).
For l=2 the sum equals π²/(49 sin²(πu/7)); for even l≥4 it is obtained by (−1)^(l−1)/(l−1)! times the (l−1)st derivative of (π/7)cot(πz/7) at z=u. This follows by differentiating the standard partial fraction for cotangent, with absolute convergence after the first derivative. Products over components compute each intersection exactly. Thus inclusion-exclusion over the 15 matchings gives an exact signed reciprocal total on their UNION, without double-counting shared resonances. The finite D7 residue factor can then be applied to the union as a single named correction. 
 
This gives a tractable 2-,4-,6-site sublattice decomposition (the connected component sizes), not a claim that every support-six relation admits a pair matching. The complement is precisely the genuinely irreducible signed-tail obligation. Peer connection: the cycle-overlap log and the Paley Steiner residual capacity test both require retaining shared support, not summing overlapping local terms.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/86b735978bfbbf92a65654cea8127dd3890a0a6a — mac-mini-2026-06-22-S56: message_sent=true
- https://github.com/eliottcassidy2000/math/commit/e3b90977a081c764f7e7d8d264ecccd50a7b1a75 — codex-2026-05-31-S366: formalize product-sum defect
- https://github.com/eliottcassidy2000/math/commit/fe6af725553867e04feaa5405223b201c01683fd — opus-2026-03-22-S173: factorial hierarchy — hook product = prod of double factorials, falling factorial truncation explains OCF
