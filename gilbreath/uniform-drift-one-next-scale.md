# Uniform next order for the near-opposite residue optimizer

Write L=log 3, A=-2 zeta(1/2)/(3 sqrt(pi)), and B=L(4-3L)/3. For steps (h+1,-h) modulo prime q, uniformly in the sequential sense h→∞, h=o(sqrt(q)), the killed Perron root satisfies

    q(2−rho) = L + A/sqrt(h) + B h²/q + o(h^(-1/2)+h²/q).

Together with the [leading-order optimizer window theorem](https://github.com/eliottcassidy2000/each-problem/commit/987a70dcda58c7cdcdb556b69616f96da1d823f1), this implies that every optimizing pair, rescaled to this window, has

    h ~ (A/(4B))^(2/5) q^(2/5).

The optimal scaled gap has next term (5A/4)(4B/A)^(1/5) q^(-1/5). These are statements about allowed residue words, not frequencies of actual prime gaps.

## A uniform contour through the matched window

Put H=h+1/2 and f(w)=exp((h+1)w)+exp(−hw)=2 exp(w/2) cosh(Hw). Let lambda=2−c/q with c in a fixed compact positive neighborhood of L, and set x0=epsilon h^(-3/2) for a sufficiently small absolute epsilon>0. In the annulus |Re w|≤x0, with w=x+i theta, −pi≤theta≤pi, there are exactly two poles of 1/(lambda−f(w)). They are real and near 0. On each boundary x=±x0,

    integral_{−pi}^{pi} |lambda−f(x+i theta)|^(-2) d theta = O(sqrt(h)).

Here are details of both assertions. Write H theta=2pi j+psi with |psi|≤pi. Outside a small fixed neighborhood of psi=0 the real part of f is uniformly below 2 (cos(theta/2) is nonnegative, and Hx=O(h^(-1/2))). For small psi the real deficit is at least C1 psi²−C2[(Hx)²+|x|+|2−lambda|], by absorbing the product |Hx psi| into a small fraction of psi². For j nonzero and psi²≥K |j|/h with large fixed K, this lower bound dominates psi²+|j|/h. Otherwise the imaginary term from sin(theta/2) cos(psi) has magnitude comparable to |j|/h, and its error from sinh(Hx) sin(psi) is O(epsilon sqrt(K|j|)/h). Take epsilon small after fixing K. This proves the lower bound |lambda−f| ≳ psi²+|j|/h throughout the nonzero j cells and in the entire annulus.

For j=0 and small |psi|, use f(w)=2+w+C_h w²+O(|w|³+h⁴|w|⁴) with C_h=(h+1/2)²+1/4. More explicitly the error from multiplying exp(w/2) and cosh(Hw) is O(h²|w|³+h⁴|w|⁴). It is a small fraction of h²|w|² when |Hw| is small. For |w|≥K0/h² with sufficiently large constant K0, the quadratic dominates |w| and c/q=o(h^(-2)); hence there are no roots there. On the circle |w|=K0/h², Rouche gives exactly two roots inside, because the quadratic still dominates. In the variable t=h²w the scaled equation h²(f(w)−lambda)=t+(C_h/h²)t²+c h²/q+o(1) has separated simple roots near 0 and −1; by reality and uniqueness in the two disjoint disks both are real. In particular the second lies at w=−(1+o(1))/h², and on the contour x=±x0 in the zero cell the denominator is ≳ (Hx0)²+psi².

Integrating these bounds costs O(h^(-1)(Hx0)^(-3))=O(sqrt(h)) in the zero cell, and O(h^(-1)(|j|/h)^(-3/2)) in each other cell, summable in j. They also give a uniform supremum O(h) for the unsubtracted inverse on both boundary circles.

## Separate the changing pole from the stable contour

As a function of z=exp(w), subtract the two simple pole principal parts of 1/(lambda−z^(h+1)−z^(−h)). The remainder is analytic on the above annulus and has supremum O(h^(3/2)) on its boundary circles: both residues are bounded and the pole-to-circle distances are of order x0. Its qth-root-of-unity average differs from its contour constant coefficient by O(h^(3/2) exp(−q x0)/(1−exp(−q x0))) via Laurent coefficient bounds. On the outer circle both subtracted poles have zero contour average. Changing lambda from 2 to 2−c/q changes the outer circle average by O(sqrt(h)/q), by differentiating under the integral and the squared-denominator estimate (which also holds on the intervening parameter segment).

The outer circle average at 2 is G_h/2−1, where G_h is the integer-walk Green return sum in the [fixed-step calculation](https://github.com/eliottcassidy2000/each-problem/commit/093570017341cf47f8b7f554a441a2fe764f0166): just above 2 the near-one root is outside the unit circle but inside this contour and contributes 1 in the limit. The other annular pole, at w=−(1+o(1))/h², contributes O(exp(−c0 q/h²)) to the discrete average. For the near-one pole use its exact contribution 1/[f'(w)(1−exp(−qw))].

Write eta=h²/q. Solving f(w)=2−c/q near 0 gives

    −q w = c+c² eta+o(eta),    1/f'(w) = 1+2c eta+o(eta).

Consequently the total averaged resolvent is, uniformly for c near L,

    G_h/2−1 − 1/(exp(c)−1)
    + eta [−2c/(exp(c)−1)+c² exp(c)/(exp(c)−1)²]
    + o(h^(-1/2)+eta).

The discarded errors above are all of this size: in particular exp(−c0 q/h²)=o(eta) and sqrt(h)/q=o(eta). For the Green sum, uniform Stirling gives G_h=3+zeta(1/2)/sqrt(pi h)+o(h^(-1/2)); subtract the integral from sum j^(-1/2)exp(−a j), a~1/(4h), and pass to the limit on the summable unit-interval differences, obtaining zeta(1/2). The first-order coefficient at c=L is −L+3L²/4 and the leading derivative is 3/4. The leading window theorem makes the actual Perron gap tend to L along the present sequences, so this expansion at its zero gives the displayed result.

Finally compare any optimizer to h=floor(q^(2/5)). The leading window theorem puts that optimizer in the range of this expansion, and the positivity of both terms forces h/q^(2/5) bounded above and away from 0. Optimizing the resulting function A/sqrt(t)+B t² on compact t ranges gives the unique minimizer and asserted minimum. This last step uses sequential uniformity, not an interchange of two iterated limits.
