# Transitivity maximizes a weighted flag count, with a 0.28 log X barrier

**Flag inequality.** Fix a k-site tournament R and multiplicities $n_i$ of ordered colors, summing to k. Let D count arcs from lower color to strictly higher color (ties cost nothing). For $0<q<1$,
$$
 \sum_{\text{colorings of these multiplicities}} q^D
 \le \frac{(q;q)_k}{\prod_i(q;q)_{n_i}}\le(1-q)^{-k},\qquad
 (q;q)_s=\prod_{i=1}^s(1-q^i).
$$
Transitive R attains the first inequality. Unlike an inversion code, this bound does not need to know **which order** makes R nearly transitive.

Proof: choose the highest class S of size a first. Its incoming cost is $\sum_{v\in S}d^-(v)-\binom a2$. Summing q raised to this cost over S is a symmetric convex function of the indegrees, since each summand is an exponential of a linear function times a constant. The transitive vector majorizes any tournament indegree vector: the smallest j degrees sum to at least $\binom j2$, and the full sums agree. By convexity and majorization the sum is maximized on the transitive vector. There it equals the Gaussian binomial: selecting positions $i_1<\cdots<i_a$ in zero-based increasing indegree order has exponent $\sum i_j-\binom a2$, and separating subsets containing the last position gives the Gaussian recurrence. Apply induction inside the complement, which stays transitive in the equality example. The binomials telescope. This proves the claim, including repeated colors.

## Application to Hamilton counts

Strengthen the [two-sort bound](https://github.com/eliottcassidy2000/each-problem/commit/fa4bace793f8c7af193c223867368e74118c6f1a) and compare the [distance code](https://github.com/eliottcassidy2000/each-problem/commit/13ff373ac7b7e078818bb44ff097bc656211e2c0). For strong tournaments of diameter $m-1\ge2$, write $r(T)=c_3(T)-(m-2)$. Then **at most $O(X^{0.999})$ distinct positive integers up to X** have such a witness with $r(T)\le0.28\log X$. In particular almost all primes require a larger deficit in every witness if they are realizable. All logs are natural.

Mark the m-site shortest-path core and write k for the number of outside sites. Retain $b,f,g$ for cyclic triangles having respectively three, one and two outside sites. They sum to $r(T)$. By the [strong growth argument](https://github.com/eliottcassidy2000/each-problem/commit/fa4bace793f8c7af193c223867368e74118c6f1a), $k\le r(T)$ and
$$
 X\ge H(T)\ge (1.83)^{m-2}(1.5)^k.
$$
Indeed the core counts start $1,1,1$ at orders $0,1,2$ and are tribonacci from order three. Simple cycles occupy consecutive intervals with exactly one closing arc (start at their least index), so the weighted odd-cycle pack series is $1/(1-z-2z^3/(1-z^2))$. Now $1.83^3<1.83^2+1.83+1$ gives the stated bound.

Use the total weight $q^{b+f+g}$ on the following ordered codes, one or more per admissible board.

* Write the outside tournament in internal decreasing score order. The span W of its reversed arcs is at most $2b$ by the two-sort proof. Summing $q^b$ costs at most $\prod_{\ell\ge1}(1+q^{\ell/2})^k\le\exp(k\sqrt q/(1-\sqrt q))$.
* Color each outsider by the number a of core sites it beats. Every arc going from a smaller to a larger color spends at least one distinct g-triangle. For a prescribed multiset the flag inequality thus bounds the sum over assignments by $(1-q)^{-k}$, uniformly in the outside tournament and the subsequent row choices. Formally replace $q^g$ by $q^D$ first.
* Write 1 for a win against a core site, in geodesic order. A 0 followed by a 1 at index gap at least three shortens the geodesic. Thus beyond a prefix of ones and suffix of zeros the only possible nonempty middle words are 01, 001, 011. For each fixed color a there is at most one of each type, plus the monotone word. The row's f-cost is its adjacent 10 count plus nonadjacent 01 count. For $2\le a\le m-2$ the monotone row costs one and every other type at least two: 01 has descents at both ends, while either three-bit window contributes a nonadjacent ascent and at least one descent. The row weight sum is at most $R=q+3q^2$. At $a=1,m-1$ use $4q$ (each mixed row costs at least one by strongness of the core), and at $a=0,m$ use 1.
* Sum over multisets of colors. At the two uniform colors there are at most $(k+1)^2$ multiplicity pairs. At all other colors relax the total multiplicity and take the geometric series. Thus for $4q<1$ the row factor costs at most $(k+1)^2(1-4q)^{-2}(1-R)^{-m}$.

In particular with $q=3/40$, fixed m,k and ceiling r, the unweighted count is at most
$$
 q^{-r}(k+1)^2(1-4q)^{-2}\exp(Bk)(1-R)^{-m},
 \quad B=\sqrt q/(1-\sqrt q)-\log(1-q).
$$
Set $\alpha=-\log(1-R)/\log(1.83)$. Use the joint size bound to replace $(1-R)^{-m}$ by $(1-R)^{-2} X^\alpha (1.5)^{-k\alpha}$. Since $B-\alpha\log(1.5)>0$, set $k\le r\le0.28\log X$. The resulting exponent is
$$
 \alpha+0.28\big(B-\log q-\alpha\log(1.5)\big)<0.997.
$$
Polynomial factors in $\log X$, including the choices of m and k, are absorbed by the stated exponent. This argument counts codes rather than assuming different codes necessarily give different H values. It does not prove Chan–Pak.
