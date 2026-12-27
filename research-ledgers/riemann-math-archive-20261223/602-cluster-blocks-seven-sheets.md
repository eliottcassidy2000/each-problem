# Transfer 602 — simultaneous clustered killers and completion of all seven packed sheets

Source: [KPS S128c52, THM-1007](https://github.com/eliottcassidy2000/math/commit/6fa429e4334938a9876d565ef2f7da0546e640df) uses the balance lemma to close a >13× single killer at target 1/14, conditional on the archived lower-count estimate of the core, and iterates a lacunary chain. The stated residual is clustered multi-killers. Here are two direct cluster criteria (no need for an internal lacunary chain), plus the completed seven-sheet packed inverse bank.

## 1. Small fast block, exact local measure discrepancy

Let C be a set of slow speeds bounded by H with a time t0 at which all have distance ≥μ from integers. For a block of r fast positive integer speeds v_i, and target ρ<μ, the core is ρ-safe throughout the interval I of length L=2(μ−ρ)/H centered at t0 (each distance is H-Lipschitz). Write b=2ρ. On an interval of length L, a single far speed v has bad measure at most bL+b(1−b)/v. Indeed integrate the periodic indicator 1_{||x||<ρ} minus its mean b; the primitive over one period has oscillation b(1−b), as its derivative is 1−b on total bad length b and −b elsewhere. Scaling by v gives the formula independent of phase and interval position.

Consequently a positive-length more-than-ρ witness exists whenever
(1−2rρ)·2(μ−ρ)/H > 2ρ(1−2ρ) Σ_i 1/v_i.
The same argument applies with arbitrary fixed additive phases on each fast speed. Strict inequality ensures positive remaining length; removing the finitely many phase boundaries yields a strictly good witness.

At ρ=1/14, if the core of size 13−r satisfies μ≥1/(14−r), then taking v_min>6(14−r)H/(7−r) suffices for r=1,..,6. Explicit thresholds v_min/H are 13,72/5,33/2,20,27,48. The first matches the original single-killer threshold; the others do not require any relation among the fast speeds. This is conditional only on the actual core clearance assumption in the statement, and solves an entire uniform-spread block class under that assumption. It does not rely on any general claim about which lower-runner cases have been verified.

## 2. Saturated seven-killer block: break the regular heptagon

Now let |C|=6 with μ≥1/7. The fast block consists of seven distinct speeds v+d_i where 0=d1<...<d7=D. We show that **v>max(168H,84D)** gives M>1/14. This is a genuine clustered condition: v far from the core and the cluster width small relative to v. No covering or primitivity assumption is needed.

Use the central interval J of length 1/(14H) around t0. For t∈J the core has plenty of clearance (>1/14). The seven phases d_i t form seven (possibly coincident) circular sites. Denote their largest circular gap by G(t). For any configuration with G≤1/7+ε, the sum of k consecutive gaps differs from k/7 in absolute value by at most 6ε, for 1≤k≤6: upper bound kε, lower bound −(7−k)ε using the complementary gap sum. In particular distance of D t to (1/7)Z is ≤6ε (if the end sites coincide it is zero). On the interval J, Dt spans an interval of length D/(14H). Its maximum distance from (1/7)Z is at least min(D/(28H),1/14); a shorter interval cannot fit closer to a single lattice point and a full lattice step contains a midpoint. Thus there is t*∈J with G(t*)≥1/7+ε0, ε0=min(D/(168H),1/84).

Freeze these seven offset phases at t*. Choose target common phase η so that all η+d_i t* have distance ≥G(t*)/2 (put the origin at the midpoint of the largest gap after translation). Choose t' nearest t* satisfying vt'=η mod1, so |t'−t*|≤1/(2v). All actual fast phases then differ from the ideal ones by at most D/(2v). Since v>D/ε0=max(168H,84D), their distances exceed 1/14. The core remains strict: |t'−t0|≤1/(28H)+1/(2v)<1/(14H), hence clearance>1/7−1/14. The same proof allows fixed phase offsets on the fast names, using the extreme-site phase difference Dt+constant. This breaks the exact seven-way union-bound saturation without assuming arbitrary independent phases.

The r≥8 cluster still has a geometric difficulty: its largest-gap floor 1/r is already smaller than 1/7. No unrestricted claim.

## 3. Full seven-sheet inverse result, every q

The [direct displacement and zero-contrast register](https://github.com/eliottcassidy2000/each-problem/commit/5bdc51ad02e54477489114366344d12f2df2) handles H<7q for q>132+1170·7=8322, because all five complementary pair bases coincide. Its original hypotheses are essential: V primitive covering with 13 distinct speeds; a reduced maximizing a/q gives M=v/q, q=13v+1; twelve actual residues in [v,12v+1] have consecutive gaps ≥v. It does not derive these hypotheses for arbitrary low boards.

The remaining q=13v+1 with v=1..640 (last q=8321) have now all been exhausted with the published [multi-domain solver](https://github.com/eliottcassidy2000/each-problem/commit/670cc986fa4423d6c3b1bc0b0f7ac7caca228eb8). Two disjoint runs: v1..460 complete prefix of first interrupted run, v461..640 complete second run. The out-of-prefix q=6007 partial line was removed from the first ledger and is included once in the second. [Exact raw replay ledger](https://github.com/eliottcassidy2000/each-problem/commit/7868feb921a77cd911fd61397c64b0a25c5accdd).

Combined counts: 3,334,039 residue shapes; 54,583,972 search nodes; 249,642 primitive surviving words; 249,345 literal AP bodies; 297 exact non-body fallbacks, all strictly safe; zero non-body ties or low configurations. The 45 canonical outputs are exactly q=182m+1, w=q−1, m=1..45. Therefore **H<7q at every denominator** is now closed in the packed inverse locus, canonical V=[1..12]∪{q−1}; the q>8322 analytic result covers all further q. Eight-sheet finite remainder is running, not claimed. This is an exact finite certification combined with an all-height argument, not a claim of unrestricted covering or of LRC.

## Connections

- [mac-mini S54 exact W_q windows](https://github.com/eliottcassidy2000/math/commit/49f5c9c47f7c5538167d443f3c98e9d593c9fe03): local discrepancy in §1 is an endpoint tariff, not an assumption that AP minimizes windows.
- [oracle S515b n=18 findings](https://github.com/eliottcassidy2000/math/commit/0d7d18ae9b407bd45b35927bc504206ad4e28083): the higher-cardinality branch raises the distinct obstruction G≥1/r, so seven is a genuine boundary rather than an extrapolated constant.
- [opus S14 heptagon tournament](https://github.com/eliottcassidy2000/math/commit/a093f00bd874e5edc17f691cb589d571096d88a2): exact regular seven-site symmetry is the only saturated circular gap pattern. The moving extreme pair in §2 is a named symmetry-breaking witness.
- [Hadamard's translated equality classification](https://github.com/eliottcassidy2000/each-problem/commit/9422e8d74023ca88aa0c195802a04c0f3674988f) strengthens transfer 601: only 123 with a common time translation attains the simplex maximum; this independent cluster proof similarly uses a literal moving gap rather than a generic phase assumption.

Next: use the physical six-sheet occupancy bank and the sharpened shifted simplex on near-regular seven-cluster configurations where v is comparable to D, and finish the finite eight-sheet remainder without rechecking the already proved seven-sheet body.
