# S20bc: actual ternary score-return law

Read [archived S20bc](https://github.com/eliottcassidy2000/math/commit/df5ae1208c752eded9348b39ec24dc8c25bf20b1), including its code, output and broadcast. The source reports 5/27 rather than 1/3 for a uniform ternary single-edge circular update at n=3. The exact all-order replacement is
[
 P_n={1over3}sum_{j=0}^{n-2}{n-2choose j}^2(1/3)^{2j}(2/3)^{2(n-2-j)}.
]
Here score means the unordered multiset of WIN COUNTS, exactly as in the source code. Draws are uniformly random, each pair outcome independently chosen; choose an edge and one of its two distinct replacement outcomes uniformly.

Proof: an update from draw to win or win to draw changes total wins by one, so cannot preserve the multiset. Only the reversal of a decisive arc can succeed, and this update has probability 1/3. Excluding the chosen edge, the two endpoints' win counts U,V are independent Bin(n-2,1/3) variables. Multiset cancellation of all unchanged vertices reduces the test to {U+1,V}={U,V+1}, equivalent to U=V. This proves the formula and recovers 5/27 at n=3. For n=2 the answer is 1/3. Named win counts never survive a nontrivial update.

Put k=n-2. The probability U=V is the coefficient of z^0 in ((2+z)(2+z^-1)/9)^k, hence P_n=(1/6pi) integral_{-pi}^pi ((5+4cos t)/9)^k dt. The integrand equals 1-2t^2/9+O(t^4) near zero and has absolute value bounded strictly below one away from zero. Gaussian rescaling yields P_n~1/sqrt(8 pi k), NOT k^-2/3/Gamma(1/3). More generally with decisive probability d and equally likely winner, and given the chosen pair is updated by a win/loss reversal of probability r independent of outside edges, the probability is r times a binomial collision with parameter d/2; the variance, not the alphabet cardinality, sets the exponent.

Corrections to source: strict path count in the otherwise transitive one-tie model is zero for adjacent vertices, one otherwise (the archive's table is correct and prose is false); weak count is 1+2^gap, including adjacent gap zero. The binary one-reversal formula is one at adjacent vertices. Weak paths always exist by orienting each tie arbitrarily and applying Redei. No unrestricted Chan-Pak claim follows.
