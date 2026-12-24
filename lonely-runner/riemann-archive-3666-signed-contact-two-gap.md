# S252: signed contact saturation forces the two-gap theorem at base 14

**Rotation 102/5047, index 3666.** Source: [Opus S252](https://github.com/eliottcassidy2000/math/commit/4dfc2c66f2520bb9a2c663e331746e497fd1215f). Write (F_V(t)=\min_{v\in V}\|vt\|), (M(V)=\max_t F_V(t)), and take N-1 distinct positive integer speeds. The source correctly notes that without an N-multiple the grid 1/N supplies a witness. Merely being a subset of the N-grid does not prove a three-gap theorem or even rule out long gaps. Here the *signed* local optimality conditions do.

## Exact signed-contact theorem

For N>=3 assume no v is 0 modulo N. For a unit a modulo N, put R_a={av mod N:v in V}, B=max V, m=min V. Then F(a/N)>=1/N. If either 1 or N-1 is absent from R_a, then
```
M(V) >= 1/N + m/(2NB)   (all N>=3),\nM(V) >= 1/N + m/(N(B+m))   (N>=4).
```
Indeed, if both are absent, the central value is >=2/N. Otherwise move in the direction increasing the unique present contact class by h=1/(2NB). Every other runner starts at distance >=2/N and can lose at most B*h; each contact runner increases by at least m*h because 1/N+B*h<=1/2. When N>=4 take h=1/(N(B+m)) instead; then 1/N+B*h<2/N<=1/2 and the other-runner bound 2/N-B*h equals 1/N+m*h. No finite speed bound is assumed.

Conversely, both signs present imply a strict local maximum of height 1/N at a/N. For |h|<=1/(3NB), exactly
```
F(a/N-h) = 1/N - h max{v:av=1 mod N}   (h>=0);
F(a/N+h) = 1/N - h max{v:av=-1 mod N}.
```
All noncontact runners remain at distance >= 2/N - B*h > 1/N. Thus every unit time is a local maximum of height 1/N **iff every actual unit residue occurs among the speeds**. A folded unit histogram is not sufficient. Consequently (M(V)=1/N) in the clean branch implies full signed unit support. Moreover any denominator d<N with no zero speed would yield the strict witness 1/d, so every d=2,...,N-1 must divide at least one speed. These are necessary conditions, not sufficient globally.

## The genuine two-gap theorem

If N=2p for an odd prime p, the p-1 unit residues must occur. Divisor p must be killed, and N cannot be killed; therefore residue p must occur. **All p odd residues occur.** At least one of the p-1 nonzero even residues occurs since d=2 must be killed. Adjoin the stationary runner 0 and remove duplicate phases before reading circular gaps. If e distinct nonzero even residues occur, the complete gap count at every primitive a/N is
```
length 1/N: 2(e+1)
length 2/N: p-e-1
```
Proof: odd residues partition the circle into p arcs of length 2/N; exactly e+1 have an even midpoint present. At N=14, e=1,...,6, gaps are (4,5),(6,4),(8,3),(10,2),(12,1),(14,0) in the two length classes. This strengthens the source's mere grid-subset observation, with an all-height geometric constraint on every unit chart. At prime N, every nonzero residue occurs exactly once; at any prime power N>=3 the anchored grid also has gaps at most 2/N because nonunits are isolated. None of these assertions decides whether a tight family with an N-multiple exists.

## Exact count of the surviving local residue charts, N=14

Let L=lcm(1,...,14)=360360. Label the thirteen coordinates. A baseline chart modulo L is locally primitive (no prime divisor of L divides all speeds), has no 14-multiple, and kills every d<14. The maximal divisibility obligations reduce to 8,9,12,10,7,11,13. After choosing parity, the mod-7 coordinate is independent of the remaining L/7 coordinates. For e even labels and o=13-e odd labels, each even label has six mod-7 choices, excluding zero, while each odd label has seven choices. Killing 7 requires at least one odd zero mod 7. Signed contact saturation requires every one of the seven odd slots (six units plus residue 7).

Define D=(8,9,12,10,11,13) and P=(3,5,11,13). For parity b, let H_b(S) count x mod L/7 of parity b satisfying none of the obligations indexed by S: first six obligations d|x, next four p does NOT divide x. Primitive at 2 and 7 follows once at least one odd and one nonzero mod7 coordinate exist (the 8 and 7 obligations jointly with no 14-multiple guarantee this). Put
```
W_e = C(13,e) sum_{S subset [10]} (-1)^|S| H_0(S)^e H_1(S)^(13-e).
surj(n,k) = sum_{j=0}^k (-1)^j C(k,j)(k-j)^n.
Baseline = sum_e W_e 6^e(7^(13-e)-6^(13-e)).
Good_d = sum_e W_e C(6,d)surj(e,d)surj(13-e,7), d=1,...,6.
```
These are exact counts of named charts; d is the number of distinct nonzero even phase residues, not the number of even labels. The first formula is inclusion-exclusion over existence of each obligation. The second counts all allowed mod7 words with at least one odd zero. The third counts surjections onto the required seven odd residues and d selected even residues.

Computed using an ordinary subset zeta transform on two 1024-entry obligation histograms:
```
Baseline = 62979073647022018696196889673293838553451377974706377257413626429440000
Good total = 1218681525784779680288313212228268094053955380644627149599579045888000
Good / Baseline = 0.019350578775024666...
d=1 20283411776179781596810664325186596249596933295343680070686343168000
d=2 226887490732582726228165510314417043877100118591371682300915875840000
d=3 535999705391115456162489179467444171706691230565328111758055833600000
d=4 365212854980314109994173589401424088977383974246942217807383756800000
d=5 68131827603776776750483172068051555833772168950643547334246400000
d=6 2166235300810829556191096651744637406349351776690814115202990080000
```
About **98.065%** of the baseline charts are therefore provably loose already by signed contact perturbation. This is a chart count, not the density of genuine tight families. It is also the limiting conditional fraction for globally primitive distinct positive tuples: outside-L primes impose the same Euler-product factor on every locally primitive chart (CRT for finite sets followed by the convergent sum of p^-13); coincidences have zero asymptotic density.

Replay: enumerate x=0,...,51479; b=x mod2; mask has bits [x%d==0 for d in D] followed by [x%p!=0 for p in P]. Histogram by b. To compute H_b(S), sum histogram entries with mask&S=0. Use the displayed formulas. Independently checked 23,760 literal rational unit-time left/right perturbations on randomly selected distinct speeds for N=3..25, using h=1/(3Nm_speed), where m_speed=max V. Each signed condition and slope formula agreed.

## Structural dictionary
* [Mixed residue-tree determinant budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-mixed-residue-tree-determinant-budget.md): named red/blue valuation shores cannot be pooled before computing the rank. Here signed contacts are the two shores; folding loses an entire derivative.
* [Two-owner Farey lattice](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s147-farey-double-owner-dictionary.md): named side slopes are exactly the extra datum needed beyond a pair of lattice owners. Our local theorem works even with many equal contact residues.
* [Three binding pair wall at 14](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s145-three-binding-pair-wall.md): three reflected pairs for the known tight configurations now become a necessary six-signed-residue constraint for *every* clean tight configuration.
* Peer [S20bc ternary thinning](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63) detects a dimension loss from merging signed/tied records. The analogous loss here is literal: one folded occupied slot cannot certify both one-sided derivatives.

**Frontier:** the signed saturation sharply reduces the clean branch; divisor-complete with a 14-multiple and the unrestricted covering-minimum 14/183 remain open. A bare equioscillation pair is not a global proof.
