# Transfer 2323 — literal all-order surjection law and all-height consecutive affine outsider blocks

## Source and scope

Read [codex June20 S51, HYP-2680/T919](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53478-L53543) and its signed multi-far scout. The source identifies the Stirling law and the danger of truncating the full Newton hierarchy at six merely because there are six missing sectors. It observes finite three-/four-far sign changes along consecutive AP relations. We prove the literal all-order pointwise identity, and close the exact direct-coverage bound at *every* height of the consecutive three- and four-outsider rays over the source's 3,003 bounded seven-site cores.

## 1. The exact marked surjection identity

For nonempty finite named far bank S and physical time x, let K be the exact missing set (among sectors1,...,6) of the fixed core B. Let ℓ_i be the sector hit by each i∈S. Define the pointwise Newton difference
```
D_S(x)= Σ_{T⊆S} (−1)^(|S|−|T|) 1_{K⊆{ℓ_i:i∈T}}.
```
If any named far vertex hits a sector outside K, pair each subset T not containing it with T plus that vertex: the membership indicator is unchanged and their signs cancel. If the far bank does not cover K, every summand vanishes. Otherwise all far labels lie in K and cover K. Group them by their hit sector; each sector has a positive group size n_j. A covering subset selects a nonempty subset from every group. Its signed sum factors as
```
Π_{j∈K} Σ_{k=1}^{n_j} binom(n_j,k)(−1)^(n_j−k)
= Π_{j∈K} (−1)^(n_j+1)
= (−1)^(|S|−|K|).
```
Thus exactly
```
D_S(x)=(−1)^(|S|−|K|) if {ℓ_i:i∈S}=K,
        0 otherwise.
```
For K empty and S nonempty every label is outside K, so zero. This is the physical signed surjection rule without any independence assumption. The sign is dictated by the cardinality of a literal named mask, not by an aggregate relation rank. Unlike a cover predicate, the Newton difference is annihilated by even one far hit in an already covered sector.

With independent uniform far sector labels, the probability of surjecting onto a fixed j-set is j! S(r,j)/7^r, where r=|S|. Hence
```
Φ_r(B)=7^(−r) Σ_{j=1}^{min(6,r)} (−1)^(r−j) j! S(r,j) p_j(B).
```
This proves the source's Stirling formula for every r, including r>6; no Newton terms disappear simply because the mask has only six sectors. In particular the r=3 coefficients are 1,−6,6; r=4 they are −1,14,−36,24. The full physical Newton expansion is a Möbius sum over ALL subsets of the added bank.

## 2. Literal shared-clock AP blocks

For each B={0}+six-subset[1,14] (3,003 possibilities) take r=3 or4 and the distinct outsiders M,M+1,...,M+r−1 at M≥15. Put y={Mx}. Their sector labels are {y+jx}, 0≤j<r. The relation lattice retains all the low-height AP relations; hence independent far labels would not be a valid model. Instead use an exact two-clock strip register as in the preceding affine compiler.

Let D=7*lcm(1,...,14)=2522520. Subdivide the unit square at all possible core vertical walls and along y=b−j x, b=k/7 for 0≤k≤7(j+1). Include y=0,1. There are 449 distinct x endpoints for each r; all far-line intersection abscissae lie on this universal core grid. There are respectively 45 and 74 distinct lines and 9,408 and 12,544 nonempty strip cells.

For x strip [l/D,u/D] with fast cell bounded by lines (i,b/D),(j,c/D), its integer area numerator is
```
A=(u−l)[2(c−b)−(j−i)(l+u)],
```
with denominator 2D². Label each cell by the fast hit mask H (including possible sector0). For a core with missing mask K, full coverage uses 1_{K⊆H}, while the top Newton term uses the just-proved weight (−1)^(r−|K|)1_{H=K}. Thus all 3,003 torus integrals can be evaluated by the same cell bank, and the Haar residual is obtained by subtracting the Stirling coefficient evaluated on the exact physical core missing-set histogram.

## 3. Exact Haar extrema across all bounded bases

The complete exact 3,003-base scans give the following limiting extremes. Core sites listed below omit the anchored 0. “Residual” means top-order Newton term minus its independently decorrelated Stirling limit.

| r | quantity | maximum and core | minimum and core |
|---|---|---|---|
|3|full coverage|1003/2940, {1,2,3,4,5,6}|74281747/757512756, {2,6,9,11,13,14}|
|3|top Δ3|6105237/259692160, {1,5,6,7,8,13}|−12081635/1506060864, {2,8,9,11,12,14}|
|3|residual|26149765/1090707072, {1,5,6,7,8,13}|−201559/48404160, {2,3,5,6,8,14}|
|4|full coverage|5297/12600, {1,2,3,4,5,6}|789787/4609920, {1,3,5,8,10,14}|
|4|top Δ4|30613/2765952, {1,6,7,8,13,14}|−45395437/3710266560, {8,9,10,11,12,13}|
|4|residual|19780753/1761911424, {1,6,7,8,13,14}|−98356349341/8908350010560, {8,9,10,11,12,13}|

The nonzero residuals persist with the common affine clock at arbitrarily large height, including both signs across bounded cores. The largest direct cover values and top-order residual values again come from different marked supports. This is an exact rational torus law, not a finite-shift sampling prediction.

## 4. Exact finite-height tail via merged affine boundaries

A cell visit probability under y={Mx} is exactly its Haar area plus the signed endpoint corrections
```
 [J((M+i)u−b)−J((M+i)l−b)]/[2D²(M+i)]
−[J((M+j)u−c)−J((M+j)l−c)]/[2D²(M+j)],
J(z)=rem_D(z)(D−rem_D(z)).
```
Derive this by integrating floor(Mx−lower)−floor(Mx−upper), with Bernoulli primitive frac(t)(1−frac(t))/2. Every positive or negative endpoint term individually has magnitude≤1/(8M).

To get a sharper certificate, merge *identical* boundary-line IDs before counting endpoints. For each fixed x strip and core missing K, each active full-cover cell has lower line with weight +1 and upper line with −1. Sum these weights to obtain signed line list L_j; internal adjacent active y-cells cancel exactly. At an interior x cut the combined endpoint list is L_previous−L_current; at x=0 use −L_first, and at x=1 use L_last. This also cancels lines that continue through a core or fast-wall crossing. Let P_B count the total positive multiplicities of this combined endpoint register. Then
```
P_full(M) ≤ P_Haar + P_B/(8M).
```
This is a signed, physically merged tariff; treating every cell in isolation would overcharge all internal boundaries. The per-core integer threshold
```
cut(B)=floor[P_B/(8*(cap_{7+r}−P_Haar))]+1
```
certifies strict coverage below the source cap whenever M≥cut(B). A complete core scan gives maximum P_B=860 for r3 and1162 for r4, both reached by B={0,9,10,11,12,13,14}, with maximal thresholds 294 and370 respectively. These are sufficient tail certificates, not claimed sharp thresholds for the actual coverage inequalities. An additional valid periodic merge of intercepts modulo 1 at the same slope reduces the endpoint budgets to 815/1116 and the sufficient cutoffs to 279/356; the finite replay below deliberately uses the more conservative literal-line compiler.

## 5. Complete finite collars with exact one-sided rational arithmetic

We now cover every remaining allowed M≥15 for each core, not merely the named M=15 test. At fixed integer M let P=Π_{j=0}^{r−1}(M+j)>0. Each cell visit has exact numerator
```
N_cell = A*P
  + [J((M+i)u−b)−J((M+i)l−b)]*(P/(M+i))
  − [J((M+j)u−c)−J((M+j)l−c)]*(P/(M+j))
```
over common denominator 2D²P. All quantities in this expression are integers. Use Q=10^12; to avoid any floating roundoff, form the exact integer ceiling U_cell=ceil(Q N_cell/(2D²P)) via division of nonnegative BigInts. For each strip, add U_cell to every even missing mask K⊆(H without sector0), including the empty set. Then for each core sum precisely the strip entries indexed by its physical fixed core missing mask. The resulting integer U(B,M) satisfies p0≤U(B,M)/Q; compare against each rational cap by cross-multiplication. Every accumulator is bounded by Q plus the number of cells, well below 2^53, so integer sums remain exact even in an IEEE-754 integer implementation.

Only process M below the preceding per-core tail cutoff. The complete counts and largest certified *upper* values are:
```
r   cap        finite (B,M) checks  violations   max U/Q
3   55/91      267943               0            400643299432/10^12
4   66/91      362150               0            490205278127/10^12
```
Both upper leaders arise at B={0,9,10,11,12,13,14}, M=15. A separate literal physical one-dimensional wall integral gives exact probabilities 2290763/5717712 and 4671421/9529520 for those rows. We do not infer the full all-height maximum from the sufficient tail test, nor assume the one-sided rounded finite leader is automatically a unique exact extremizer.

Together with the signed tail certificates, this proves the complete direct inequalities
```
p0(B ∪ {M,M+1,M+2})   < 55/91,
p0(B ∪ {M,M+1,M+2,M+3}) < 66/91,
```
for EVERY M≥15 and EVERY seven-site B with six distinct nonzero sites in [1,14]. The proof treats the difficult low-height relation family directly rather than demanding its top Newton residual tend to zero.

## 6. Scope and audit

An independent exact torus implementation matched all six pairs of Haar extrema and the complete endpoint-budget scans, including the optional modulo-one merge. Its separate physical-wall/slab-superset upper census covered the stronger full rectangles (all 3,003 cores at all M=15..293 for r3 and M=15..369 for r4): 837,837 and 1,066,065 cases, with zero violations. Its independent upward-rounded cell totals and exact winner masses confirm the finite collar. Its second-largest upper values are strictly below the exact winning values, giving unique maxima of these finite rectangles (not the entire infinite rays).

This is an all-height theorem for two specified affine blocks and bounded earlier cores. It is not a generic relation-lattice cancellation bound: varying the step, arbitrary far banks, and unbounded earlier cores remain unresolved. In particular it is not a proof of unrestricted LRC(14).
