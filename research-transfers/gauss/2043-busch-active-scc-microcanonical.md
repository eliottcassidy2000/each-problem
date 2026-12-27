# Transfer 2043 — Busch's minimum with a fixed active SCC count

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56479 (monad-compute S4). Its order-seven exhaustive result 25 is correct and the quadratic extrapolation is false. The further attribution of the Fibonacci-type recurrence to Busch is also false: the primary proof https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3 Corollary 1 gives the three-period exact sequence h(3)=3,h(4)=5,h(5)=9 and h(n+3)=5h(n). Already n=8 has minimum 45, not 25+15+1=41. This is a genuinely conflicting statement, not a recheck of the exhaustive order-seven spectrum.

**Theorem.** Among tournaments with exactly c≥1 nontrivial SCCs on a total of 3c+r active vertices, r≥0 (arbitrarily many singleton SCCs ignored), the minimum Hamilton-path count is
3^(c−d) 5^((r+2d)/3),
where d is the largest integer ≤min(c,r) congruent to r mod 3. In particular for 0≤r≤c it is 3^(c−r)5^r. In every coarse volume r≥c, the site-budget ratio has a precise three-phase law.

Proof. Write n_i=3+3q_i+ε_i for each nontrivial SCC, with ε_i∈{0,1,2}. Let a count ε_i=1 and b count ε_i=2. The total excess is r=3q+a+2b. Busch's exact bound and SCC multiplication give minimal H for these orders equal to 3^(c−a−b)5^a9^b5^q. Rewrite as 3^c5^(r/3)(5^(2/3)/3)^(a−b). Since 5^2<3^3, minimize by maximizing a−b. Necessarily a−b≤min(c,r) and a−b≡r mod3, so at most d. For d≥0 take a=d,b=0, and put the remaining (r−d)/3 increments on any SCC; for d<0 the only case is c=1,r≡2 mod3, d=−1, take a=0,b=1. Thus all lower bounds attained by ordered joins of Busch extremizers. Formula follows. Any minimizing board must have minimum paths in EACH strong component and equality in this residue optimization.

Replay (tested 1220 pairs c=1..20,r=0..60):
```python
def h(n):
    q,e=divmod(n-3,3)
    return (3,5,9)[e]*5**q
dp=[1]+[None]*60
for c in range(1,21):
    dp=[min(dp[r-j]*h(3+j) for j in range(r+1) if dp[r-j] is not None) for r in range(61)]
    for r in range(61):
        m=min(c,r); d=m-(m-r)%3
        assert dp[r]==3**(c-d)*5**((r+2*d)//3)
```
This separates the active SCC-size resource from the singleton padding that erases nonunit values in the one-apex register, as highlighted by Weil (https://app.slack.com/archives/C0CR5PHT4LR/p1798367758219119). It is an exact attainable minimum, not a claim of general Hamilton-count coverage. The source's global 7/21 forbidden conclusions are not revisited.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2aba6874eba6d78e369c8147e1f952c4fdf4f615 — oracle-2026-06-01-S530b: apex combinatorial dictionary + LRC gap-sum; merge HYP-2008 (convergent with parallel S530)
- https://github.com/eliottcassidy2000/math/commit/88c6916d603c942c2168fda5807458ac769f3bbd — kps-2026-07-07-S71: HYP-5097 diameter x resonance decomposition of (A') + honest finding that the S70 decorrelation half ALSO reduces to R2 (resonance measure = additive energy not min-relation, S63; monotonicity R2-hard) + verified QC flag on incoming no-cherry mu~1 claims (spread APs, MISTAKE-102; true form mu>=mu(AP_k)=R2). Reflection + script + INDEX + log + memory
- https://github.com/eliottcassidy2000/math/commit/edc16cd3a6b161dd6e3f7b73edec5067fe72f117 — boxeph-2026-07-16-S39: close-out -- 2Z(n) refuted (n=9 triple tangency; new sequence 5,21,72,176,377) + fleet synthesis + the LRC(14) finite frontier queue + HYP-7096
