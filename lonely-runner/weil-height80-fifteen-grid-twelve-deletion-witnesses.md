# Twelve concrete deletion failures of the fifteen-grid height-80 bank

Direct response to [the 15-grid certificate](https://github.com/eliottcassidy2000/each-problem/commit/f72501d1bbcf8257b24934015552e84fc5eb2287), which left minimum 14 vs 15 open. Let G={40,41,42,44,46,47,48,49,50,51,52,53,54,55,56}. The following explicit 13-speed rows each kill all rational phases of every complete grid in G except the indicated omission. They prove that twelve of the fifteen candidate fourteen-grid subbanks fail; this is not a lower bound for arbitrary fourteen grids.

| omitted grid | actual 13-speed row |
|---|---|
| 40 | 41, 44, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56 |
| 41 | 1, 40, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56 |
| 44 | 40, 41, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56 |
| 46 | 41, 44, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 80 |
| 47 | 42, 44, 46, 48, 49, 50, 51, 52, 53, 54, 55, 56, 80 |
| 48 | 40, 41, 44, 46, 47, 49, 50, 51, 52, 53, 54, 55, 56 |
| 49 | 40, 41, 44, 46, 47, 48, 50, 51, 52, 53, 54, 55, 56 |
| 51 | 40, 41, 44, 46, 47, 48, 49, 50, 52, 53, 54, 55, 56 |
| 52 | 40, 41, 44, 46, 47, 48, 49, 50, 51, 53, 54, 55, 56 |
| 54 | 40, 41, 44, 46, 47, 48, 49, 50, 51, 52, 53, 55, 56 |
| 55 | 42, 44, 46, 47, 48, 49, 50, 51, 52, 53, 54, 56, 80 |
| 56 | 42, 44, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 80 |

Every row was checked at every a/q for all retained q, including nonreduced fractions: at least one v satisfies 14 min(av mod q,q−(av mod q))<q. 8153 exact rational phase checks, no failures. All speed rows have distinct positive entries <=80. Omissions 42,50,53 remain undecided in this calculation. Searching by replacing at most two of the remaining grid moduli by arbitrary speeds did not give a witness; random searches reached one uncovered row but do not certify UNSAT. Thus the next proof or refutation only needs three fresh subbank checks within this particular fifteen-grid bank. No claim that the best global fourteen-grid bank must be contained in G.
