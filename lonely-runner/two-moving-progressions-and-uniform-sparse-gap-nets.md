# Sparse runner sets: two moving progressions and an all-time net

The [periodic mixture](https://github.com/eliottcassidy2000/each-problem/commit/e557c17f0dbc9c21362bc11fd2072a7317e1bc8b) first fixes a mask, then lets the number of speeds grow. Here are two uniform replacements. Let $G_E(t)$ be the maximum circular gap on $\{vt:v\in E\}$, with uniform $t$ modulo 1. All labels are chosen **before** time. This is not the clearance from a fixed observer.

## 1. Quadratic improvement, with two explicit progressions

Take distinct primes $p<r$, $L$ integral, $0<x<1$, $Lx\ge4$. Put
$$ E=p[0,L-1]_{\mathbb Z}\ \cup\ r[0,L-1]_{\mathbb Z}.$$
Then
$$
 \Pr(G_E>x)\le\frac{8}{pLx}+\frac{32}{(Lx)^2}. \tag{1}
$$
In particular choose $p,r\asymp Lx$ by Bertrand's postulate. There are $\asymp L$ labels of height $O(L^2 x)$ and probability $O((Lx)^{-2})$. Extra phases, dependent or not, can only help. For $x\to0$ and $Lx\to\infty$ this order is sharp for the slow set under that height cap, by containment in the full consecutive interval and §3 below. The same conclusion holds for the smallest tail attainable with exactly $n$ slow labels and cap $\lceil n^2 x\rceil$ (take $L=\lfloor n/4\rfloor$, primes between $Lx$ and $4\lceil Lx\rceil$ and pad). This improves the consecutive bank of the **same count**, whose tail has order $(nx)^{-1}$.

**Proof.** If the union is wide, each progression is wide. For the first one, Dirichlet approximation gives a reduced $a/u$ with $1\le u\le L$ and $\|pt-a/u\|\le1/(uL)$. Its first $u$ points are within $1/L$ of a full grid, so $x<1/u+2/L$ and $u<2/x$. Hence $t$ is within $1/(puL)$ of a point of the $pu$-grid. Similarly it is within $1/(rvL)$ of the $rv$-grid for some $v<2/x$.

For each $u,v$ put $M=pu$, $N=rv$, $\rho=1/(ML)$, $\sigma=1/(NL)$. Separate pairs of grid points:

* **Distinct centers.** Differences run over the lcm-grid with multiplicity $\gcd(M,N)$. At most $2MN(\rho+\sigma)$ pairs have nonzero circular distance at most $\rho+\sigma$, since the count of nonzero grid points in that radius rounds down on each side. Each costs at most $2\min(\rho,\sigma)$ in intersection length. The product is at most $8/L^2$. Summing over $u,v$ gives the second term in (1), without any independence assumption.
* **Equal centers.** Count each reduced center $a/d$ only once. If $p\nmid d$, then $d\mid u$, so $d<2/x$ and the radius is at most $1/(pdL)$. If $r\nmid d$ the same bound holds using $v$. These cases together cost at most $4/(pLx)$ by $\phi(d)\le d$. If $pr\mid d$, then $d\le pu<2p/x$ and the radius is at most $1/(dL)$. There are at most $2/(rx)$ such denominators, so the cost is at most $4/(rLx)$.

This proves (1). A finite check for $1\le M,N\le34$, $4\le L\le18$ compared the sum of all nonzero-center intersection lengths with $8/L^2$ in 17,340 cases, using integer scale $L\,\mathrm{lcm}(M,N)$.

## 2. One fixed subset shadows every phase at every time

Write $F=[0,q-1]_{\mathbb Z}$, $q\ge2$. For $0<\eta<1/2$ there is a subset $E\subset F$ of size at most
$$
 \min\big(q,\,2+\lceil 6\eta^{-1}\log(2q\lceil2q/\eta\rceil)\rceil\big)
$$
containing $0,1$, such that at **every** real $t$, every point of $Ft$ is within $\eta$ of $Et$ modulo one. In particular $G_F\le G_E\le G_F+2\eta$, even after adding the same arbitrary points to both banks.

Fix $t$ and $v$. One side of $v$ in $F$ permits all steps $0,\ldots,\lfloor(q-1)/2\rfloor$ in one direction. Place those step phases in $\lceil2/\eta\rceil$ equal bins. Subtracting the least index in the fullest bin gives at least $q\eta/6$ distinct nonnegative steps with circular displacement at most $\eta/2$. Thus each target has this many substitutes, including itself if necessary. A uniform sample of $s$ labels without replacement misses all substitutes with probability at most $\exp(-s\eta/6)$. Use the displayed ceiling for $s$ (take all labels if needed), union bound over $q$ labels and the time grid of size $\lceil2q/\eta\rceil$, then add $0,1$. Between a time and the nearest grid point, each pair displacement changes by at most $\eta/2$. Trimming the ends of an empty arc proves the gap bound. The construction can also be derandomized: for rational $\eta$ greedily choose the label hitting most as yet unhit grid requirements, which eliminates at least the same fraction $\eta/6$ each time.

The logarithm in $q$ is necessary at fixed $\eta<1/4$. If $12^{|E|}<q$, two of the $q$ vectors $(ve/q\bmod1)_{v\in E}$ for $e\in F$ share one of $12^{|E|}$ boxes of side $1/12$. At the nonzero difference time, all selected phases are within $1/12$ of zero while the full nontrivial subgroup reaches distance at least $1/3$. Since $1/3-1/12=1/4$, this contradicts shadowing, yielding $12^{|E|}\ge q$. For small $\eta$ there is also the independent grid lower bound $|E|\ge q/(2q\eta+1)$ at $t=1/q$. No matching joint lower bound is claimed.

## 3. Sparse attainment of the full-span rare law

For $x\to0$, $qx\to\infty$,
$$ \Pr(G_F>x)\sim 6/(\pi^2 qx).$$
Indeed, in the [consecutive Farey proof, §§2–3](https://github.com/eliottcassidy2000/each-problem/commit/25f680760734c045b40a9eb27811378ed377504f) an exceedance requires a shorter denominator $u<1/x$. In that strip the longest gap is between $e=(1-U)/u$ and $e+d$ with $d\le1/(q-u)$, so the conditional probability is $(1-ux)_++O(u/q)$ for uniform $U$. Sum both strips with weights $(1+O(1/(qx)))/(uq)$ and $\phi(u)$ partners. The mean $6/\pi^2$ of $\phi(u)/u$ gives the formula.

Consequently $n\le q$ with $nx/\log q\to\infty$ suffices to attain the same asymptotic on just $n$ labels: use §2 with $\eta=100\log(q)/n=o(x)$ and pad. No subset can do better at the same span.

The same sparsity works for the **exact fast-power tail constant**, not just its order. Put $x=(\log k+y)/k$, $k\to\infty$, $qx\to\infty$, $kq/N\to0$ and add $Nt,\ldots,N^kt$. The subset above does not depend on $y$. For independent fast phases compare the slow empty-start lengths at $x$: their difference lies between zero and $a_{x-2\eta}(F)-a_x(F)\le 2\eta/(x-2\eta)$, by the gap sum and the number of gaps exceeding $x-2\eta$. The difference vanishes unless $G_F>x-2\eta$, of probability $O(1/(qx))$. So by the conditional estimate in the linked proof the **tail difference** is $O_y((\eta/x+1/\log k)/(qx))$. This avoids the much stronger requirement $k\eta\to0$. The same one-digit coupling and continuity sandwich as in that proof now give, for the actual maximum $M_E$ after the fast powers,
$$
 qx\,\Pr(M_E>x)\longrightarrow\frac{12}{\pi^2}\int_0^1(1-w)(1-e^{-e^{-y}w})\,dw.
$$
Thus in this regime even a vanishing retained fraction can attain the full-bank constant. This is an existence result for chosen deletions, not stability against all deletions.
