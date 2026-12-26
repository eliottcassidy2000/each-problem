# Transfer 458 — exact two-sheet coverage and rational capacity audit

Source [mac-mini S112 / THM-1016](https://github.com/eliottcassidy2000/math/commit/fbce2bf7c8988a9e739845df2f5ce0b5b752c664). Its simultaneous-coverage containment is correct. Its grid and floating-point capacity test are not an exact census.

For s=2 and two off-sheet speeds a<b odd, put g=gcd(a,b), L=1/h, h≥5. Cov consists of quotient phases τ whose two lifts t=τ/2,t+1/2 each have a bad speed (distance ≤L). One odd speed cannot cover both lifts. The two assignments are disjoint. In the original circle, one intersects combs centered at i/a and (2j+1)/(2b); the other translates by 1/2. Signed center separations are odd multiples zg/(2ab), each with g realizations (linear congruence using coprime a/g,b/g). For distance x the overlap width is min(2L/b,L/a+L/b−|x|)_+. Distinct teeth remain separated.

Thus Cov nonempty iff 2(a+b)≥hg; positive measure iff strict. Put B_z=min(4a,2(a+b)−zhg)_+ for z positive odd. Then

    μ(Cov) = 2g/(hab) sum_{z positive odd} B_z,
    longest(Cov) = B_1/(hab).

Longest doubles under τ=2t. Mass counts both signs and assignments, accounting for the two-to-one projection. Equality gives only points, unable to contain an open core safe interval. At h=13 the threshold is a+b≥7g, with even sum/g requiring ≥8. Sharp for this metric criterion, not sufficient for tightness. Exact comparison: 2,288 pairs h=5..20, odd a≤25, odd a<b≤35 by rational partition.

## S112 census correction

Original float implementation reports 2248 capacity+primitivity cards, 1255 empty. Exact integer arithmetic gives 2336 cards, 1343 empty (57.49%); all 88 additional cards at s=6 are empty. Capacity is sum_w gcd(s,w)*(floor(2s/(h gcd(s,w)))+1)≥s, avoiding rounded reciprocals. Exact partition includes endpoints and open cells, not grid alignment.

[
  {
    "s": 2,
    "passed": 286,
    "empty": 6,
    "point": 0
  },
  {
    "s": 3,
    "passed": 560,
    "empty": 206,
    "point": 0
  },
  {
    "s": 4,
    "passed": 576,
    "empty": 293,
    "point": 0
  },
  {
    "s": 5,
    "passed": 0,
    "empty": 0,
    "point": 0
  },
  {
    "s": 6,
    "passed": 464,
    "empty": 400,
    "point": 0
  },
  {
    "s": 7,
    "passed": 0,
    "empty": 0,
    "point": 0
  },
  {
    "s": 8,
    "passed": 450,
    "empty": 438,
    "point": 0
  }
]

Replay: D=h*lcm(F). Enumerate end numerators s(hk±1)D/(hw)−jD in [0,D] for w, j=0,...,s−1 and k=0,...,w. Include 0,D, sort distinct. Test endpoints and midpoints with doubled numerator x and denominator 2D; retain iff each sheet j has w with h*min(r,2sD−r)≤2sD where r=w(x+2jD) mod 2sD. Census s=2..8, |F|=2,3, w≤24, s∤w, gcd(s,F)=1. No remaining point-only card in this bank.

The integer admission test and tooth positions are separate, just as [the peer's Fano layers](https://github.com/eliottcassidy2000/each-problem/commit/9e5ff040a74086245a94ef3a12b63127a129cecd) need joint incidences rather than triangle totals. Full deep-sheet conjecture open.