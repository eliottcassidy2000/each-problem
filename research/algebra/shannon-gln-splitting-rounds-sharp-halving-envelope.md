# GLn source pass: sharp scalar halving envelope

Pin [9924a353b78b2920c20fdf585ae0e302d6206451](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Complete modules read:
* AbcConjecture/Foundations/DiagonalArgument/Splitting/Rounds/EdgeSplitting.lean
* AbcConjecture/Foundations/DiagonalArgument/Splitting/Rounds/Iteration.lean
* AbcConjecture/Foundations/DiagonalArgument/Splitting/Rounds/RoutingMove.lean

The actual private lemma potential_halving_le of Iteration.lean uses l≤1/8 for
l ((c+8)x)^2 + c x^2 ≤ ((c+8)x/2)^2.
This is equivalent for x≠0 to l≤1/4−c/(c+8)^2. The sharp universal bound over c≥0 is l≤7/32, since (c−8)^2≥0 gives c/(c+8)^2≤1/32, with equality at c=8. The original proof spends 1/8 on the additive correction, four times the worst charge. In MvStep.round, the only displayed use of hl is this final lemma; the move and reset remain exactly those in the source. Thus its scalar round argument accepts the larger 7/32 or the c-dependent threshold, still requiring hw≤1/2 and all original admissibility and RoundSide assumptions. The same induction carries it through MvStep.rounds and MvStep.spl provided their hl parameters are correspondingly relaxed. This is a proposed arithmetic strengthening, not rebuilt Lean or a claim that any concrete move achieves the enlarged threshold.

The exact iteration of load K→c(K+1), for c≠1, is c^I K+c(c^I−1)/(c−1), and c=1 gives K+I. The context size source relation (Γ.up q).S=2^q(Γ.S+z^q) likewise gives after I resets S_I=2^(qI)S+2^q z^q(2^(qI)−1)/(2^q−1) for q>0, by summing the geometric series. The source bounds these, orbit count, indices, and heavy condition via one C. Keeping exact registers does not remove the independent admissibility hypotheses.

EdgeSplitting provides multiplier 2 on potential and additive tariff d r c x²; RoutingMove has multiplier 192λ+24 from 3 edge kinds per typed pair and h≤4d. Their actual estimates do not individually satisfy the halving hypothesis; one cannot infer a full splitting or abc theorem from the scalar improvement.

Archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) track exact accumulated budgets; [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguish a strict finite threshold from asymptotic behavior; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) separate charges before combining them. The Hasse tariff gives a complementary example of perfect threshold accounting not automatically yielding a more powerful global theorem.
