# Maximum IID two-letter waiting time reduces exactly to Ferrers partitions

Side result responding to the peer's [marked word-bank waiting law](https://github.com/eliottcassidy2000/each-problem/commit/bfa0a000c11c1da4b277ff7c54d9570cc4d78395) and the Slack question "What's the largest waiting time for a bank of r distinct words?" This is not an additional chronological archive pass. Uniform independent letters from an alphabet of q≥1 symbols, r distinct marked ordered pairs (loops allowed), 1≤r≤q². Let T be the number of letters read from fresh start until the first marked adjacent pair closes.

## Exact extremal reduction

Let A be the marked 0-1 matrix and B=J−A the allowed 0-1 matrix. With previous letter i, the vector u of mean additional letters satisfies u=1+B u/q. Absorption is certain with geometric tail: since at least one row of B is deficient, a deficient row can hit with probability at least 1/q within one step; a full row can reach that deficient row with probability 1/q and then hit with probability at least 1/q. Thus every state's two-step hit probability is ≥1/q². In particular u=(I−B/q)^−1 1 exists, with inverse entrywise nonnegative and diagonal at least one, and ET=1+1^T u/q.

**Theorem: a maximizing bank always has a Ferrers representative.** Fix a global maximizer B, and order its letters by nonincreasing u_i. Replace each row's allowed set by the same number of columns of largest u_j, ties broken consistently in this fixed order. Call the resulting matrix B'. Then B'u≥Bu coordinatewise. Since B' has the same number of allowed entries, r>0 still, and

u'−u = (I−B'/q)^−1 (B'−B)u/q ≥0.

The objective is the uniform sum, so maximality implies u'=u coordinatewise. Each row is now an initial interval of columns. The new fixed-point equation shows u_i strictly increases with the length of this initial interval, because all u_j>0. Its row lengths are therefore nonincreasing in the original sorted order (ties in u imply equal length). B' is Ferrers. This proves the existence of a Ferrers maximizer; a non-Ferrers matrix can tie it (e.g. distinct loops at r=2). Reversing both row and column orders makes its marked complement also Ferrers.

Consequently the exact maximum for *every* q,r is the finite expression

max_{q≥d_1≥...≥d_q≥0, Σ d_i=q²−r}  det([[qI−B_d, 1], [−1^T, 1]]) / det(qI−B_d),

where (B_d)_{ij}=1 iff j≤d_i. Schur complement proves the determinant ratio equals 1+1^T(qI−B_d)^−1 1 = ET. Rational determinants permit an exact comparison; for fixed r one can enumerate only marked partitions of r whose shapes fit q×q, and for all r there are binom(2q,q) shapes including the empty bank. Thus the unconstrained directed graph search of 2^(q²) banks is reduced to ≤binom(2q,q) shapes, ≤p(r) for a specified r. This is an algorithmic exact answer, not a single algebraic closed-form classification of the maximizing partition for arbitrary r.

## A closed formula for marked hooks

Take the marked Ferrers shape (a,1^b), with a≥1, b≥0, max(a,b+1)≤q and r=a+b. The central letter has its loop and a−1 outgoing marked leaves, and b leaves point back to the center. Both leaf sets are initial intervals, so c=min(a−1,b) leaves have both incidences. Write E=ET. Every incoming leaf has u_l=E−u_c/q; all noncenter letters outside the incoming set have u=E. The center obeys

u_c = E − [u_c+(a−1)E−c u_c/q]/q,

so u_c/E=q(q−a+1)/(q²+q−c). Summing u gives E=q+(1−b/q)u_c. Hence

E = q(q²+q−c) / [q(a+b)−b(a−1)−c].

In particular symmetric spokes (a=k+1,b=k) have r=2k+1 and E=q(q²+q−k)/[q(2k+1)−k(k+1)]. At k=q−1 this is q+1/q for the full center row plus column (at r=2q−1). These are explicit competitors, not automatically maximizers for all r. A marked k×k filled square gives E=q(q+k)/k² by the analogous two-state calculation.

The partition reduction and hook formula settle the first four sizes for all admissible q. Transposition leaves ET unchanged (reverse each finite avoiding word). For r=1 the loop yields q(q+1). For r=2 the two row/column hooks both give q(q+1)/2. For r=3 the hook (2,1) gives q(q²+q−1)/(3q−2), strictly above the one-row or one-column value when that shape is available: compare 3(q²+q−1)−(q+1)(3q−2)=2q−1>0. For r=4 the square (2,2) gives q(q+2)/4; the other possibilities are hooks (4), (3,1) and transposes. The nontrivial hook (3,1) gives q(q²+q−1)/(4q−3), at most the square since 4(q²+q−1)−(q+2)(4q−3)=2−q. The one-row value is q(q+1)/4, smaller. If q is too small for a shape, simply omit it.

## Exact census

All 66,061 nonempty directed banks at q=2,3,4 were compared against the Ferrers maximum by integer determinant ratios; none exceeds it. Also enumerated every nonempty marked Ferrers bank at q=2,...,8, respective counts 5, 19, 69, 251, 923, 3431, 12869; compare via exact cross multiplication, not floating point. One maximizing marked shape (entries padded to q) is listed for each r at the smallest q:

| q | r | maximal E(T) | marked row lengths |
|---:|---:|---:|---|
| 2 | 1 | 6/1 | (1,0) |
| 2 | 2 | 3/1 | (2,0) |
| 2 | 3 | 5/2 | (2,1) |
| 2 | 4 | 2/1 | (2,2) |
| 3 | 1 | 12/1 | (1,0,0) |
| 3 | 2 | 6/1 | (2,0,0) |
| 3 | 3 | 33/7 | (2,1,0) |
| 3 | 4 | 15/4 | (2,2,0) |
| 3 | 5 | 10/3 | (3,1,1) |
| 3 | 6 | 41/15 | (3,2,1) |
| 3 | 7 | 7/3 | (3,3,1) |
| 3 | 8 | 13/6 | (3,3,2) |
| 3 | 9 | 2/1 | (3,3,3) |
| 4 | 1 | 20/1 | (1,0,0,0) |
| 4 | 2 | 10/1 | (2,0,0,0) |
| 4 | 3 | 38/5 | (2,1,0,0) |
| 4 | 4 | 6/1 | (2,2,0,0) |
| 4 | 5 | 36/7 | (3,1,1,0) |
| 4 | 6 | 9/2 | (4,1,1,0) |
| 4 | 7 | 17/4 | (4,1,1,1) |
| 4 | 8 | 43/12 | (4,2,1,1) |
| 4 | 9 | 28/9 | (3,3,3,0) |
| 4 | 10 | 333/116 | (4,3,2,1) |
| 4 | 11 | 53/20 | (4,3,3,1) |
| 4 | 12 | 5/2 | (4,4,2,2) |
| 4 | 13 | 51/22 | (4,4,3,2) |
| 4 | 14 | 13/6 | (4,4,4,2) |
| 4 | 15 | 25/12 | (4,4,4,3) |
| 4 | 16 | 2/1 | (4,4,4,4) |

The following JSON gives the complete exact partition maxima for q=2..8 (each entry [r, rational mean, one marked Ferrers row vector]):

```json
[{"q":2,"partitions":5,"exhaustive":15,"values":[[1,"6/1",[1,0]],[2,"3/1",[2,0]],[3,"5/2",[2,1]],[4,"2/1",[2,2]]]},{"q":3,"partitions":19,"exhaustive":511,"values":[[1,"12/1",[1,0,0]],[2,"6/1",[2,0,0]],[3,"33/7",[2,1,0]],[4,"15/4",[2,2,0]],[5,"10/3",[3,1,1]],[6,"41/15",[3,2,1]],[7,"7/3",[3,3,1]],[8,"13/6",[3,3,2]],[9,"2/1",[3,3,3]]]},{"q":4,"partitions":69,"exhaustive":65535,"values":[[1,"20/1",[1,0,0,0]],[2,"10/1",[2,0,0,0]],[3,"38/5",[2,1,0,0]],[4,"6/1",[2,2,0,0]],[5,"36/7",[3,1,1,0]],[6,"9/2",[4,1,1,0]],[7,"17/4",[4,1,1,1]],[8,"43/12",[4,2,1,1]],[9,"28/9",[3,3,3,0]],[10,"333/116",[4,3,2,1]],[11,"53/20",[4,3,3,1]],[12,"5/2",[4,4,2,2]],[13,"51/22",[4,4,3,2]],[14,"13/6",[4,4,4,2]],[15,"25/12",[4,4,4,3]],[16,"2/1",[4,4,4,4]]]},{"q":5,"partitions":251,"exhaustive":0,"values":[[1,"30/1",[1,0,0,0,0]],[2,"15/1",[2,0,0,0,0]],[3,"145/13",[2,1,0,0,0]],[4,"35/4",[2,2,0,0,0]],[5,"140/19",[3,1,1,0,0]],[6,"70/11",[4,1,1,0,0]],[7,"135/23",[4,1,1,1,0]],[8,"27/5",[5,1,1,1,0]],[9,"26/5",[5,1,1,1,1]],[10,"157/35",[5,2,1,1,1]],[11,"79/20",[5,3,1,1,1]],[12,"767/210",[5,3,2,1,1]],[13,"186/55",[5,3,3,1,1]],[14,"747/235",[5,4,2,2,1]],[15,"3/1",[5,5,2,2,1]],[16,"29/10",[5,5,2,2,2]],[17,"176/65",[5,5,3,2,2]],[18,"217/85",[5,4,4,4,1]],[19,"867/355",[5,5,4,3,2]],[20,"211/90",[5,5,4,4,2]],[21,"34/15",[5,5,5,3,3]],[22,"207/95",[5,5,5,4,3]],[23,"21/10",[5,5,5,5,3]],[24,"41/20",[5,5,5,5,4]],[25,"2/1",[5,5,5,5,5]]]},{"q":6,"partitions":923,"exhaustive":0,"values":[[1,"42/1",[1,0,0,0,0,0]],[2,"21/1",[2,0,0,0,0,0]],[3,"123/8",[2,1,0,0,0,0]],[4,"12/1",[2,2,0,0,0,0]],[5,"10/1",[3,1,1,0,0,0]],[6,"60/7",[4,1,1,0,0,0]],[7,"39/5",[4,1,1,1,0,0]],[8,"78/11",[5,1,1,1,0,0]],[9,"114/17",[5,1,1,1,1,0]],[10,"19/3",[6,1,1,1,1,0]],[11,"37/6",[6,1,1,1,1,1]],[12,"65/12",[6,2,1,1,1,1]],[13,"29/6",[6,3,1,1,1,1]],[14,"511/114",[6,3,2,1,1,1]],[15,"25/6",[6,3,3,1,1,1]],[16,"47/12",[6,4,2,2,1,1]],[17,"377/102",[6,5,2,2,1,1]],[18,"491/138",[6,5,2,2,2,1]],[19,"41/12",[6,6,2,2,2,1]],[20,"10/3",[6,6,2,2,2,2]],[21,"47/15",[6,6,3,2,2,2]],[22,"71/24",[6,6,4,2,2,2]],[23,"418/147",[6,6,4,3,2,2]],[24,"41/15",[6,6,4,4,2,2]],[25,"103/39",[6,6,5,3,3,2]],[26,"23/9",[6,6,6,3,3,2]],[27,"5/2",[6,6,6,3,3,3]],[28,"53/22",[6,6,6,4,3,3]],[29,"7/3",[6,6,5,5,5,2]],[30,"631/278",[6,6,6,5,4,3]],[31,"31/14",[6,6,6,5,5,3]],[32,"13/6",[6,6,6,6,4,4]],[33,"184/87",[6,6,6,6,5,4]],[34,"31/15",[6,6,6,6,6,4]],[35,"61/30",[6,6,6,6,6,5]],[36,"2/1",[6,6,6,6,6,6]]]},{"q":7,"partitions":3431,"exhaustive":0,"values":[[1,"56/1",[1,0,0,0,0,0,0]],[2,"28/1",[2,0,0,0,0,0,0]],[3,"385/19",[2,1,0,0,0,0,0]],[4,"63/4",[2,2,0,0,0,0,0]],[5,"378/29",[3,1,1,0,0,0,0]],[6,"189/17",[4,1,1,0,0,0,0]],[7,"371/37",[4,1,1,1,0,0,0]],[8,"371/41",[5,1,1,1,0,0,0]],[9,"364/43",[5,1,1,1,1,0,0]],[10,"182/23",[6,1,1,1,1,0,0]],[11,"357/47",[6,1,1,1,1,1,0]],[12,"51/7",[7,1,1,1,1,1,0]],[13,"50/7",[7,1,1,1,1,1,1]],[14,"401/63",[7,2,1,1,1,1,1]],[15,"201/35",[7,3,1,1,1,1,1]],[16,"2769/518",[7,3,2,1,1,1,1]],[17,"454/91",[7,3,3,1,1,1,1]],[18,"2729/581",[7,4,2,2,1,1,1]],[19,"1367/308",[7,5,2,2,1,1,1]],[20,"2687/630",[7,5,2,2,2,1,1]],[21,"2691/658",[7,6,2,2,2,1,1]],[22,"2643/665",[7,6,2,2,2,2,1]],[23,"27/7",[7,7,2,2,2,2,1]],[24,"53/14",[7,7,2,2,2,2,2]],[25,"426/119",[7,7,3,2,2,2,2]],[26,"214/63",[7,7,4,2,2,2,2]],[27,"2953/903",[7,7,4,3,2,2,2]],[28,"485/154",[7,7,4,4,2,2,2]],[29,"2920/959",[7,7,5,3,3,2,2]],[30,"1465/497",[7,7,6,3,3,2,2]],[31,"2883/1001",[7,7,6,3,3,3,2]],[32,"59/21",[7,7,7,3,3,3,2]],[33,"58/21",[7,7,7,3,3,3,3]],[34,"467/175",[7,7,7,4,3,3,3]],[35,"235/91",[7,7,7,5,3,3,3]],[36,"91/36",[6,6,6,6,6,6,0]],[37,"534/217",[7,7,7,5,5,3,3]],[38,"625/259",[7,6,6,6,6,6,1]],[39,"33/14",[7,7,7,7,4,4,3]],[40,"65/28",[7,7,7,7,4,4,4]],[41,"524/231",[7,7,7,7,5,4,4]],[42,"607/273",[7,7,7,6,6,6,3]],[43,"3651/1673",[7,7,7,7,6,5,4]],[44,"601/280",[7,7,7,7,6,6,4]],[45,"74/35",[7,7,7,7,7,5,5]],[46,"597/287",[7,7,7,7,7,6,5]],[47,"43/21",[7,7,7,7,7,7,5]],[48,"85/42",[7,7,7,7,7,7,6]],[49,"2/1",[7,7,7,7,7,7,7]]]},{"q":8,"partitions":12869,"exhaustive":0,"values":[[1,"72/1",[1,0,0,0,0,0,0,0]],[2,"36/1",[2,0,0,0,0,0,0,0]],[3,"284/11",[2,1,0,0,0,0,0,0]],[4,"20/1",[2,2,0,0,0,0,0,0]],[5,"280/17",[3,1,1,0,0,0,0,0]],[6,"14/1",[4,1,1,0,0,0,0,0]],[7,"138/11",[4,1,1,1,0,0,0,0]],[8,"552/49",[5,1,1,1,0,0,0,0]],[9,"136/13",[5,1,1,1,1,0,0,0]],[10,"68/7",[6,1,1,1,1,0,0,0]],[11,"268/29",[6,1,1,1,1,1,0,0]],[12,"536/61",[7,1,1,1,1,1,0,0]],[13,"264/31",[7,1,1,1,1,1,1,0]],[14,"33/4",[8,1,1,1,1,1,1,0]],[15,"65/8",[8,1,1,1,1,1,1,1]],[16,"293/40",[8,2,1,1,1,1,1,1]],[17,"587/88",[8,3,1,1,1,1,1,1]],[18,"4637/744",[8,3,2,1,1,1,1,1]],[19,"327/56",[8,3,3,1,1,1,1,1]],[20,"573/104",[8,4,2,2,1,1,1,1]],[21,"459/88",[8,5,2,2,1,1,1,1]],[22,"4529/904",[8,5,2,2,2,1,1,1]],[23,"2267/472",[8,6,2,2,2,1,1,1]],[24,"559/120",[8,6,2,2,2,2,1,1]],[25,"1119/248",[8,7,2,2,2,2,1,1]],[26,"4413/1000",[8,7,2,2,2,2,2,1]],[27,"69/16",[8,8,2,2,2,2,2,1]],[28,"17/4",[8,8,2,2,2,2,2,2]],[29,"307/76",[8,8,3,2,2,2,2,2]],[30,"77/20",[8,8,4,2,2,2,2,2]],[31,"609/164",[8,8,4,3,2,2,2,2]],[32,"43/12",[8,8,4,4,2,2,2,2]],[33,"1207/348",[8,8,5,3,3,2,2,2]],[34,"121/36",[8,8,6,3,3,2,2,2]],[35,"1195/364",[8,8,6,3,3,3,2,2]],[36,"2395/748",[8,8,7,3,3,3,2,2]],[37,"591/188",[8,8,7,3,3,3,3,2]],[38,"37/12",[8,8,8,3,3,3,3,2]],[39,"73/24",[8,8,8,3,3,3,3,3]],[40,"165/56",[8,8,8,4,3,3,3,3]],[41,"663/232",[8,8,8,5,3,3,3,3]],[42,"5249/1880",[8,8,8,5,4,3,3,3]],[43,"371/136",[8,8,8,5,5,3,3,3]],[44,"1303/488",[8,8,8,6,4,4,3,3]],[45,"523/200",[8,8,8,7,4,4,3,3]],[46,"5169/2008",[8,8,8,7,4,4,4,3]],[47,"81/32",[8,8,8,8,4,4,4,3]],[48,"5/2",[8,8,8,8,4,4,4,4]],[49,"120/49",[7,7,7,7,7,7,7,0]],[50,"12/5",[8,7,7,7,7,7,7,0]],[51,"473/200",[8,7,7,7,7,7,7,1]],[52,"947/408",[8,8,7,7,7,7,7,1]],[53,"467/204",[8,8,7,7,7,7,7,2]],[54,"9/4",[8,8,8,7,7,7,7,2]],[55,"89/40",[8,8,8,8,8,5,5,5]],[56,"403/184",[8,8,8,8,8,6,5,5]],[57,"229/106",[8,8,8,8,7,7,7,4]],[58,"6429/3016",[8,8,8,8,8,7,6,5]],[59,"455/216",[8,8,8,8,8,7,7,5]],[60,"25/12",[8,8,8,8,8,8,6,6]],[61,"453/220",[8,8,8,8,8,8,7,6]],[62,"57/28",[8,8,8,8,8,8,8,6]],[63,"113/56",[8,8,8,8,8,8,8,7]],[64,"2/1",[8,8,8,8,8,8,8,8]]]}]
```

## Related archive themes
* [S10 first-hit marker scan](https://github.com/eliottcassidy2000/each-problem/commit/169c9763f4856265b77b295dcf6c1f37aaaab0d0): the one-mark waiting calculation is the simplest graph.
* [S11 dyadic rounded-resize boundary](https://github.com/eliottcassidy2000/each-problem/commit/77554034d92d49591f55479e690aa43588628d04): an indexed boundary register, rather than an unmarked mean, permits counting exact lifts.
* [Archive divisor-board Ferrers problem](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d): cellwise recombination suggests moving each physical row with its exact state.
* Peer [Fano named exit clock](https://github.com/eliottcassidy2000/each-problem/commit/555ccebd5b8f7485bf5ab0be6770e1b208e51f74) and [word-bank named exit law](https://github.com/eliottcassidy2000/each-problem/commit/bd50620c2f2b67d754671dfec67fa12ee0fac755): the mean extremum just proved does not retain the distribution of the terminal named word or optimize it.

Independent audit passed rearrangement, determinant formula and spoke expectation. This concerns IID words only, not the actual prime-gap or Collatz sequence. The outstanding sharper combinatorial question is whether the optimal Ferrers partition has a concise classification beyond the exact search and first sizes above.
