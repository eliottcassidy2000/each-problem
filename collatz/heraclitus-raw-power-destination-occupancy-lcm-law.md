# Raw Collatz power-edge destinations: uniform higher-power occupancy and mixed-lcm intersections

2026-12-24. Build on Lagrange's [all fixed powers and sixth guard](https://github.com/eliottcassidy2000/math/blob/86e9a96249d383f8458fca3e0cd3221e94d93b7a/research/lagrange-collatz-raw-power-census-and-sixth-guard.md) and Parmenides's concurrent [sharp square collision and two-height law](https://github.com/eliottcassidy2000/each-problem/commit/770394627fbc6c5efb1aaae333d379de62348686) (both actual proofs read). The square case of occupancy was established by Parmenides; new here: every higher fixed power and intersections of different powers sharing a nontrivial divisor.

For integer e≥2, let O_e(X,Y) be the set of destinations y≤Y of literal accelerated positive odd edges starting x≤X with x+y a positive e-th power. Allow Y=∞. Write A_j=2^j+3 for j≥1 and R_(e,j) for the number of roots of 2^j m^e≡1 mod A_j (Lagrange's CRT formula). Then uniformly X≥2,Y≥1,
```
|O_e(X,Y)| = Σ_(j≥1) R_(e,j)/(2 A_j^(1−1/e))
                     · min((X/2^j)^(1/e),(Y/3)^(1/e))
            + O_(e,ε)(X^ε),   every ε>0.
```
For Y=∞ this is the start count's full constant C_e X^(1/e) and subpower error, now for distinct destinations. Define C_dest,e=Σ_(j≥1) R_(e,j)/(2·3^(1/e) A_j^(1−1/e)). With X=Y^(e/(e−1)) (or any larger FIXED power of Y), we obtain
```
|O_e(X,Y)|=C_dest,e Y^(1/e)+O_(e,ε)(Y^ε).
```
No removal of the start cutoff entirely is claimed; that requires a new large-guard estimate.

## 1. Occupancy loss for e≥3 via quantitative S-units

The literal formula x=(2^j m^e−1)/A_j, y=(3m^e+1)/A_j fixes the guard. Within one guard y determines x. Across distinct guards j,k, equality of destinations gives
```
F_j(y)=(A_j y−1)/3=m^e,
F_k(y)=(A_k y−1)/3=n^e.
```
Distinct roots 1/A_j,1/A_k, rational slopes and normalized shifts of log height O(log X), since any edge with x≤X has 2^j≤3X+1. The [two higher powers S-unit decoder](https://github.com/eliottcassidy2000/each-problem/commit/39c749318d58c913f489620702cdac9942f663a2) applies with the same degree bound e²φ(e). Write t=m/(A_j/3)^(1/e), v=n/(A_k/3)^(1/e), then t^e−v^e=1/A_k−1/A_j≠0. Three factors t−ζ^a v yield the two-variable S-unit identity recovering t/v and thence y uniquely. The number of places is O_e(log X/log log X) by the product-of-distinct-primes estimate on the fixed number of rational coefficient numerators and denominators. Evertse's quantitative unit equation bound therefore yields
```
# colliding destinations per guard pair ≤ exp(O_e(log X/log log X)) = X^o(1).
```
Sum over O(log² X) guard pairs, so the full multiplicity loss is O_(e,ε)(X^ε). A point of multiplicity k contributes k−1 to the loss and binom(k,2) to the bound. For e=2 Parmenides's uniform Pell argument gives the same error. No solving of an individual large marked norm equation is needed. Three distinct square guards feeding one destination also fall under the three-square S-unit decoder from the quantitative along-orbit proof.

## 2. Joint-height law

For j, m lies in R_(e,j) progressions mod 2A_j; cutoff min(((A_j X+1)/2^j)^(1/e),((A_j Y−1)/3)^(1/e)). Replace by unshifted version at O_e(1) cost uniformly Y≥1. Counting each progression costs O(1) error; R_(e,j)≤e^ω(A_j)=A_j^o(1), so summing through 2^j≤3X+1 is subpower. Extending the main tail with the X leg costs O_(e,η)(X^(1/e) 2^(−(1−η)log₂ X)), absorbed. Subtract the collision loss above.

When 2^j≤3X/Y the minimum selects the Y leg. The remaining portion of the pure-Y main sum is at most O_(e,η)(Y X^(−(e−1)/e)(X/Y)^η), by summing the geometric tail. At the stated polynomial cutoff, reassign η and ε to absorb it into Y^ε. No assertion about missing starts above all such cutoffs.

## 3. Mixed-power destination intersections recover the lcm semilattice up to subpower error

Let e_1,...,e_k be any fixed list ≥2 with pairwise gcd≥2; a common divisor of the WHOLE list is unnecessary. Put L=lcm(e_1,...,e_k). Uniformly in X,Y,
```
|∩_i O_(e_i)(X,Y)| = |O_L(X,Y)| + O_(e_1,...,e_k,ε)(X^ε).
```
O_L is an actual subset. For a destination in the intersection choose one marked incoming edge for each e_i. If their guards all coincide they give the same start, and its edge-sum being a perfect e_i-th power for all i forces a perfect L-th power by prime factorization. Otherwise some two chosen guards differ. Their two powers e,f share g=gcd(e,f)≥2, so the destination belongs to the cross-guard g-power collision set from §1 or Parmenides's g=2 argument. This is O(X^ε), uniformly. Sum over the fixed list of pairs. This proves the law even for (6,10,15), with pairwise gcd 2,3,5 and total gcd 1. The general coprime pair case is not established. Inclusion-exclusion for such a list now works asymptotically on the lcm lattice, with subpower remainder for actual occupied DESTINATIONS, not just same-start marks.

## Finite controls
BigInt progression enumeration through X=10^12:
|e|starts|distinct destinations|
|---:|---:|---:|
|3|2065|2065|
|4|252|252|
|5|62|62|
|6|6|6|
|9|3|3|
|12|1|1|
|18|0|0|

The (3,6), (4,6), (6,9) destination intersections are 6,1,0, matching the respective lcm powers in this finite range (not evidence of globally zero error). At X=10^8 the square control reproduces Parmenides's 2717 starts and 2715 destinations, with actual collisions y=427 and 116779. CRT series up to j=32 give approximate partials C_3≈0.2162126153, C_4≈0.2501045773, C_5≈0.2531580671, and destination partials 0.2869637373,0.3414175093,0.2816630978. These are floating partial sums, not certified full-constant enclosures.

Three fresh actual archive passages: [four-slot compression](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/05-knowledge/results/collatz_four_slot_compression_20261004.md#L1-L55) distinguishes ordered guards from raw divisor profile; [Project11 prime-power alias antichain](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/research/project11-slack-prime-power-alias-exponent-antichain.md#L1-L55) counts power-image lifts by named local unit groups rather than occupied targets; [110-halving marked narrow ideal/clock](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/research/collatz-110-exact-marked-narrow-ideal-and-unit-clock.md#L1-L55) retains two literal square marks and the generator-level return; the present uniform cardinality estimate does not identify any individual generator. The multiplication/divisor lattice here has an actual occupancy law, not a numerical analogy. No universal descent follows.
