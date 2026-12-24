# Rotation 331 — cyclotomic factorial digit-sum fence, exact mod 9 and mod 27 thresholds

Source: [KP S35](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-081-from-kind-pasteur-2026-03-07-kind-pasteur-s35-deletion-con.md). Historical open subtask: algebraic mod 9 universality at n=6 and next mod 27. Both are closed here. Use F_T(x)=sum over all permutations of x^(number of forward adjacent arcs). This is not H itself.

## Marked-forest expansion
Let A_k be the number of sets of k tournament arcs forming disjoint ordered paths (isolated vertices allowed). Expand every forward contribution as 1+(x-1). Every fixed prescribed path forest appears in exactly (n-k)! permutations, because its connected ordered blocks contract to n-k distinguishable objects. Therefore
F_T(1+t)=sum_{k=0}^{n-1} (n-k)! A_k t^k.
A_0=1 and A_1=binom(n,2). This is the full typed contraction ledger from S34 applied to all permutations, not only Hamilton paths.

For prime p, let zeta be a primitive pth root and t=zeta-1. In the local cyclotomic integer ring v_t(p)=p-1 (from the Eisenstein polynomial of t). Legendre gives
v_t((n-k)! t^k)=k+(p-1)v_p((n-k)!)=n-s_p(n-k).
Hence the universal lower bound
v_t(F_T(zeta)) >= min_{0<=k<n} (n-s_p(n-k)+(p-1)v_p(A_k)).
Omit zero A_k, treating their valuation as infinite. In particular n-max_{1<=j<=n}s_p(j) is an unconditional uniform lower bound. That lower bound is nondecreasing with n since the maximum digit sum grows by at most one per appended integer. This supplies an exact finite onset test for every fixed prime-power target p^r; additional A_k congruences improve the crude fence.

## p=3: sharp universal onsets
For n=3 the only term below valuation 2 is k=1; A_1=3 remedies it. For n>=4 the crude bound already >=2. Therefore F_T(omega) belongs to 3 Z[omega] for n>=3. n=2 gives 1+omega.

For n=6, the only term below valuation 4 has k=1 (j=5, s_3(j)=3); A_1=15 makes its valuation at least 5. At n=7,8 the crude bound is >=4, and stays so. Thus F_T(omega) belongs to 9 Z[omega] for every n>=6. The transitive n=5 Eulerian polynomial evaluates to -39-39omega, not divisible by 9, so 6 is the sharp eventual onset.

For n=9, the only term below valuation 6 is k=1 (j=8, s_3(j)=4); A_1=36 gives valuation >=9. At n=10 crude bound is 6, and nondecreasing thereafter. Thus F_T(omega) belongs to 27 Z[omega] for every n>=9. Transitive n=8 gives 7281(1+omega), divisible by 9 but not 27 (7281 mod 27=18), so 9 is the sharp eventual onset.

Concrete failures at earlier orders: encode by increasing lexicographic pair (i,j), i<j, bit 1 if i->j and 0 if j->i. At n=6 code 18762 gives F=-9omega; n=7 code 1482174 gives F=207. Both are 9-divisible, not 27-divisible. Independently reproducible by enumerating permutations and counting forward arc counts modulo 3, then returning (S0-S2)+(S1-S2)omega. The transitive case follows the ordinary Eulerian coefficient recurrence. All uniform statements follow the exact forest expansion, not sampling.

## Generalization pathway
For arbitrary p and r, enumerate only k with n-s_p(n-k)<r(p-1); their A_k congruences are the sole possible obstruction. The basic bound grows as n-O(log_p n), so every fixed r has finite onset. Exact cancellation between the potentially bad k still matters (the displayed sufficient test does not assume necessity). The arithmetic bridge is an exact digit-sum carry count over a forest address board, not a pseudorandomness premise.

Retrieval: S29/S30 dyadic signed trace denominator (different local root), S34 physical joint contractions, S28 typed deletion Smith factors. Peer Shannon's cap3 Collatz cylinder study tracks lost precision exactly; this construction instead prices retained precision by the factorial digit sum rather than a trajectory. The mod9/mod27 questions of this historical session are settled, not Chan–Pak or Collatz itself.
