# Exact amber-degree moments and asymptotic concentration

Transfer 1251 revisits [Opus S236b](https://github.com/eliottcassidy2000/math/commit/323ef7db92a058960f73199130661339bb768686), which introduced amber hubs from a finite taxonomy. We price the actual physical score-preserving edge moves; "amber" here means preservation of the ordinary score multiset by the marked arc reversal, not equality with the reflected score multiset after an arbitrary choice of representative.

Let X count physical arcs in a uniform labeled n-tournament whose reversal preserves its score multiset. If u→v, the condition is d_u=d_v+1: the endpoint scores exchange. Equivalently for an unordered pair {u,v}, their outdegrees into the common outside set are equal. Let N=binom(n,2), p=4^(-(n−2))binom(2n−4,n−2). Then:
`E X=Np ~ n^(3/2)/(2√π)`,
`Var X ~ ((2/√3−1)/π) n²`.
In particular X/E X→1 in probability, with relative variance O(1/n). Since nonrigid and one-flip identifying classes are exponentially rare, the same asymptotic concentration applies to the number of distinct merged neighbors reached by an ordinary score-preserving physical flip. It does not count extra reflected-score identifications.

**First moment.** The difference of outside scores is a difference of two independent Bin(n−2,1/2) variables. Zero mass is p by Vandermonde.

**Second moment and exact finite formula.** Write B_l(j)=2^(−l)binom(l,j) (zero out of range), Q_l(s)=4^(−l)binom(2l,l+s). Let q be the joint success probability for pairs sharing a vertex, z for disjoint pairs. Then
`Var X=Np(1−p)+6binom(n,3)(q−p²)+6binom(n,4)(z−p²)`.

For shared pairs (u,v),(u,w), condition on their three mutual edge signs x=1[u→v], y=1[u→w], z0=1[v→w]. The shifts of the outside differences are a=y−z0 and b=x−(1−z0). The remaining n−3 outside rows are independent binomials for the three vertices, so
`q=(1/8)Σ_{x,y,z0∈{0,1}}Σ_l B_(n−3)(l)B_(n−3)(l+a)B_(n−3)(l+b)`.
For disjoint pairs (u,v),(w,z), condition on the four cross edge bits a=1[u→w], b=1[u→z], c=1[v→w], d=1[v→z]. The shifts are s=a+b−c−d and t=−a−c+b+d. Hence
`z=(1/16)Σ_{a,b,c,d∈{0,1}}Q_(n−4)(s)Q_(n−4)(t)`.
These are literal finite binomial sums. The variance formula counts unordered pairs of arc positions that share one endpoint (3binom(n,3)) or are disjoint (3binom(n,4)), doubling their covariance contribution.

For disjoint pairs the exterior sums are conditionally independent, and their success probabilities Q_l(s), Q_l(t) for |s|,|t|≤2 differ from Q_l(0) by relative O(1/l) by elementary factorial ratios. Their covariance after mixing the four bits is therefore O(l^−3) (product of the two ranges O(l^−3/2)). Summed across O(n⁴) disjoint pairs this is O(n).

For a shared pair, each external site contributes (X_u−X_v,X_u−X_w) with three independent fair Bernoulli variables. Its covariance matrix is [[1/2,1/4],[1/4,1/2]], determinant3/16. Its lattice is full Z² (support includes 0, (1,0), (0,1)), so the two-dimensional lattice local central limit estimate at each bounded shift is q~2/(π√3 n). This estimate follows directly by Fourier coefficient extraction: the characteristic function has modulus strictly below one outside a neighborhood of the origin on the torus; there rescaling by √n gives the nondegenerate centered Gaussian with the displayed covariance. Bounded shifts do not change the leading term. As p²~1/(π n), the shared-pair term of the variance is asymptotic to ((2/√3−1)/π)n². The individual Bernoulli term O(n^(3/2)) and disjoint term O(n) are lower order. Chebyshev proves concentration.

Exact labeled checks for n=3..6:
```json
{"3":{"M":8,"sum":12,"sum2":24,"mean":1.5,"var":0.75},"4":{"M":64,"sum":144,"sum2":432,"mean":2.25,"var":1.6875},"5":{"M":1024,"sum":3200,"sum2":11840,"mean":3.125,"var":1.796875},"6":{"M":32768,"sum":134400,"sum2":639360,"mean":4.1015625,"var":2.68890380859375}}
```
Enumerating all boards and summing X,X² agrees with the binomial moments. The asymptotic variance is NOT the independent-binomial heuristic: sharing a vertex creates the leading covariance term. This quantifies a typical amber-hub geometry without inferring a Hamilton gradient or any open conjecture.
