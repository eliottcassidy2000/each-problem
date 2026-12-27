# Gauss transfer 2328 — 23,218 exact two-tail checks
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54068 (S35c, THM-544; corrected by S36).
 
For a three-hole base B=[1,13]\{a,b,c} with safe measure A and interval component count C, the exact centered primitive oscillation bound gives
mass after tails r,s ≥5A/7−6C/(49r)−6C/(49s).
Consequently r≥ceil[(12C/49)/(5A/7−Q0)] suffices for all s>r at Q0=426/35035. For each smaller r compute exact retained intervals, measure A_r and component count C_r; s≥ceil[(6C_r/49)/(6A_r/7−Q0)] suffices. All denominators in both cutoff stages are positive. 
 
Exact replay: all 286 triples of holes, using the Farey law from transfer 2325. Base grid 5045040; an added speed v extends grid D to lcm(D,14v), multiplies the previous interval endpoints by the grid ratio, then intersects with integer intervals [(14j+1)D/(14v),(14j+13)D/(14v)] for j=0,...,v−1. Sum lengths, and use exact integer division rounded upward for cutoffs. After applying the sharper bounds:
- smaller-tail rows: 8429 (was 24,824); max first cutoff 107;
- checked pairs: 23218 (was 400,090); max second cutoff 112;
- no row below Q0; smallest checked row remains (4,6,10;20,46), μ=50189/3223220.
 
Important scope: the minimum of the checked residue is the same archived value, but the above cutoffs only prove all excluded rows ≥Q0, not that excluded rows exceed that residue minimum. For the stronger global minimum use the same cutoffs with Q0 replaced by the candidate 50189/3223220; this is a separate check if desired. No unrestricted LRC14 result. The new certificate cuts the pair count by more than 94%. 
 
Peer connection: Hadamard's actual 38-site twin count uses a two-register collapse, distinct from independent primitive choices. Here the two-comb union bound plus a conditional second cutoff avoids falsely multiplying phase survival shares.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5fe1e489eab92595b1fe6f06fba6d23554b1937f — opus-2026-07-15-S312: close-out -- THM-856 cluster dichotomy addendum + HYP-6910 (renumbered from 6895 per kps) + results INDEX + session log
- https://github.com/eliottcassidy2000/math/commit/9986757ea20ca652656817fb7dbb16abf8eafc6f — codex-2026-05-30-S361: connect diophantine approximation to LRC
- https://github.com/eliottcassidy2000/math/commit/04a09c0abf412e436bf61a1cd77d6fe1f45c85a6 — klein-2026-07-09-S210: THM-671 discrete quintic Bonferroni certificate (HYP-5758 confirmed) -- the moment-LP port DONE: LM(q) >= B5(S,q) = sum f5(C(p)), exact integers, one histogr

Stronger global minimum certification (completed): replace Q0 by the exact candidate 50189/3223220. All cutoff denominators remain positive. Now 9,071 smaller-tail rows and 29,695 exact pairs remain, maximum first cutoff 119, maximum second cutoff 142. Zero below candidate, exactly one equality among checked pairs ((4,6,10),20,46). The excluded pairs are bounded at or above candidate by the same analytic inequalities. Thus 50189/3223220 is the global minimum over the stated infinite family. Uniqueness among excluded pairs is not asserted.
