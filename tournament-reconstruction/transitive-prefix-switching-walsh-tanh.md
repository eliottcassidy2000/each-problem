# A hyperbolic-tangent formula for a named switching boundary

For the transitive tournament on \(n\) labels in increasing order, let \(K_B\) be the unnormalized coefficient of the vertex-switch monomial \(\prod_{i\in B}\epsilon_i\) in \(2^{n-1}H\). Mark exactly the first \(2r\) vertices as \(B\), and put \(h=n-2r\). Then
\[
K_B=(2r)!\,h!\,[z^h]\frac{(-\tanh z)^r}{(1-z)^{r+1}}.
\]
In particular the general switching Fourier degree bound \(2\lfloor n/3\rfloor\) is attained for every \(n\ge3\): for \(r=\lfloor n/3\rfloor\), the respective coefficients after removing \((2r)!h!(-1)^r\) are \(1,r+1,\binom{r+2}{2}-r/3\) when \(n=3r,3r+1,3r+2\).

## Block proof

Expand the directed Hamilton path product and retain a selected-edge linear forest whose odd boundary equals \(B\). Contract its path components to blocks. Independently reversing a component negates its sign if it has odd length, so only even components survive; each then supplies the same sign in both directions. Its interior contains only labels outside \(B\), hence both endpoints precede every interior label. Pair the \(2r\) endpoints in \((2r)!/(2^r r!)\) ways and fix each path direction by its smaller endpoint. For a specified set of \(j\) interior labels the sum over its internal orders is \(-D_j\), where \(D_j=\sum_{\pi\in S_j}(-1)^{\mathrm{des}(\pi)}\): the initial step ascends and the final step descends. Here \(j\) is odd. The signed Eulerian exponential generating function \(D(z)\) satisfies \(D'=D(2-D)\) and \(D(0)=1\). Inserting the largest letter between permutations on the two sides gives the product, with one extra descent precisely when the right side is nonempty. Thus \(D(z)=1+\tanh z\).

If \(q\) total interior sites are used, their ordered assignments and signed orientations contribute \(h!/(h-q)!\) times \([z^q](-\tanh z)^r\) and the independent reversals give \(2^r\). After contraction there are \(h+r-q\) blocks including unused singleton sites, so multiply by \((h+r-q)!\). Combining the pairing factor and summing gives the stated formula. The top-degree values follow from \(-\tanh z=-z+z^3/3+\cdots\). The universal degree upper bound follows because every retained even run uses at least three vertices for two endpoints.

An independent path subset DP over all switches verified the 11 prefix coefficients for \(3\le n\le9,\ 1\le r\le n/3\). For \(n=9\), they are \(-57248,23040,-4320\) at \(r=1,2,3\) under the stated unnormalized convention. The formula concerns a particular marked boundary on the transitive founder: it does not collapse the other boundary geometries or settle the Hamilton spectrum.
