# Rank four suffices for 1/13 on the thirteen-coordinate torus

Let $H\le(\mathbb R/\mathbb Z)^{13}$ be a closed connected subgroup of dimension $d\ge4$, each coordinate projection onto. Then
$$\max_{x\in H}\min_i\|x_i\|\ge 1/13.$$
Thus the strict margin over $1/14$ is at least $1/182$. This sharpens the [prime-digit rank-seven criterion](https://github.com/eliottcassidy2000/each-problem/commit/d2d74d26863fe67bbe2ac31c5e233a28a9368f04). It uses the [Sungkawichai–Trakulthongchai computer-assisted result for up to twelve moving speeds](https://arxiv.org/abs/2604.23906v3) and [Blokhuis's prime-plane blocking-set theorem](https://research.tue.nl/p/en/research-outputs/on-the-size-of-a-blocking-set-in-pg2p). It does not assume a result for thirteen moving speeds.

## Freeze a flat, not a digit order

Write the thirteen characters as nonzero integer rows on $\mathbb T^d$. They span modulo 13: otherwise a nonzero 13-torsion point would map to zero under the embedding. Count rows with their labels even if they coincide after reduction. For a proper subspace $V$ of the mod-13 dual space let $f(V)$ be the number of rows in it, including every zero reduction.

Choose a base point making those $f(V)\le12$ phases safe at threshold $1/13$. Indeed restrict to an integer line not annihilated by any of these actual rows and apply the smaller runner theorem to the resulting speeds, taking absolute values, deleting repetitions and padding if necessary. For the empty bank use zero. Now translate by $u/13$ for $u\in V^\perp$. All those phases stay **exactly fixed**. Every remaining row forbids at most two values of a nonzero linear functional on $V^\perp$, since the forbidden arc is open of length $2/13$. There is no requirement that its offset be zero.

* If some proper $V$ has $f(V)\ge7$, at most six rows move. The union bound gives failure probability at most $12/13$.
* Suppose now every proper flat has at most six rows. If some codimension-two $V$ has $f(V)\ge4$, at most nine rows move on an affine plane. The resulting at most 18 forbidden lines cannot cover that plane. Indeed adjoin the line at infinity: a cover would give by projective duality a blocking set of size at most 19 in $\mathrm{PG}(2,13)$. By Blokhuis a nontrivial one needs at least $3(13+1)/2=21$ points. So there must be a full pencil. An affine center would require 14 directions, but there are at most nine. A center at infinity would require 13 parallel affine lines. Each direction arises from rows in one hyperplane containing $V$, hence from at most $6-f(V)\le2$ moving rows, giving at most four parallel lines. Both cases are impossible. Repeated lines do not help a cover.

## The remaining case has three-wise independence

If no row vanishes modulo 13, take $x=u/13$ from zero. Thirteen homogeneous hyperplanes cannot cover: even their summed sizes just equal the ambient size, and they overlap at zero.

Otherwise there is a zero row modulo 13. For $d\ge5$ take $d-2$ independent rows; their span together with the zero row already has at least four labels. For $d=4$, if any three nonzero reductions are dependent, their span extends to a plane containing those three labels and the zero, again sufficient. If not, freeze only the zero reductions. Every three moving rows have independent linear forms under uniform $u$; pad each forbidden set to two values, so the failure count $C$ has the first three factorial moments of $\mathrm{Bin}(n,2/13)$ with $n\le12$. One can append independent dummy trials to bring the number to thirteen.

For this enlarged count $C'$ use the integer minorant
$$
\mathbf1_{c=0}\ \ge\ (1-c)(3-c)(4-c)/12
=1-c+\big(5(c)_2-(c)_3\big)/12.
$$
The only positive interval beyond 1 is strictly between consecutive integers. With thirteen trials its expectation is $3/169>0$. Hence some translation works. This last step only requires three-wise independence, not a full product law.

The same two flat criteria work in lower rank whenever their dimensions permit. Nothing here rules out all rank-two or rank-three carriers, controls a prescribed orbit's hitting time, or proves unrestricted LRC.
