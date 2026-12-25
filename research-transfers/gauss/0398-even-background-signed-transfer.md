# Transfer 398 — Full even-background transfer coefficient identity

[Opus S22](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62598) poses the even-r-power conjecture and asks for a conceptual proof. The signed endpoint resolvent has an exact rank-one background separation, stronger than checking individual odd powers.

Let U be the sites other than two named endpoints a,b, m=|U|. Assign arc weights r+s_ij with s_ij=-s_ji. In the squarefree ring z_i^2=0 write Z=diag(z_i), S the interior skew matrix, and define
  u=1^t Z(I-SZ)^-1 1,
  v_a=s_a^t Z(I-SZ)^-1 1,
where s_a is the column vector of outgoing signed weights from a. Define v_b analogously. These are literal path generating functions on interior subsets; no repeated vertices survive. Diagonal self-loops in the rank-one addition vanish (every such term repeats its site).

The outgoing path series with background r is
  B_a(r,z)=1+(r1+s_a)^t Z(I-SZ-r11^t Z)^-1 1=(1+v_a)/(1-r u),
by Sherman-Morrison. Reversal of a path and sign (-1) per interior site takes the ending series E_a(r,-z) to the outgoing series B_a(-r,z). This is because reversing each weighted arc replaces -(r+s_ij) by -r+s_ji. (The path ending at a has one edge per interior vertex.) Therefore
  E_a(r,-z) B_b(r,z) = (1+v_a)(1+v_b)/(1-r^2 u^2).
Taking [z_U] yields the complete symmetric transfer M_ab(r,s). It proves *every* odd r-power vanishes, over the integer polynomial ring in the independent skew entries and hence over any field by specialization. This also exhibits the separation in the very bracket coordinates the archive tried.

The explicit coefficient is
  [r^(2k)] M_ab = [z_U] u^(2k)(1+v_a)(1+v_b).
Moreover u has only odd-degree homogeneous pieces: reversing an interior path with l vertices multiplies its skew weight by (-1)^(l-1); even l cancel in pairs. This is exactly the link to the underlying reversal mechanism but distinguishes skew *paths* from the symmetric-function cycle expansion.

## First two background shells

If m is even, [r^m] M_ab=m!, independent of the endpoints and all signed arcs.
If m is odd, the top potentially nonzero coefficient is
  [r^(m-1)] M_ab=(m-1)! (sum_{i in U} s_ai+sum_{i in U} s_bi).
Thus the sum of two centered scores is literally the top shell, with no spectral assumption.

For even m>=2 define x=(s_ai)_{i in U}, y=(s_bi)_{i in U}, g=S1, and
  K3=sum_{i,j,k pairwise distinct in U} s_ij s_jk.
Then the next shell is
  [r^(m-2)] M_ab=(m-2)! [K3+(x+y)^t g+(1^t x)(1^t y)-x^t y],
with the K3 term omitted when m=2 (where it is already zero). Proof: u_1=sum z; the only degree-three term in u has three distinct vertices, and any one such factor replaces one of the m-2 linear factors. The remaining contributions use degree two from v_a,v_b or degree one from each. The factorial multiplier counts permutations of all unused linear factors. In the +/-1 tournament case the six signed walks on a triple sum to +6 for a directed triangle and -2 for a transitive triple, so K3=8c3(U)-2 binom(m,3). This gives the next coefficient using a named triangle count and the joint endpoint score/contact rows; c3 alone does not read it.

The same algebra gives the diagonal with one named endpoint a and |U|=n-1: substitute v_a twice, yielding (1+v_a)^2/(1-r^2u^2). The conclusion also covers a weighted matrix provided the off-diagonal symmetric background is scalar; a general symmetric higher-rank background has different ports, as in the peer's [rank-r complement seam](https://github.com/eliottcassidy2000/each-problem/commit/045186ca997bbcb3655d65debb3e210dcea81303). The formula is a coefficient identity, not a complexity bound or an independent claim of the already-known odd-cycle packing theorem.

Archive lenses: [sieve/coarse/decorrelation synthesis](https://github.com/eliottcassidy2000/math/commit/90e46cf07cd2a804fdeea5a7a49fc228ca6e7f86), [bit-serial partial observer](https://github.com/eliottcassidy2000/math/commit/9c942c02b9286c129e6d7f56c664add9c2746f17), [octal spectrum refutation](https://github.com/eliottcassidy2000/math/commit/68d7c5a1c4461c99e22cffb262b154cef2e65467). They motivate separating the scalar background exactly, reading successive literal shells, and not inferring full realization from a residue.
