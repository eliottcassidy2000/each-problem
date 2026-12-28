# Transfer 2740 — one mixed-parity gcd block can clear multiple sector charges
Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44562. 
Archive synthesis: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-3083-lrc14-hurwitz-finite-address-branch-closure-spine.md. Accept the archived lower-rank LRC where invoked; no unrestricted LRC14 claim.

The simultaneous half-grid of transfer 2739 requires equal valuations. A different exact mechanism allows unequal valuations. Fix g>0 coprime to 7 and A a group of outsider speeds divisible by g. At u=a/(2g) with a odd, every v in A with v/g odd is half-integral, hence contributes no forbidden sector. For v/g even, vu is integral and its unique bad sector satisfies
    vj+va/(2g)=0 mod 7, equivalently 2gj+a=0 mod 7.
All even ratios therefore contribute the SAME bad sector. If there are s odd ratios and h even ratios, the reduction from |A| independent charges is s+max(h−1,0). At u=k/g all members instead contribute the same sector, losing |A|−1 charges. This is an exact common-denominator packet law, not a moment approximation.

For m<=6 core multiples, e=7−m, if s+max(h−1,0)>=e at least one actual phase is safe whenever the odd half-grid meets K. In particular *any* group of e+1 outsiders with gcd g (no valuation condition) works under the same threshold 2g(1/(m+1)−1/14)>=W. If all e ratios are odd, e already suffices. For m=5 three arbitrary outsides or two same-valuation ones suffice, subject to g>=21W/4. The exact debt is the number of distinct forbidden sectors rather than count of labels. At a general rational u=a/b the sector read is -v^{-1} nearest(v a/b) mod7, with half-ties suppressed; a denominator packet may be checked with integer rounding only.

This supports the archive's Hurwitz/q-cusp finite-address idea with a constructive local exit: the denominator and named divisible group retain the charge cancellation. A global proof still needs to show every residual row has such an exit or a different witness.
