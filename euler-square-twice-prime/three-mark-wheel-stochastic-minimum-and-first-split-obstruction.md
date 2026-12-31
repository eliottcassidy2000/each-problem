# Euler's primitive three-square bank: exact three-mark wheel minimum, negative dependence, and sharp first failure

This extends [Nemenyi's literal local triple count](https://github.com/eliottcassidy2000/each-problem/commit/14ed1ae6d5925b35fe8f18b6d043f3cdde82bafb) and the three-port {2,3,11} clearance result. As in that source, this is a uniform distribution on *finite modular primitive triple charts*, not an assertion that the physical integer triples representing a fixed N are equidistributed there.

Let N≡3 mod8, and q odd. Take all triples mod q with a²+b²+c²=N, excluding the all-zero triple. Label the three marks P_a=(b²+c²)/2 and its cyclic variants. A mark is bad at q if q divides it. Write α=(-1/q), β=(N/q). The local total, one named bad count and two named bad count are
```
T=q²+qαβ−[β=0],
B=(1+β)[q+(q−1)α]−[β=0],
H=8[α=β=1].
```
Three bad marks cannot coexist. Consequently, the EXACT counts by number of bad marks 0,1,2,3 are
```
(T−3B+3H, 3B−6H, 3H, 0).
```
The bad-set law is symmetric under all permutations (not independent).

## 1. Sharp worst N classes on every finite wheel

For each fixed q the number of bad marks is stochastically largest at β=1. If α=-1, β=1 is the only nonzero bad incidence. If α=1, β=-1 has no bad marks, β=0 has at most one bad mark with probability 6/(q+1), and β=1 has probability of at least one (12q−30)/(q(q+1)), at least as large because q>=5. The latter also has nonzero probability of two. At q=5 the probabilities of at least one coincide.

This domination extends to the complete marked subset: couple bad-set sizes monotonically, then use one uniform permutation of the three names and declare its first k entries bad. The worse law contains the better bad set in every coupled outcome. Take these local couplings independently over a fixed finite bank Q; CRT makes the local charts independent under uniform counting modulo product Q. Taking the union of bad sets, the entire number of marks surviving every guard is stochastically MINIMIZED by β=1 at all q. Thus N≡1 mod product Q (with N≡3 mod8) is an exact worst-case residue choice for every nondecreasing survivor count read and every increasing predicate of the surviving subset. The statement is stronger than minimizing a scalar first-mark product.

## 2. Full three-mark distribution and correlation

Use g_q=B/T, h_q=H/T, and let
```
d1=prod_q(1−g_q)
d2=prod_q(1−2g_q+h_q)
d3=prod_q(1−3g_q+3h_q).
```
For C, the number of marks which survive the entire bank, E binom(C,j)=binom(3,j)d_j. Hence P(C=3)=d3, P(C=2)=3(d2−d3), P(C=1)=3(d1−2d2+d3), P(C=0)=1−3d1+3d2−d3.

For every q, h_q<=g_q². It is immediate if H=0; in the remaining case the numerator of the difference after multiplying by T² is (4q−2)²−8q(q+1)=8q²−24q+4>0 for split q>=5. Thus d2<=d1²; the pairwise clearance correlation is nonpositive even after the entire CRT product. Every factor 1−2g+h is positive, and its ratio to (1−g)² differs from one by O(q^-2), uniformly. Hence d2/d1² is bounded above by one and below by an absolute positive constant over arbitrary finite banks.

For Q={3,11}, worst β=1 gives d1=36/55, d2=53/165, d3=0. Thus P(C=1)=2/55, P(C=2)=53/55, P(C=0)=0 (the familiar exact three-port obstruction). Adding the actual split prime 5 changes the worst d1 to 72/275, d2 to 53/2475, and d3 stays zero. The minimum local probability of any surviving mark is therefore 119/165; EXACTLY 46/165 of the worst CRT chart loses all three marks. This is a very different statement from choosing a root from a single fixed prime bank.

For all odd primes q<=z and the simultaneous square residue choice β=1, d1 ~ c0/(log z)² and d2 ~ c1 d1², c0,c1>0. Indeed the local normalization in the linked source at β=1 gives
```
1−g_q=(1−1/q)²(1−α/q)² C_q
```
with an absolutely convergent correction C_q=1+O(q^-2); Mertens and the nonprincipal fixed character product supply the stated asymptotic. The local union survival is 3d1−3d2 since q=3 forces d3=0. Thus the worst marked union still has dimension two, with a factor-three leading gain, not a dimension-one shortcut; conditionally on union survival exactly one mark remains with probability 1−O((log z)^-2). This is about independent finite modular charts only.

## 3. Actual first failure with {3,5,11}

The earliest primitive positive odd triple for which EVERY candidate is composite with a proper divisor in {3,5,11} is (3,3,11), N=139, giving (65,65,9). Proof: when N<139, 11 cannot divide two coordinates; by primitivity it cannot hit a marked sum of two squares at all. Prime 3 can hit at most one of the three marks; 5 must hit both others. Those requirements mean b,c divisible by 3 and b²=c²=−a² mod5, with a not divisible by3 or5. If b,c are odd positive and N<139, their possible positive values are 3 or 9; equal mod5 squares force both to be 3 or both 9. Two 9s already cost 162. With both 3, a²=1 mod5, yielding a=1 (candidate 5, PRIME) or a=9 (not primitive), before a=11 at N=139. Hence the threshold is exact. Actual N=139 still has 9²+2·29; one primitive triple's marked bank may fail while another gives the prime.

The worst residue example (9,9,13), N=331≡1 mod165, has candidates (125,125,81), all killed by 3 or 5. Again N is representable, e.g. 15²+2·53.

Independent enumeration checked all primitive triples over q=3,5,7,11,13,17,19,23 and every N residue (27,954 triples, 98 distribution/coupling checks). This proves exact local negative dependence and a worst-choice law, not global distribution of actual triples, and cannot replace the missing pointwise parity-breaking estimate for Euler's open assertion.

Source analogy: [the earlier 2,3,11 bracket theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/procgen_numerology_20260923_odd_square_brackets.md) distinguishes physically named candidate marks from bracket totals; [the Gilbreath three-bank frontier](https://github.com/eliottcassidy2000/each-problem/commit/d193fd4b0ee5477bbb0a92bf92babe0a7bb0a6da) similarly needs the joint guard set, not a sum of local losses.