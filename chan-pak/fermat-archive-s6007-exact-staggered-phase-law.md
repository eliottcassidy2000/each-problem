# S6007 — Complete minimum staggered-row phase law

Status: proved for the archived five-edit exterior cube with fixed physical contacts and numerical monotonicity, not for arbitrary external detours or other tournaments.

Source [staggered square](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_staggered_square_20261117). Rotation pass72, expanded S6007, base1305. Two old modules have H=l<u and shared P₂=P, with P≥2u. Normalize x=P/u≥2, y=l/u∈(0,1), z=P/l=x/y.

**The exact minimum number of rows with different exterior masks is**
    0 if z<64;
    1 if z≥64 and x<13+3y;
    2 otherwise.
All inequalities at the thresholds are strict; equality moves to the next case. In particular the intermediate regime is a genuine tilted boundary, P<13u+3l, not just a ratio P/l. The archived concrete pair has x=47680/389>122 and z>64, so exactly two staggered rows remain necessary.

## Literal coefficient table

Bit order is ((1,7),(1,8),(3,4),(6,8),(4,6)). Each mask M reads α_M P+β_M H. Independent full subset endpoint DP on the two transitive test modules (orders 1 and 2) gives α=(H₂−H₁)/2, β=2H₁−H₂ using the archive's two-run cutoff. The 32 pairs (index order 0..31) are

    (128,1),(256,5),(132,−15),(276,−9),(127,65),(251,133),(227,47),(475,109),
    (144,−3),(292,−7),(148,−21),(312,−23),(359,53),(599,103),(459,−31),(823,13),
    (112,5),(220,17),(132,−9),(288,3),(111,61),(215,127),(215,45),(455,103),
    (192,1),(352,5),(212,−23),(420,−17),(406,49),(656,97),(510,−39),(896,7).

Enumerate all 120 arms by adding bits in permutation order. A vertical edge between masks U,V is increasing iff (α_V−α_U)z+(β_V−β_U)>0 in the lower column, and iff the same with x in the upper. At a shared row horizontal positivity holds exactly when β>0. At a different row with masks L,U it is (α_U−α_L)x+β_U−β_L y>0.

## No stagger

Every mask on the arm must have β>0. Filtering the 120 permutations for these signs and the possible interval z≥x≥2 leaves exactly the following ten common arms. The first three require z<128/5, the last seven z<64 (all other lower bounds are below 2):

    0,1,5,7,15,31
    0,1,5,13,15,31
    0,1,5,13,29,31
    0,4,5,7,15,31
    0,4,5,13,15,31
    0,4,5,13,29,31
    0,4,6,7,15,31
    0,4,12,13,15,31
    0,4,12,13,29,31
    0,4,12,28,29,31

Thus exact number is 3[5P<128l]+7[P<64l].

## One stagger when z≥64

Two permutation arms differ at exactly one row iff they differ by an adjacent transposition. There are 480 ordered such pairs. Keeping shared β positive and requiring feasible vertical lower interval on z≥64 and upper on x≥2 leaves exactly seven. Here are the lower/upper mask lists; the final column is the only remaining condition, since wherever it holds all vertical upper gates are satisfied:

| lower | upper | condition |
|---|---|---|
| 0,1,3,7,15,31 | 0,1,5,7,15,31 | 25P<133u+9l |
| 0,1,9,13,15,31 | 0,1,5,13,15,31 | 41P<133u+7l |
| 0,1,9,13,29,31 | 0,1,5,13,29,31 | 41P<133u+7l |
| 0,2,6,7,15,31 | 0,4,6,7,15,31 | 5P<65u+15l |
| 0,8,12,13,15,31 | 0,4,12,13,15,31 | 17P<65u+3l |
| 0,8,12,13,29,31 | 0,4,12,13,29,31 | 17P<65u+3l |
| 0,8,12,28,29,31 | 0,4,12,28,29,31 | 17P<65u+3l |

For 0<y<1, 13+3y strictly exceeds the three other horizontal bounds. Therefore a one-stagger schedule exists exactly for P<13u+3l in the z≥64 domain. The exact number of single-stagger schedules is the indicator for each first and fourth row, plus twice the second, plus three times the fifth. At every other point, the archive's staggered two-row witness works for P≥2u: lower bit sequence (0,1,2,3,4), upper (0,3,2,1,4). This finishes the exact minimum law.

For reproducibility, the finite filter needs no polyhedral solver: for each path intersect half-lines Δα t+Δβ>0, eliminating a shared β≤0; test whether lower interval meets [64,∞) and upper meets [2,∞). The seven retained pair rows above have lower intervals unbounded above, with lower endpoints <64, and upper upper endpoints 128/5 or64. Their horizontal bounds are <16, making upper vertical strictness automatic.

Independent check: computed all coefficients by 64 literal Hamilton DPs; then 600 same/adjacent-swap ordered pairs on 6,534 rational parameter points (u=2...12, l=1...u−1, P=2u,3u,...100u). All exact integer indicators agree.

## Three specific unknowns to carry forward

- The archive's first commuting square has a 64 ratio wall for the common exterior. Staggering creates a *second* threshold of different orientation, 13u+3l.
- Its earlier batch bypass counts asynchronous schedules (not only valid endpoints). Here the number of distinct middle masks is an independent transport tariff even after fixing every physical arc.
- The five distinct horizontal-detour failures in rungs.cpp remain actual graph-search obstructions. Numerical two-stagger feasibility cannot assert a full path between rows.

The Opus [S148 Pell plateau](https://github.com/eliottcassidy2000/each-problem/commit/9059a58dd9ff822592f7a98813a9f36f8931b056) similarly prices neighboring endpoints instead of a central equality. Parmenides' [same-named crossing-edge return fence](https://github.com/eliottcassidy2000/each-problem/commit/8a079bafb44eb01fe800b1e004a9788595e6897e) is a complementary physical restoration constraint. Neither generalizes these numerical schedules into a global increasing path.
