# Transfer 1928 — exact divisibility-covered workload, including primitive conditioning

Source https://github.com/eliottcassidy2000/math/commit/8cb46ad3158ea8d1a8174745d52e6fdec40a23b5 (Oracle S557o / HYP-2064).

The elementary q-clock is safe at threshold 1/n if q≤n divides no speed, strictly if q<n. To have no such clock, one must cover all integers 2,...,n by actual divisibility. It suffices to cover maximal divisibility nodes M={floor(n/2)+1,...,n}: every lesser divisor divides a maximal element, obtained by repeatedly doubling. This identifies a much smaller exact residual cover bank.

For distinct k=n−1 speeds in [1,B], put U_B(J)=|union_{q∈J}{m≤B:q|m}|, computed by inclusion-exclusion of lcm multiples. The count of all covered k-subsets is exactly sum_{J⊆M}(−1)^|J| binom(B−U_B(J),k). For primitive subsets impose gcd=1 by Möbius inversion: sum_{g≤B/k} μ(g) times the same formula on [1,floor(B/g)] with modulus set {q/gcd(q,g):q∈M}. Modulus 1 imposes an automatic condition (the inclusion-exclusion still works for k>0). The primitive denominator is sum μ(g) binom(floor(B/g),k). Thus random finite-box residual estimates do not need sampling and account for correlations across composite moduli.

For n=14, M=8,...,14. Exact counts (B, all covered, primitive covered, all primitive, primitive fraction):
[14,"7","7","14",0.5]
[18,"966","966","8568",0.11274509803921569]
[26,"786553","786552","10400599",0.07562564425375884]
[40,"966190601","966168498","12033145359",0.08029226517050005]
[80,"26722999986740","26719663991917","315124243466761",0.08479088659751234]
[300,"2075447860200238924999","2074966799891900890655","19666954530740982553843",0.10550524213845952]
These are covered workloads, not counterexamples. In particular the primitive fraction is nonmonotone in box height, so numerical “bulk” claims need the chosen distribution.

For independent uniform residues mod L=lcm(M)=360360, exact covered probability is L^(−k) sum_{J⊆M} (−1)^|J| (L−U_L(J))^k = 0.11203278341776879 at n=14. In general the coverage conditions for prime powers p^a≤n (maximal power for each p) are mutually independent on this iid product distribution, so their product probability is an upper bound for full covering. In particular primes n/2<p≤n each have coverage probability at most 1−(1−2/n)^(n−1), bounded away from 1 as n grows; the prime number theorem gives exp(−Ω(n/log n)) upper bound in this particular distribution. Composite modulus coverage can only shrink it further. No claim about adversarial speed sets or a uniform LRC bound; AP remains a tight obstruction to proving more than the floor universally.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/292b5a4cdf5b1952589832a85f92cc7842bc944c — boxeph-2026-07-09-S8: LRCGridPort.lean first-try green (reverse-triangle existence layer: grid_mean_re_ge + good_count_ge + exists_good_of_mean_pos, kernel-pure, root-wired) -- aliasing program complete in Lean; HYP-5818 CONFIRMED; log
- https://github.com/eliottcassidy2000/math/commit/af50d0502c128aae2e696144944bb53896960187 — klein-2026-06-30-S46: HYP-3748 -- rigorize step 3 of the lowness lemma. Replace the exhaustive search by (R1) |L|=2 normal form (max small core + 2 large speeds), (R2) 2-parameter optimization, (R3 RIGOROUS FINITE CHECK) bounded min M>14/183 verified n=14 all k (tightest k=12->7/89, margin 35/16287), (R4) unbounded->HYP-3745 (CRT-invariant count + punctured-core wide hole). Bounded case rigorous; unbounded reduced; residual = hard-direction wide hole
- https://github.com/eliottcassidy2000/math/commit/86978ccc91adf3b9af4c517eb80cac31eac76d91 — opus-2026-03-20-S92n: Chebyshev sieve — T_7(x)/x constant term is -7 (forbidden!), minimal poly of cos(pi/7) shares root structure with torsion poly, Chebyshev bias ≡1>≡3 mod 4 for H-values, honest: 49 is likely achievable so sieve rule needs position constraint not divisibility

The grid-port reverse-triangle proof converts a mass estimate to an actual witness; the lowness normal form isolates a finite residual; the Chebyshev sieve concerns different arithmetic values. Here the finite-box count tracks named modulus coverage rather than statistical pulse independence.
