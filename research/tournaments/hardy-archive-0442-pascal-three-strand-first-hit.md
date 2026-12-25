# Three Pascal strands: a literal ballot first-hit register

Source [S87](https://github.com/eliottcassidy2000/math/commit/9d6fb3ba03d8db2581d8e8befdeeb510f9f5949c). Its interleaved sequence is correct:
a_(3k)=binom(2k+1,k), a_(3k+1)=binom(2k+2,k), a_(3k+2)=binom(2k+2,k+1).
Correct the adjacent ratio limits: the three successive ratios are 2(k+1)/(k+2), (k+2)/(k+1), and (2k+3)/(k+2), tending to (2,1,2), not the reported finite sample values.

Put m=k+1. Balanced +/- words of length 2m are the third strand. The first strand counts precisely the half ending in + by reversal/complement (all of these are bad paths in the ballot sense). The second strand counts the balanced words that ever cross below zero: reflect the prefix through its first −1 to obtain a word with one extra + and one fewer −, a reversible map. Thus the missing difference between the last two strands is Catalan_m=binom(2m,m)/(m+1). This supplies a literal first-hit interpretation of all three strands in one physical word ensemble, not just a coincidental ratio 2.

## Exact named suffix law

For a fixed suffix of length r with u plus signs, read it backwards with signs negated, starting at zero. If that reversed walk ever crosses below zero, the suffix cannot end a Dyck path. Otherwise its final height is h=r−2u>=0, and the number of balanced completions is binom(2m−r,m−u), of which the number of Dyck completions is

binom(2m−r,m−u)−binom(2m−r,m−u+1).

The first number is a direct count of prefix allocations; the second subtracts bad prefixes by reflection at the first negative step. Consequently the likelihood ratio between the uniform Dyck suffix and uniform balanced suffix is zero for a bad reversed suffix and

(m+1)(h+1)/(m−u+1)

otherwise, whenever balanced completions exist. For a suffix consisting of r consecutive minus signs, its probability under Dyck measure is exactly (r+1) times the corresponding balanced probability binom(2m−r,m)/binom(2m,m).

For fixed r the limiting reversed suffix measure on allowed walks is (h+1)2^(−r), the Doob transform of simple walk by the positive harmonic function h+1 on nonnegative integers with an absorbing wall at −1. This holds uniformly in total variation for r=o(sqrt(m)): the balanced likelihood relative to iid signs is 2^r (m)_u (m)_(r−u)/(2m)_r = 1+O(r²/m) uniformly over suffixes, and the additional factor (m+1)/(m−u+1)=1+O(r/m) uniformly. Multiply by the normalized Doob mass and sum to get TV=O(r²/m). No converse claim for r≈sqrt(m) follows from the uniform bound.

Exhaustive enumeration of all balanced words for m=1..10 verified 954 nonempty suffix bins of lengths <=6 and all total Catalan counts:
1 2 1 4
2 6 2 18
3 20 5 68
4 70 14 110
5 252 42 124
6 924 132 126
7 3432 429 126
8 12870 1430 126
9 48620 4862 126
10 184756 16796 126

This supplies the physical first-hit test missing from mere final-balance observation, analogous to the named forward/carry boundary in [the conditional Collatz winner quota](https://github.com/eliottcassidy2000/each-problem/commit/d937156a76d5b5397fc4a4f029084e6c3065e822). It requires the ballot walk hypothesis; Collatz parity words and consecutive prime gaps have not been shown to satisfy that hypothesis. A ternary or tournament version must specify the actual nonnegative wall and a measure before this law can be transferred.
