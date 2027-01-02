# Transfer 831 / Klein S147 — exact small-divisor carrier migration polynomial
2027-01-02. Read actual [Klein S147 commit diff](https://github.com/eliottcassidy2000/math/commit/bd3c7e8114d59a943d3cfe9a6759fdc7042af97b), including its random and exhaustive lift script. The small-q divisor equivalence is correct; the prose's claim that preserving divisibility forces the original AP's particular carrier to remain divisible is not. The missing mark is the assignment of a divisor to a physical runner.

Set v_i=i+13k_i, i=1,...,12, with positive distinct speeds, Q={7,8,9,10,11,12}. A modulus d<=12 clears 2/25 if and only if no v_i is divisible by d: for a unit numerator the bad residue band is just zero, since 2d/25<1. All moduli 2,...,12 are covered by divisibility if and only if Q is covered, because every smaller modulus divides one of Q. But this does not mean the initial label i=q continues to cover q.

## Literal finite counterexample and exact short-lift census
For k_i in {0,1,2} the row with named entries
(1,2,3,4,5,6,20,21,22,36,24,25)
has every q in Q covered while NONE of the six original labels remains divisible by its own q. The new carriers for 7,8,9,10,11,12 can respectively be 21,24,36,20,22,24. The row is primitive. A complete exact census of the 3^12=531441 named lift rows, retaining primitive rows with every small divisor covered (including the AP), gives 80,768 rows. The number by retained original carrier count j=0,...,6 is
(8332,20462,24025,16474,7830,2916,729).
This is a different statistic from the source's count of near-tight rows with M<1/11.

## Full conductor migration distribution
Let L=lcm(1,...,12)=27720. Since gcd(13,L)=1, uniformly independent k_i modulo L give independent uniform residues for every v_i. Let F(z) count residue charts where every q in Q is covered, weighted by z for each initial label i in Q for which i|v_i.

For T subset Q and a divisor d of L let
N(T,d)= sum_(S subset T)(-1)^|S| L/lcm(d,lcm(S)),
with lcm(empty)=1. This counts residues divisible by d but avoiding all divisors in T. The exact polynomial for all twelve residues restricted to multiples of d is
F_d(z)=sum_(T subset Q)(-1)^|T| N(T,d)^6 product_(i in Q) [N(T,d)-N(T,lcm(d,i))+z N(T,lcm(d,i))].
Indeed inclusion-exclusion first guarantees global divisor coverage, then the factor for each marked carrier counts its own retained label independently. It is one positive polynomial after cancellation, not a signed physical probability.

A chart permits a primitive physical lift precisely if no prime divisor of L divides every residue. Möbius inversion over the squarefree divisors d of L gives the primitive-chart polynomial F_prim(z)=sum_(d|rad(L)) mu(d)F_d(z). To prove sufficiency, choose eleven distinct positive representatives satisfying v_i congruent to i mod13 and the chart mod L. For the twelfth choose its representative to avoid every prime not dividing 13L that divides their gcd, by CRT; primes dividing 13L already cannot divide every speed. Distinctness is preserved because the mod13 labels differ. Common translations by 13L can also make these rows arbitrarily compressed while preserving primitivity on an infinite arithmetic progression: avoid the finitely many bad residues of the translation variable at primes dividing the gcd of all pairwise differences. Thus this is a classification of feasible charts, not a claim that a random representative itself is primitive.

The 64 subset and 32 squarefree-divisor inclusion-exclusion replay gives:
* total feasible primitive charts: 205784116407320721642749145388481717398229798092800000;
* coverage (F_prim(1)): 39096412117501059220120939127828832851405199051325440, fraction .18998751118436766;
* coefficient counts j=0,...,6:
```
14450752503737989522349038696265480660662222835283840
15887816191750839023199281397053394336844138475489280
6977556583324534607741343253382401478322596565815040
1574746586867234188691178177892205710944058488514560
193044687925005913446364859136886154506317531319680
12186777741102861439261553332375882002122484218880
308786154353103254471190766088628123742670684160
```
Given divisor coverage, 36.9618% retain zero original owners, 40.6375% retain one, and only fraction 0.00000789806884 retain all six. The conditional mean is 0.905508525. Hence identifying global coverage with six fixed carriers would discard nearly the entire moat. All counts are exact integers; percentages are descriptive approximations. No uniform higher-q completeness, no order-k bound and no unrestricted LRC proof are asserted.

Three archive lenses: [marked CRT fibers](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The joint ownership polynomial complements Littlewood's positive threshold cube and its signed decoder, at the separate low-divisor layer.
