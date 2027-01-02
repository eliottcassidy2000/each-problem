# The S93 divisor-loaded tower has logarithmic denominator complexity

Sources: [S93 checkpoint](https://github.com/eliottcassidy2000/math/commit/bb103aac6369a71190fed2ff580d1b545732a094) and its [actual bounded-denominator obstruction program](https://github.com/eliottcassidy2000/math/blob/bb103aac6369a71190fed2ff580d1b545732a094/04-computation/lrc14_covering_bounded_denominator_obstruction_codex_s93.py). It constructs primitive covering 13-sets E ∪ {W}, E={1,...,11,13}, W=84m, and disproves an absolute denominator cap. Here is a complementary exact prime-grid classification and optimal-order adaptive cap for this family.

## Proposition
For every prime p>30000 and every integer W, the p-grid contains a level-1/14 witness for E ∪ {W} if and only if
    W mod p is not in {0, ±12, ±24}.
Consequently the least rational witness denominator for W=84m is O(log W), uniformly in m>=1. This order cannot be improved uniformly; the S93 lcm construction has least denominator at least (1-o(1)) log W. More precisely the above construction gives an upper bound (5+o(1)) log W as W→∞. These statements are only about this fixed-base tower.

### Exact base cells
On [0,1/2] the closed good set of E consists of the intervals
    [15/182,13/154], [29/70,41/98]
and the isolated points 1/14, 3/14, 5/14. To verify this finite identity without plotting: collect 0 and 1 and the reduced fractions (14k±1)/(14v) mod 1 for v in E, 0<=k<v. Sort by rational cross multiplication. Test each endpoint and each cell midpoint using 14 min(va mod d,d-va mod d)>=d. Retain the two cells and three isolated points on the half-circle as stated; reflect for the rest. The first interval is also proved directly: its length is 2/1001, all speeds 1..11 have fractional phase between 1/14 and 13/14, and 13x has fractional phase between 1/14 and 13/14.

Both 12 and 24 send *both closed intervals* entirely into the strict bad arc: multiply their endpoints and subtract the nearest integer (1,5 for 12; 2,10 for 24). Thus the only level-1/14 times for either augmented family are the six unit fractions a/14, a=1,3,5,9,11,13, which all meet the augmented constraint. No such time belongs to a prime grid with p>30000. The zero residue fails identically.

### All other residues
Replace W by its absolute least residue r modulo p, 1<=r<=p/2. Suppose all grid points in the first base interval fail the outsider. There are N consecutive grid numerators with N-1>=2p/1001-2. The outsiders' signed fractional phases lie in (-1/14,1/14); consecutive differences are congruent to r/p and have absolute value <1/7. Since 0<r/p<=1/2, their actual difference must equal r/p. Thus (N-1)r/p<1/7 and r<1/[7(2/1001-2/p)]<80. This argument includes exact threshold equality (a boundary point is safe, not bad).

For every positive integer r<=80 not divisible by 12, t=1/12 has clearance at least 1/12 for E and r. The remaining r other than 12,24 are four explicit strict witnesses, with denominator 10000:
   
| r | numerator a | min_v(14 min(va mod 10000,10000-va mod 10000)-10000) |
|--:|--:|--:|
|36|4146|220|
|48|4151|528|
|60|4153|710|
|72|4155|850|

The minimum clearance gain in this bank is 220/140000. Rounding the chosen time to the nearest p-grid point loses at most 80/(2p), strictly less than that gain for p>30000. For r not divisible by 12, the same rounding loses less than the gain 1/84. The rounded point is therefore safe. This proves the converse, including all large p, with no statistical approximation.

### Optimal scale for the actual tower
For W=84m, A=W(W²-12²)(W²-24²) is nonzero and a prime above the cutoff not dividing A gives a witness. Let p be the least such prime. The product of all primes between 30000 and p (exclusive) divides A. The classical prime number theorem in Chebyshev form, θ(x)=Σ_{q<=x prime} log q ~ x, yields p<= (5+o(1)) log W (if p stays bounded the inequality is immediate). Equivalently one can use the explicit finite primorial criterion: choose X with product_{30000<q<=X} q > |A|, then some prime q<=X works. For S93's W_B=84 lcm(1,...,B), no denominator D<=B works and log W_B=log84+ψ(B)~B by the same theorem. Hence the worst-case logarithmic order is sharp along actual covering rows. This is not a denominator bound for arbitrary primitive covering sets.

## Independent exact replay
The base-cell formula was recomputed from the literal threshold endpoint bank. For r=12 and 24 the full-circle banks have 178 and 202 endpoints respectively, with zero positive-length safe cells and precisely six safe points, as asserted. Direct grid checks at primes 30011, 30013, 40009, 65537 (prime by trial division), testing all least nonnegative residues r<=p/2 against every available base-good witness up to first success, gave exactly {0,12,24} failures each time. 82,787 residue cases, 105,103 exact outsider tests. The prime-cutoff proof above is independent of these finite controls.
