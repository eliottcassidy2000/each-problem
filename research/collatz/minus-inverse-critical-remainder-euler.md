# The minus-rail renewal error reaches the critical ambient rate

The [cycle-rate renewal theorem](https://github.com/eliottcassidy2000/each-problem/commit/53a8bf701ee8348bb40c196804b0a0fbeed00d5c) gives an ambient inverse-mass upper rate 1/3+ε. The [translated packing result on either signed rail](https://github.com/eliottcassidy2000/each-problem/commit/4859844c384843ec61053a28c0f0ddf182e3fcbc) removes ε. For a positive odd fixed root y, the total mass of length-h nonrepeating backward words with weight 2^(−γE) is
[
 O_{y,\gamma}((1+h)3^{-h})\quad(\gamma=1),\qquad O_{y,\gamma}(3^{-\gamma h})\quad(\gamma>1).
]
This applies to all inverse words of a noncycle root, and to the departure terms of a cycle root, even when the departing word's last vertex is a multiple of 3. No lower bound or assertion of sharpness for noncycle roots is implied.

For a fixed word, the odd outside sites form a nonrepeating odd orbit segment in reverse order. Its associated shortcut segment is nonrepeating as well: any repeated interior even value would have the same next odd successor; if that successor is a boundary value it is still in the segment. In a cycle-departure word the endpoint on the cycle occurs only once. The signed packing bound with stride 1 gives an absolute upper bound on the sum of 1/x_i of these distinct odd sites by summing dyadic shells, since the exponent θ is strictly below 1. Consequently the exact telescope
    2^(−E)=(y/x_h)3^(−h) ∏_(i=1)^h (1−1/(3x_i))^(−1)
has product uniformly bounded: −log(1−1/(3x_i)) ≤ 1/(2x_i). This bound is independent of h and the word, not Dini convergence in a moving M. Distinct inverse words of a fixed length have distinct terminal vertices by forward determinism. For γ>1 sum x_h^(−γ) over every possible endpoint using the convergent ordinary zeta sum. For γ=1, truncate at E≤8h, apply x_h≤y·2^(8h), and sum reciprocals to get O_y(1+h). Above 8h, the previous unrestricted geometric Chernoff bound is [(1+√2)/16]^h=o(3^(−h)).

For a cycle with ρ=2^(−K/m)>1/3 this gives the same periodic constants as before at γ=1, but
    P_h(y)=ρ^h L_(h mod m)(y)+O_y((1+h)3^(−h)).
For γ>1 the same renewal argument with each word weight raised to γ gives periodic positive constants and error O_{y,γ}(3^(−γh)), with main rate ρ^γ. Specifically the errors are tails of the absolutely convergent renewal sums after dividing by ρ^(γh); the tail begins at h+1 and is geometric, with one linear factor only in the γ=1 case.

Three connections: [the bounded multiplicative correction](https://github.com/eliottcassidy2000/math/commit/5f7b27240c3d9ad83cb7289740793c67c9980e8d) supplies the summable mechanism on the plus rail; [the reciprocal shell integration boundary](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/collatz_reciprocal_selector_20261005.md) distinguishes the critical exponent from the summable endpoint case; [the translated short-return budget](https://github.com/eliottcassidy2000/each-problem/commit/db636db00eea993b78d35036da8f3768651a4603) uses the same bounded harmonic charge in a temporal setting. No cycle classification or convergence follows.
