# The affine-cap exception is genuine over Q(sqrt(-3))

The [seven-chart cone test](https://github.com/eliottcassidy2000/each-problem/commit/461ec6f9dc9f7c1903210fc4ec87a401d30ffbb3) asks whether named conic pair banks have equal opposite Gram products. Gauss's beautiful [quadrangle proof](https://github.com/eliottcassidy2000/each-problem/commit/cf2d7c4da8e769393f2e5c357946573f59f57b52) excludes three tied directions on a binary projective line in characteristic zero. Here are an independent exact ideal certificate and a sharp counterexample to extending it to three independent directions.

## Independent integer certificate for a line of ties

Normalize the eight conic parameters indexed by F2^3 to (infinity,0,1,a,b,c,d,e). Let [ij] denote their projective brackets. For two disjoint pairs define
K(ij,kl)=[ik][jl]+[il][jk].
Up to a fixed nonzero constant this is the Gram product of the two chord covectors under the dual conic form. For each of the three nonzero directions g=1,2,3, partition the eight labels into four pairs (i,i xor g); take the differences between their three opposite K-product matchings. Denote these six polynomials by F_0,...,F_5. They are exactly the tie equations in the earlier Gram theorem.

I found an exact integer identity
`sum_i C_i(a,b,c,d,e) F_i = 56(b-d)(c-e)`
with six explicitly stored integer polynomials C_i of degree at most four. The [direct expansion certificate](https://github.com/eliottcassidy2000/each-problem/commit/af3d25ada61762da69437bd053b381a07858bb23) checks this identity using only polynomial arithmetic, not a Gröbner basis oracle. It was obtained by a rational monomial elimination of degree-four multiples, and directly replayed. Thus the three collinear ties are impossible for distinct conic marks over any field of characteristic not 2 or 7. Fano symmetry gives every collinear triple. This independently confirms Gauss's geometric argument.

## Three independent ties, and even all four affine-cap ties, DO occur

Let w satisfy w²+w+1=0. Take the eight ordered, distinct projective parameters
`(infinity,0,1, (1-w)/2, w+2, 3/2, 1+w/2, 1-w).`
The seven pairs of opposite-matching differences (first matching minus second, first minus third, with the four pairs ordered by smaller binary label) are *exactly*
`(0,0),(0,0),(0,3w+9/2),(0,0),(0,3w+9/2),(0,3w+9/2),(0,0).`
Hence the tied directions are exactly {1,2,4,7}, the four-point affine cap in PG(2,2); the three other directions {3,5,6} form its complementary projective line. In particular directions 1,2,4 are independent.

A short exact replay, in addition to direct substitution, is:

```python
import sympy as s
from itertools import combinations
w=s.symbols("w")
p=[(1,0),(0,1),(1,1),((1-w)/2,1),(w+2,1),
   (s.Rational(3,2),1),(1+w/2,1),(1-w,1)]
red=lambda x:s.rem(s.expand(x),w*w+w+1,w)
def br(i,j):return p[i][0]*p[j][1]-p[i][1]*p[j][0]
assert all(red(br(i,j))!=0 for i,j in combinations(range(8),2))
def K(A,B):
 i,j=A;k,l=B
 return br(i,k)*br(j,l)+br(i,l)*br(j,k)
deltas=[]
for g in range(1,8):
 q=[(i,i^g) for i in range(8) if i<(i^g)]
 A=K(q[0],q[1])*K(q[2],q[3])
 B=K(q[0],q[2])*K(q[1],q[3])
 C=K(q[0],q[3])*K(q[1],q[2])
 deltas.append((red(A-B),red(A-C)))
assert deltas==[(0,0),(0,0),(0,3*w+s.Rational(9,2)),(0,0),
                (0,3*w+s.Rational(9,2)),(0,3*w+s.Rational(9,2)),(0,0)]
```

For each direction g, its three tested binary cut labels are the nonzero elements of g-perp. In this example the four tied lines avoid cut label 7 and connect all six remaining cut labels. Therefore precisely six of the seven scalar tariffs coincide, with the seventh distinct; the example is sharp for the local assertion 'at least one rank-six chart through the contact'. Merely requiring the eight marks to be distinct cannot establish at least two rank-six charts. The common first-normal trace can shift the seven tariffs together.

This is a local conic configuration, not a constructed fifteen-node F: it does not prove a global configuration with exactly one rank-six chart per contact. Conversely any improved bound for the actual cubic must use geometry or arithmetic beyond distinct contact marks and these Gram equations.

Archive connections: [fixed jet versus descended projective chart](https://github.com/eliottcassidy2000/math/commit/428d38456c0218f56e3e3c3af2a29aaffbcae227) separates compatible local data from global descent; [projective Moore polarity obstruction](https://github.com/eliottcassidy2000/math/commit/223e83f9c5a70376b2f218204ba03ca52195588a) keeps intrinsic binary polarity distinct from a characteristic-zero realization; [arithmetic star quadratic guard](https://github.com/eliottcassidy2000/math/commit/5006b5f129e7d1d6f3a87e821125a438508470bd) separates square roots from exact incidence. Here Q(sqrt(-3)) supplies literal independent tie geometry even though collinear triples fail.
