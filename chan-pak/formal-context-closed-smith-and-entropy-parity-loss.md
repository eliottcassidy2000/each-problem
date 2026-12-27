# Closed Smith formula and parity cost for the formal uniform-context register

For e=1 (odd) or e=2 (even and zero constant), let f(x)=x^e Q(x²), Q in Z[x], and observe D_k=(k−1)! Δ^k f(0), k≥1, modulo p^r. Write H_e(p,r) for the base-p log of its **formal** image size. The exact integral diagonal on the first K slots is
\[
d_i^{(1)}=(i-1)!(2i-1)!,\qquad d_i^{(2)}=i!(2i-1)!,\qquad 1\le i\le K .
\]
These are already in divisibility order. In particular a greedy valuation ordering is not needed. The exact integer factors are common to all primes; this includes p=2.

## Named elimination, without p-ordering

Set W_k=(k−1)! f(k). The map W→D has entries (−1)^(k−j) binom(k,j)(k−1)!/(j−1)! for j≤k, with diagonal 1. The term at zero vanishes. Therefore it is an integral unitriangular change of observer. Use central polynomials F_i^(e)(x)=x^e∏_(j<i)(x²−j²), indexed from 1. They form an integral monic basis of the source, and F_i vanishes on each of the preceding positive nodes. For k≥i,
\[
F_i^{(1)}(k)=(2i-1)!\binom{k+i-1}{2i-1},\qquad
F_i^{(2)}(k)=k F_i^{(1)}(k).
\]
After multiplying row k by (k−1)!, divide each column by its stated d_i. The lower integer factors are respectively (k−1)!/(i−1)! and k!/i!, times the displayed binomial; the diagonal is 1. All subsequent basis vectors vanish on the first K rows. This gives the Smith factors over Z, not just cardinality modulo one prime. The factor at each row k is eventually divisible by any fixed p^r, so the finite observation statement passes to the whole modular register.

The two individually normalized Smith charts also transport the parity clock. Let u_i be the diagonal coordinate d_i times the i-th monic basis coefficient, taken modulo p^r. Multiplication by x from odd to even is diagonal u_i↦i u_i with image the whole even register: xF_i^(1)=F_i^(2). From even to odd, xF_i^(2)=i²F_i^(1)+F_(i+1)^(1), so the same input u_i sends i u_i to row i and 2i(2i+1) u_i to row i+1. These maps are defined integrally in the marked charts and commute with truncation. In particular, the kernel of the first parity switch is the product of cyclic groups of orders p^min(v_p(i),(r−v_p(d_i^(1)))_+).

## The logarithmic term and parity loss

For each fixed prime p, uniformly over the two parities,
\[
H_e(p,r)=\frac{p-1}{6}r^2+\frac{p-1}{3}r\log_p r+O_p(r),
\qquad H_1(p,r)-H_2(p,r)=\frac r3+O_p(\log(r+2)).
\]
Indeed H_e=∑_(i≥1)(r−v_p(d_i^(e)))_+. Legendre's formula gives odd valuation (3i−2−s_p(i−1)−s_p(2i−1))/(p−1). The even case adds v_p(i). Put m=floor((p−1)r/3). The real positive-part boundary differs from m by O_p(log(r+2)): the valuations increase in i and differ from 3i/(p−1) by O_p(log(i+2)). Replacing positive parts with the untruncated sum over i≤m costs only O_p(log²(r+2)). The linear triangular part yields (p−1)r²/6+O_p(r).

For odd p, at digit place j the samples i−1 and 2i−1 over i=1,…,m have period p^(j+1), and each complete period is balanced because 2 is a unit. Summing the O_p(p^(j+1)) discrepancies over nonzero places gives O_p(m). Each digit sum aggregate is therefore ((p−1)/2)m log_p m+O_p(m). For p=2 the second aggregate follows from s₂(2i−1)=1+s₂(i−1). This supplies exactly the displayed logarithmic term. Finally the parity difference is the sum of v_p(i) for i≤m except for truncation within O_p(log r) indices of m. Any interval of length O_p(log r) within O_p(r) has total valuation O_p(log r), by counting multiples of each p^j. Thus the difference is v_p(m!)+O_p(log r)=r/3+O_p(log r). For example p=3, r=4,5,6 gives (11,10),(15,14),(21,19).

## What this tests

The [S295 uniform-context quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/bridges.md) supplies the physical interpretation of D. Its finite-context observer recovers neither selective incidence nor arbitrary polynomial realizability. The [slot-observer atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/539b0934d5d870cbc9495ca5053348a58da16e6d/abstract-concepts/atlas/littlewood-s331-slot-observer-smith-lattice.md) supplies the integer Pascal chart; inserting the factorial row tariff is what changes the diagonal. The signed physical lattice there is not the positive semigroup here. A binary word family of length at most L has fewer than 2^(L+1) words, so covering a fixed positive fraction of this formal register would force L≥(log₂ p)H_e−O(1). This is a conditional growing-depth information bound, not a claim any given one-apex word family has that image. Fixed-depth positive Prouhet steering addresses a different projection, and no exact Chan–Pak target realization follows.

Three archive comparisons: [two unitriangular shores](https://github.com/eliottcassidy2000/math/commit/a13095f24a380a6200cfa3f69ab49a03f2171086) separate formal matrix grades from a physically acting complement; [terminal order from digit sum](https://github.com/eliottcassidy2000/math/commit/05cafbbd507170088c55f80501aaf0a526bad651) records the valuation correction that a linear slope drops; [Newton units by overlapping products](https://github.com/eliottcassidy2000/math/commit/bf4b32403db426c9482d53b374d8669641b52fa6) distinguish an integral coordinate from a short physical switch that selects it.
