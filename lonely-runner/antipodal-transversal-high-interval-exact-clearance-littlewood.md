# A perfect antipodal transversal can have clearance arbitrarily near one half

Source [opus S568, HYP-2093](https://github.com/eliottcassidy2000/math/commit/86ecee3a9f8905020478ad0f402c81c1e7e077c1). The proposed universal closing lemma "perfect antipodal transversal modulo 2n−1 has M=1/n exactly" is false. The residue data do not determine maximal clearance. The equivalence between LRC and absence of sub-floor zero-measure sets is valid but tautological; the observed small-box transversals do not identify every zero-measure case.

**Exact high-interval theorem.** For k>=2, integer a>=1 with 2a>k−1, let V={a,a+1,...,a+k−1} be k moving speeds and M(V)=max_t min_{v∈V}||vt||, where ||.|| is distance to the nearest integer. Then
\[
M(V)=\frac{a}{2a+k-1},
\]
with exactly two maximizing times modulo1, t=±1/(2a+k−1).

Proof. At t0=1/(2a+k−1), the phases lie at equally spaced points in [a t0,(a+k−1)t0], symmetric about1/2, so M(V)>=a/(2a+k−1)>.25. At any time with clearance >= that value, write the clearance as 1/2−ε with ε<1/4. All k phases belong to [1/2−ε,1/2+ε]. By reflection assume t∈[0,1/2]. The difference between consecutive speeds' phases is congruent to t mod1 and lies in [−2ε,2ε] with 2ε<1/2, so it is exactly t (the representative t−1 is excluded). Therefore (k−1)t≤2ε. The first phase is >=1/2−ε, so a t>=1/2−ε. Combining gives (k−1)(1/2−ε)≤2a ε and ε≥(k−1)/(2(2a+k−1)). Equality forces a t=1/2−ε and (k−1)t=2ε, hence t=t0. Its reflected time yields the other maximizer.

**Transversal consequence.** For n=k+1>=3 put Q=2n−1, a=QL+1 with integer L>=1. The consecutive speeds are primitive and have precisely the same ordered modulo-Q residues as W={1,...,n−1}, one member of every antipodal pair {i,Q−i}. Yet
\[
M(V)=\frac{QL+1}{2QL+n}\longrightarrow\frac12.
\]
This is strictly above 1/n, giving an open positive-measure safe set. For the standard W, M(W)=1/n attained at t=1/n. For its upper bound, among n circle points 0,t,...,(n−1)t there is a gap at most1/n, since all gaps sum to1; coincidences give zero. The difference between the bounding marked sites is a listed speed times t up to sign. Thus the same literal residue transversal occurs in both floor-tight and arbitrarily high-clearance settings.

The prior S567 antipodal defect polynomial and S565 identical-carousel metric counterexample distinguish similar registers geometrically. Here the integer lifts and full-time maximum are exact, so the mod-Q orientation ledger cannot universally certify tightness. The example is lonely, not a counterexample to LRC or to a lower bound for all transversals. It does rule out equality for all lifts and the converse identification of transversals with zero measure; any classification needs extra height or time information.
