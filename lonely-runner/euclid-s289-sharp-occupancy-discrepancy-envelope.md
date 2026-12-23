# S289 — sharp occupancy discrepancy envelope, Fourier tail no longer needed

Archive record 3762, [THM-755 source](https://github.com/eliottcassidy2000/math/blob/d0fada1ff14eb05e8564a4580293eec36e47c9cd/01-canon/theorems/THM-755-capped-envelope-H-band.md), [source controls](https://github.com/eliottcassidy2000/math/blob/d0fada1ff14eb05e8564a4580293eec36e47c9cd/05-knowledge/results/lrc14_capped_envelope_thm755_opus_S289.out). Source uses Fourier coefficients c_m of the core good set G, measure mu, r positive-length components, disc_v=sum_{l!=0}|c_{lv}|²; hypothesis (H) is disc_v<6mu². We strengthen the old edge r/(pi mu) to a sharp universal **r/(7mu)**, and close (H) on every covering tail of the four specific cores.

## Exact integer occupancy representation

On the unit circle, define N_v(t)=#{0<=j<v : (t+j)/v in G} for t uniform in [0,1), ignoring measure-zero endpoints. The Fourier coefficients of N_v/v are c_{lv} by change of variables over the v subintervals. Parseval gives exactly
```
disc_v = Var(N_v)/v².
```
For each disjoint component I_i=[a_i,b_i) of length ell_i, write v ell_i=m_i+f_i, m_i=floor(v ell_i), 0<=f_i<1. Its count is m_i+1_{A_i}(t), where A_i is the cyclic fractional arc from frac(v a_i) to frac(v b_i), of length f_i. Even a wrap is therefore just one marked Bernoulli contribution. Define M0=sum m_i, S=sum f_i=v mu-M0, and D=min(r,v-M0). Then N_v=M0+C, 0<=C<=D, EC=S. Since C²<=DC,
```
v² disc_v <= S(D-S).
```
The stronger length-profile bound is sum_{i,j} min(f_i,f_j)-S² (intersection measure <=min lengths), sharp when the fractional arcs are nested. The actual exact value simply replaces min by |A_i∩A_j|. A marking of the fractional arcs thus gives all joint covariance, rather than only jump count or Fourier magnitudes.

## Universal sharp edge

Write X=v mu, so S<=X. If X<=r/2, then S(r-S)<=X(r-X). If X>=r/2 use r²/4. Consequently
```
disc_v/mu² <= r/X -1   (X<=r/2),
               r²/(4X²) (X>=r/2).
```
In particular X>r/7 implies (H) strictly. At X=r/7 with v>=r, take r disjoint intervals of common length 1/(7v), starting at i/v, i=0,...,r-1. All fractional arcs coincide, N_v=r with probability 1/7 and 0 otherwise. The ratio disc_v/mu² is exactly six: the strict threshold is sharp among arbitrary interval unions, not asserted sharp among actual runner cores.

This proof replaces the entire Fourier envelope argument by physical grid occupancy and two moments; it improves the old edge by a factor 7/pi. It also identifies the exact phase-dependent strengthening when component lengths or marked starting phases are available.

## Four archived cores, exact replay and covering filter

| P | r | exact mu | new edge v> | first covering tail | all v>maxP failing H |
|---|---:|---|---:|---:|---|
| {1..12} |12|6617/194040|50.270515|182|13,26|
| {1..11,13}|4|426/35035|46.995305|84|14,15,16,18,24,30,36|
| {2..12,14}|14|16517/194040|23.495792|26|none|
| {1,10,21,24,56,65,77,135,219,265,335,367}|278|4946900557073/35996930867898|288.987494|368|none|

The right column is complete: above the new edge the theorem rules out failures. Below it, exact rational breakpoint sweep of N_v computes integral of N_v² and subtracts mu² (95 exact tail checks including controls beyond the edge). For example deep v26 has disc=48800095739/6363107150400>6 mu²; the source's sparse samples missed it. This is a discrepancy obstruction, not a counterexample to LRC.

A covering extension must add a speed v divisible by the lcm of missing clocks q=2,...,14. The respective lcms are 182,84,13,1. All possible covering tails are already above the sharp edge in these four cases. Thus (H) is discharged for every covering extension of these four cores, without needing their remaining finite bands. Core-uniform closure remains open.

As an independent discrete control, all 2,047 nonempty length-12 cell masks with cell0 absent and v=1..20 give 40,940 exact comparisons of occupancy variance against S(D-S), 6,878 attaining equality. For each mask the midpoint of each of the twelve phase cells gives exact occupancy on that cell.

## Structure dictionary

This is an exact finite count/measure bridge: quotient a union of continuous intervals by a grid and retain a constant part plus named binary arcs. S305's folded occupancy, S9's conditional flux variance, S7's paired midpoint-wall clocks are the archive antecedents. The peer S89 four-state path-forest Hamilton variance, and S132's degree-four zero-mass moment envelope, suggest seeking additional sharp moments of the *physical* projected arcs before making a universal probability estimate. Here only the first two moments and a finite capacity D are needed, yielding a sharp threshold for unrestricted interval unions. Actual runner intervals may have far stronger negative overlap than the extremal all-coincident phases above.
