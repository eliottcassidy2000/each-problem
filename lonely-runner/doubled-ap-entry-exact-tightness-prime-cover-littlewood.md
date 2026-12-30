# Every doubled-entry perturbation of the arithmetic progression: exact tightness criterion

Archive [S608, HYP-2170](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68957-L68962) conjectures a generalization of the n=14 tight swap 12→24. The full all-order doubled-entry family has an exact prime-cover classification.

For integer n≥3, ceil(n/2)≤a≤n−1, define V={1,...,n−1} minus a, plus 2a; h=n−a. Then M(V)=max_t min_{v∈V}||vt||≥1/n. More precisely:

* If a<2h, the inequality is strict.
* If a≥2h, the inequality is strict **iff** at least one integer in [h,2h−1] is coprime to a.
* Hence the tight cases are exactly a≥2h and every number in [h,2h−1] shares a prime factor with a.

This proves the lower bound across the entire family, not the full Lonely Runner conjecture.

Proof. First n≥4. If a>n/2 then 1/n is a weak witness because no entry is divisible by n. If a=n/2 the strict construction below gives a witness. To classify strictness, suppose t is strictly safe for every speed except the deleted a in the original progression and also for 2a. By the exact pigeonhole AP bound, some original speed has distance≤1/n, and it must be a. Write at=p+ε where |ε|≤1/n. By negation assume ε≥0. Since ||2at||=2ε for ε≤1/n≤1/4, strictness requires ε>1/(2n). If gcd(p,a)=g>1, the original speed a/g, still present, has phase distance ε/g≤1/n, impossible. Therefore p is a unit mod a.

Let b in 1..a−1 be the unique residue bp≡−1 mod a. The largest retained original speed with that residue is B=b+a when b≤h−1, and B=b otherwise. For any retained original speed k≤n−1, k is not divisible by a. Its fractional phase is (j+kε)/a with j=kp mod a∈1..a−1 and 0≤kε<1. The lower distance to 0 is at least1/a>1/n; the upper distance to 1 is >1/a if j≤a−2. Only residue j=a−1 creates a restriction, exactly 1−kε>a/n or kε<h/n. Thus all original retained speeds are strictly safe iff Bε<h/n. In combination with the doubled runner, strictness is possible iff a unit b exists with B<2h. Conversely choose ε strictly between 1/(2n) and min(1/n,h/(nB)); p is the negative modular inverse of b. Such ε gives an actual strict witness. For a≥2h, b<h makes B≥a+1>2h. All b from h through 2h−1 satisfy b<a and B=b; hence the stated criterion.

If a≤2h−2, choose b=1, so B≤a+1<2h; if a=2h−1, choose b=h, coprime to a and lying in 1..a−1 for h≥2. If h=1, a=1 would violate n≥3, so no special case. For n=3 the only doubled tuple is {1,4}, strict at t=2/5, and h=1,a=2 passes the criterion. For n=4,a=2, the single residue +1 equals −1 mod2; the actual upper-distance check above still applies and yields B=3<4. (Explicit t=3/7.) This completes all orders and covers equality.

## Prime-cover and finite-to-infinite transition

For h=1 the interval contains1, so all swaps strict. For h=2, a≥4, the interval is {2,3}; tight iff 6|a, i.e. n≡2 modulo6. This gives precisely the archived n=8,14 pattern and predicts n=20,26,... . For h=3 the interval {3,4,5} is fully covered iff 30|a: n≡3 mod30 (n≥33). For h=4, interval {4,5,6,7}, fully covered iff 70|a. For each fixed h≥2 there are infinitely many such tight cases, e.g. a any sufficiently large multiple of lcm(h,h+1,...,2h−1). The exact cutoff a≥2h is purely geometric; the remaining obstruction is a named coprimality cover, not unexplained numerical aberration. In fact strictness depends only on the primes ≤2h−1 dividing a within this particular family, while [S607 shows](https://github.com/eliottcassidy2000/proven-conjectures/commit/ebb72edf04078b2b3b0e9c485bc613842cf4328e) fixed residue types cannot decide strictness of completely unrestricted tuples.

Archival bridges: [finite pigeonhole orbit pivot](https://github.com/eliottcassidy2000/proven-conjectures/commit/918b9375f42f1d107d0aabe6978630364ced9951), [actual valuation-chain exact independence](https://github.com/eliottcassidy2000/proven-conjectures/commit/50ca49e7390b53e5b8a3f0f2899e69761384f932), prior AP shape and named antipodal residue marks. This is a complete infinite one-doubling stratum; it does not classify arbitrary one-swaps, two-swaps or unrestricted LRC.

## Exact optimum, not only tightness

Define B_min=min_{1≤b<a,gcd(a,b)=1} [b+a·1(b<h)]. Then the full maximum is M(V)=max(1/n, 2/(2a+B_min)). Indeed any strict-above-1/n witness has the previous representation, hence its minimum is bounded by min(2ε,(1−Bε)/a), whose maximum over real ε is 2/(2a+B). This upper bound remains valid for n=3 because ||2at||≤2ε even beyond 1/4. When the candidate exceeds 1/n, choose ε=1/(2a+B_min)≤1/n, actually ≤1/5 for all n≥3 (2a+B_min≥5). The doubled distance is exactly2ε, the negative residue B_min has precisely the same distance; all other negative residues have at least that distance and all positive/interior residues have distance≥1/a, which exceeds 2/(2a+B_min). Thus the candidate attains the bound. If it does not exceed 1/n, the already-proved weak witness attains 1/n. The optimum numerator is a rational pinch and construction supplies it by p≡−b^{-1} mod a. The exact gap is driven by the first coprime representative after the deleted speed's complementary interval, not just a Boolean obstruction.

Exact pinch replay n=3..70, 1,224 doubled-entry cases, all weak witnesses and tight/strict classifications agree. Exactly 13 tight: (8,6),(14,12),(20,18),(26,24),(32,30),(33,30),(38,36),(44,42),(50,48),(56,54),(62,60),(63,60),(68,66).