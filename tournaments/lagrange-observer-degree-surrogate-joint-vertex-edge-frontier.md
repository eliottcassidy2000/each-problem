# Planted tournament observers: a finite degree-only approximation and the joint vertex/edge frontier

Consider the [uniform Hamilton planting experiment and wedge estimate](https://github.com/eliottcassidy2000/each-problem/commit/1c669998e0dd4163f3cb7862b9fdfc59d53da129). A uniformly chosen Hamilton path is forced in a tournament, all other arcs fair and independent. Observe only a prescribed simple graph on $n$ sites, with degrees $d_i$, $m$ edges and $W=\sum_i\binom{d_i}{2}>0$. Under the fair reference write $Q$ for the sum over wedges of the two outward signs multiplied together. Put $L=\sqrt W$.

**Degree surrogate.** With independent standard normals define
$$
Y=\sum_i a_i(Z_i^2-1),\qquad a_i=\frac{\sqrt{d_i(d_i-1)}}{2L}.
$$
Both $Q/L$ and $Y$ have variance one. Uniformly in the graph,
$$
|\phi_{Q/L}(t)-\phi_Y(t)|\le C(|t|^3+|t|^4)/L,\qquad
\left|\frac{(n)_2}{L}\operatorname{TV}(\text{planted},\text{fair})-\mathbb E|Y|\right|\le C' W^{-1/8}.
$$
In particular no graph spectrum or wiring data are needed to this accuracy, including for arbitrarily many medium-sized degrees. This is not small total variation between the discrete chaos and the continuous surrogate.

**Joint frontier.** Prescribe a decreasing profile $b_j\ge0$ with $\delta=1-2\sum_j b_j^2\ge0$. For $0<C<\infty$ the following limits are attainable simultaneously by **connected simple graphs**, $W\to\infty$, iff
$$
\frac{d_{(j)}}{2L}\to b_j\quad\text{for each fixed }j,\quad
\frac nL\to C,\quad \frac m{L^{3/2}}\to M
\qquad\Longleftrightarrow\qquad
2b_1\le C,\quad 0\le M\le\sqrt{C\delta/2}.
$$
Here $d_{(j)}$ are sorted degrees; the equivalence concerns existence, not any particular sequence. The resulting leading observer law is $\sum b_j(Z_j^2-1)+\sqrt\delta\,Z_0$. Thus cycles change the cost of hubs from the sum of their degrees in the forest construction to the **maximum**, and diffuse noise can be stored with zero or positive leading edge budget. If all atoms vanish, $n/L\to0$ is also possible (cliques); if any survive it is not.

## Why the finite approximation works

Delete isolated edges and isolated vertices for the chaos comparison only. Each remaining edge belongs to at least one wedge, so the remaining edge count $m'\le2W$, and $\sum d_i^2=2W+2m'\le6W$ on this core. Write $B$ for oriented incidence, $D$ for the degree diagonal, $A$ for adjacency, $P=D-A=BB^\top$, $S=B^\top B-2I$. Then $Q=X^\top S X/2$ for independent fair edge signs $X$.

Replace the signs individually by standard normals. Conditional on the other variables $Q/L$ is affine in the replaced coordinate with slope of second moment $v_e=(d_u+d_v-2)/W$ for $e=uv$, fourth moment at most $3v_e^2$ by expansion. The variables match through moment three. Taylor to order three in the exponential therefore costs $O(t^4\sum v_e^2)=O(t^4/L)$ since $\sum v_e=2$ and $\max v_e=O(1/L)$. The Gaussian version has weights given by the eigenvalues of $S/(2L)$, with squared sum $1/2$.

The key step is to remove the **variance** before comparing matrices. Write
$$
f(x)=-\tfrac12\log(1-2itx)-itx+t^2x^2 .
$$
Use the continuous logarithm from zero. On the real line $|f'''|\le 8|t|^3$, and the first three Taylor coefficients vanish. Thus $|f''(x)|\le 8|t|^3|x|$ and $|f'(x)|\le4|t|^3 x^2$. Put $h=1/(2L)$. Shifting $B^\top B$ by $-2I$ changes the trace of $f(h\,\cdot)$ by $O(|t|^3 h^3 W)$ since $\operatorname{tr}P^2=\sum d_i^2+2m'=O(W)$. Before the shift this trace equals $\operatorname{tr}f(hP)$, since extra zeros contribute nothing.

For an orthonormal eigenbasis $u_j$ of $P$ with eigenvalues $\lambda_j$, put $p_{ij}=|u_j(i)|^2$. The linear Taylor terms at $d_i$ cancel since $\sum_j p_{ij}\lambda_j=d_i$. Therefore
$$
|\operatorname{tr}f(hP)-\operatorname{tr}f(hD)|
\le 4|t|^3 h^3 \sum_{ij}p_{ij}(\lambda_j+d_i)(\lambda_j-d_i)^2.
$$
The sum is $\operatorname{tr}((P+D)(P-D)^2)=2\sum_i d_i^2-\operatorname{tr}A^3\le12W$. Finally changing each $d_i$ to $\sqrt{d_i(d_i-1)}$ costs at most one unit per coordinate before scaling, so the trace cost is again $O(|t|^3h^3 W)$. Because both squared weight sums equal $1/2$, the quadratic terms subtracted from the two log characteristic functions agree. Exponentiation on the left half-plane is 1-Lipschitz, proving the claimed comparison.

Use $\mathbb E|X|=(2/\pi)\int_0^\infty(1-\Re\phi_X(t))t^{-2}\,dt$. Split at $L^{1/4}$, using the trivial bound 2 beyond, to obtain $O(L^{-1/4})$ error. The cited wedge estimate adds $O(L/n^2)=O(n^{-1/2})$ after normalization, within budget. For the limit law, keep $J$ sorted weights; the centered tail log characteristic function differs from the Gaussian one of equal variance by $O(|t|^3 a_{(J+1)})$ by the same Taylor bound. Take the sequence limit then $J\to\infty$. The absolute moments converge by the second moments.

## Joint budget, including both endpoints

Necessity of the hub bound follows from simplicity. For fixed $J$ the top $J$ degrees use $O_J(L)$ degree sum. Since $\sum d_i^2=2W+2m$ and $(2m)^2\le n(2W+2m)$, we have $m=O(L^{3/2})$. Cauchy on the remaining sites gives $4M^2\le C(2-4\sum_{j\le J}b_j^2)$, as required.

For sufficiency choose a design scale $R\to\infty$, $n=\lceil CR\rceil$, $J=\lfloor R^{1/4}\rfloor$. Reserve $J$ distinct hub vertices. Allocate each hub $j$ exactly $\min(\lfloor2Rb_j\rfloor,n-J)$ distinct nonhub neighbors, allowing sharing **between** hubs. There are no hub-hub edges. The squared sum divided by $R^2$ tends to $4\sum b_j^2$ by dominated convergence. The hub edges number $O(R\sqrt J)$ by Cauchy; the induced nonhub degree increments have squared sum $\le nJ^2=o(R^2)$.

Set $\eta=\delta-2M^2/C$. On a disjoint set of $\lfloor(2\eta)^{1/3}R^{2/3}\rfloor$ nonhubs place a clique, and on the remaining $CR+o(R)$ nonhubs place an even regular circulant of degree $2\lfloor M\sqrt R/C\rfloor$ by using symmetric nearest neighbors. These cost respectively $o(R^{3/2})$ and $(M+o(1))R^{3/2}$ edges and contribute respectively $2\eta R^2+o(R^2)$ and $(4M^2/C)R^2+o(R^2)$ to the squared degree sum. Zero sizes and zero degrees are allowed. Add a spanning path, ignoring edges already present. This changes each degree by at most two. Cauchy bounds every cross term from the nonhub increments and the spanning path by $o(R^2)$. Consequently $W/R^2\to1$, all nonhub degrees are $o(R)$, and the claimed sorted limits and both budgets hold, even at equality.

For comparison, a tree with $n=O(L)$ cannot have $\delta>0$: its tail squared degree sum is bounded by $2n d_{(J+1)}$. Also the first $J$ degrees sum to at most $n-1+J-1$, forcing $C\ge2\sum b_j$. The shared neighbors and the two diffuse scales are doing different jobs.
