# All-order Burnside corrections are a connected gas of odd permutation cycles

Extends [Nemenyi's two-copy correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798865994005859) and the actual archived [S14 recursion](https://github.com/eliottcassidy2000/math/commit/376455ac23dfa948de5f6c35f4eddb2c985c4f33). The archived single-3-cycle orbit formula is correct; its omitted two-3-cycle term is essential. Here is an exact compiler at every fixed asymptotic order, with a positive connected-graph interpretation of its leading logarithmic coefficients.

## 1. Named odd-cycle gas

Let U_n be the number of unlabeled n-tournaments, N=binom(n,2), q=2^(-2n). A permutation preserving a tournament can have only odd cycles (the antipodal edge of an even cycle would be reversed). For its nontrivial cycles of odd lengths l_1,...,l_k>=3, put s=sum l_i and r=sum (l_i-1)/2. It fixes n-s vertices. The number of unordered arc orbits is
```
E = binom(n-s,2)+(n-s)k+sum_i (l_i-1)/2+sum_(i<j) gcd(l_i,l_j).
```
Each orbit has two independent orientations because no orientation is reversed by an odd-order permutation. After subtracting E from N and extracting q^r, the exact normalized weight per such permutation is
```
2^(E-N) = q^r prod_i 2^((l_i^2-1)/2)
                  prod_(i<j) 2^(l_i*l_j-l_i-l_j+gcd(l_i,l_j)).
```
Thus define a gas whose objects are actual named cyclic permutations of length l>=3 odd. Each has fugacity q^((l-1)/2)*2^((l^2-1)/2). The pair interaction is zero if two cycles share any vertex, and otherwise is the displayed positive power of 2. Summing over sets of these objects (unused vertices fixed) defines a finite polynomial Z_n(q). Burnside gives exactly U_n=2^N Z_n(4^-n)/n!.

The coefficient of q^r is a polynomial P_r(n), using (n)_s=0 for integer n<s:
```
P_r(n)=sum_{sum(l_i-1)/2=r} (n)_s
       * [prod_i 2^((l_i^2-1)/2)/l_i]
       * [prod_(i<j) 2^(l_i*l_j-l_i-l_j+gcd(l_i,l_j))]
       /prod_{l>=3 odd} m_l!
```
The sum is over multisets of lengths, with m_l their multiplicities. All coefficients in the falling-factorial basis are nonnegative, and degree exactly 3r, because s<=3r with equality only for r copies of 3.

In particular
```
P_1=2^4 (n)_3/3
P_2=2^12 (n)_5/5+2^14 (n)_6/18
P_3=2^24 (n)_7/7+2^24 (n)_8/15+2^30 (n)_9/162.
```
They correspond respectively to length multisets {3}; {5},{3,3}; {7},{5,3},{3,3,3}. Higher orders need no ad hoc choice of which cycle count to retain.

For every fixed K the rigorous asymptotic truncation error in the normalized U_n is O_K(n^(3K+3)2^(-2(K+1)n)). The r=K+1 terms give this scale. For all larger r and bounded s the loss is >=2(K+2)n-O_K(1). For unbounded moved-vertex size s, every moved unordered edge orbit has length >=3 (odd permutation order), and the number of moved unordered edges is s(n-(s+1)/2), since no pair of moved labels is fixed as an unordered edge. Hence loss >=(2/3)s(n-(s+1)/2). For s<=n/2 and n sufficiently large, after at most n^s choices this is <=2^(-0.45sn); choose a fixed cutoff s>=6(K+1)+10. For s>n/2 there is a quadratic loss dominating n!. The finite intermediate range is the bounded-s case above. Summing these estimates proves the claimed remainder.

## 2. Exact connected logarithm

For the gas, put f(C,D)=interaction(C,D)-1: it is -1 for overlapping cycles, and 2^(l_i*l_j-l_i-l_j+gcd)-1 otherwise. Include repeated identical objects as overlaps. The formal exponential formula gives
```
log Z_n(q) =
 sum_{k>=1} 1/k! sum_(C_1,...,C_k)
     prod_i activity(C_i)
     sum_{G connected on [k]} prod_{ij in E(G)} f(C_i,C_j).
```
Proof: expand every pair product (1+f) as a sum over graphs on the ordered tuple. Factor each labeled graph into its unique connected components and use the exponential formula. Overlap interactions vanish in the original partition sum, precisely eliminating repeated or incompatible cycles there. Each fixed q-degree is a finite computation; there is no analytic convergence assertion for this formal expansion.

For fixed r the coefficient of degree r in q is polynomial Q_r(n) of degree at most 3r, since the total possible support is <=3r. Its top coefficient has an especially clean strictly positive form: for the maximal 3r support the objects must be DISJOINT 3-cycles. All their interactions are 2^6, their f weights are 63, and each named triple has 2 cyclic orientations. Consequently
```
[n^(3r)] Q_r(n) = (16/3)^r / r! * sum_{connected simple G on [r]} 63^|E(G)| .
```
The first three top coefficients are 16/3, 896, 6623232. Equivalently the top-degree series is the formal log of sum_{r>=0} (16/3)^r 64^binom(r,2) x^r/r!, the all-graph weight. This has a positive connected expansion even though exact lower-degree terms may have signed overlap contributions.

This makes the sharp structural distinction between the raw list of cycles, its disconnected pair interactions, and the connected logarithm. Compare the earlier connected odd-cycle packing logarithm: these graph vertices are permutation cycles in a Burnside sum, not cycles within an oriented tournament.

## 3. Rooted deficit

Introduce a second variable v by marking v per moved physical vertex; use v^l in each cycle activity. The exact normalized vertex-rooted class count is the sum of fixed vertices over the Burnside terms. Hence, if R_n is the number of vertex-rooted classes,
```
n - R_n/U_n = (v partial_v log Z_n(q,v))|_{v=1,q=4^(-n)}.
```
The leading nth polynomial coefficient at each q-degree r is exactly 3r times the connected coefficient above, since the highest degree support is 3r distinct labels. This generalizes the first rooted merging deficit and automatically includes all joint two- and higher-copy terms.

## 4. Exact replay

For n<=22 all 535 odd partition rows were independently checked against the orbit count and cycle-gas term using integer arithmetic. The counts U_1,...,U_10 are 1,1,2,4,12,56,456,6880,191536,9733056. The proof itself is uniform. A short replay:
```python
from math import gcd, factorial as F
from collections import Counter
def oddpart(n,lo=1):
    if not n:
        yield ();return
    for i in range(lo,n+1,2):
        for p in oddpart(n-i,i):yield (i,)+p
for n in range(1,23):
    N=n*(n-1)//2;total=0
    for p in oddpart(n):
        E=sum((l-1)//2 for l in p)+sum(gcd(l,j) for i,l in enumerate(p) for j in p[i+1:])
        den=1
        for l,c in Counter(p).items():den*=l**c*F(c)
        term=F(n)//den*2**E;total+=term
        v=tuple(l for l in p if l>1);s=sum(v);r=(s-len(v))//2
        gain=sum((l*l-1)//2 for l in v)+sum(l*j-l-j+gcd(l,j) for i,l in enumerate(v) for j in v[i+1:])
        dv=1
        for l,c in Counter(v).items():dv*=l**c*F(c)
        assert E==N-2*r*n+gain
        assert term==F(n)//(F(n-s)*dv)*2**(N-2*r*n+gain)
    assert total%F(n)==0
    if n<=10:print(n,total//F(n))
```

Three archive lenses: [hidden-cycle lift span](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [named Boolean swap fibers](https://github.com/eliottcassidy2000/math/commit/32f17d237b5f7e13faa29bdcde31e36d0e583769), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). This is an all-order automorphism enumeration identity; no Hamilton count-realization conjecture follows.
