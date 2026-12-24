# S239: exact spread coverage can lie on either side of iid

Rotation 89/5047, index 3653. [Opus July 11 S239](https://github.com/eliottcassidy2000/math/commit/dad215e6e0c0ea06d307c7b0544cf0d701b2d63e) proposes that spread divisor-complete families cover like iid and that a continuous AP inverse theorem would automatically prove a finite bounded-ruler disjunction. The latter is false by CRT, independently of continuous maximal-coverage claims. Here we strengthen that separation: in a SINGLE common residue class, no three-term AP, no live multiplier in any prescribed finite bank, one can have **exact** real safe mass greater than, equal to, or smaller than iid, without a limiting approximation. No claim against the unrestricted lonely runner conjecture or that AP maximization of real coverage is false.

## Pair gate at every integer ratio

Let delta=1/14 and G_b = measure{x in R/Z : ||x||>=delta and ||bx||>=delta}, integer b>=2. Write b=14m+r, 0<=r<14. By inclusion-exclusion the pair good mass is 1-4delta plus the intersection of the two bad arcs. On the lifted first bad interval [-delta,delta], change variable y=bx. The interval [-b/14,b/14] contains m complete periods on each half; each supplies length 2delta. The residual half interval [0,r/14] supplies length delta when r!=0 (up to measure-zero endpoints), zero when r=0. Hence
```
G_b = 5/7 + (2m + 1[r>0])/(7b).
G_b - (6/7)^2 = 0 if r=0,
                   (7-r)/(49b) if 1<=r<=13.
```
This gives exact sign reversal at r=7. Among b>=2, maximum G_b=11/14 uniquely at b=2, minimum G_b=66/91 uniquely at b=13; comparison is immediate from the residue formula (adding14 to a fixed r decreases absolute deviation). 199 exact interval endpoint checks ratios2..200.

## Exact physical product, not asymptotic equidistribution

Fix ANY finite denominator bank Q, take a positive L divisible by14 and every q in Q. Choose ratios b_0,...,b_5>=2. Choose integer radix N divisible by all 14 b_j, large enough (e.g. N>4 max b_j), and make V the actual 13 distinct positive speeds
```
{1} union { L N^j, b_j L N^j : j=0,...,5 }.
```
These are primitive because 1 is a member; divisor-complete because L is a member. Every bank q divides 12 speeds, so no live multiplier at any such q (even zero-clear signed ledger). The entire residue vector modulo L, in the sorted order, is (1,0,...,0) independently of N or ratios. There is no three-term AP: one involving the singleton1 is impossible modulo L>=14. For three large speeds, cancel the highest degree coefficient in an equation x+z=2y. If only one highest power occurs, dominance excludes cancellation since N>4 max b_j. Two highest powers on one side can't cancel; one highest on each side could cancel exactly only by a 2:1 pair, leaving a positive third term equal to zero, impossible. Three highest terms can't occur since each scale has only two speeds. Thus longest AP exactly2.

Let A(t)=1[||t||>=1/14] be singleton safety. Conditional on A(t)=1, the variable y={L t} is **exactly uniform**, not just asymptotically uniform: [1/14,13/14] is a union of whole 1/L cells. For each j the two pair gates depend on {N^j y}; all its discontinuities have denominators dividing 14 b_j, hence lie on the 1/N grid. Off a null set, pair safety is a function of exactly the (j+1)-th base-N digit of y. The six digits are independent uniform digits of the actual Haar scalar y. Therefore the entire real safe mass is exactly
```
mu(V)=(6/7) * product_{j=0}^5 G_{b_j}.
```
No fictitious independent torus coordinates or limiting large scales are used. Selecting any subcollection of gates gives the corresponding exact joint product too. Conditional independence comes from the actual base-N digit allocation; the two runners inside a pair need not be independent.

For all six ratios equal b:
b | pair good mass | entire safe mass | decimal
---|---|---|---
2 |11/14|5314683/26353376|0.2016699112857495
7 |36/49|13060694016/96889010407|0.13480057192385564
13 |66/91|495923700096/3975084764287|0.12475801888590732

The iid 13-runner safe mass is (6/7)^13=0.13480057192385564. The same residue class and same absence of 3AP admit both increased and decreased real coverage (coverage=1-safe mass), as well as iid equality. The ratio2 family fails the claimed equality to iid by a substantial amount, and the ratio13 family is an exact non-AP example of *better* than iid coverage. All are safely above zero, so none is a covering counterexample.

One may also use a common choice N divisible by 14*lcm(2,7,13) and L arbitrary as specified, so the three explicit constructions share the same radix, bank, rank order, primitivity and divisor masks. The exact real safe mass varies independently of every finite bank.

## Even finite dissociation does not force exact iid

Let R be any prescribed positive coefficient bound. Choose L>R and b_j>R in desired residue classes r=1,7,13 modulo14; choose N>2R(1+max b_j)+1 and divisible by 14 b_j. No nonzero homogeneous relation among the 13 labelled speeds with absolute coefficients <=R exists: reduction mod L forces the singleton coefficient zero; in base N, each paired coefficient u_j+b_j v_j has magnitude <=R(1+b_j). Highest digit dominates the entire lower sum by the radix bound. All such coefficients must vanish, then b_j>R forces u_j=v_j=0. Nevertheless the exact signed deviation of each G_b from iid still occurs, positive, zero or negative according to r. Deviations vanish as ratios grow, consistent with quantitative equidistribution for large dissociation, but exact equality/ordering cannot be asserted from a finite no-relation test.

In particular a continuous unique AP coverage maximizer, if proved, would not imply a fixed finite-grid positive-live theorem: these non-AP, arbitrarily finitely dissociated families have continuous strict safe mass while every chosen bank fails. This corrects the source's claimed logical unification. The continuous and finite-grid goals require different information; a height-dependent grid or genuinely new theorem is needed.

## Three archive roots and peer connection

- [Marked Markov seam and truncation tower](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-markov-seam-and-truncation-tower.md): equal quotients can hide different joint integral images. Here identical finite CRT rows conceal different pair correlations and real safe mass, while digit-level maps give exact synchronization.
- [S156 seven fast clocks and Toeplitz plateau](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s156-seven-fast-clocks-toeplitz-plateau.md): bounded-degree readouts can miss physical safety; our exact finite-bank indistinguishability is the complementary obstruction. We do not assert its frequency-energy formula for these pair-gate models.
- [27 adjacent fold vs cubic-line marking](https://github.com/eliottcassidy2000/numerology/blob/main/27/gauss-adjacent-fold-deficit-vs-cubic-line-marking.md): the two labelled fold entrance times distinguish a trajectory from its deficit; similarly b mod14 determines the sign of pair redundancy, not the mere fact of a relation. The cubic-surface 27 echo is independent.
- [Peer S189 exact two-scale barcode fusion](https://github.com/eliottcassidy2000/each-problem/commit/b37dc9e6a12de1a8e37a29f9e8172c3636655891) gives a periodic endpoint-mass correction for slow/fast sets. Our divisibility of the radix eliminates the correction exactly using digit partition; a more general barcode comparison would have to retain actual endpoint fragments. [S314 two-scale Gaussian law](https://github.com/eliottcassidy2000/each-problem/commit/007e2978d8778ed20684b12d1f9ca71d75e02d88) provides a contrasting asymptotic independence theorem; here independence is strictly exact only across the specified gates.

This is a family of literal finite-bank failures with exactly known positive real mass, not a solution of LRC.
