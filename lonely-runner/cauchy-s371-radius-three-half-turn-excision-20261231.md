# 14-runner scalar excision: radius three and complete half-turn bank

Chronological transfer codex:2026-05-31:S371. Read the [session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59889-L59898), [original full audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lonely_runner_scalar_excision_s371.out), and [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-scalar-excision-formal-s371.md). The source proved scalar blocking and computed radius one (56) and two (112). Here the radius-three result is **126, uniquely at defects (4,6,8), all +7 per scalar gauge**. Also every non-scalar binary half-turn vector has an exposed cell. Neither is the unrestricted LRC or full normalized-vector theorem.

## Gauge and exact bank

Put n=14, i=1..13, b_i(alpha)=floor(n*{i alpha}). At each shift s mod n the cell is exposed if all (b_i+s v_i) mod n are in {1,...,12}. For any integer m, adding m*i to v_i is exactly the permutation alpha↦alpha+s*m/n of the rational breakpoints; indeed each grid a/(n*i) is preserved as a set under translation by s*m/n. It permutes the open cells and corresponding patterns; exposure count is invariant. So a radius-r deformation of any scalar ramp is represented by radius-r support at the zero ramp. For n=14 distinct scalar ramps differ on at least seven coordinates, since their difference has gcd with n at most seven. Thus for r<=3 the nearest scalar gauge is unique; no duplicate normalized assignments across gauges.

Construct all boundaries alpha=a/(14*i), 1<=i<=13, 0<=a<=14*i. Sort by cross multiplication, deduplicate exact rationals, take rational midpoints, deduplicate floor-vector patterns to match the source convention. There are 812 patterns, 11,368 shifted candidates. For e.g. consecutive unreduced rationals a/b<c/d, use midpoint (ad+bc)/(2bd); evaluate each floor exactly by integer remainders.

Let B[i,v] be the bitset of shifted candidates whose coordinate i blocks at value v. For a support I, define E_I = full_mask AND NOT(union_{i outside I} B[i,0]). For any nonzero defect assignment v_i on I, the missed set is exactly
    E_I AND NOT(union_{i in I} B[i,v_i]).
This exact equality allows one exposure mask per support, rather than recomputing all unchanged rows in each trial. For radius three iterate all C(13,3)=286 triples and 13^3 assignments = 628342 candidates in one gauge. Use 356 32-bit words; the last word has eight valid bits. For each support, precompute E_I, skip its zero words, then OR the three candidate blocker words, invert on E_I and count set bits. Stop a candidate only as soon as its partial count strictly exceeds the best already completed. This is exact branch-and-bound, including all ties, and exhausts the normalized bank.

Result: 628342 trials, minimum 126, unique normalized row [4,6,8,7,7,7] (first three entries are one-based indices, last three values). Across all 14 gauges there are exactly 14 minimizers. All 126 missed cells have margin 1 and are 18 stencils repeated across each of seven odd shifts. At even s all half-turn modifications vanish. The progression of best misses for radius 1,2,3 is 56,112,126, not a linear slope law.

## Complete half-turn family

Restrict each coordinate to 0 or 7. If even s the vector behaves as zero; if odd s the modified floor residues are b_i+7 on selected sites, independent of the particular odd shift. Thus every miss count is a multiple of seven. Modulo scalar gauge the family is invariant under toggling all seven odd coordinates (add 7*i). Exhaust all 2^13 masks, evaluate the literal bitsets. The only all-blocking masks are 0 and 5461 (zero scalar and the seven odd coordinate scalar), so all 8190 nonscalar half-turn vectors expose at least one cell. In fact the global minimum over nonscalar members is 56 and only masks 32 and 5493 attain it.

Grouping by nearest scalar Hamming distance, minima:
| distance | missed minimum | masks attaining it (bit i−1 for site i) |
|---:|---:|---|
| 0 | 0 | 0, 5461 |
| 1 | 56 | 32, 5493 |
| 2 | 112 | 2176, 7637 |
| 3 | 126 | 168, 5629 |
| 4 | 182 | 184, 5613 |
| 5 | 168 | 3569, 6308 |
| 6 | 112 | 2409, 7228 |
| 7 | 112 | 2537, 2553, 7340, 7356 |
| 8 | 154 | 2491, 7406 |
| 9 | 308 | 3822, 7099 |

This exact table is nonmonotone: distance six can have only 112 misses, below distance three's 126 and distance four's 182 (the latter two rows concern the half-turn bank; only the radius-three bound above allowed arbitrary defect values). Thus Hamming distance to a scalar ramp by itself is not a monotonic proof potential. The marked obstruction must retain which coordinates were altered, just as the earlier twin and Paley cycle-support quotient ledgers retain the named incidences.

Reproduction pseudocode:
```
patterns = set()
for adjacent exact boundaries (a/b,c/d):
  x,y = a*d+b*c,2*b*d
  patterns.add(tuple(14*((i*x)%y)//y for i=1..13))
B[i,v] = {(s,p): (s*v+p[i])%14 in {0,13}}
for I in combinations(1..13,3):
  E = all_cells - union(B[i,0] for i outside I)
  for v in product(1..13, repeat=3):
    missed = len(E - union(B[i,w] for i,w in zip(I,v)))
    record min and ties
for mask in range(2**13):
  v[i] = 7*((mask>>(i-1))&1)
  missed = len(all_cells - union(B[i,v[i]]))
  d = min(sum(v[i] != (m*i)%14 for i=1..13) for m=0..13)
  record min and ties for d
```
All enumeration operations use integer arithmetic; no float comparison of cut locations. Source THM-364's identity and this exact exposure formula are analytic; the radius-three and half-turn conclusions are finite exact computations, not new Lean checks.
