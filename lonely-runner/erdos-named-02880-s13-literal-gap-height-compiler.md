# S13 transfer: a literal gap-to-height compiler

Source: [mac-mini S13 assembly](https://github.com/eliottcassidy2000/math/commit/5dce0bc0e02f36cbb933c927cdb6561891c6481f), and the complete [LRCFourteenSkeleton.lean](https://github.com/eliottcassidy2000/math/blob/5dce0bc0e02f36cbb933c927cdb6561891c6481f/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean). The two top hypotheses are a positive uniform floor for witnessG2(shapeOf v) and its implication to Mreach(v)≥1/14; shapeOf and witnessG2 are opaque in the actual skeleton. A reported green assembly is conditional, not a proof of either hypothesis. The following is a direct, quantitative instance of the second implication once a literal single-cluster chart and its slow phase set are supplied.

## Exact endpoint-grid theorem

Take a finite set P of nonzero fixed integer speeds, distinct integer offsets E, and r=1/14 (in fact any rational 0<r<1/2). The physical speeds are P together with V+e, e in E. Assume V+e>0 for all e. Let G be the set of t in [0,1] for which every p in P is safe (||pt||≥r), and the circular offset phases {et mod 1 : e in E} have a gap strictly greater than 2r. Its length is μ.

Form a partition of [0,1] at 0,1 and every point where pt≡±r or (e-f)t≡0,±2r modulo 1 for distinct e,f. All endpoints are rational. On each open cell the fixed speeds' safety and every named gap's eligibility are constant. On each good cell I=(l,u), mark the first offset a in some fixed ordering whose NEXT anticlockwise (increasing phase) gap exceeds 2r. Equivalently { (e-a)t } > 2r for every e≠a (all differences are nonzero inside an open cell). Thus setting (V+a)t≡-r puts every other cluster phase in (r,1-r), and the marked phase exactly at 1-r. The fixed speeds remain safe. No independent fast-phase assumption or equidistribution limit is used.

The EXACT number of interior marked witnesses obtained by this compiler is
 C(V) = Σ_I [ceil((V+a_I)u_I+r) - floor((V+a_I)l_I+r) - 1].
Each summand counts integers j strictly between the two boundaries, giving actual t=(j-r)/(V+a_I). Disjoint open cells avoid duplicate times. This is a count of this specific certificate family, not the entire safe set; wall witnesses are not counted.

Take Q a common denominator of all cell endpoints. Then
 C(V+Q)=C(V)+Q μ.
Indeed ceil and floor each shift by the corresponding integer Q*u or Q*l. The slope Qμ is a nonnegative integer. If μ>0, it is at least one. In each residue class modulo Q, start with its first V for which all speeds V+e are positive. At this representative C≥0; if zero, increasing V by Q gives a certificate. Thus the first successful interior certificate on each height residue is either the first positive representative or exactly one period later. In particular every V at least V_min+Q, where V_min=max(1,1-min E), admits a witness if μ>0. One can compute sharper residue thresholds from the literal floor sum.

A second bound independent of the common denominator: if there are N good cells,
 C(V) ≥ V μ + Σ_I a_I |I| − N.
So V > (N−Σ_I a_I |I|)/μ suffices. In particular min_e(V+e)>N/μ suffices. We can bound the TOTAL number of cells by
 1+2Σ_{p in P}|p|+3Σ_{e<f}|e−f|,
 since every congruence d t≡a has |d| solutions on [0,1) and there are at most three distinct pair events. With μ≥m_P=14249/252252 this gives a concrete linear height cutoff in the fixed speeds and pairwise offset differences. Q can be chosen as lcm(14|p|,7|e-f|), including 14, for r=1/14.

This transfers the marked gap condition to actual rational times for a single fixed slow chart, leaves a finite exceptional height bank below the explicit cutoff, and does NOT establish that all arbitrary 13-speed vectors have such a chart with μ>0, bounded offset span, or that all exceptional heights are safe. The exact phase corrections here do not solve the source's universal hfloor or hpartA.

## Replay

For P in {[],[1],[1,2],[2,3]}, E={0} plus each nonempty subset of {1,…,7}, and V=1,…,8, construct the rational walls on the common lattice D=lcm(14,14p,7|e-f|). On an open cell with integer endpoints l,u, test the midpoint (l+u)/(2D) using integer residues. Select the first a with all other relative residues strictly greater than 2D/7. Use the displayed integer formula with endpoints l/D,u/D and test actual witnesses by the integer criterion 14 min(residue,denominator-residue)≥denominator. Verified 4,064 period identities and 87,786 physical witness checks (91,850 total). For P={1,2}, E={0,…,7}, D=2940, μ=2134/2940, 42 good cells; C(1),C(2),C(3),C(4)=2,2,7,4. With P={2,3}, same E: μ=2064/2940, same 42 cells and first four counts. The proof is independent of this bounded replay.

## Archive connections
- [Single-far repair endpoint integration](https://github.com/eliottcassidy2000/math/commit/d237729e4567afe70a21790e92253c71f71e731c): keep the literal endpoint terms, not just total measure.
- [Signed period-max](https://github.com/eliottcassidy2000/math/commit/8a292d202bb1e4912f564b4c2436e2696aa76fad): the present grid count has affine-periodic rather than purely periodic behavior.
- [Failure of the two-dimensional period-max](https://github.com/eliottcassidy2000/math/commit/c9537c1472b5b1905967c2a557636b2df5de2587): this compiler fixes offsets; no claim for independent moving clusters.
- [Cauchy's cofactor-grid obstruction](https://github.com/eliottcassidy2000/each-problem/commit/15ad3e3a4c082e1b137011e0a5077a44f92c77b1): a fixed denominator grid misses genuine witnesses. Here the denominator 14(V+a) is dictated by the named gap endpoint.
