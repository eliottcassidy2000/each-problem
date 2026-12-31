# S308: exact self-converse sheet size and the first six-cycle correction

[Actual S308](https://github.com/eliottcassidy2000/math/commit/0dec96bda7fc8cfbb36b21d076253440f1ef8e96) describes the SC and NS branches as two comparable geometric strands. Their finite residual embeddings need not have comparable asymptotic mass. The literal signed Burnside enumeration yields an exact two-rung scale and identifies the first beyond-transposition correction.

Let C_n be the number of ordinary tournament classes isomorphic to their converse. Write n=2m+ε with ε∈{0,1}. Then as m→∞,
`
C_n = [2^(m²+εm)/(2^m m!)] *
      [1 + (4/3)(m)_3 2^(-4m+6-2ε) + O(m^5 2^(-(20/3)m))].
`
The second term uniquely comes from a 6-cycle and m−3 transpositions, not from a 4-cycle. In particular the consecutive SC-count ratios satisfy C_(2m+1)/C_(2m)~2^m and C_(2m+2)/C_(2m+1)~2^m/(m+1). This is a real parity-dependent sheet size, not an angle or equal-mass hypothesis.

## Signed Burnside
For the full labeled tournament set, ordinary Burnside and merged (ordinary plus global converse) Burnside imply
  C_n = (1/n!) Σ_(π∈S_n) # {T: π T = T^op}.
Indeed merged classes pair the non-self classes, so 2 V_merged−V_ordinary=C_n, and subtracting the ordinary Burnside term gives the signed sum.

For a permitted converse transporter there can be no odd vertex cycle of length≥3 (an edge internal to such a cycle returns to itself with its endpoints in the same order after odd many steps), and no two fixed vertices. For an even cycle of length 2l, the antipodal edge returns after l steps with swapped endpoints. Since the orientation must also reverse every step, l must be odd. All other internal pairs have even orbit length, and pairs between two even cycles have even lcm orbit length; a singleton with an even cycle similarly introduces no obstruction. Thus permitted vertex cycles have lengths 2l_i with l_i odd, totaling Σl_i=m, with exactly ε fixed vertices. Each compatible unoriented edge orbit contributes one freely chosen sign. Their count is
  b = Σ_i l_i + 2 Σ_(i<j) gcd(l_i,l_j) + ε·c
where c is the number of even cycles. This yields exact positive partition summands 2^b / z_(2l), with z_(2l)=∏(2l)^(multiplicity)·(multiplicity)!.

## Dominant and next terms
All l_i=1 gives c=m, b=m²+εm and z=2^m m!. Let the special bank contain l_i≥3, with sum s, count c_s, defect d=s−c_s. Its pair loss from the all-transposition baseline is
  L = B + 2(m−s)d + εd,
where
  B=Σ_i l_i(l_i−1)+2Σ_(i<j)(l_i l_j−gcd(l_i,l_j)).
The centralizer relative weight is 2^s(m)_s/z_special, z_special=∏(2l_i)^(multiplicity)·(multiplicity)!.
If s=3 the unique bank is l=3 (a 6-cycle), with B=6,d=2. Thus L=4m−6+2ε, relative centralizer 8(m)_3/6, giving the exact first correction. There is no special bank of size1,2,4.

For all s≥5, d≥2s/3 and B≥2s²/3: the internal term l(l−1)≥(2/3)l² and gcd(l_i,l_j)≤l_i l_j/3. Hence L≥(2/3)s(2m−s). At most 2^s partitions of s, with centralizer relative weight ≤2^s m^s. So total relative mass at each size s is at most (4m)^s 2^(-(2/3)s(2m−s)). For 5≤s≤m/2 the exponent increases by at least (2/3)(m−1) on each unit increment, making the bound a decreasing geometric sequence eventually; its sum is O(m^5 2^(-(20/3)m)). For s>m/2 the exponent exceeds a positive constant times m², while the factor (4m)^s is exp(O(m log m)); the entire tail is negligible. This proves the expansion and consecutive-ratio statements.

Using the usual ordinary count V_n≥2^binom(n,2)/n!, the SC fraction is exp(−Θ(n²)), in both ordinary and merged class counting. A finite plotted angular separation therefore cannot be read as comparable population weights. The formula does not assert anything about conditional distributions of residual embeddings within the rare SC family.

Three archive lenses: [S308 SC/NS strands](https://github.com/eliottcassidy2000/math/commit/0dec96bda7fc8cfbb36b21d076253440f1ef8e96), [growing species size versus lcm](https://github.com/eliottcassidy2000/math/commit/c0b9ea7d6305ef895136eda6f3d1daa5f7138f7d), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Compare [ordinary meromorphic pole hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/1025593f694766ecca5b72096941d314f9ce9735) (odd cycles) and [full-board class reweighting](https://github.com/eliottcassidy2000/each-problem/commit/e0c684081c026f36cf9e9a28175fa4ba05c499f4) (the rare converse flag). The precise six-cycle admissibility is a signed orbit consistency constraint, not topological chirality by analogy.
