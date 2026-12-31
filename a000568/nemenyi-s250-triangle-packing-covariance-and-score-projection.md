# S250: exact covariance of the triangle-packing layers and uniform score projection

The [actual S250](https://github.com/eliottcassidy2000/math/commit/86b18e4668a867e22ffd6783f1e9b085cceb1bf3) proves the odd-cycle packing degree bound floor(n/3); dependence between the many terms is a separate issue. Here is an exact all-order covariance, extending the top layer in the triangle-only sector. It is not a proof that 7 and 21 are the only impossible Hamilton counts or a settlement of the claimed SC maximizer. Use uniform independent orientations on labelled tournaments.

## Exact formula

Write D_k(T) for the number of (unordered) packs of k vertex-disjoint directed triangles. In particular D_0=1 and D_1 is the directed triangle count. Put (n)_j=n(n-1)...(n-j+1) and
```
b(n,k)=(n)_(3k)/(6^k k!),   M_k=E D_k=b(n,k)4^(-k).
```
Then for any 0<=k,l<=floor(n/3),
```
E[D_k D_l]/(M_k M_l)
  = sum_(j=0)^min(k,l) 18^j (k)_j (l)_j / (j! (n)_(3j)).
```
In particular the normalized covariance is the same sum WITHOUT j=0.

Proof. A nominal triangle pack is an unordered partition of a selected 3k sites into triples. For two fixed nominal packs A,B sharing j whole triples, the probability both are directed triangle packs is 4^(-k-l+j). Why? Within each pack all edge sets are disjoint. Between packs, a triple can share a physical edge with at most one other triple, since sharing two different edges with two disjoint triples would require four distinct vertices. Common full triples are identical events, and remaining shared-edge pairs are independent even jointly: conditional on the common edge either orientation allows exactly one of the four other orientation assignments per triple. All other edge sets are disjoint.

Expand 4^j=(1+3)^j. Choosing t full shared triples gives b(n,k) binom(k,t) b(n-3t,l-t) ordered pairs of packs with a marked common t-subpack. Divide by b(n,k)b(n,l), simplify the ratio and multiply by 3^t. This proves the formula. It preserves actual disjoint packing; treating all nominal triangle indicators as independent would miss the full shared-triple contribution.

## Uniform projection onto the score

Let Z_k=D_k/M_k-1 for k>=1. The covariance formula with l=1 gives
```
Cov(Z_k,Z_1)=18k/(n)_3, Var(Z_1)=18/(n)_3.
```
Thus the literal least-squares projection of every normalized packing count onto the triangle count is k Z_1. The exact error energy is
```
E[(Z_k-kZ_1)^2] = sum_(j>=2) 18^j (k)_j^2/(j!(n)_(3j)).
```
This is O(k^2/n^4) uniformly for all 1<=k<=floor(n/3), with no fixed-k hypothesis. For consecutive positive summands the ratio is 18(k-j)^2/[(j+1)(n-3j)_3]. For j<=n/6 it is O(1/((j+1)n)) because k-j<=(n-3j)/3 and n-3j>=n/2. For j>n/6 the same inequality bounds the ratio by 3/(j+1), since for x=n-3j>=3, 2x/((x-1)(x-2))<=3. Hence for sufficiently large n all consecutive ratios are O(1/n); the first omitted summand is O(1/n) times the first summand. Likewise Cov(Z_k,Z_l)=18kl/(n)_3(1+O(1/n)) uniformly over positive k,l; the whole standardized covariance matrix is entrywise within O(1/n) of rank one.

Relate this to the archived [controlled Walsh score CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). If S is skew adjacency and s=S1 its signed score, let W_2=1-||s||^2/[n(n-1)]. The exact triple count satisfies D_1-E D_1=(n(n-1)-||s||^2)/8, so Z_1=3W_2/(n-2). The existing score CLT gives sqrt(n/2)W_2 -> standard normal, and the uniform error bound gives, for ANY sequence k=k(n)>=1 with 3k<=n,
```
sqrt((n)_3/18)/k * Z_k -> N(0,1).
```
For any fixed number of such moving levels the standardized vector tends to (G,...,G), the same common standard Gaussian; the correlation tends to one, not to independence. In particular when k=floor(n/3) it shares the sqrt(n/2) Hamilton fluctuation to o(1) in L2. The statement is marginal or finite-vector, not uniform concentration of the maximum over all levels.

## Exact expectation of the very top odd-cycle packing layer

Let alpha_k count packs of k disjoint directed odd cycles of arbitrary allowed lengths. For k=floor(n/3), when n=3k or 3k+1 it equals D_k identically. At n=3k+2 there is exactly one further possibility: one 5-cycle and k-1 triangles, exhausting all n sites. On five named vertices there are 4! directed cyclic orders up to starting point, each probability 2^-5; the mean five-cycle count is 3/4. Hence
```
E alpha_k = M_k                             (n=3k or 3k+1)
          = M_k*(1+3k/10)                    (n=3k+2, k>=1).
```
The extra 5-cycle contribution dominates as k grows in that residue class; the triangle-layer CLT does not by itself prove an alpha_k CLT there. This is the exact 3-to-5 boundary, not an interpolation of just the first few alpha terms.

## Orthogonality to the determinant tilt

As in [Parmenides's forest/even-cycle proof](https://github.com/eliottcassidy2000/each-problem/commit/57105c72783d0261b70983afabd54066d5ee4f63), on an even-order tournament weight by D=Pf(S)^2/(n-1)!!. Conditioning on any fixed pack of disjoint directed odd cycles fixes a graph having no even cycle, so E[D | that event]=1: the nonconstant Pf^2 Walsh supports are unions of disjoint even cycles, none contained in the fixed support. Consequently every individual OCF coefficient (not just their weighted sum at x=2) has unchanged first moment after this tilt. The covariance law proved above is for UNIFORM tournaments; it cannot be imported into the biased ensemble because two nominal packs may form even cycles. The distinct score-variance correction is consistent with this.

## Finite replay

Enumerated every labelled tournament at n=3..6 (8+64+1024+32768=33864 boards) and computed D_1,D_2 literally. Sums over the boards:
|n|sum D1|sum D1^2|sum D2|sum D1 D2|sum D2^2|
|--:|--:|--:|--:|--:|--:|
|3|2|2|0|0|0|
|4|64|112|0|0|0|
|5|2560|8320|0|0|0|
|6|163840|942080|20480|133120|32000|

All exact first and second sums agree. For n=6 the D2 bank consists of exactly 10 unordered partitions into two triples; in the covariance formula k=l=2 one gets 18*4/(6*5*4)+18^2*4/(2*6!)=.6+.9=1.5, agreeing with variance divided by mean squared. The checks directly distinguish the top triangle-only layer from general OCF coefficients.

Three source lenses: [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), and [exact degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The proof is a finite nominal-support covariance and a uniform labelled CLT, not an extremal theorem or unconditional Chan–Pak proof.