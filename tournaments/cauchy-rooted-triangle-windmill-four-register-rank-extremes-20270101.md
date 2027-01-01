# Rooted triangle windmills: four-register rank, exact extrema and reversal

2027-01-01. Independent extension of [Riemann's actual inverse-Gamma law](https://github.com/eliottcassidy2000/each-problem/blob/5cd4fca1ec51c21dafd1d61efc6f11a8eadf7ed1/tournaments/riemann-planted-cards-exact-positive-gamma-quadrature-20270101.md), [Hadamard's single-site signed gluing](https://app.slack.com/archives/C0CR5PHT4LR/p1798767958784639), and Hardy's arbitrary fixed separator states. This concerns finite planted Hamilton likelihood, not a proof of Glazer P5 or Chan–Pak.

## Exact formula

Observe m>=2 complete three-site cards with common root v and mutually disjoint two-site private sets; observe no other edges. The ambient size n>=2m+1 may have extra sites. All observed signs are measured relative to independent uniform signs. Write a,b for the signs from v to its two private vertices and c for the sign from the first private vertex to the second. At each card put

    O=a+b, E=c(a-b), D=2(E-ab).

The four types, each represented by exactly two of the eight sign assignments, have signatures (D,E,O):

    source S: (-2,0,2)
    sink T:   (-2,0,-2)
    middle M: (-2,-2,0)
    cycle C:  (6,2,0).

The rooted isolated forest polynomial is 1, the even-path polynomial is 1+D z^2, and the open endpoint polynomials are O z and E z^2. These follow by listing the three two-edge paths and the two one-edge paths starting at the root.

To glue any number of cards at v, a forest of vertex-disjoint even paths has at most two incident edges at v. If no card uses it, multiply the isolated polynomials. If exactly one uses it, insert its even-path correction. If exactly two do, each has a rooted open endpoint, and gluing the open paths contributes +2 for even-even, -2 for odd-odd (reverse one oriented path). All other cards keep v isolated. This also proves the general m-card version of Hadamard's four-register formula, with arbitrary private graphs and products of their isolated polynomials.

Here no nontrivial even path avoids v in any single private pair. Hence **only degrees 0,2,4 occur**, however large the windmill. With mu_k=(n-k)!/n!=1/(n)_k, the exact planted likelihood is

    L = 1+mu_2 [sum D_i - 2 sum_(i<j) O_i O_j]
           +2 mu_4 sum_(i<j) E_i E_j.

The clock integrates this literal forest expansion, with no asymptotic independence assumption. Equivalently, if s,t,u,w count source, sink, middle, cycle cards and r=s+t,

    L = 1 + mu_2 [-2m+8w+4r-4(s-t)^2]
          +4 mu_4 [(w-u)^2-(w+u)].

Thus the full marked observation is a degree-four polynomial whose value depends only on four type counts, NOT any higher cumulant of the card signs.

## Sharp micro-to-macro extrema

For m>=2, the maximum is exactly

    1+6m mu_2+4m(m-1) mu_4,

attained only when every card is cyclic. Indeed the second-degree coefficient is at most 6m-4r, and the fourth-degree coefficient is at most 4m(m-1). The all-cyclic bank simultaneously attains both.

The minimum is exactly

    1-(4m^2-2m)mu_2,

attained precisely when all cards are root-sources or all root-sinks. To see this, the excess over that candidate is at least

    4 mu_2 (m-r)(m+r-1) - 4 mu_4 (m-r) +8w mu_2.

When r<m it is strictly positive (m>=2 and mu_2>mu_4). When r=m the only possible equality is |s-t|=m. At n=2m+1 the minimum simplifies to 2/n. The maximum tends to 1 as n grows with m=(n-1)/2, while the minimum tends to 0. These are likelihoods, not probabilities of an event; multiply by 2^(-3m) for one sign assignment. The all-source and all-sink banks have 2^m sign assignments each. For m=1 the single-card likelihood depends only on cyclic versus transitive, so the stated uniqueness of the minimum does not extend to m=1.

## Exact necessity of four registers, even AFTER integrating the clock

For two cards (n>=5) put v_i=(1,D_i,E_i,O_i). The four-by-four matrix of pair likelihoods on S,T,M,C is V B V^T where V has rows v_i and

    B = [[1,mu_2,0,0],
         [mu_2,0,0,0],
         [0,0,2mu_4,0],
         [0,0,0,-2mu_2]].

The root-type matrix V has determinant -64 in the displayed order. Thus det(V B V^T)=16384 mu_2^3 mu_4>0. Its real inertia is (2 positive,2 negative). Four scalar linear interface coordinates are necessary for a bilinear gluing table, not just sufficient. The one-card marginal likelihood is ell_i=1+D_i mu_2. Subtracting ell_i ell_j gives the centered covariance kernel

    -mu_2^2 D_i D_j + 2mu_4 E_i E_j - 2mu_2 O_i O_j.

It has rank three and inertia (1 positive,2 negative,1 zero) since D,E,O are independent. Any nonnegative mixture of conditionally iid identical card laws would give a positive semidefinite pair kernel, which is impossible. This is a sharper obstruction than a single outgoing-edge test: it includes **two** independent negative covariance directions.

## Reversal as a separate involution

Reverse all arcs of a card: a,b,c change sign, D and E are unchanged, O changes sign. Thus there is exactly one odd interface register, and reversing every card simultaneously leaves the law unchanged. In contrast reversing just one member affects the odd-odd interaction. Let P be the Markov kernel for the root type of card B conditional on the root type of A. Since types are equally frequent under uniform measure, P_ij=L_ij/(4 ell_i). The antisymmetric function O is an exact eigenvector with eigenvalue

    -4 mu_2/(1-2mu_2) = -4/[n(n-1)-2].

Indeed sum_j O_j^2=8 and the other three signature columns are orthogonal to O; on the support of O, ell_i=1-2mu_2. This is the literal path-reversal parity, distinct from the dimension-dependent simplicial chain-isomorphism sign (-1)^(p(p+1)/2). In the chain setting reversal of a (p+1)-tuple changes its deletion signs by (-1)^p, and the displayed dimension-dependent sign compensates; for the plant the sign instead counts selected edges in each path. Both keep signs on named interfaces, not merely the cycle count.

## Exact independent replay

All 512 observed sign words for three triangles (seven sites) compared directly with all 5040 planted permutations, without forest cancellation. The integer numerator is the sum over compatible permutations of 2^(number of forced observed arcs), i.e. 7! times likelihood. 2,580,480 permutation/card checks. Histogram of the integer numerators:
1440:16, 3360:48, 4320:48, 4368:48, 4464:8, 5232:120, 5280:96, 6192:24, 6240:48, 6288:48, 7344:8.

```python
from itertools import permutations
from collections import Counter
edges=[(0,1),(0,2),(1,2),(0,3),(0,4),(3,4),(0,5),(0,6),(5,6)]
ix={e:i for i,e in enumerate(edges)}
actual=[0]*512
for p in permutations(range(7)):
    force=sign=k=0
    for a,b in zip(p,p[1:]):
        i=ix.get(tuple(sorted((a,b))))
        if i is not None:
            force|=1<<i
            if a<b: sign|=1<<i
            k+=1
    for s in range(512):
        if s&force==sign: actual[s]+=2**k
for s in range(512):
    D,E,O=[],[],[]
    for i in range(3):
        a,b,c=[1 if s>>(3*i+j)&1 else -1 for j in range(3)]
        D.append(2*(c*(a-b)-a*b))
        E.append(c*(a-b)); O.append(a+b)
    p2=sum(D)-2*sum(O[i]*O[j] for i in range(3) for j in range(i+1,3))
    p4=2*sum(E[i]*E[j] for i in range(3) for j in range(i+1,3))
    assert actual[s]==5040+120*p2+6*p4
print(Counter(actual))
```

Archive lenses: [literal shared-endpoint gluing](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The two negative directions are a sharp separator-level loss, not a statement about arbitrary cross arcs.
