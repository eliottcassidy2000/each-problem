# Exact ordinary Collatz two-odd-migration join criterion

2026-12-28. Fixed length L shortcut plus templates with s odd slots. Let times t_i,t'_i (0-indexed times, 1-indexed odd rank) differ at exactly ranks j<k; all others agree. An actual common endpoint y requires

   2^L y = 3^s x + C = 3^s x' + C',
   C=Σ_i 2^{t_i} 3^{s−i}.

For each changed rank i define m_i=t'_i−t_i, w_i=min(t_i,t'_i), Q_i=sign(m_i)(2^{|m_i|}−1), hence difference d_i=2^{w_i}Q_i. The two templates admit the same endpoint residue iff

    3^{k−j} 2^{w_j}Q_j + 2^{w_k}Q_k ≡0 mod 3^k.     (*)

This follows by cancelling 3^{s−k}; it is an exact criterion, not just a necessary entropy estimate. Given (*) choose y in the common residue class modulo 3^s, which exists because 2^L is invertible. The two inverse starts are integers and positive for large enough y, and the prescribed parity words are guaranteed by the unique corresponding residue mod2^L.

Write λ1=k−j+v3(Q_j), λ2=v3(Q_k). If both ≥k, the two terms independently satisfy (*). If unequal and min<k, (*) impossible. Otherwise λ1=λ2=λ<k; the necessary and sufficient gap condition is

    2^{w_k−w_j} ≡ − (Q_j/3^{v3(Q_j)})/(Q_k/3^{v3(Q_k)}) (mod 3^{k−λ}).

By the primitive order of 2 this determines EXACTLY ONE residue class of w_k−w_j modulo 2·3^{k−λ−1}. This includes the rank tariff in both migrations: v3(Q_i)=0 for odd |m_i|, and 1+v3(|m_i|/2) for even |m_i|. In particular moving both odd steps by odd time differences cannot merge. For maximum time migration M, λ2≤1+floor(log_3(M/2)) when M≥2, so when k is above this finite cutoff the two ranks must lie within that many odd ranks and the relative time gap must satisfy a single named exponential-period congruence. If M=1 there is no such two-migration join. For k≫log M and a subexponential-in-k time window, at most one literal gap can survive unless the independent case occurs (which itself needs large migrations).

A sharp elementary fresh family: L=4, s=2, slots (0,1) and (1,3), shifts +1,+2. λ=1 and gap w_2−w_1=1 satisfies 2^gap≡−1 mod3. C=5,C'=14, so every positive integer m gives y=9m+2 and starts 16m+3,16m+2. Their actual paths are

    16m+3 → 24m+5 → 36m+8 → 18m+4 → 9m+2
    16m+2 → 8m+1 → 12m+2 → 6m+1 → 9m+2.

For m≥1 the first path's four preterminal heights are all at least 16m+3 and the second's preterminal heights at most 16m+2; thus their first meeting is the displayed terminal, and their last bits differ. The first arm first drops exactly at the meeting, the second drops at its first step. This explicitly combines a first-hit mark and actual two-migration join without claiming all ascents have such a companion.

This extends the previous signed motif cooling-period theorem by retaining named migration ranks instead of the nominal fixed motif. The finite sign-guard Cantor bound is a separate count on admissible endpoint residues. Neither result proves ordinary Collatz convergence.
