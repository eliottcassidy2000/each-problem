# S170: commutator cost is exactly a binary projection dimension

**Status:** proved for all Cayley–Dickson left signed-unit transport groups using the inherited sign kernel and flat coordinate change. Exact commutator fibers, commuting probability, and asymptotically tight commutator-width bounds. Formal group transport; not physical tournament dynamics.

## Source and algebra

[Historical S170 holonomy tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/holonomy_code/NOTE.md) identifies the lower-central layers with Reed–Muller codes. Its arbitrary-product description leaves open how many **single commutators** are needed. The [S169 flat torus coordinates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session169_runner_jacobian_20261103/torus/NOTE.md) are the key additional move.

For n>=3 put d=n-1, M=2^d, V=F2^d. In the flat coordinates q=s+t[ y!=0 ], the elementary abelian regular subgroup from S169 contains all pure translations in (y,t) and the central sign Z. Thus G is the split semidirect product D⋊F2^(d+1), where D consists of sign functions h(y)+ct with even truth table h. The translation subgroup has order 2^(d+1) and meets D trivially. The base group D is additive; the conjugation action translates the sign functions. Write R=F2[V] in its point-indicator coordinates, I its augmentation ideal. The commutator subgroup is I² as inherited.

## Exact fixed-translation commutator fibers

For x=(a,A),z=(b,B) in V×F2, let W=span(a,b), k=dim W (0,1,2). Let J_W be the kernel of R->F2[V/W] taking the parity sum in each coset of W.

**Theorem 1.** If k>0, the possible commutators of elements with respective fixed translations x,z are precisely the diagonal functions I²∩J_W, each with equal multiplicity as the two diagonal parts independently range over D. Their dimension is
`M-2^(d-k)-k.`
If k=0 and both high translations vanish, only identity is possible. If k=0 and at least one high translation is nonzero, exactly the two constant signs occur, uniformly.

Proof. In split coordinates, computing the difference of the two product orders gives, up to a common translation of the output, Δ_b h+Δ_a g+cB+eA, where f=h+ct and g+et are the diagonal parts. A common output translation preserves I² and J_W. If k=0 the asserted constants follow. For k>0 choose a lower-coordinate basis whose first k vectors span W. Write X_i=1+δ_(basis i), so R=F2[X_1,...,X_d]/(X_i²). Then J_W=(X_1,...,X_k). The sum of the two difference images on I is I J_W, the span of monomials with degree at least two and at least one factor in the first k positions. This is exactly I²∩J_W. It contains the constant truth table, represented in R by X_1...X_d, so the high-bit constants do not alter the image. Deleting the monomials entirely on the other d-k coordinates yields dimension (M-d-1)-(2^(d-k)-(d-k)-1). The map from the pair of diagonal parts to the returned sign table is linear and onto that space, hence uniform. QED.

## Exact commutator length

For 0!=h∈I², let k(h) be the least dimension of a subspace W≤V for which **every coset of W contains an even number of points in the support of h**. This is a finite projection condition on the actual sign table.

**Theorem 2.** The commutator length of D_h in G is exactly ceil(k(h)/2). Identity has length zero.

Proof. If h is a sum of l commutator values, the corresponding lower translation directions span a subspace W of dimension at most 2l. All nonconstant summands belong to J_W; constant nonzero summands also belong to J_W if W is nonzero. If W=0 and the sum is nonzero it is the constant table, and that table belongs to J_L for any one-dimensional L. Therefore k(h)<=2l.

Conversely if h∈I²∩J_W, choose a basis w_i of W. By the monomial proof above, h can be written as sum_i Δ_(w_i) h_i with each h_i even. Pair the directions in this sum. By Theorem 1 each two-direction summand (or singleton final summand) is one commutator, so ceil(dim W/2) suffices. QED.

In particular arbitrary I² functions and literal single commutators are different state sets. This is exactly the named-contact distinction missed by checking only commutator depth.

## Width and sharp asymptotic

Let cw(d)=max length on I². It obeys
`cw(d)=d/2-(log2 d)/2+O(log log d)`.
The following explicit bounds explain both terms.

A projection to F2^q has zero coset parity iff all moments against products of its q coordinate linear forms vanish. This follows by expanding each atom indicator as a product of q factors f_i or 1+f_i. The constant and degree-one moments vanish for h∈I². Suppose q independent forms already have every such moment zero. To add one further form, impose the linear constraints obtained by multiplying it by every nonempty square-free product of the previous q forms, at most 2^q-1 constraints. The constant product condition was automatic. There is a solution outside the previous span whenever d-(2^q-1)>q, i.e. d>=2^q+q. Beginning with any one form proves a zero projection of dimension q_* where q_* is the first q>=1 for which d<2^q+q. Hence cw(d)<=max(1,ceil((d-q_*)/2)). Since q_*=log2 d+O(1), this proves the upper asymptotic.

For the lower bound, fix k=d-q. For any W of dimension k, the fraction of I² functions in J_W is 2^(-(2^q-q-1)). There are Gaussian-binomial [d choose q]_2 such W. The union bound therefore proves the existence of h with k(h)>k whenever
`[d choose q]_2 < 2^(2^q-q-1).`
Indeed every smaller W extends to dimension k and the coset parity condition persists. The Gaussian binomial is bounded by 2^(q(d-q)+q), by comparing numerator and denominator factors. Taking q=ceil(log2 d + log2 log2 d + 3) for sufficiently large d yields the strict inequality. Thus cw(d)>=d/2-(log2 d)/2-O(log log d). Combined with the upper bound this gives the asserted asymptotic.

Small exact widths obtained when the two bounds meet:
d=2,3,4: 1;
d=6,7: 2;
d=9: 3;
d=12: 4;
d=14: 5;
d=21: 8;
d=23: 9.
The bounds alone do not close d=5 or d=8. In particular the first proven non-single-commutator dimension in this argument is d=6 (64 lower addresses, 256 signed sheets). This is not a claim that smaller dimensions cannot have non-single commutators.

## Exact commuting probability and number of conjugacy classes

Choose two independent uniform elements of G. Their two lower translations have rank zero with probability 1/M², rank one with probability 3(M-1)/M², rank two with probability (M-1)(M-2)/M². The rank-zero identity probability is 5/8: both high translations vanish with probability 1/4, otherwise a fair constant sign. The fixed-translation theorem gives the other probabilities. Therefore
```
Pr([g,h]=1) =
 [5/8 + 3(M-1) 2^(-(M/2-1))
      + (M-1)(M-2) 2^(-(3M/4-2))]/M².
```
Multiplying by |G|=2^(M+n) counts conjugacy classes, by summing centralizer orders over G. At d=2 the probability is 65/128 (65 classes), at d=3 it is 376/4096 (376 classes), and asymptotically cp~5/(8M²). Thus generic independently sampled transport pairs almost never commute, despite the fixed order-four exponent, while explicit handpicked commuting generators support the genus-n surface in S170.

## Finite checks

Independent binary spans for all 5,456 ordered lower-translation pairs over d=2..6 matched the dimension law. The rank-one/rank-two dimensions at d=2..6 are (1,1),(3,4),(7,10),(15,22),(31,46).
```js
const basis=xs=>{let b=[];for(let x of xs){for(let y of b)if((x^y)<x)x^=y;
 if(x)b.push(x),b.sort((a,b)=>a>b?-1:1)}return b};
for(let d=2;d<=6;d++){
 let M=1<<d;
 for(let a=0;a<M;a++)for(let b=0;b<M;b++){
  let k=!a&&!b?0:!a||!b||a===b?1:2, rows=[];
  for(let u of [a,b])if(u)for(let x=1;x<M;x++)
   rows.push(1n^(1n<<BigInt(x))^(1n<<BigInt(u))^(1n<<BigInt(x^u)));
  if(basis(rows).length!==(k?M-(M>>k)-k:0))throw Error("rank");
 }
}
```
Width bounds computed by exact Gaussian-binomial product and comparing bit length of its integer value with 2^q-q-1.

## Three archive bridges

- [S170 full surface genus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/surfaces/NOTE.md): chosen commuting handle pairs are a quite special subset of random pairs; the exact cp law prices that distinction.
- [S170 universal relator quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/monodromy/NOTE.md): killing every nontrivial normal relator loses sign, while choosing a smallest set of actual commutators has a precise parity-projection budget.
- [S170 guard two reset gaps](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/guards/NOTE.md): rank-losing histories cannot be counted solely by final state. Our difference-image decomposition gives an inverse certificate for commutator histories, not a new Tribonacci zero theorem.
- Parmenides S232 higher binary contractions: survival of a contraction differs from full paired Gram rank. Here vanishing of all projected moment coordinates is the exact coset-parity test, and the minimal number of independent lower directions determines the realizable commutator length.

The width result is on the formal left-transport group. It neither establishes halting-complete automorphism towers nor realizes the full group as physical tournament class moves.
