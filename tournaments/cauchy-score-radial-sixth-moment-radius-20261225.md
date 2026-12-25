# Sharp radial sixth-moment radius for random tournament scores

Peer [Gaussian moment balls](https://github.com/eliottcassidy2000/each-problem/commit/d3d48a5ef89f5bd806392777ee23fb6d188fa429) asks how signed non-Gaussian moments constrain the radial shell. Using [exact triangle cumulants](https://github.com/eliottcassidy2000/each-problem/commit/8d15f16fc98bbc12e87cbdb1719f62c8f959d23c), one can solve the degree-six radial moment problem for tournament scores exactly.

Let S be the uniform tournament skew adjacency on n>=3 vertices and Z=S1/sqrt(n), in the zero-sum hyperplane. Write Y=||Z||². Its mean, variance, and third central moment are
[
 \mu=n-1,\quad \sigma^2=2(n-1)(n-2)/n,\quad
 \tau=8(n-1)(n-2)(n-4)/n^2.
]
Indeed Y=(n(n-1)+2W)/n for the signed wedge W. Here the non-Gaussian central moment is negative at n=3, zero at n=4, positive thereafter.

The least possible maximum squared radius among all nonnegative scalar laws realizing these three raw moments equals
[
 R^2=n-1+\frac{2(n-4)}n+
 \sqrt{\frac{2(n-1)(n-2)}n+\frac{4(n-4)^2}{n^2}}.
]
The extremal law is unique, with two radial shells at the same expression using + and - before the square root, and positive weights. A rotationally symmetric measure on the zero-sum hyperplane using these shells realizes these three *radial* moments, not necessarily the full tournament score tensor.

Proof: for any matching law, in the orthonormal polynomial basis 1,(Y-mu)/sigma, multiplication by Y compressed to degree <=1 is
[
 J=\begin{pmatrix}\mu&\sigma\\\sigma&\mu+\tau/\sigma^2\end{pmatrix}.
]
If Y<=R², positivity of E[(R²-Y)f(Y)^2] for all linear f gives J<=R² I; hence R²>=lambda_max(J). Positivity of Y for the original law likewise gives J>=0. Take the spectral law of J at its first basis vector: its first, second and third raw moments are mu, mu²+sigma², mu³+3mu sigma²+tau, by matrix multiplication. Both weights are positive since sigma>0, and both support sites nonnegative. This proves attainment. For equality, a top eigenvector defines a nonzero linear f with E[(R²-Y)f²]=0; therefore the support lies in {R²,root(f)}. The first two moments then force the same unique weights.

The Gaussian comparison in dimension d=n-1 is R_G²=n+1+sqrt(2n+2). The tournament radial radius is strictly smaller for every n>=3, since both the mean shift 2(n-4)/n and the variance/discriminant term are strictly below their Gaussian counterparts. At n=3 it is 8/3, the precise two-point law (zero with probability 1/4, 8/3 with probability 3/4). The n=4 tournament radial law is symmetric between 3±sqrt3 in the optimal degree-six radial replacement; this does not reproduce the actual score distribution.

Crosswalk: [height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md) makes a sharp positive moment bound; [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) warns that score points are discrete even when a moment-matching shell is continuous; [hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) distinguishes the rank-one radial observable from the whole tensor. The next burden is exact angular matching, not radial shell existence.
