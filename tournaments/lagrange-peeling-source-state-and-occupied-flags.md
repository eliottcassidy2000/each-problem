# Source or no source: a two-state recursion for unlabelled tournaments

For $q=2/25$, let $Z_k$ be the sum of $q^{c_3}$ over all isomorphism classes of k-vertex tournaments. Then
$$
 Z_k=O(1.15^k).
$$
As a consequence, for all but $O(X^{0.999})$ target integers up to X, every strong realization of their Hamilton path count must have more than $0.31\log X$ excess triangles above the diameter core. This improves the [0.28 bound and flag lemma](https://github.com/eliottcassidy2000/each-problem/commit/669d1be96d017454541096090fc900d1fe5ed681). All logarithms are natural.

## Deleting a minimum-indegree vertex

Use one representative per old class R. To produce a larger board insert a vertex v of **minimum indegree** a, beaten by exactly the set S of a old sites. Every class is produced somehow, and overcounting is harmless. The incremental triangle cost is
$$
 D=e(R-S,S)=\sum_{u\in S} d^-_R(u)-\binom a2\ge a(a+1)/2,
$$
because each such u still has indegree at least a and beats v. By the binary instance of the flag lemma, for any $0<t<1$ the sum of $t^D$ over **all** sets of size a, without the minimum restriction, is at most
$$
 \prod_{i\ge1}(1-t^i)^{-1}\le \exp(t/(1-t)^2).
$$
The last step uses $-\log(1-s)\le s/(1-s)$. Thus for $t=2/5$ all choices with $a\ge2$ satisfying the minimum restriction together cost less than
$$
 \exp(10/9)\,(1/5)^3/(1-(1/5)^3)<0.025,
$$
since $q/t=1/5$ and the exponents $a(a+1)/2$ increase by at least three.

Separate total weight A with a source and B without a source, starting at k=1. At $a=0$ we get a source and otherwise none. For $a=1$ the new weight factor is $q^{d^-_R(u)}$.

* If R has a source, u cannot be that source. Deleting the source reduces each other indegree by one, so the singleton sum is at most $q/(1-q)$ by transitive majorization of the remaining board.
* If R has none, its indegrees are majorized by $1,1,1,3,4,\dots,k-1$: the smallest one and two entries sum to at least one and two, and for $j\ge3$ use $\binom j2$. This case needs $k\ge3$. The singleton sum is at most $3q+q^3/(1-q)$ by convexity.

Thus componentwise
$$
 \binom{A_{k+1}}{B_{k+1}}\le
 \begin{pmatrix}1&1\\0.112&0.266\end{pmatrix}
 \binom{A_k}{B_k}.
$$
The matrix sends $(1,0.15)^t$ below or equal to 1.15 times itself. This proves the estimate. There is no label factorial: a deletion history need only realize each isomorphism class once, and we allow every subset of a fixed representative on reinsertion.

## Charging occupied heights, not the number of outsiders

Use the geodesic notation of the linked proof: core size m, k outsiders, deficit $b+f+g$ counting triangles with three, one and two outsiders respectively. First choose the outsider board up to isomorphism (weight $q^b$), then assign rows to its actual named sites. This still covers every witness. Color each row by its number of wins against the core.

For a fixed multiset with d distinct colors, the flag bound on the sum over assignments, using $q^g$ bounded by q to the number of uphill arcs, is at most $E^d$, where $E=\exp(q/(1-q)^2)$. This follows by one binary Gaussian binomial per **occupied** color. At a regular interior color the row weight sum for one site is at most $R=q+3q^2$ as before. Its sum over all multiplicities now costs at most
$$
 1+E\sum_{j\ge1}R^j\le (1-ER)^{-1}.
$$
At the two boundary mixed colors replace R by $4q$ (still $4qE<1$). At either uniform color use $1+Ek$. Thus for fixed m,k, the number with deficit at most r is
$$
 O\left((k+1)^2 q^{-r} 1.15^k (1-ER)^{-m}\right).
$$
By the [induced gap](https://github.com/eliottcassidy2000/each-problem/commit/042087c724d6309d9e43432f47c0092fafe01efd) and strong growth as in the linked proof, $k\le r$ and $1.83^{m-2}1.5^k\le X$. Put $\alpha=-\log(1-ER)/\log(1.83)$. Since $\log(1.15)-\alpha\log(1.5)>0$, for $r\le0.31\log X$ the exponent of X before logarithmic factors is bounded by
$$
 \alpha+0.31(\log(1.15/q)-\alpha\log(1.5))<0.994.
$$
For example $E<1.100$ and $\alpha<0.1913$ suffice. Summing over m,k gives the claim. No existence for prescribed integer counts follows.

## Exact row cost beyond the flag bound

For fixed sets $S_i$ of beaten core sites and heights $a_i=|S_i|$, the contribution of $i\to j$ is $|S_j\setminus S_i|$. Hence
$$
 g=\tfrac12\sum_{i<j}|S_i\triangle S_j|+
 \tfrac12\sum_i(d^-_R(i)-d^+_R(i))a_i.
$$
In particular the entire distribution over assignments of fixed rows depends only on the residual score multiset. The sum of $q^g$ is maximal on a transitive residual board by symmetric convexity in the centered scores. Compared to using just positive height differences, **every assignment pays the same additional amount** $\sum_{i<j}(\min(a_i,a_j)-|S_i\cap S_j|)$. This vanishes precisely for a chain of sets under inclusion. No factorization into independent choices of the rows is asserted.
