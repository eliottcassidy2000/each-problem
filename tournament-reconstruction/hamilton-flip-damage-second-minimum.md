# The second positive uniform Hamilton flip damage

For the global mean-square damage \(D_n(A)\) of an arc mask, normalized by the squared mean Hamilton count as in the [uniform wedge-metric theorem](https://github.com/eliottcassidy2000/each-problem/commit/93e3ce5123e7b42fc36c29cf8ac888efcf79c8c7), the **second distinct positive level** is attained precisely on two incident arcs, up to complement, at every \(n\ge5\). At \(n=4\) it is shared by two incident arcs, a three-edge star, and a physical triangle, up to complement. At \(n=3\) there is only one positive level.

Write \(M=\binom n2\), \(I=M(n-2)\) for the number of unordered incident pairs of physical edges, and \(J=3\binom n4\) for the number of disjoint pairs. Let \(W_{r,k}\) be the squared normalized Walsh energy of forests with \(2r\) edges and \(k\) even-run components, and \(W_r=\sum_k W_{r,k}\).

A forest in this shell has exactly \(2r-k\) incident pairs and \(\binom{2r}{2}-(2r-k)\) disjoint pairs. Double counting over named pairs gives the corresponding joint-inclusion energies
\[
 E_{\rm inc}=\sum_{r,k} W_{r,k}(2r-k)/I,\qquad
 E_{\rm dis}=\sum_{r,k} W_{r,k}[\binom{2r}{2}-(2r-k)]/J.
\]
For either pair of flipped edges the damage equals \(2D_n(\{e\})-8E_{\rm pair}\): each single-flip energy reads inclusion, whereas the pair flip reads exactly-one inclusion. Hence the incident pair beats the disjoint pair when \(E_{\rm inc}>E_{\rm dis}\).

For \(n\ge40\), \(E_{\rm inc}\ge 4/(n)_2^2\) from the marked wedge itself; the disjoint pair has no degree-two energy. Use the prior shell bounds \(W_2\le2/n^2\) and \(W_r\le4(4/n)^r\) for \(r\ge3\), and \(\sum_{r\ge3}r^2x^r\le12x^3\) for \(0\le x\le1/10\). Since \(J\ge n^4/10\),
\[
 E_{\rm dis}\le (12/n^2+6144/n^3)/J<1657/n^6<4/n^4.
\]
For a mask with smaller complementary size \(s\ge3\), the wedge boundary \(\kappa\) satisfies both \(\kappa\ge s(2n-3-s)\) and \(\kappa\ge ns(1-s/M)\). For \(3\le s\le11\) use the first bound and concavity; for \(s\ge12\) use the second. Thus \(\kappa\ge6(n-3)\) at \(n\ge40\). Its damage is at least \(16\kappa/(n)_2^2\), while an incident pair's damage is at most \(2D_n(\{e\})=(16/M)\sum_r rW_r\). The earlier bound \(\sum_r rW_r\le2.74/n\) is strictly less than \(6(n-3)M/(n)_2^2\) there. This separates every larger mask uniformly.

For \(n=5,\ldots,39\), the following integer check proves both strict inequalities without enumerating tournaments. At \(n=4\) only the wedge shell is nonzero and the line graph of \(K_4\) is the octahedron. A two-edge incident mask has boundary size six, as does a three-edge mask exactly when its vertices form a triangle in the line graph. These are precisely the two physical shapes (star or triangle). The other positive minimum is a singleton, with boundary four.

~~~python
from math import factorial as f, comb
for n in range(5,40):
    M=comb(n,2); I=M*(n-2); J=3*comb(n,4); Q=f(n)**2
    E=K=Z=0
    for r in range(1,(n-1)//2+1):
        for k in range(1,min(r,n-2*r)+1):
            q=f(n)//f(n-2*r-k)*comb(r-1,k-1)*2**k*f(n-2*r)**2//f(k)
            E+=2*r*q
            K+=(2*r-k)*q
            Z+=(comb(2*r,2)-2*r+k)*q
    assert K*J>Z*I
    small=min(max(s*(2*n-3-s),(n*s*(M-s)+M-1)//M)
              for s in range(3,M//2+1))
    assert (E*I-K*M)*(n*(n-1))**2<2*small*M*I*Q
~~~

Here \(q=n!^2W_{r,k}\). The conclusion ranks a uniform averaged metric, not the effects of flips on a prescribed tournament or within a selected score fiber.
