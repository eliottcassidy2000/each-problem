# S59c transfer: regular carousel minimizes EVERY Morgan–Voyce coefficient

Source [S59c](https://github.com/eliottcassidy2000/math/commit/8b73fd950c1442dc91cfdda4413718d46d084087) (transfer 485, index 196). The archived Fibonacci product and elementary symmetric identity were already proved via the integer Green matrix in [the support and Morgan–Voyce transfer](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb). We now prove coefficientwise **global** minimality over every regular tournament, rather than the archived small-prime circulant observation, and a quantitative gap in the same triangle-packing units as [S59](https://github.com/eliottcassidy2000/each-problem/commit/06fb88dbd4bf64aaaa35b969fbee307ed228c58e).

Let T be any regular tournament of order n=2m+1. Its skew adjacency B=A-Aᵀ has eigenvalues 0,±i s_j (j=1,...,m; s_j≥0, zeros allowed in the pairs). Regularity implies the nontrivial adjacency eigenvalues are (-1±i s_j)/2, so their squared magnitudes are
    Q_j=(1+s_j²)/4.
(The reformulation of the skew invariants themselves does not need regularity; the adjacency identification does.)

## 1. Exact coefficientwise lower bound from physical Pfaffians

Let E_k=e_k(s_1²,...,s_m²). The skew characteristic polynomial / principal-minor expansion gives
    E_k=sum_(|S|=2k) Pf(B_S)².
For a skew ±1 matrix with even order 2k, its Pfaffian is an odd integer: the signed sum has (2k−1)!! odd summands each ±1. Thus every squared Pfaffian is at least one, and E_k>=C(n,2k).

For the transitive tournament with the signs +1 above the diagonal, every even principal Pfaffian equals one, by expanding along the first row and induction (the alternating sum of 2k−1 signs is one). Switching rows and columns by vertex parity signs (-1)^i converts this transitive skew matrix into a circulant skew matrix with positive step set 2,4,...,2m. Relabel by inverse 2 modulo odd n to obtain the ordinary interval carousel. Switching and relabeling preserve squared Pfaffians. Consequently the carousel attains all lower bounds simultaneously, for EVERY odd order, prime or composite.

Now
    prod_(j=1)^m (t+Q_j) = 4^-m sum_(k=0)^m E_k (4t+1)^(m-k).
Taking coefficients gives
    e_j(Q)=4^-j sum_(k=0)^j C(m-k,j-k) E_k.
All weights are nonnegative. The carousel therefore minimizes EVERY e_j(Q), with exact minimal value C(m+j,2j) by the previously proved Morgan–Voyce identity.

For j=0,1 there is equality for every regular tournament (constant term of the generating function and fixed trace). For j>=2 equality in the lower bound implies E_2 minimal. A four-vertex tournament has squared Pfaffian nine exactly for W4 or L4 (a cyclic triple dominated by or dominating the remaining vertex), otherwise one, as follows by evaluating the three pair-matching terms; equivalently check the four four-vertex types. Thus E_2−C(n,4)=8(#W4+#L4). Having none of these means every rooted shore transitive. The [rooted carousel repair theorem](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) then identifies the unique regular isomorphism class attaining the lower bound. In particular prod(1+Q)≥F_n with equality exactly carousel for m>=2 (n=3 already unique).

## 2. Quantitative packing-to-Fibonacci transfer

By S59 the disjoint triangle-packing deficit Δ=D(carousel)−D(T) equals (#W4+#L4)/2. Just the k=2 term therefore shows
    e_j(Q(T))−C(m+j,2j) >= 16·4^-j C(m−2,j−2) Δ   (j>=2),
    prod(t+Q(T))−prod(t+Q(carousel)) >= 16·4^-m (4t+1)^(m−2) Δ   (t>=−1/4).
The product bound on the stated interval uses E_k≥C(n,2k) termwise, not an inference from monotonicity of individual eigenvalues. At t=1 this prices an actual disjoint packing deficit by a positive Fibonacci-product gap. Equality of that bound for j=2 is exact.

## 3. All upper bounds from flatness

Also sum Q_j=m(m+1)/2 for every regular tournament, by fixed Frobenius trace. Maclaurin and AM-GM give
    e_j(Q) <= C(m,j)((m+1)/2)^j,
    prod(t+Q_j) <= (t+(m+1)/2)^m  for t>=0.
For j>=2 equality (or product equality when m>=2) means that the nontrivial Q_j are flat. Equivalently B Bᵀ=nI−J, since B annihilates 1 and all its squared singular values on the centered subspace are n; this is exactly the doubly regular tournament condition. At p≡3 mod4 Paley attains it (quadratic Gauss sums / difference-set property). No existence of doubly regular tournaments at every odd size is implied; at n≡1 mod4 the constant pair-triangle count would be half-integral, so upper bound cannot be attained.

Thus the whole coefficient ladder has exact lower and upper certificates for all regular boards. The archived Hamilton/Fibonacci anticorrelation is merely a finite Hamilton observation, not used here, and these bounds do not prove Hamilton extremality.

## Three source lenses and scope
- The S59c [Morgan–Voyce/Fibonacci source record](https://github.com/eliottcassidy2000/math/commit/8b73fd950c1442dc91cfdda4413718d46d084087) motivates the exact coefficientwise inequality.
- The [named Pfaffian hierarchy](https://github.com/eliottcassidy2000/proven-conjectures/commit/f7e702f1e687512afb816749a9f3e3abbcd1b425) emphasizes that the actual matching parity on each even support is a physical invariant; here their squared sum yields an all-order scalar lower bound.
- The [S59b directed five-cycle plateau](https://github.com/eliottcassidy2000/each-problem/commit/f5614b131611e40bac9eb68c074ea81919322c42) distinguishes weighted directed counts from support counts. The present product is a different weighted aggregate, so neither should be silently identified with Hamilton paths.
