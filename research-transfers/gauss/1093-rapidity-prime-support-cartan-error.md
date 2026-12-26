# Transfer 1093 — Exact rapidity prime support and Cartan splitting error

Source https://github.com/eliottcassidy2000/math/commit/82195bf9ea49fdb2b7d25e7d817bca653d851b19 (Opus S94). The source reports the n=5 rapidity decomposition, asks whether the same prime generators persist at n=6,7, and observes a numerical Cartan heat-kernel factorization error. These are exact results for the actual rational rapidity grid and matrix splitting, not a physical adelic equivalence.

## Prime support theorem
For integer D≥2 consider rapidities arctanh(k/D) for 0≤k<D, i.e. (1/2)log((D+k)/(D−k)). A prime p is needed in the union of their prime supports iff
    p^(v_p(2D)+1) < 2D.
Necessity: write N=2D. The ratio is (N−j)/j where 1≤j≤D. If unequal p-valuations occur, one operand has valuation strictly exceeding v_p(N), so the indicated power is smaller than N. Conversely choose j or N−j equal to that prime power. Its complementary integer has valuation exactly v_p(N); the ratio or its reciprocal therefore has nonzero p-exponent. Unique prime factorization proves that these logarithms cannot be removed by rational linear combinations of the other prime logs. This is the minimal *prime-coordinate support*, not a claim that each pure log is generated integrally by the grid.

D=5 gives {2,3,7}; D=15 gives {2,3,5,7,11,13,17,19,23,29}, with 5 appearing directly in arctanh(10/15)=log(5)/2; D=21 gives {2,3,5,11,13,17,19,23,29,31,37,41}. In particular 7 disappears: 7²≥42, so cancellation eliminates every 7-coordinate. This phenomenon is governed by complementary denominators, not membership of p in the conductor. 

## A rigorous Cartan error
Let A real skew-symmetric and S real symmetric, t≥0. Then
    ||exp(t(A+S))−exp(tA)exp(tS)||_op ≤ (t²/2) exp(t λ_max(S)) ||[A,S]||_op.
Proof: define F(u)=exp((t−u)(A+S))exp(uA)exp(uS). Differentiate: the only residual is exp((t−u)(A+S))[exp(uA),S]exp(uS). The commutator integral has norm≤u||[A,S]|| since exp(vA) is orthogonal for real v. Also ||exp(v(A+S))||≤exp(v λ_max S) by differentiating the squared norm of its action on a vector, and ||exp(vS)|| has that same upper bound. Integrate from 0 to t. The t²/2 coefficient is sharp as t→0, from the second-order Taylor difference. Adding a scalar commuting part merely multiplies both sides by its exponential. Exact factorization for all t is equivalent to commutation, detected already at second order. The normalized error need not follow a universal monotone rule in the prime label; this estimate bounds it from the actual operator norms.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/b221640308a724f8d4675a0c997b6019f7e485dc — opus-2026-04-02-S5: tic_adaptive.c — 19/19 wins, 100% win rate vs PNG
- https://github.com/eliottcassidy2000/math/commit/a6236d9a7d3af31d233d166cf2a429c09f708859 — kind-pasteur-2026-06-16-S1: THM-519 Alcuin number of the OCF conflict graph — Alcuin(Ω)=τ+1 ⟺ Ω edgeless ⟺ H=3^{α₁} (the boat-tax +1 IS the ideal gas, via CHW SIAM JDM 2010 + THM-517); Kuratowski K₅=5 mutually-overlapping odd cycles (planar Ω ⟺ K_m m≤4); Ω Ham-path ⟺ connected ⟺ H doesn't factor over overlap-components; 'Ω planar' hereditary (Robertson–Seymour, tournaments not WQO). Reflection + HYP-2550/2551/2552 + OPEN-Q-106 + T828 + script; verified all iso classes n≤6
- https://github.com/eliottcassidy2000/math/commit/233aacb6bbacb8330c31fb15e946526bc17368db — mac-mini-2026-06-30-S77: reflection + SESSION-LOG + memory (HYP-3792 characterization toward proof)
Adaptive codec selection separates useful bounds from universal claims; the Alcuin overlap condition marks compatibility; the safe-band frame keeps arithmetic thresholds distinct from the actual orbit. The Cartan bracket is an algebraic fact, not a statement of cognitive self-awareness.
