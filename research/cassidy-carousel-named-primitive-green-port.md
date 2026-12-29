# A named carousel port for the primitive inverse-Laplacian trace

Let \(n=2m+1\ge3\), \(R\) be the cyclic unit shift on the tournament vertices, \(S=\sum_{j=1}^m(R^j-R^{-j})\) the skew adjacency matrix of the cyclic-interval tournament, and \(W=R^{m+1}\), another cyclic shift on the same named vertices. Then
\[
 S=(I-W)(I+W)^{-1}.
\]
Indeed \(W^2=R\) and telescoping gives \((I-R)S=I+R-2W=(I-W)^2\); cancel on the orthogonal complement of the constant vectors, and both sides of the advertised identity vanish on constants. This is an all-character version of the [order-five golden spectral read](https://github.com/eliottcassidy2000/each-problem/commit/b76d765f61226c0abbca98f19193ad83850f1951).

Let \(P\) be the primitive-character projector (order exactly \(n\)); let dagger denote Moore–Penrose inverse. For a positive rational turn \(t\), the operator
\[
 \mathcal K_t=\frac1{2t}P\big((S^\dagger)^*S^\dagger-I\big)P
              =\frac1t P(2(2I-W-W^{-1})^\dagger-I)P
\]
has eigenvalues \(t^{-1}(2/\lambda-1)\), with \(\lambda=2-2\cos(2\pi a/n)\), on primitive characters. These are the conjugates of the [algebraic calibration parameter](https://github.com/eliottcassidy2000/each-problem/commit/f5543c585348a81b3e6782487b91eb9568727a52) for \(t=a/n\), each counted twice. The second operator identity follows from \(|(1+w)/(1-w)|^2=4/|1-w|^2-1\). Thus at any one named vertex \(x\),
\[
 e_x^*\mathcal K_t e_x=\frac{2}{n t}\left(\frac{J_2(n)}{12}-\frac{\varphi(n)}2\right).
\]
This uses only cyclic invariance and \(\sum_{\gcd(a,n)=1}\lambda_a^{-1}=J_2(n)/12\), the latter by divisor inversion of \(\sum_{a=1}^{n-1}\lambda_a^{-1}=(n^2-1)/12\).

There is a genuinely separation-sensitive two-vertex read. Name the vertices \(x\) and \(W^j x\) and use the port vector \(v=e_x-e_{W^j x}\). Let \(j_d\) be the least nonnegative residue of \(j\bmod d\), \(c_n(j)\) the Ramanujan sum. Then the exact response is
\[
 v^*\mathcal K_t v=\frac{2}{nt}
 \left[\sum_{d\mid n}\mu(n/d)\,j_d(d-j_d)-\varphi(n)+c_n(j)\right].
\]
For the proof, projection onto primitive modes is Möbius inversion of projection onto all modes of orders dividing \(d\). The cycle Green contrast on a \(d\)-cycle is \(j_d(d-j_d)/d\), either by solving the second-difference equation or by taking the two paths between the marked sites in parallel. The pulled-back kernel is weighted by \(d/n\), from normalization of the Fourier vectors. The projector's contrast itself is \(2(\varphi(n)-c_n(j))/n\). Substitution gives the stated result.

This realizes the inverse trace by an explicit **marked pseudoinverse port of the tournament skew matrix**. It is not a positive unfiltered Hamilton-count port; nor is the transport to primitive torus pairs a Gauss circle or Hardy estimate.

Archive parallels: [two reads on one energy axis](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23311-L23320) distinguishes a diagonal from a genuinely named contrast; [active sector pairs](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50943-L50952) motivates keeping the conductor bank; [root-of-unity divisibility](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67967-L67977) is a separate example where a Fourier selector, rather than a total count, is essential.
