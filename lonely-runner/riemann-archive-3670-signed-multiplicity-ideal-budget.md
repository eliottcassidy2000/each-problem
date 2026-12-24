# S256: the exact signed multiplicity row budget, and what a finite dual must retain

Rotation 106/5047, index 3670. [Opus S256](https://github.com/eliottcassidy2000/math/commit/6e943d4fb3ddd754e790458859893fd31e011085) correctly withdrew the local beta balance as a global lower bound, and called for a dual certificate. This session resolves the named row-budget question asked by [Klein S203](https://github.com/eliottcassidy2000/each-problem/commit/8424622a67107a555109d9c2ada3aa8190abbf66): exactly which multiplicity banks are actual primal inputs, not abstract Boolean patterns? This is a necessary feasibility reduction for any finite residue certificate, not a proof of 14/183.

## 1. General exact finite lcm-union / gcd-intersection algebra

Fix N>=4, n=N-1, a divisor ideal I in {2,...,N-1}, its maximal elements D, and a prescribed residue histogram of n speeds mod N avoiding residue 0. For each named residue r put G=gcd(r,N). For every subset S of D form
```
L=lcm(G, members of S)
eligible iff gcd(L,N)=G and {d:2<=d<N,d|L} subset I.
type(L)=( {d in D:d|L}, {primes p:p|L} ).
```
A histogram is physically realizable by distinct primitive positive speeds iff one can choose one eligible type per named slot so that the union of the first coordinates is all D, and the intersection of the second coordinates is empty.

Necessity: for an actual v, take S all maximal d dividing v. Then L divides v, has gcd(L,N)=G, adds no forbidden divisor and covers exactly S. A prime common to all selected L would divide every actual speed, impossible.

Sufficiency: solve Lt=r mod N. After dividing by G this determines a unit t modulo N/G (L/G invertible modulo N/G since gcd(L,N)=G). For any prime p<=N-1 not constrained by N/G, also require t nonzero mod p; the constrained primes are already nonzero. Thus each multiplier adds no new small prime factor or valuation. Choose multipliers successively coprime also to all primes of previously selected multipliers and to every L_i; these extra primes are either already constrained to nonzero or can be independently avoided by CRT. Each slot then has infinitely many positive choices and can avoid all preceding speeds. No extra common prime occurs, and every chosen L is retained. Therefore the gcd is precisely gcd(L_1,...,L_n)=1. This is a finite Boolean semiring DP with union for covered demands and intersection for surviving compulsory prime factors. The type family depends on G, not on the actual residue label inside that gcd class, but the final histogram retains every signed label. No factorization of huge physical witnesses is needed.

## 2. Closed form at N=14, ALL thirteen nonzero residue multiplicities

Take arbitrary nonnegative c_r (r=1,...,13), sum13. Let
```
u=c1+c3+c5+c9+c11+c13
e=c2+c4+c6+c8+c10+c12
v=c7
chi=1[4,6 in I AND 12 not in I].
```
The complete necessary-and-sufficient conditions are
```
e>0 iff 2 in I;
v>0 iff 7 in I;
if e>0 then e>=1+chi;
u>0 OR (e>0 AND v>0).
```
Every remaining individual signed count is free. In particular the only extra even-slot conflict is the 4/6/12 seam, not a parity-only occupancy statement.

Proof of necessity: even slots supply all even divisors; residue 7 supplies every 7-multiple in the clean branch. If 4 and 6 must be covered without allowing 12, their witnesses must be separate even slots. With no unit slots and only one nonunit gcd class the row cannot be primitive.

Proof of sufficiency: partition the even maximal demands into one lcm group unless chi=1, in which case split the 4-multiples and the 6-multiples; any 10-demand can go in either. Inspect the list of even divisors {2,4,6,8,10,12}: an lcm of even obligations adds no forbidden divisor except potentially 12 from a 4-multiple and a 6-multiple. Within each split group this does not happen; odd divisors of each even lcm were already in the ideal. All unit maximal demands are among {3,5,9,11,13}. Their lcm introduces no new divisor <14 except divisors of the demands themselves. If u>0 place this lcm in one unit slot, and put a pure 7 in one v-slot if required. If u=0, both nonunit types occur and one v-slot can absorb the entire odd unit lcm; 7 times these odd obligations introduces no further divisor <14. The required number of base groups is at most three nonunit groups and one unit group. Fill every remaining slot with type L=1,2,7 according to the prescribed gcd class. If u>=2, reserve one unit slot with L=1. If u=1, the 12 nonunit slots guarantee a pure filler L=2 or7, coprime to the unit lcm. If u=0, at least one of the two nonunit classes has surplus slots beyond its minimal groups; a pure 2 filler is coprime to the odd 7-group, or a pure 7 filler is coprime to the even groups. All compulsory lcms then have gcd1. The general construction realizes every prescribed residue, independently within each gcd class.

## 3. Exact counts

Project to only the six unit multiplicities, leaving all other residue counts hidden. Put
```
h=1[2 in I]+1[7 in I]+chi.
u_max=13-h.
u_min=13 if h=0; 0 if both 2,7 in I; 1 otherwise.
```
All integer u in the interval occur, and each of C(u+5,5) unit histograms of total u occurs. For the 504 ideals the exact range histogram is:
```
[0,10]:48; [0,11]:180; [1,11]:48; [1,12]:204; [13,13]:24.
```
Thus there are **7,198,548** joint (ideal, six signed unit counts) types, compared with the support-only 31,980 in S203. The count of compatible ideals by total u is 228 at u=0; 480 each for u=1,...,10; 432 at u=11; 204 at u=12; 24 at u=13.

Retain ALL thirteen nonzero residue counts instead: each allowed (u,e,v) gives C(u+5,5)C(e+5,5) histograms. The total is **1,172,833,512** joint (ideal, full nonzero signed histogram) types. These are unlabelled multiplicities, not permutations of runner labels; every named assignment with such a histogram is also physically realizable. The number of profiles per ideal and its multiplicity is
```
8568:24
18563:24
2441880:48
2479008:180
2611336:48
2685592:180
```
Verification: enumerate I masks with downset test and D maximal. Across all 504 ideals there are 7317 distinct allowed types after collapsing nonunit classes. For each gcd class compute reachable (cover, common-prime-mask) pairs for k=0,...,13 by starting at (empty,all primes <=13) and extending by (A union B,P intersect Q). Then for each u+e+v=13 combine the three independently computed banks with that same union/intersection law. **52,920 exact triple checks** agree with the closed conditions; all 504 projected ranges agree separately. This supplies a finite reproducible proof check without enumerating a billion physical speed vectors.

## 4. The dual-side consequence

For the clean full-small-divisor ideal I={2,...,13}, e>=1, v>=1, u<=11. In particular six signed unit sites can all be occupied with many different multiplicities: there is no contradiction purely from killing all smaller denominators and requiring both signed owners at all unit times. Exact local maxima of height 1/14 need not be global maxima. In fact every realizable finite residue pattern has arbitrarily large loose lifts: given a primitive row V with finite modulus L0=lcm(1,...,14), take a large common additive shift kL0 chosen divisible by an original speed and avoid all primes in the gcd of speed differences that do not divide every original speed. More simply take k a multiple of the gcd of all pairwise differences, so any prime dividing every shifted speed would divide that gcd and then every original speed, impossible. Distinctness and every residue stay fixed; t=1/(2kL0) makes all phases tend to 1/2. Thus no finite chart equality can certify global tightness. Any dual certificate excluding a covering configuration at small M has to encode the actual phase/height or interaction data in addition to this complete finite primal feasibility cone.

## Three fresh roots
* [First-kill necklace packed frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-first-kill-necklace-packed-frontier.md): exact typed transitions replace a global visited-name register. Here the union/intersection pair replaces huge witness search while retaining compulsory primes.
* [Divisor killing to lcm partition resource](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/divisor-killing-to-lcm-partition-resource.md): maximal obligations are lcm blocks; we add a named gcd-slot budget and exact primitivity.
* [Six unit sites / three score Smith](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s148-six-unit-three-score-smith.md): the six signed slots have separate information that a folded metric misses; our histogram census gives their exact feasible multiplicity range.
* Peer Klein S203's primitive ideal theorem is the explicit starting point. Its support-only result survives; the only even capacity penalty at full multiplicity is a split between 4 and 6 in the absence of 12. [Abel S190](https://github.com/eliottcassidy2000/each-problem/commit/070c07c43b351bdf833087c4b8e76086bd9aa3f6) similarly distinguishes named raw read budgets from virtual aggregate ranks.

No general covering-min bound or tight classification proved.
