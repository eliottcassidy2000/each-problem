# Pfaffian obstruction for conference-labeled quasi-doubly-regular tournaments

Let n=4k+1>=5. In the equality case of the [fourth-moment floor](https://github.com/eliottcassidy2000/each-problem/commit/3e62bad360be50d426c1b242190cea09dc5979b9), form the undirected graph B whose edges are the pairs with the higher directed-triangle count k+1, and also write B for its adjacency. These tournaments are called quasi doubly regular in [Rényi ordering of tournaments](https://combinatorialpress.com/article/jcmcc/Volume%20114/Renyi%20ordering%20of%20tournaments.PDF#page=12). The conclusions below concern the additional marked graph, not the existence of general quasi-doubly-regular tournaments.

1. B is 2k-regular and connected, and its characteristic polynomial is (t-2k)Q(t)^2 with Q a monic integer polynomial of degree 2k.
2. Its spanning-tree number satisfies n*tau(B)=Q(2k)^2. In addition, 4^(2k)Q((n-2)/4)/n is an odd integer square.
3. If B is conference strongly regular with parameters (n,2k,k-1,k), then n must be a square if k is even, and n-4 must be a square if k is odd. In particular the specific Paley high-contact graph is impossible at prime order n≡1 mod 8, and at prime order n≡5 mod 8 it requires n=4+a².

## Proof

Write S for the skew +/-1 matrix of the regular tournament. Its square has diagonal -(n-1) and off-diagonal entries -1 and 3, by the assumed triangle-count equality; its row sums are zero. Consequently
```
S² = 4B - (n-2)I - J.
```
The row equations give regularity of B; two different components would each have at least 2k+1 vertices, more than n in total. Over F2, S is J-I, of rank n-1. Over the reals it is thus nonsingular on W=1-perp and acts there by a skew map. Its square eigenspaces on W have even dimension, since each real skew block comes in two dimensions and no zero block is left. Hence the characteristic polynomial of B|W is a monic square, and its monic square root Q is integral by unique factorization (the ambient characteristic polynomial is integral and the restriction removes the integral factor t-2k). The matrix-tree formula now gives the first arithmetic identity.

On W the determinant of S is positive. Evaluating the paired squared eigenvalues via the displayed identity gives det(S|W)=4^(2k)Q((n-2)/4). On the other hand adj(S) is a scalar multiple of J, since both kernels are the constant line. Its diagonal is the square of any grounded Pfaffian, so det(S|W)=n times that square. The grounded skew matrix has odd Pfaffian: mod 2 it is J-I in even dimension and nonsingular. This proves the second identity without needing to find S from B.

For the conference parameters, B|W has eigenvalues (-1+sqrt n)/2 and (-1-sqrt n)/2 with equal multiplicities 2k. Hence Q(t)=(t²+t-k)^k and 4^(2k)Q((n-2)/4)=[n(n-4)]^k. Thus n^(k-1)(n-4)^k is a square. The odd numbers n,n-4 are coprime, so the odd-exponent member must be a square. Examples of the resulting *parameter-specific* exclusions are 17,37,41; passing the test is not sufficient for an orientation. This does not rule out a different high-contact graph at those orders.

Three archive lenses: [Schur norm-3 relation vectors](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15219-L15225) keep the integral short-vector layer; [weighted unital frame](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49241-L49247) separates the named incidence graph from scalar energy; [relative homology induction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67119-L67126) is a contrast in which a deletion minor needs its marked hypothesis. The [rooted pentagon pairing](https://github.com/eliottcassidy2000/each-problem/commit/76d1b4413720200f419e45e7fe6d662b83aa4ea1) similarly retains exact grounded information rather than just an aggregate trace.
