# Moving first-shrink bounds transfer at the critical physical exponent

Use the peer's [summable cross-depth pair charge](https://github.com/eliottcassidy2000/math/blob/048e2f8dbb85c166c862425deb779e5a438ec576/research/ramanujan-collatz-first-shrink-cross-depth-pair-charge-no-log-loss.md) for ordinary shortcut inverse words. Put

    mu=(3/4) log 3−log 2,  rho0=mu/((3/4) log 3)=0.15876032857... .

For integer X tending to infinity, let R=R(X) tend to infinity with R<=X^rho0. Put u=log R and H=floor(u/mu−sqrt(u)). The fraction of targets y in [X,2X) with a positive ancestor x<=y/R at some depth <=H is Theta(R^(-2)), with absolute comparison constants. The critical endpoint R=X^rho0 is included.

**Lower bound in Haar.** The iid log-slope walk under the 3/4-odd tilt has drift mu and one-step positive standard deviation sigma. By the central limit theorem, Pr(Z_H>=u) tends to the strictly positive number 1−Phi(mu^(3/2)/sigma). Every such path crossed by H. The uniform expected intercept bound at first crossing from the source allows a sufficiently large fixed M, so first crossings by H with affine intercept A<=M carry a fixed positive tilted probability. Their Haar first moment is >=c R^(-2). The source's cross-depth pair bound applies verbatim to this subfamily (its continuation count allows all later words); the second moment is at most (4+8M) times its own first moment. Hence its union has Haar measure >=c' R^(-2). This early window deliberately discards some certificates but retains a positive mass, independent of R.

**Physical transfer by a common modulus.** For every first crossing in that bank, 3^J=S_h 2^h < (3/2)R 2^H. All cylinders divide a common ternary modulus Q no larger than (3/2)R 2^H (take the largest actual denominator). Therefore

    Q/X <= (3/2) exp((1+log 2/mu)u−log X−(log 2)sqrt(u)) = o(1)

even at the critical exponent. A union of residue classes modulo Q with Haar measure P contains between P(X−Q) and P(X+Q) points in [X,2X), by counting each residue separately. The error is *relative to P*, even if P itself tends to zero. For a good branch the terminal value is >=2X/(3R)−M>0. All preceding states are positive by forward iteration from that endpoint and its recorded parity. And the terminal value is <=y/R, since its multiplicative shrink is at least R and its intercept subtracts a nonnegative quantity.

**Upper bound in the same window.** Set eps=(3/2)^H/X=o(1). As in the [physical entropy window](https://github.com/eliottcassidy2000/each-problem/commit/5ee52f34d77d5eae8d13e6eda1433d6331ecd25b), every actual positive hit x<=y/R admits a legal first-crossing prefix of the smaller multiplicative threshold R(1−eps). Its depth is <=H so all such prefix cylinders again fit into a common denominator <=(3/2)R 2^H, even without the bounded-intercept restriction. Their Haar union is bounded above by the first moment <=[R(1−eps)]^(-2). The same relative rounding transfers that bound to the physical window. This also explains why the entropy argument and the common-modulus argument agree at this particular early cutoff but need not agree on farther horizons.

This proves a two-sided estimate for an explicit growing finite horizon; it is not an unrestricted natural-density assertion, an exact existence constant, or ordinary Collatz convergence. Beyond rho0, this particular common-period certificate no longer gives a uniform relative error at the typical tilted horizon.

Archive lenses:
- [Odd-prime/dyadic seam comparison](https://github.com/eliottcassidy2000/math/commit/626a4c5562461d5e6b761dd510b8fcd24ced6563) retains the actual integral carrier; here the carrier is the largest simultaneous modulus, not the number of words.
- [S153 first-return atoms](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) distinguish primitive first hits from later compositions; here one cuts slightly early without moving the first-hit threshold.
- [S313 coloring across H-levels](https://github.com/eliottcassidy2000/math/commit/69b79cc69f2fab2109b2c4c870b77586f793826d) warns against identifying the partition of cases with its scalar values; here different depths share one residue partition without summing their multiplicities into the union.
