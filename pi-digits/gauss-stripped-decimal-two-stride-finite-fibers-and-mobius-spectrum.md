# Two-stride stripped decimal observer: exact finite ambiguity and Möbius shadow spectrum

Source [stripped decimal period fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stripped_decimal_period_fibers/README.md). It gives exact lifting count for a single signed difference tide. Here we count the entire shadow inventory by least period and identify the sharp finite two-stride anchor budget. No pi-tail assumption is used.

## Finite two-stride reconstruction

For a binary word b of length n, observe d_h(i)=b_(i+h)-b_i and d_k(i)=b_(i+k)-b_i whenever both sites are present. Make a graph with those coordinate pairs as edges. If two words have the same observations, their difference is constant on each connected component. In a compatible difference bank, an edge with nonzero difference forces the bits at its two endpoints and hence every bit in their connected component by propagation. A component whose marked differences are all zero is either all 0 or all 1. Thus the exact number of compatible words is 2^z, where z is the number of entirely zero-labeled components. The sharp additional binary anchor budget is z named reads, one representative per such component; any omitted free component gives two distinct compatible words. This holds for every compatible bank, not just clean periodic differences.

Let g=gcd(h,k), a=h/g,b=k/g, assume distinct strides. The graph splits over residue classes modulo g; within each class it is the interval graph with edges at differences a,b on n_j consecutive sites. For 1<=N<=a+b-1 its component count is exactly
 c(N)=N-max(N-a,0)-max(N-b,0).
Indeed place the N sites in the cyclic group of order a+b. The undirected edges of the cyclic permutation i→i+a mod(a+b) are precisely the pairs at distance a or b in the line order (a,b coprime). The chosen sites induce a proper subset of this single cycle, hence a forest; its edges number max(N-a,0)+max(N-b,0). At N=a+b-1 that forest is connected. For every larger N add the sites successively, each joined to an earlier one by subtracting a. Define c(0)=0 and c(N)=1 for larger N. This proves the exact component count sum_j c(n_j) even below the usual Fine–Wilf horizon.

Consequently n>=h+k-g leaves exactly g components, and if a,b>1 that horizon is sharp: at n=h+k-g-1 one residue class has N=a+b-2 sites, and the two deleted consecutive line-order vertices are not adjacent in the modular cyclic permutation, leaving two components. If either reduced stride is one, every nonempty residue class is already connected (the smaller stride does the work). In particular for coprime strides and n>=h+k-1, every nonconstant word is decoded **without any anchor bits**; the all-zero observation has precisely two constant words. On an infinite tape the same conclusion holds on each g-residue class by arbitrarily long finite prefixes. For h=k use the single-stride forest directly.

## Exact inventories on literal finite words

For any graph component of size s, binary assignments have 2^s distinct configurations; only its two constant assignments collide under difference observation. All other assignments are injective because their component contains a nonzero difference. For the observed graph above, the generating polynomial of distinct shadow banks by number z of free components is therefore
 prod_(components C) [ (2^|C|-2)+x ].
At x=1 the count is prod(2^|C|-1). At x=2 it counts all original words, 2^n. For every compatible shadow the coefficient label x^z corresponds exactly to its 2^z fiber size. In particular at full connectivity on a coprime pair, there are 2^n-1 shadow banks, of which one has fiber two and all others singleton. This proves almost-injective two-stride read even at growing n, without assuming any stochastic source.

## One stride: least-period signed-shadow enumerator

For a cyclic period T, a single stride h has g_T=gcd(h,T) cycles of length T/g_T. Hence let A_T(x) count all distinct shadows of period dividing T, weighted by x to the number of identically zero stride cycles:
 A_T(x)= [ x+2^(T/g_T)-2 ]^g_T.
If the shadow has least period t dividing T and z_t zero cycles at its native period, repeating it to length T makes exactly z_t*g_T/g_t zero cycles: each residue class modulo g_t splits into g_T/g_t classes, and any nonzero sign in the original stride orbit is visited by every lifted orbit. Let B_t(x) count least-period-t shadows with the native zero-cycle weight. Partitioning by primitive period gives
 A_T(x)=sum_(t|T) B_t(x^(g_T/g_t)).
Möbius inversion with the compatible power substitutions gives the exact formula
 B_T(x)=sum_(t|T) mu(T/t) [ x^(g_T/g_t)+2^(t/g_t)-2 ]^g_t.
This follows by substituting into the forward sum and using the usual divisor cancellation; g_u/g_t times g_T/g_u=g_T/g_t on each divisor chain. The resulting polynomial has nonnegative integer coefficients and at x=1 enumerates all distinct primitive signed tapes. At fixed t and native z, apply the source's F(T) and its ordinary Möbius inversion to each such shadow to get the joint least-period inventory of original binary words. This separates the number of possible observations from the number of originals having them.

Three archive lenses: [partial-cycle marked Burnside solver](https://github.com/eliottcassidy2000/math/commit/2ebacc737eea77198f72f6e94a7c0f35917c49d3), [cycle digit signed correction](https://github.com/eliottcassidy2000/math/commit/5993964f0820e7072f449c5a8ab862bb2970f85d), [Fibonacci boxes and K4 matching](https://github.com/eliottcassidy2000/math/commit/c348170fd7158ae032f137b281c82f9bdb1277ac). Heraclitus's [integer rounding obstruction on two-dimensional incidence](https://github.com/eliottcassidy2000/each-problem/commit/2a44152c0424b9b61b4d32a9a28780c7a52b3e55) highlights why actual shared coordinates matter: here compatibility and fibers are exact on a graph of named differences, rather than independently rounded margins. No construction of pi approximants follows.
