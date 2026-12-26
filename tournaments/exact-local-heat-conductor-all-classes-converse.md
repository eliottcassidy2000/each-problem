# Every tournament class retains the full odd heat conductor; converse loses exactly one dyadic bit

For labeled tournaments on n>=3 sites let m=binom(n,2), D=m/gcd(m,2), and P the genuine single-edge-flip chain on ordinary unlabeled tournament classes. For a class C, write D_C for the common reduced denominator of all eigenvalues whose diagonal spectral projector at C is nonzero. The exact result is

    D_C = D/2   if D is even and C is self-converse;
          D     otherwise.

Thus no class ever loses any odd-prime conductor precision. No deeper dyadic loss occurs. By the [positive spectral radical-field theorem](https://github.com/eliottcassidy2000/each-problem/commit/1aacb9ca7cec747f19077ce84c6eb3f6ef3f79ef), for a positive rational q!=1 with valuation-gcd g, the diagonal heat or genuine Laplacian heat at log q generates the radical field of degree D_C/gcd(D_C,g). The eigenspaces and denominators are those of the ordinary unlabeled flip, not a switching quotient.

## Degree two or four must be locally visible

On the labeled edge cube use signed arc variables a_ij=-a_ji with independent signs for i<j. The invariant degree-two Walsh space under S_n is exactly one-dimensional:
* A support consisting of two disjoint edges is stabilized by swapping the endpoints of just one edge, reversing its Walsh sign, so its orbit has no invariant component.
* Adjacent two-edge supports form a single orbit; the common-vertex outgoing product a_ij a_ik is fixed by swapping the two leaves, and its nonzero invariant sum is

    W=sum_i sum_{j<k, j,k!=i} a_ij a_ik
     =(sum_i s_i²-n(n-1))/2, s_i=sum_{j!=i} a_ij.

Each summand has a distinct support, hence E W²=n binom(n-1,2)>0 under the uniform labeled cube. Because W² is invariant and its Walsh degrees can only be 0,2,4 (symmetric difference of two size-two supports), write

    W²=c0+c2 W+V4,  c0=E W²>0

with V4 an invariant degree-four Walsh polynomial (possibly zero when unavailable). At any class, either W is nonzero or W=0 and V4=-c0 is nonzero. Thus a degree2 or degree4 invariant eigenfunction is nonzero at every class. In the reversible quotient a nonzero evaluation forces positive diagonal spectral weight at that degree. The denominator of 1-2k/m contains every odd prime-power factor of D when k=2 or4. This includes all classes, not merely orders where the degree-two score wedge itself never vanishes. For D odd it proves D_C=D immediately.

## Exact dyadic part

The diagonal noise return polynomial of class C can be written both as a degree-supported spectral expansion and as the literal cube sum at a representative x:

    F_C(z)=sum_k w_k z^k
       =sum_{y in C} ((1+z)/2)^(m-d(x,y)) ((1-z)/2)^d(x,y),

where w_k>=0 is its diagonal degree-k weight (equivalently the squared norm of the degree-k projection of the class indicator divided by the indicator squared norm). In particular F_C(1)=1. The complement involution acts on degree k by (-1)^k. Therefore some odd degree is locally visible iff C differs from its converse, as in the predecessor theorem. If D is even, the reduced eigenvalue is (D-k)/D; an odd k retains the full dyadic part. For self-converse C all odd degrees vanish, so at least one bit is lost.

If v_2(D)=1, the preserved odd conductor proves equality D_C=D/2. Assume 4 divides D, so m is divisible by8, n=0 or1 mod16, and n>=16. If every visible degree were a multiple of4, then F_C(i)=F_C(1)=1. But the literal sum at z=i has each term of modulus 2^(-m/2). Thus

    |F_C(i)| <= |C| 2^(-m/2) <= n! 2^(-n(n-1)/4) < 1.

The last inequality already holds for n=10 (10!<2^22) and persists inductively since the successive factor (n+1)/2^(n/2)<1 there. The contradiction forces a visible degree not divisible by4; for self-converse it must be 2 mod4. Its eigenvalue retains exactly v_2(D)-1 denominator bits. Combined with the full odd part it proves the exact displayed local conductor theorem.

This argument uses a literal noise polynomial at a complex value only as a norm inequality. It is NOT a physical complex transition probability or backward heat process.

## Context

The [archived local converse conductor](https://github.com/eliottcassidy2000/each-problem/commit/1aacb9ca7cec747f19077ce84c6eb3f6ef3f79ef) supplied the global D, the individual odd-degree test and the positivity field theorem. The [signed Hamilton wedge](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) uses the same centered-score observation; the new use is its square when the wedge vanishes. The [prime-power Cayley word geometry](https://github.com/eliottcassidy2000/each-problem/commit/a74de07702aa5b76fdd0f41ef2fe99c1549b8ba1) is a separate instance where a scalar quotient cannot recover all carrier information. Here the support denominator really is fully determined by order and genuine converse. It does not recover the class itself or settle any Hamilton spectrum or RH problem.
