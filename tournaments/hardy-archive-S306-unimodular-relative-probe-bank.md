# S306: a unimodular minimal-exterior probe bank

Source [S306 exact visit hierarchy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session306_relative_isolators_20261113/RELATIVE.md). Exterior budget 2r detects at most r+1 ordered path-cover coordinates, and cyclic contexts attain this depth. Their top coefficient, however, is not optimally primitive. Combining the exact S299 petal expansion with a different literal probe gives a saturated triangular bank.

For each r≥1 take a root v, and r named outneighbors O and r named inneighbors I. Orient O→I precisely on one specified perfect matching; all other cross arcs go I→O. Within each shore use a transitive order. Let Q_r be this tournament, and Q_0 the root alone. The context is strong for r≥1: v→O_i→I_i→v reaches every vertex. It has matching number r and exactly one perfect matching.

For exterior skeleton count a_k(Q_r), each of k−1 excursions between root visits is at least two vertices long, so a_k=0 for k>r+1. At maximum k=r+1 every excursion uses precisely two vertices and together they use all 2r outsiders; there are no prefix/suffix outsiders. It follows for ANY 2r-vertex exterior allowing r+1 slots that
```
a_(r+1)=r! * (number of perfect matchings of its O→I crossing graph).
```
Such contexts must have r vertices in each shore. Positive top coefficients are therefore at least r!, with equality in Q_r. Complete crossing gives (r!)² instead. Our smaller diagonal is best possible at the minimum exterior budget, and every row has an actual strong probe.

For all other coefficients, S299's unordered disjoint excursion argument gives (k−1)!|a_k. Define weighted path-cover coordinates U_k=(k−1)!F_k(C), including U_1=H(C). The physical readings h_r=H(Q_r[v←C]) obey
```
h_r = Σ_{k=1}^{r+1} L_(r,k) U_k, L_(r,k)=a_k/(k−1)!.
```
For r=0..R this integer matrix is lower triangular with diagonal 1. Hence the weighted bank is unimodular: read h0 first, then h_r minus its exact known lower terms to recover U_(r+1). It works over EVERY modulus without division. This is stronger than recovering ordinary F coordinates rationally, but it is the weighted coordinates that are reconstructed modulo an integer: unweighting may be impossible at primes dividing (k−1)!. The normalized rational version divides all h_r and U_k by H(C); modular division by H requires a unit. The bank uses the smallest possible maximum number of exterior vertices for this depth, and R+1 scalar reads, the full dimension of the universal linear coordinate problem. It does not presume every arbitrary coordinate vector is physically realizable.

Literal repeated-slot DP at r=1..5:
```json
[{"r":1,"a":[3,1],"norm":[3,1]},{"r":2,"a":[13,10,2],"norm":[13,10,1]},{"r":3,"a":[91,101,44,6],"norm":[91,101,22,1]},{"r":4,"a":[877,1250,822,240,24],"norm":[877,1250,411,40,1]},{"r":5,"a":[10883,18885,16384,7332,1560,120],"norm":[10883,18885,8192,1222,65,1]}]
```
The weighted diagonals are all 1. At r=2 the ordinary cyclic probe would have top coefficient 4, ours 2; r=5 is 120 instead of 14400.

Archive roots: S299 rooted petal factorization; S306 matched relative isolators; S293 factorial context ideals. Cauchy's S294 central-factorial basis diagonalizes another integral context bank, while Parmenides' rainbow swap cube can leave index three: here the named perfect-matching test shows directly why no further index survives in this particular weighted basis. Not arbitrary tournament reconstruction, nor a repeatable Chan–Pak repair across all charts.
