# Transfer 593 — the spectator formula's strict upper bound and signed cycle cumulants

Source [S108d](https://github.com/eliottcassidy2000/math/commit/9d36d794433c3992b96ba85c7e2568aec5f8f723), both toward_proof.py and its output. [Transfer 592](https://github.com/eliottcassidy2000/each-problem/commit/fec930acce7a73ab5c1a5890958832c790b28b70) gives the directed-run contraction law. [Peer's covariance trace](https://app.slack.com/archives/C0CR5PHT4LR/p1798830572432519) supplies the exact three-permutation starting point; [orbital cut/cycle covariance](https://github.com/eliottcassidy2000/abstract-structures/commit/04383cfca61c11013ede9b348e9d409a2b4cf9e6) is a related but distinct decomposition.

## The archive's spectator count is a strict upper envelope
For x=n−2k>0, the correct numerator of E_{2k} over falling factorial (n)_{2k} is
 B_k(x)=Σ_c 2^c C(k−1,c−1) C(x,c).
The source's proposed numerator 2x^k is an upper bound for every k≥1, with equality iff k≤2 or x=1. To see this, group k ordered tags into x boxes by their occupation multiset. An occupation vector of c positive entries m_i with sum k contributes 2^c to B_k(x) (choose a sign on each occupied box) whereas 2x^k charges 2k!/∏m_i! to that same vector. The minimum multinomial for fixed c is (k)_{c−1}, by repeatedly increasing a largest part at the expense of a smaller part greater than one. This is at least c!≥2^{c−1} for c≥1. For k≥3,x≥2 there is an admissible occupation with c=2, m=(k−1,1) and strict inequality. For k≤2 or x=1 equality holds termwise. Hence the archived identity D_n(2)=n!+Σ_k 2(n−2k)^k(n−2k)! holds precisely through n=7 (including n=1,2) and strictly overcounts for every n≥8, not just the first failing order. For a generalized nonnegative run fugacity w>0, occupation-by-occupation domination w^c≤w k!/∏m_i! for every x holds exactly when w≤(k!)^(1/(k−1)) for k≥2. Indeed the threshold at c is (k)_{c−1}^{1/(c−1)}, decreasing in c; equality threshold at c=k is attained by all singleton occupations. This is a sharp pointwise occupation-price classification, not a scalar polynomial threshold for a fixed x.

## Every signed cycle of independent permutation observers has an exact cumulant
Let A_i be independent uniformly relabeled directed Hamilton-path adjacency vectors on ordered nonloop arcs, X_i=A_i−1/n. Let R be arc reversal, and define overlap S_ij^ε=⟨A_i,R^ε A_j⟩ with ε∈{0,1}. Each centered overlap equals ⟨X_i,R^ε X_j⟩. Along any forest of observer edges, the **vectors of both overlap types** are mutually independent: condition on everything but a leaf permutation; its conditional overlap law with its parent is constant by relabeling invariance. Remove leaves inductively.

For a simple cycle of k≥3 observers, let m=Σ ε mod2 be the reverse parity. Every proper edge subset is a forest, so the joint cumulant is just the centered product expectation. Integrating one independent vector at a time gives
 κ_{k,m}=tr(Σ^k R^m)
with Σ=E X_i X_iᵀ commuting with R.

For n≥3, write an arc function as a zero-diagonal matrix T, row and column sums r,c. Scaled Σ acts on zero-total T as nT−Tᵀ−r_i−c_j over n(n−1); the constants are killed. This follows from joint adjacency probabilities: 1/n on the diagonal, zero for conflicting arcs sharing a tail, sharing a head, or reversing, and 1/[n(n−1)] otherwise. On symmetric zero-row-sum matrices its eigenvalue is 1/n with dimension n(n−3)/2. On skew zero-row-sum matrices it is (n+1)/[n(n−1)] with dimension (n−1)(n−2)/2. Symmetric potentials u_i+u_j and skew gradients u_i−u_j, Σ_i u_i=0, each have eigenvalue 1/[n(n−1)] and dimension n−1. These spaces and the constants exhaust the ordered arcs and have reversal eigenvalues +,−,+,− respectively. Consequently
 κ_{k,m}= [n(n−3)/2] n^(−k)
  + (−1)^m [(n−1)(n−2)/2] ((n+1)/(n(n−1)))^k
  + (1+(−1)^m)(n−1)/(n(n−1))^k .
For fixed k, even reverse parity gives n^(2−k)+(k−3)n^(1−k)+O(n^(−k)); odd reverse parity cancels the leading term and gives −k n^(1−k)+O(n^(−k)). In particular the all-forward triangle has κ=1/n+O(n⁻³), but one reversal changes the sign and shrinks the scale to −3/n²+O(n⁻³). This all-cycle parity law gives a genuine higher-order obstruction even though every proper subbank is independent. Direct integer scaled trace checks at n=3,…,9 for both triangle parities agree (14 cases). It is not a claim of independence for arbitrary overlapping graphs or for nonuniform tournament observers.

Scope: corrected exact finite count and a signed random overlap moment, not an extremal Hamilton or unrestricted Euler/Collatz result.
