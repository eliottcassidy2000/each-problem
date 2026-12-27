# Mean literal single-lift carry events survive injection cleanup on thin seams

The [mean collision deletion tariff](https://github.com/eliottcassidy2000/each-problem/commit/0a73e092f766d129a64b3afc0a646b3457dd7c7c) controls doubled residues. The [single-lift carry entropy](https://github.com/eliottcassidy2000/each-problem/commit/df1036ae89630280f4aa412ff6e0fbf62c71cb5b) acts even once these residues are erased. Here the mean number of *literal cyclic AP midpoint events* can be calculated, and their main term survives **any minimal injectivity cleanup**, using a four-point additive-energy charge.

Let A⊂[0,N) be 3-AP-free, |A|=R, density d=R/N, energy E(A), eta=E/R³. Scan H consecutive odd moduli M of stride 2, ending at the largest odd modulus with qM<=N, q>=2. Set h=H/N. Assume absolute progression discrepancy <=epsilon R for every finite progression in [0,N) of step at most 4q (including intervals). For each M trim A_M=A∩[0,qM) and choose any B_M⊂A_M containing exactly one point in every nonempty residue fiber mod M.

Count the literal carry events of B_M as an unordered pair of distinct endpoints x,z and named midpoint y, with all three residues distinct and x+z=2y mod M. Count a three-residue set once per midpoint event, not just once as a set. Since B_M is integer AP-free, the actual integer difference x+z-2y is a nonzero multiple of M. Write C_M for this count. Under the good-shell hypotheses qh=o(1), epsilon/h=o(1), q sqrt(eta)=o(h), and R→infty,
```
mean_M C_M = (2q-1) R³/(4N) * (1+o(1)).
```
This includes growing q subject to those hypotheses. It concerns mean actual carry events, not independent clause constraints, a deletion lower bound on residue support, or either signed power mean in Erdős #142.

## 1. Mean before collision cleanup

First count ordered endpoints. For fixed nonzero integer k with |k|<2q, write z=2y-x+kM. For each x,y∈A, z over the scan belongs to an arithmetic progression of step 2|k|; restricting to 0<=x,y,z<qM clips its seam indices to an interval, since each condition is linear in M. The number of its A-members is dH+O(epsilon R) on pairs eligible at every mark, and at most dH+O(epsilon R) on pairs eligible at some mark.

At the terminal scale M≈N/q, the continuous eligibility polygon in normalized x,y∈[0,1] has area
```
I(c) = area{0<=x,y<=1: 0<=2y-x+c<=1}, c=k/q.
I(c)=I(-c)
I(c)=1/2-c²/4 for 0<=c<=1,
I(c)=(2-c)²/4 for 1<=c<=2.
```
The formula follows by integrating the clipped y-interval at each x. Its literal A×A count is I(c)R²+O(epsilon R²+R²/N): first count y in each interval by discrepancy, then sum the bounded-variation interval length in x using interval discrepancy (summation by parts). A single endpoint rounding costs O(d+epsilon R) in the y count, yielding the stated error. Moving M over the scan changes the boundary inequalities by O(qH+q) in unnormalized coordinates. The difference between the all-eligible and some-eligible regions lies in a fixed number of such strips, costing O((qh+epsilon+q/N)R²) pairs by the same interval-discrepancy bound. Thus the mean number for fixed k is
```
I(k/q) R³/N + O((qh+epsilon/h) R³/N),
```
uniformly in k (H>=1). Sum over nonzero k and divide by two for unordered endpoints. The sum of I(k/q) over 1<=k<=2q-1 is q/2-1/4: the two sums of squares cancel except for q². Hence summing both signs gives leading unordered count (2q-1)R³/(4N).

Physical repeated-coordinate triples contribute negligibly: since M odd, x=z, x=y, or y=z with a nonzero carry forces a colliding pair of physical points. Each such ordered triple is determined by one colliding pair and the choice of repeated coordinate. The known mean pair tariff is O(qR²/N), smaller by 1/R. Distinct physical triples with a repeated residue must all lie in the same residue fiber (2 is invertible mod M); the known triple-fiber estimate bounds their mean by O(q² R² sqrt(eta)/H). This is o(qR³/N) under the stated assumptions.

## 2. Cleanup loss charged to additive energy, not maximum incidence

It is not sufficient to multiply the number of deleted points by their maximum possible carry degrees, since that can be of the same order as the main term. Instead charge each lost distinct-residue triple to some deleted physical point and another point in its same residue fiber, necessarily a fourth distinct point. This companion exists because the cleanup keeps exactly one representative of every nonempty fiber.

For example if the deleted endpoint is x, write x'=x+tM for its companion, nonzero |t|<q. The original triple equation x+z-2y=kM implies
```
(t+k)x + t z - 2t y - k x' = 0.
```
If t+k=0 this would make the distinct physical points x',y,z an integer 3-AP, impossible. Otherwise all four coefficients are nonzero. Likewise for a deleted midpoint y with companion y'=y+tM the relation is
```
t x + t z + (k-2t)y - k y' = 0,
```
and if k-2t=0 it gives an impossible integer AP x,y',z. The other endpoint is symmetric.

For any fixed four nonzero integer coefficients the number of solutions in A^4 of their homogeneous sum equation is at most E(A): split into two two-variable representation functions and apply Cauchy-Schwarz. Each representation function has squared norm <=E(A), by expressing equality of its two sums as equality of two scaled difference distributions and applying Cauchy-Schwarz again. Nonzero scaling preserves squared norms of differences. This bound does not require independence of the seam marks.

A named (k,t,deleted role) and a physical quadruple determine at most one M, since x'-x=tM (or the midpoint counterpart). There are O(q²) named charges. Therefore the mean number of lost distinct-residue carry events is at most
```
O(q² E(A)/H).
```
Relative to the leading mean qR³/N, this is O(q eta/h)=o(1), a weaker requirement than the triple-fiber hypothesis. This proves that every minimal injection cleanup leaves the same leading mean. In particular for q=2, mean carry midpoint events are (3/4+o(1)) R³/N, whereas mean collision deletions are only (1/2+o(1))R²/N.

## Limits

The exact local lift penalty for each surviving residue triple is a further combinatorial constraint. This theorem counts surviving named midpoint events; it does not estimate an optimal fractional packing, the entropy of their joint allowed assignments, or force any particular loss at a prescribed seam. A dense overlapping family of clauses may have a very different packing tariff from the raw count. The [four-point energy control](https://github.com/eliottcassidy2000/each-problem/commit/45e1e9309e97848b67a90f92b9def7099472dcf5) and the named single-lift clauses supply separate ingredients, and the issue of actual near-extremizer recombination remains open.

## Named vertex profile of the seam-averaged carry hypergraph

The same counting actually gives the average incident midpoint-event degree at a named x in the parent A. Write u=x/N. Count roles separately before cleanup, interpreting degree as zero when x is outside the trimmed card. For x eligible at every seam, the mean endpoint-role degree is
```
(q-1/2) R²/N + O(q(qh+epsilon/h) R²/N + repeated-residue corrections),
```
while the mean midpoint-role degree is
```
(q/2-min(u,1-u)) R²/N + O(q(qh+epsilon/h) R²/N + repeated-residue corrections).
```
To see the main terms, fix u. In each role the remaining free normalized coordinate ranges over [0,1], and for each value exactly q integers k (except measure-zero boundaries) place the third coordinate in [0,1] at the terminal scale. For fixed endpoint x, the k=0 eligible midpoint interval has length 1/2 independently of u. For fixed midpoint y=x, the k=0 eligible endpoint interval has length 2min(u,1-u); divide the ordered endpoint count by two in this role. Subtract these lengths from q. The discrepancy and moving-boundary strip arguments are one-dimensional here, using fixed x and a single free A-coordinate before the clipped progression for the third one.

The parent points too close to the upper trim boundary are at most O((qh+epsilon)R). Repeated physical/residue events have negligible *total* mean incidence as in the theorem; their individual profiles need not be uniformly small. Cleanup also loses negligible total mean incidence, since every removed carry event has exactly three distinct vertices. Thus for all but o(R) named parent points (discarding a vanishing-mean-error exceptional set by Markov) the cleaned mean incident degree is
```
(3q/2 - 1/2 - min(x/N,1-x/N) + o(q)) R²/N.
```
The integral over the uniform position x/N has min term mean 1/4, recovering three times the total midpoint-event count. This prices named incidence in the **averaged multiseam hypergraph**, not the maximum degree at any single seam. A collective fractional packing across seams can use these uniform mean budgets; it cannot by itself give a linear fractional matching in one actual seam, since large per-seam degrees can rotate among vertices. A second-moment or concentration estimate remains the missing step for that implication.
