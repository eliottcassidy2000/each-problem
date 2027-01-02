# Antipodal winding wall: exact integer-lift cube and least height

## Source and scope

Read codex June 22 S118 in [SESSION-LOG](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48713-L48755), both [digraph guardrail](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc-digraph-h7-realizability-guardrail-codex-s118.md) and [state lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-forbidden-h7-state-lift-codex-s118.md), and its source census. The missing theorem is a realizable *connected conflict component* with partition function 7, not merely seven unresolved arcs. Here is an exact local physical lift, with a counterweight to that proposal: every independent diameter orientation is already compatible with a safe time, up to which side of the wall is observed.

## Theorem (all m>=2)

Use n=2m residue-labelled sites i=0,...,n-1 on the circle, with integer speeds v_0=0, v_i>0, v_i=i mod n. At t0=1/n all phases are i/n; the minimum distance of the n-1 nonzero speeds is exactly 1/n. Adopt the winding arc i->j iff 0<{(v_j-v_i)t}<1/2 (the converse of the archive's sign convention; Hamilton counts unchanged). Non-diameter arcs are fixed on a sufficiently small punctured neighbourhood. At t0+epsilon, the diameter i->i+m, 0<=i<m, points forward iff v_{i+m}<v_i. Write w_i=1 for that event. Necessarily w_0=0.

Conversely *every* word w with w_0=0 occurs, and its least possible maximum physical speed within this residue-labelled positive bank is exactly

 M(w)=max(n-1, n+max{i: w_i=1}),

where the empty maximum is omitted. A realizing row is v_i=i+n w_i for 0<=i<m, and v_i=i for m<=i<n. It is primitive because the second shore consists of consecutive positive integers. Its maximum is <=3m-1 (20 for m=7). The antipodal inequalities are strict since the differences are congruent to m modulo n. Each reversed mark requires v_i>v_{i+m}>=i+m, hence v_i>=i+n, proving the lower bound. All other arc signs remain fixed provided 0<epsilon<1/(2n M): their distance from the tie boundaries is >=1/n and perturbations are at most M epsilon. The diameter cut is then determined by the sign of the speed difference. On the left side all diameter choices complement. Thus all 2^m words occur on an appropriate side, and all 2^(m-1) physically independent right-hand choices occur with a fixed zero observer. For the unlifted AP row only the all-zero word and its complement occur.

No claim that the safe time is a global maximum for an arbitrary lifted row; it is already enough to rule out any inference from these local tie completions alone to a counterexample to the lonely runner bound.

## Exact structural read

Every completion has the directed circular spine, so is strong and has at least n Hamilton paths (one for each starting vertex), and every vertex has outdegree m-1 or m with exactly m of each. Their directed triangle count is

 binom(2m,3)-m[binom(m,2)+binom(m-1,2)] = m(m^2-1)/3.

At m=7 this is 112, not 3. All literal winding completions therefore have H>7, independent of the physical lift. This doesn't forbid a separate quotient: it specifies why a quotient must do real work.

The antiperiodic sign word w_{i+m}=1-w_i gives an odd transition subset on the m circular joints (including the twisted last joint). Its product sign is -1; every odd subset has precisely two lifts. In particular the number with k transitions on the half-circle is exactly 2 binom(m,k) for odd k. The twist and its relation to signed tournament doubles were already identified in [Hadamard's necklace census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hadamard_signed_tournament_doubles_twisted_necklace_census_20261212.md). The new contribution is the sharp *integer speed height* and the explicit physical realization on the safe wall, not the existing necklace classification or Hamilton totals.

An independent subset DP over all 128 labelled diameter choices at m=7 reproduces nine totals:

 H: 24104937, 24369345, 24542997, 24603877, 24698969, 24753381, 24781785, 24815125, 24855901.
 multiplicities: 14,14,28,14,14,14,14,14,2.

All nine occur among just the 64 right-side primitive lifts (half each multiplicity). The AP orientation is the minimum of this finite list; the alternating word is its maximum, a difference of 750964. The transition-count ranges are 1: 24104937; 3: 24369345..24781785; 5: 24698969..24815125; 7: 24855901. Thus even the transition count does not totally order H: the ranges at 3 and 5 overlap. Every total has the same score multiset and triangle count. Direct exact residue checks on all 64 lifts, at t=1/14+1/(56M), give 5824 unordered comparisons, no failures.

Replay pseudocode (Python integers):
```python
from collections import Counter
def hp(m,w):
    n=2*m
    out=[sum(1<<((i+d)%n) for d in range(1,m)) for i in range(n)]
    for i in range(m):
        a,b=(i,i+m) if (w>>i)&1 else (i+m,i)
        out[a]|=1<<b
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for S in range(1,1<<n):
        for i in range(n):
            if dp[S][i]:
                for j in range(n):
                    if out[i]>>j&1 and not S>>j&1:
                        dp[S|1<<j][j]+=dp[S][i]
    return sum(dp[-1])
assert Counter(hp(7,w) for w in range(128)) == dict(zip(
    [24104937,24369345,24542997,24603877,24698969,24753381,24781785,24815125,24855901],
    [14,14,28,14,14,14,14,14,2]))
```

The proof of the height is exact for arbitrary m and fixed residue labels, not a claim about optimal heights after arbitrary renumbering or about an unrestricted LRC counterexample. It distinguishes the genuine one-dimensional time parameter for a fixed row from the independent cube obtained by changing integer lifts on the same wall. The archive's H7 state-lift question remains open.
