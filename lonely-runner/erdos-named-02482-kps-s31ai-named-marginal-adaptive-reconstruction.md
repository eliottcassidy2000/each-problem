# S31ai — four named marginal readings reconstruct the physical ruler, three adaptively suffice

[Archived cumulant/associativity source](https://github.com/eliottcassidy2000/math/commit/13adfaa5b2a2accd3f619c358dbebc523de5e0b9) separates aggregate covariance from higher joint empty-sector terms. We test the stronger named physical reconstruction problem. The outcome is markedly different from moment compression on arbitrary probability laws: the full first-marginal vector already determines the entire physical ruler up to dilation in the bounded library.

Use all eight-site E={0}+seven of [1,20], t uniform on circle. X_j is the missing indicator of sector j=1,…,6. Exact phase cells have common D=1629547920. By t→−t symmetry of the unanchored positive points, Pr(X1)=Pr(X5), Pr(X2)=Pr(X4); j6's counterpart j0 is always occupied by the anchor, hence it remains independent as a marginal coordinate. Keep j=1,2,3,6.

## Exact deterministic result and minimum fixed bank

Among 77,520 anchored rows, there are 77,400 primitive (gcd1) shapes. The named vector of four first marginals is injective on all 77,400. Every duplicate among the original 77,520 rows is exactly a twofold dilation: the 120 primitive rows contained in [0,10] that admit doubling. No other duplicates even for the full named six-vector. Direct upper subset-zeta transformation of the missing-set distribution independently checks that all higher named moments preserve exactly the same equivalence relation. Hence no actual physical pair from this library with all first marginals equal can differ at a cubic associator or q0, unlike arbitrary synthetic Bernoulli laws. This does not imply a universal analytic first-marginal theorem.

All 15 nonempty fixed subbanks, with number of distinct readings and number of buckets containing different q0:
```json
[{"idx":[1],"distinct":55569,"excess":21831,"mixed_q0":8611,"max_q0_gap_numerator":446740008},{"idx":[2],"distinct":56471,"excess":20929,"mixed_q0":8342,"max_q0_gap_numerator":393253146},{"idx":[1,2],"distinct":77223,"excess":177,"mixed_q0":167,"max_q0_gap_numerator":190668192},{"idx":[3],"distinct":50668,"excess":26732,"mixed_q0":9521,"max_q0_gap_numerator":396790251},{"idx":[1,3],"distinct":77090,"excess":310,"mixed_q0":274,"max_q0_gap_numerator":212099888},{"idx":[2,3],"distinct":77160,"excess":240,"mixed_q0":222,"max_q0_gap_numerator":247018772},{"idx":[1,2,3],"distinct":77396,"excess":4,"mixed_q0":4,"max_q0_gap_numerator":56904848},{"idx":[6],"distinct":56524,"excess":20876,"mixed_q0":8499,"max_q0_gap_numerator":453622169},{"idx":[1,6],"distinct":77190,"excess":210,"mixed_q0":195,"max_q0_gap_numerator":186234048},{"idx":[2,6],"distinct":77225,"excess":175,"mixed_q0":170,"max_q0_gap_numerator":203693490},{"idx":[1,2,6],"distinct":77398,"excess":2,"mixed_q0":2,"max_q0_gap_numerator":129329200},{"idx":[3,6],"distinct":77056,"excess":344,"mixed_q0":314,"max_q0_gap_numerator":203991942},{"idx":[1,3,6],"distinct":77398,"excess":2,"mixed_q0":2,"max_q0_gap_numerator":54318264},{"idx":[2,3,6],"distinct":77399,"excess":1,"mixed_q0":1,"max_q0_gap_numerator":37828791},{"idx":[1,2,3,6],"distinct":77400,"excess":0,"mixed_q0":0,"max_q0_gap_numerator":0}]
```
Every three-coordinate choice has a collision changing q0. The strongest three-coordinate bank (2,3,6) has exactly one two-row collision:
- E={0,1,2,4,5,6,12,16}, first marginal 473/1680, q0=23/336;
- E={0,1,2,5,6,8,10,20}, first marginal 7/24, q0=19/420.
Both have identical named (2,3,6) readings (31/105,121/420,44/105). Their actual coverage gap is 13/560. Thus four readings are necessary for fixed-bank identification, even just for q0, but there is a much cheaper physical adaptive variant.

## Exactly optimal adaptive query budget

A query reads one of the four exact rational marginal coordinates, not one bit. For the uniform primitive library, minimize total number of queries over all possible decision trees; and separately ask for minimum worst-case depth. For any candidate group G and remaining coordinates U, the exact recurrence is:
```
Cost(G,U)=0 if |G|≤1;
otherwise min over splitting coordinates j in U of
 |G| + Σ_value Cost(G intersect {m_j=value}, U\{j}).
```
A non-splitting query cannot improve either objective. The split by actual marginal value means the algorithm identifies the underlying physical ruler, not merely its moment projection.

Complete exact root-choice dynamic-programming output:
```json
[{"i":1,"sum":107987,"max":3,"hist":[0,46958,30297,145],"expect":1.3951808785529716},{"i":2,"sum":106803,"max":3,"hist":[0,48127,29143,130],"expect":1.3798837209302326},{"i":3,"sum":113875,"max":3,"hist":[0,41146,36033,221],"expect":1.4712532299741603},{"i":6,"sum":106913,"max":3,"hist":[0,48024,29239,137],"expect":1.3813049095607235}]
```
The optimal expected strategy starts by reading j=2. Its count of paths requiring 1,2,3 reads is 48,127; 29,143; 130. Total 106,803 queries over 77,400 equiprobable shapes, expectation 1.3798837209302326. Thus **three adaptive exact reads are sufficient and necessary in the worst case**, even though four fixed reads are necessary. To see necessity, for each first coordinate, its optimal measured total-cost tree has worst-case depth 3. A depth-two tree with that first coordinate would require every nonsingleton first-level bucket to be completely separated by one other coordinate. Then each of those buckets has a depth-one optimal continuation, which would also be chosen by the total-cost optimum. This contradicts the positive depth-three histogram for every first coordinate.

## Exact replay

For each of 896 common phase cells evaluate the seven-sector occupancy mask by OR over E, then accumulate integral cell lengths into the six missing marginal masses and q0. Independently build all 64 missing-set masses and upper subset zeta-transform to get named joint moments. All 77,520 rows tested; compare signatures as arrays of integer masses, no rounding. For the fixed-bank counts normalize each E by gcd, and merge candidate rows by their chosen vector of coordinates; count distinct signatures and buckets with differing q0. For the adaptive optimum run the recurrence on groups keyed by exact marginal coordinates, preferring lower depth on ties in total cost. The result is an exact resource certificate on a finite physical library, not an argument that low-order abstract moments always determine higher moments or unrestricted LRC.
