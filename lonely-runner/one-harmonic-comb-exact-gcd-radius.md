# Exact optimal one-harmonic comb radius: the gcd formula, no DP

Credit [Euler's arbitrary-radius composition DP](https://app.slack.com/archives/C0CR5PHT4LR/p1798865142794959) and the preceding [divisor classification](https://github.com/eliottcassidy2000/each-problem/commit/3938a097b353c3ca5e9628f70ba27de9121e2014). For s>=1 freely translated slow arcs of radius beta and one m-fold harmonic comb with teeth of radius beta/m, put g=gcd(s,m).

**The exact minimal closed covering radius is**
    beta*(s,m) = m/[2(ms+g)].
Strict full-phase coverage is possible exactly when beta>beta*. Moreover every optimal configuration consists of exactly g gap-clusters, each covering m/g consecutive fast gaps with s/g slow arcs and no overlap budget to spare.

Proof. Since beta* as displayed is strictly less than 1/(2s), the slow union does not cover the whole circle at this candidate or any smaller radius. Cut at a point of fast coverage not in the slow union. As in the component lemma, let each slow component covering q consecutive fast gaps use ell slow arcs. Closed coverage implies
    2 beta(m ell+1) >= q.
For all these components sum q=m, sum ell<=s. Assume beta<=m/[2(ms+g)]. Then
    (ms+g)q <= m(m ell+1).
Put a=s q-m ell, an integer. This becomes
    m a+g q <= m.
Since q>0, a>=1 is impossible. Thus each a<=0; but sum a=s*m-m*sum ell>=0. Hence all a=0 and no slow arcs unused. Now q is a positive multiple of m/g, and the displayed inequality forces q<=m/g. Equality yields q=m/g, ell=s/g at each cluster, and exactly g clusters. In particular the original component inequality must be equality, so beta cannot be smaller, and the optimal layout has no spare slow length inside any cluster.

Conversely group the m fast gaps in g consecutive clusters of q=m/g gaps each. Assign ell=s/g slow arcs to each. At beta* their concatenated length 2beta*ell equals exactly the cluster span (q-2beta*)/m; place them end-to-end between the neighboring fast-tooth boundaries. This covers the entire circle. Increasing beta gives strict overlaps and covers the interiors of all gaps, yielding positive phase margin (or simply enlarge the existing arcs with fixed centers). At equality total lengths are saturated, so strict coverage is impossible (same integer argument using strict inequality).

Corollaries:
- At beta=1/(2s+1), closed coverage iff m<=2g, i.e. m/g=1 or2, equivalently m|2s; strict iff m<2g, equivalently m|s. Thus the previous divisor result is an immediate slice of the exact radius formula.
- Euler's s=6 table is exactly m/[2(6m+gcd(6,m))]; the nonmonotone staircase is wholly the gcd register, not a min-max search artifact.
- The normalized deficit from the slow-only radius obeys the exact identity 1/(2s)-beta*=g/[2s(ms+g)]. Along coprime m it is asymptotic to 1/(2s^2 m); along multiples of s it is asymptotic to 1/(2sm). The gcd multiplier quantifies the resonance gain.
- A necessary and sufficient inequality for a prescribed smaller radius beta is g/m >= (1/(2beta))-s. This converts harmonic admissibility directly into a reduced denominator.

The one-comb problem is completely solved in this freely translated model, but arbitrary multiple combs and the all-time physical Lonely Runner problem are separate.
