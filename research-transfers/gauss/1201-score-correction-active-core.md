# Transfer 1201 — A finite active-core kernel for the score-to-Hamilton correction

Source https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8 (Opus S157). The exact formula B=1+Σ_{k=0}^{n−1}k²−Σs_v²=1+2c3 is valid for the score base at every order; H=B only in very small active-core cases. Set d=(H−1−2c3)/2, a nonnegative integer by the odd-cycle packing expansion.

Let C_i be nonsingleton strong components of sizes m_i≥3, i=1,...,k. For any odd length ℓ≥5 every vertex of a strong component of size ≥ℓ lies on an ℓ-cycle (Moon's vertex-pancyclic theorem, cited by Alspach, [Cycles of each length in regular tournaments](https://doi.org/10.4153/CMB-1967-028-6)). Hence c_l(C_i)≥ceil(m_i/ℓ). Also each nontrivial component contains a directed triangle and the triangles from two components are disjoint. Because coefficient 2 belongs to each odd cycle and coefficient4 to each disjoint two-cycle pack, the exact budget implies
d ≥ k(k−1) + Σ_i Σ_{5≤ℓ≤m_i,ℓ odd} ceil(m_i/ℓ).
Thus for fixed d all nonsingleton components come from a finite stock, independent of total n, with total active size S=O(d/log(2+d)+1). Proof of the asymptotic bound: k=O(√d+1); components of size ≤d^(1/4) use O(d^(3/4)) active names. For any larger component m, the odd reciprocal sum through m is (1/2)log m−O(1), at least a constant times log d for sufficiently large d. Their total size is O(d/log d). Enlarge the constant to cover small d. No sharpness claim for the active-size bound.

## First exact strata
- d=0: no odd cycle beyond triangles and no two disjoint triangles. Precisely a transitive tournament, or one C3 or one strong 4-site core with singleton padding. This follows from the bound (m≤4,k≤1) and the actual expansions.
- d=1: k≤1,m≤5; precisely one strong 5-site core with a single Hamilton cycle (H=9 or 11 in the exact census), singleton padding.
- d=2: k≤2 and m≤6 (m=7 already contributes ≥2 five-cycles and ≥1 seven-cycle). If k=2 both m≤4, and the exact product formula gives a penalty 2c3(C1)c3(C2), so both must be C3. If k=1,m=5 require exactly two Hamilton cycles; the 5-site census gives H=13 or 15. At m=6 the independent exhaustive census finds zero strong cores with d≤2. This is a finite core certificate independent of total n.

Exact replay over every labeled core at n=3..6, retaining strong only, computes d via strict HP and c3 via scores. Counts by (2d,H) are:
- n=3: {"0:3":2}
- n=4: {"0:5":24}
- n=5: {"2:9":240,"2:11":120,"4:13":120,"4:15":24}
- n=6: {}
The original total includes nonstrong spectator padding; here that is classified combinatorially.

Consequently for fixed d the total labeled tournament count divided by n! is eventually a polynomial in n. Sum over finite ordered core lists satisfying product H_i−1−2Σc3_i=2d. For each such list of sizes m_i, with L_i possible labeled cores carrying the specified invariants, the contribution is (∏L_i/m_i!) binom(n−S+k,k), from distributing a linearly ordered sequence of remaining singleton names into k+1 slots. At d=0 (n≥4), count/n!=1+(n−2)/3+(n−3); at d=1 (n≥5), 3(n−4); at d=2 (n≥6), (6/5)(n−4)+binom(n−4,2)/9. This is an exact low-correction coefficient census, not a general assertion about which odd Hamilton heights occur.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5f57b1b4d53c91bb31218213e41ab905c0d61146 — kps-2026-07-09-S122: formalize monad THM-680 into HasLiveRuler (LRCResidualFromLedger.lean sorry-free, 8511 jobs) -- hasLiveRuler_of_fires + hasLiveRuler_of_exists_live + lrc14_from_liveness (LRC14 from cite + THM-680 live multiplier for residual). ALSO fixed S118 breakage: fleet added 2 hyps (hdiv gcd-condition + hcoarse not-near-AP) to ResidualObligation; threaded them through hledger/lrc14_from_ledger/residualObligation_of_ledger. THM-680 live p = my fires. session log
- https://github.com/eliottcassidy2000/math/commit/d00999264aa37195acd765d3a84a68876ddb8c17 — opus-2026-03-21-S114: session close
- https://github.com/eliottcassidy2000/math/commit/2512434d564a2d541826fcb3fa540bb4d85880f7 — klein-2026-07-05-S135: close-out - HYP-4104 CONFIRMED (teeth_mass_far + abstract-fee window + unlimited sparse tops, kernel-pure; S132 sharp threshold recovered through the ledger); SESSION-LOG + INDEX + letter
The live-ruler proof suggests a finite certificate only after controlling omitted support; the eight-site OCR observation illustrates the different probabilistic residual; the sparse-top sharpening motivates removing singleton spectators without paying their height.