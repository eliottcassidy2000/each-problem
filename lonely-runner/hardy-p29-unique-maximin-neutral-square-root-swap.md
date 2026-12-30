# Why 29 is isolated in the half-prime square-root swap family

This is a new global distinction for the source's [2/29 nonlocal safe shelf](https://github.com/eliottcassidy2000/proven-conjectures/commit/117a0281a37719d60fbf6816d58f412cbea67d2d). The [earlier −29/16 rational cycle chart](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tournament_rational_cycle_bijections_20261207/README.md) and Hadamard's [order-four local observation](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798664079379959) identify the new times as ±12/29, the two roots of −1 modulo29. We show that the equal-maximin condition itself singles out 29 in an infinite, precisely defined family. This is not the general Lonely Runner problem.

## Setup and exact global maximin

Take prime p≡1 mod4, p≥13, and an integer a satisfying a²≡−1 mod p and p/4<a<p/2. Require a≤N=(p−3)/2. Let
    A={1,...,N}, B=A−{a}+{2a}, c=p−2a, h=(c−1)/2.
Then a>N/2, N+1−a=h≥1, p divides c²+4, and a≤(c²+4−c)/2=2h²+h+2.

Let e be the least integer coprime to a in [h,N]. The ordinary AP A has M_A=1/(N+1)=2/(p−1): use the pigeonhole bound on 0,t,...,Nt and t=1/(N+1). The new bank B keeps the safe time 1/(N+1), because 2a lies strictly between N+1 and 2(N+1), never their integer multiple. The exact one-hole high-shelf theorem from [Gauss's S5 source](https://github.com/eliottcassidy2000/each-problem/commit/8830eca84858dc6eeff4a5c8ad95416305623c82) applies with j=a and W=2a, since W is a multiple of the missing speed. Its derivation of the shelf does NOT require the additional inclusive-covering condition W divisible by N+1. Specifically any clearance >1/(N+1) must be near a reduced r/a. The one-sided core bound is 1/a−s u for s a residue unit in [h,N], where u is displacement from r/a in the indicated direction. Intersect with the W-speed tent, whose first rising branch is Wu. The best high peak is 2/(2a+e) if that exceeds 1/(N+1); all later tent periods give no larger peak. Equivalently
    M_B=max(2/(p−1), 2/(2a+e)).
The extra high peak exists iff e<2h=c−1. This is an exact global maximin law, not just an expansion around a/p.

## All-order uniqueness of p=29

For h≥9, Ramanujan's 1919 theorem gives at least three primes in (h,2h] (his first thresholds 2,11,17,29,41 are explicit in [original paper, equation (18)](https://ramanujan.sirinudi.org/Volumes/published/ram24.pdf)). Since 2h is composite, all three are in [h,2h−1]⊂[h,N] (the latter because a>p/4 implies a>h). Their product exceeds h³>2h²+h+2≥a. They cannot all divide a. At least one is a unit modulo a, whence e≤2h−1<2h. Consequently B has strictly larger maximin than A whenever h≥9.

The remaining eight possible h are a literal finite factor check of c²+4; p>2c is forced by a>p/4. The complete admissible list is:

|h|c|c²+4|p|a|e|2h|
|---:|---:|---:|---:|---:|---:|---:|
|1|3|13|13|5|1|2|
|2|5|29|29|12|5|4|
|3|7|53|53|23|3|6|
|4|9|85|none||||
|5|11|125|none||||
|6|13|173|173|80|7|12|
|7|15|229|229|107|7|14|
|8|17|293|293|138|11|16|

Only h=2 gives e≥2h. Therefore in this entire prime-square-root-of-minus-one swap family, **p=29,a=12 is uniquely maximin-neutral**. At every other admissible p the replacement creates a higher maximin than the AP baseline, so the two safe sets cannot first separate at the lower remote level 2/p. This isolates 29 by a genuine prime-interval argument in addition to the source's exact local geometry. It is not a proof that equal maximin happens only at 29 among arbitrary one-hole runner banks.

## Local 2/p shelf and the order-five numerical echo

For every p in the family, at t=a/p the deleted speed a hits distance1/p (because a²≡−1), and exactly the two retained speeds p−2a=c and 2a hit the threshold2/p with opposite slopes +c and −2a. All other retained speeds in B lie at least3/p away, since the half-range contains at most one representative of each ± residue. Thus in a sufficiently small neighborhood of that peak the local added interval length is (1/c+1/(2a))(2/p−θ), mirrored at 1−a/p. The doubled coefficient is p/(ac). At 29 that is 29/60, and Littlewood's reviewed certificate proves the entire global shelf 2/31<θ<2/29 contains precisely this difference. For other p one must not confuse this local shelf with the first global split.

Since p−2a=5 at the unique maximin-neutral p29, exactly the speed5 is the opposite active wall to24. The field F29× has order28 and 12 primitive elements, while the old quadratic x²−29/16 reduces to squaring, with order4 pair 12,17 reaching −1 then1. The twelve primitive states (φ(28)=12) and twelve unlabeled order-five tournament classes are an exact count echo in distinct carriers. The primitive state converse/negation action is not the tournament class converse; no equivalence claimed. The fact 29 is also Ramanujan's fourth prime-interval threshold is a numerical echo of a theorem actually used here (the third threshold17 suffices for the exclusion), not a reason to identify the two sequences.

## Checks and source lenses

Exact rational full tent-breakpoint comparisons for the admissible primes ≤239 (12 banks) verified the maximin formula and local peaks; 29 alone was neutral. Independently scanned all primes p≡1 mod4≤2,000,000, using a quadratic nonresidue b and a=min(b^((p−1)/4),p−b^((p−1)/4)) modulo p, requiring p/4<a≤(p−3)/2. 37,357 admissible primes, only 29 passed e≥c−1. Integer products in this modular scan stay below 2^53 and gcd tests are exact. The infinite proof rests on the prime interval lemma and the eight-factor check, not the scan.

Three archive lenses: [Paley/29 rational cycle chart](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tournament_rational_cycle_bijections_20261207/README.md) retains the actual order-four branch; [old mod-29 Fibonacci clock](https://github.com/eliottcassidy2000/math/commit/f710e40cfbf469ade0db4a9fa61dd52133be2ff5) distinguishes the seven-order eigenline; [one-hole Farey slope](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lonely_profile_farey_slope_klein.py) keeps the literal owner. The [reviewed 2/29 shelf](https://github.com/eliottcassidy2000/proven-conjectures/commit/117a0281a37719d60fbf6816d58f412cbea67d2d) supplies the precise two new intervals at the exceptional prime. This is a finite/infinite family classification of the swap experiment, not an unrestricted lonely runner, tournament enumeration or Collatz result.
