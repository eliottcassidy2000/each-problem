# All mixed-flip energies and the sharp two-odd-path cancellation law

Use the [forward polynomial and mixed difference convention](https://github.com/eliottcassidy2000/proven-conjectures/commit/eab7b0ea8d9f0a291cc728a94fd4a8d0bb24f766): $F_T(x)$ sums $x$ to the number of forward steps over all vertex orders, $\Delta_E=\prod_{e\in E}(I-R_e)$ with $R_e$ reversing an arc. Use the uniform labeled tournament. Mark a nonempty linear forest $E$ with $e$ edges, $o$ odd-edge paths, $a$ nontrivial even-edge paths and $b$ singleton vertices. Write $f=e+o$, assuming $a+b>0$. The first potentially nonzero coefficient is $B=[y^f]\Delta_E F_T(1+y)$.

**Two-odd-path theorem.** For $o=2$, put $V=2a+4b$. As $V\to\infty$, with either type of anchor allowed to stay bounded,
$$
\Pr(B=0)=(\kappa_a+o(1))\frac{\log V}{\pi V},\qquad
\kappa_0=2,\qquad \kappa_a=1+\tfrac12\,4^{-a}\quad(a\ge1).
$$
The logarithm is natural. Neither the detailed path lengths nor $n$ separately enter the probability. This is exact cancellation of a coefficient, **not** cancellation at the Hamilton evaluation. The lattice correction would be lost in a continuous product-normal approximation.

## 1. All orders by the anchor count

For every even-path completion $W\supseteq E$ let $j=|W|$ and $c$ count nontrivial paths in $W$. Set $A_j=\sum_W4^c$ at fixed $j$. Then
$$ A_j=a!\,b!\,o!\,[u^a v^b z^o s^{n-j}]
\exp\left(s\left(\frac{2(2u+v)}{(1-2z)^2-(2u+v)^2}-v\right)\right).$$
Indeed each final path is a sequence of marked blocks with an odd number of odd-vertex anchors. Oriented nontrivial blocks have two directions, singletons one. Thus sum sequences with $1,3,\ldots$ anchor letters $2u+v$, interspersed with arbitrary runs of $2z$. Multiply by $4/2$ for component weight and reversal quotient, correcting a lone singleton to weight one. Take the labeled set of paths; the count including singletons is $n-j$.

By the [even-forest character formula](https://github.com/eliottcassidy2000/each-problem/commit/880e2c94891921814e25b65ac01420f007d26f3b), with $t_j(y)=(y/2)^j(1+y/2)^{n-1-j}$, the exact covariance between mixed differences at $1+y,1+y'$ is
$$ 4^e\sum_j A_j(n-j)!^2 t_j(y)t_j(y').$$
For $j=f$ each final path contains one anchor. Specializing gives
$$\mathbb E B^2=(n-f)!^2 o! 2^{-o}[z^o]\left(\frac4{(1-z)^2}\right)^a\left(\frac2{(1-z)^2}-1\right)^b.$$

## 2. Exact quadratic reduction

Call the two odd paths $A,B'$ and orient them from their endpoint 0 to endpoint 1. Orient all other nonsingletons arbitrarily. Write $\sigma$ for the product of the marked signs along these readings. Write $q_{ij}=S_{A_i B'_j}$ for the four cross signs. Each nontrivial even anchor contributes its two endpoints as sites of weight 1, and each singleton contributes one site of weight 2. For each site $t$ write
$$ (u_0,u_1,v_0,v_1)=(S_{A_0t},S_{A_1t},S_{B'_0t},S_{B'_1t}),\qquad x=(u_1-u_0)/2,\quad y=(v_1-v_0)/2,$$
$$ z=xy-\frac{(q_{10}-q_{00})v_1-(q_{11}-q_{01})v_0+(q_{00}-q_{01})u_1-(q_{10}-q_{11})u_0}{4}.$$
Here $x,y,z$ are local variables, not the polynomial arguments in §1. The numerator of the correction is a multiple of four: there are evenly many changes around the sign square. Let $(X,Y,Z)$ be the sum of weight times $(x,y,z)$ over these sites. Then
$$ B=(n-f)!\,2^a\sigma(XY-Z).$$

To check the signs, give each anchor two attachment slots, one at each end (the two copies coincide physically for a singleton). Read each attached list from the outside toward its anchor; reversing a whole list with its final attachment changes no sign since its edge count is even. The two slots of an occupied singleton count it twice, exactly the factor for the extra nontrivial component. For nontrivial anchors the fixed direction already removes reversal. Thus remove the common $(n-f)!\,2^{a-2}\sigma$. Distinct slots give $4XY-4\sum_t w_t x_t y_t$, since a single attachment gives $2x$ or $2y$. At one slot, reading $A$ then $B'$ gives $(q_{10}-q_{00})v_1-(q_{11}-q_{01})v_0$ by the two orientations of the inner path. The opposite order gives the last two terms in the numerator. This proves the identity.

For an exact finite computation let $P_q$ be the probability Laurent polynomial of a single $(x,y,z)$, averaging the 16 sign choices. Conditional on $q$ the sites are independent. Sum the coefficients at $(i,j,ij)$ of $P_q(\mathbf t)^{2a}P_q(\mathbf t^2)^b$ over integers $i,j$, then average over the 16 choices of $q$. Examples for $(a,b)=(0,1),(0,2),(1,0)$ are respectively $31/64,307/1024,383/1024$. The signed formula was also checked against direct permutation expansion in 456 labeled backgrounds at orders 5–8.

## 3. Local limit at a multiplicative surface

Fix $q$. The step has mean zero, nonsingular covariance $\Sigma$ and difference lattice $\mathbb Z^3$: the mixed difference from flipping $u_1$ and $v_1$ gives the vertical unit, and single flips now give the other two basis directions. The first two coordinates are independent with variance $1/2$ each. Write $\phi$ for the centered Gaussian density of covariance $\Sigma$.

If $a\to\infty$, the lattice mass at $p=(i,j,k)$ is uniformly
$$V^{-3/2}\big(\phi(p/\sqrt V)+o(1)\big).$$
Here are details to handle arbitrarily slow divergence of $a$. With characteristic function $\psi$ the Fourier integrand has multiplier $\psi(t)^{2a}\psi(2t)^b$. Modulus one of $\psi$ occurs only at zero on the torus by the difference lattice; there is a quadratic Gaussian bound around zero. If $2a$ is comparable to $V$, only zero contributes. If $b$ is comparable to $V$, the other seven half-periods of $\psi(2t)$ have integral $O(V^{-3/2}\theta^{2a})$ for some $\theta<1$, by taking small fixed neighborhoods. At zero scale by $\sqrt V$, expand to second order and use Gaussian domination; the Fourier error is uniform in $p$ by the integral norm. If instead $a$ is fixed and $b\to\infty$, condition on the unit-weight sum $p_0$. The same expansion for the remaining doubled steps gives zero outside $p_0+2\mathbb Z^3$, and on that coset the displayed estimate has factor 8. The bounded translation changes the Gaussian term by $o(1)$.

In both cases we may dominate masses by $C V^{-3/2}\exp(-c|p|^2/V)$ (allow constants depending on fixed $a$ for the conditional version). Split into two independent nearly equal halves of each site type. Each half has maximum atom $O(V^{-3/2})$ by Fourier integration of the more numerous type. In adding to $p$ one half has norm at least $|p|/2$; bound its tail by the exponential moment estimate for bounded centered summands and the other half by its maximum atom. There are $O(R\log(2R))$ integer points of $(i,j,ij)$ within radius $R\ge2$ by summing $R/|i|$ and including the axes. Dyadic shells thus justify restricting local estimates to fixed multiples of $\sqrt V$ and then letting that multiple grow.

For $H=\sqrt V$, the Gaussian sum over $(i,j,ij)$ is asymptotic to
$$ 2H\log H\int_{\mathbb R}\phi(0,0,t)\,dt=2H\log H/\pi.$$
Indeed for $\log H\le |i|\le H/\log H$ and $|ij|\le MH$, the first two scaled coordinates tend uniformly to zero. The $j$ sum is a Riemann sum of mesh $|i|/H$; sum over both signs of $i$ and then let $M$ grow. In a fixed multiple of the box the discarded ends cost $O_M(H\log\log H)$ points, including the axes. For a fixed parity of $i$ and $j$ the leading term is one quarter as large by the same harmonic and mesh calculation. The integral is the marginal density of the first two coordinates at zero.

Therefore if $a$ diverges, cancellation has asymptotic $\log V/(\pi V)$. If $a$ is fixed, the multiplier is $8/4$ times the probability that $Z_0=X_0Y_0$ mod 2 for the $2a$ single-weight sites.

## 4. The parity constant

For $a=0$ compatibility is automatic. Otherwise condition on $q$. If $\prod q_{ij}=-1$, exactly one horizontal and one vertical change occur in the square. Given $x,y$ modulo 2, the two unpinned pairs each have a free common sign flip; flipping the $u$ pair changes $z$ by an odd integer modulo 2. Thus the compatibility probability is $1/2$.

If $\prod q_{ij}=1$, either both or neither changes occur in each direction. Then $z\bmod2=xy+$ an affine function of $x,y\bmod2$: in each pair, half a signed sum of the two signs has parity determined by their relative sign. The two bits $x,y$ are independent fair. So every character expectation $\mathbb E(-1)^{z+s x+t y}$ is $\pm1/2$ by the two-bit truth table. For $2a$ independent steps these four expectations are all $4^{-a}$. Expand $(-1)^{X_0Y_0}$ in the four characters: its coefficients sum to its value 1 at the origin. Hence the compatibility probability is $(1+4^{-a})/2$. The two sign-square types have equal weight. This gives $\kappa_a$ above. The fixed and diverging cases imply the assertion for any sequence by subsequences.

## 5. Whole Hamilton evaluation for any fixed marked forest

In contrast to the exact leading zero mass, a limit law for the **full** mixed flip at $H$ follows at all fixed $o$. Keep the nontrivial marked components fixed, let $b\to\infty$, and put $Z_H=H/\mathbb EH$. Then
$$ n^{e+o/2}\Delta_E Z_H\ \Longrightarrow\
 2^{e+a+3o/2}\,\sigma\prod_{i=1}^{o} G_i,$$
where the $G_i$ are independent standard Gaussians independent of the marked signs. In particular the probability of no change tends to zero. This extends the [two-edge Hessian limits](https://github.com/eliottcassidy2000/each-problem/commit/f8a7a39119b00507fb84b61939ae173bb3b46f71).

The leading completions attach each odd path separately to a distinct singleton. After the factor $2^{e+a+o}\sigma/(n)_f$, their sum is the product of endpoint-difference sums $\sum_t(S_{i_1t}-S_{i_0t})$ with repeated indices removed. The unrestricted sums are independent with variance $2b$ each, and repeated-index terms have squared norm $O_E(n^{o-1})$ by distinct support. Other minimal completions also involve at most $o-1$ singletons. This gives the displayed limit by the elementary central limit theorem.

At fixed higher degree $j=f+2q$ each final path contains $1+2l$ anchors with $\sum l=q$. Groups with $l>0$ involve at most $3l$ singletons each, and groups with $l=0$ use at most one active singleton per odd block. Thus only $O_E(n^{o+3q})$ completions for fixed $q$, each with normalized squared amplitude $O_{E,q}(n^{-2j})$; after scaling the energy is $O_{E,q}(n^{-q})$. For the remaining unbounded degrees, apply the [unmarked energy bound](https://github.com/eliottcassidy2000/each-problem/commit/ab0432596ce9c731bcc373a32e7756f74bbf3a9a): degree $2k$ costs at most $(3\exp(2)/n)^k$ by the composition formula and $(n)_{2k}\ge(n/\exp(1))^{2k}$. Marking multiplies by at most $4^e$, so taking $k>2e+o$ there gives a negligible total. No uniformity in growing marked size is used for this last limit.
