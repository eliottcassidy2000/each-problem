# S253: optimal next unlabelled-class query after a matching of comparisons

The [actual S253 printed application specification](https://github.com/eliottcassidy2000/math/commit/672825df951bcf87834ec4f152eb3be28047b19b), especially Application 6, proposes the largest staircase range as an information-optimal query. The physical model admits an exact contrasting theorem. Assume an initially uniform labelled tournament, and the target is its ORDINARY unlabelled isomorphism class C. Observe a directed matching M of r named disjoint comparisons. No statistical model of real pairwise opinions is assumed.

## Exact posterior and query choice

Assign role rho(i)=+1 if i is a tail of a known arc, -1 if it is a head, 0 if unmatched. For C with signed score vector s=S1 define
```
w(C) = (||s||² - n(n-1))/(n)_3.
```
For any still unqueried ordered pair u,v, let d=rho(u)-rho(v). Then
```
Pr(S_uv=+1 | C,M) = 1/2 + d*w(C)/2.
```
Moreover the observed matching has probability 2^-r conditional on *every* class, hence does not change the class prior. The same is true of the initial unconditional fair probability of the next unknown arc given M. The exact conditional mutual information in bits is therefore
```
I(C; S_uv | M) = E_C [1-h2(1/2 + d*w(C)/2)],
```
where the expectation weights classes by their number of labelled realizations, not uniformly on unlabelled classes. It vanishes exactly when d=0 (n>=3), is strictly larger for |d|=2 than |d|=1 whenever both types are available, and is independent of the numerical labels.
- With zero known comparisons every single query reveals zero information about the unlabelled class.
- With one known comparison choose a query sharing exactly one endpoint; disjoint queries reveal zero.
- With at least two known disjoint comparisons, query from a marked tail to a DIFFERENT marked head, or its reversal. Same-role queries are completely uninformative, irrespective of distance in any chosen staircase.
This is the one-step mutual-information optimum on this particular posterior, not an adaptive policy for arbitrary query histories.

## Proof by named Walsh signs

Condition on a class C, equivalently choose a uniform relabeling of a representative. Swapping the endpoints of any matching edge reverses that sign and fixes every other known sign. The group of independent swaps acts transitively on the 2^r possible answer strings; their probabilities are all equal.

Normalize the observations as S_xy=+1 along every known directed mark. Expanding the indicator of this event,
```
E[S_uv | C,M] = E_C[S_uv product_(xy in M)(1+S_xy)].
```
Any subset of M containing an edge disjoint from {u,v} contributes zero by its own endpoint swap. The constant term vanishes by swapping u and v. A single incident known edge gives a signed wedge expectation; in two outward coordinates at one vertex it is
```
E_C[S_ab S_ac] = (||s||² - n(n-1))/(n)_3 = w(C),
```
because summing over all ordered triples (a,b,c) of distinct sites counts all off-diagonal products in the squared scores. Reversing either arc negates it. Thus the contribution of a mark at u is rho(u)w and one at v is -rho(v)w. If both endpoints are marked, the only possible remaining term joins their two disjoint edges into a length-three path. Its average is zero: relabel the four sites by reversing this path, which changes the sign of the product of its three directed coordinates. This is valid within ANY class, without self-converse assumption. The displayed formula follows.

Binary entropy is symmetric and strictly decreases with |p-1/2|, so the query classes above optimize independent of the actual labelled orbit prior (provided a positive-weight class with w!=0). In the uniform labelled ensemble transitive boards have w=1/3 and positive probability, ensuring strictness.

## Asymptotic scale

Let D_1 be directed triangle count. Then w=-8(D_1-E D_1)/(n)_3. By the exact triangle covariance [S250](https://github.com/eliottcassidy2000/each-problem/commit/c240764328db0df92dc985e7c9f926340033091f), Var D_1=(n)_3/32, so
```
E w² = 2/(n)_3.
I(C;S_uv|M) = d²/[ln(2)*(n)_3]+O(n^-6),  d in {-2,-1,0,1,2}.
```
For rigor the fourth moment of w is O(n^-6). It is a homogeneous multilinear degree-two polynomial of independent fair arc signs. An elementary fourth-moment bound: randomly bipartition the sign inputs and let Q_cross be the portion of such a quadratic Q crossing the partition. Then Q=2 E_partition Q_cross. Jensen gives E Q^4<=16 E_partition E Q_cross^4. Condition on the signs of one side; the crossing polynomial is linear in the other, giving fourth moment <=3 times its conditional squared variance. Each of those conditional linear coefficient forms has fourth moment <=3 times its variance squared. Cauchy-Schwarz gives E Q_cross^4<=9(Var Q_cross)^2<=9(Var Q)^2. Hence E w^4<=144(E w²)^2. For n>=5 the degree constraints imply |w|<=1/3: the transitive score norm maximizes w=1/3 (triangle count nonnegative), and norm>=0 gives w>=-1/(n-2). Taylor on |p-1/2|<=1/3 gives 1-h2(1/2+x)=2x²/ln2+O(x^4). Substitute x=d w/2. Thus opposite-mark queries carry asymptotically FOUR times the class information of one-end queries, but both are of order n^-3, not exponential in staircase range. All queries still individually give one bit of the full named input; the unlabelled observer loses nearly all of it at this stage.

## Finite replay

All labelled boards n=3,4,5 (8,64,1024) were grouped into ordinary classes by actual permutations. For every matching size 1..floor(n/2) require the first r directed pairs in the numeric order, count both outcomes of each unqueried pair in each surviving class. Checked the exact prior multiplicity and 4+36+204=244 class/query conditional fractions by integer cross multiplication. Sample mutual informations (bits):
|n|one-end | opposite roles |same-role or disjoint|
|--:|--:|--:|--:|
|3|0.311278|not available|not available|
|4|0.061278|0.262483|0|
|5|0.024341|0.101616|0|

The mathematical compiler works in terms of matching marks, not arbitrary partial orientation charts. The source's other examples also conflate graph and algorithm invariants: an edge deletion always changes the arc count, so it cannot preserve the full ordinary digraph isomorphism class; reversing an arc is generally two ordered-pair binary edits. A reachability- or outcome-specific stability observer can certainly remain unchanged, but it is not the full structural type. The actual source is a sketch, not an executed product.

Three connections: [named deletion versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [mixed-sign Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), and [ordered common-label consensus](https://github.com/eliottcassidy2000/each-problem/commit/109f540b4c59a02f1511c4ec39fccd2d47f067af). The clean cancellation of length-three paths is the finite named counterpart of the [forest/even-cycle distinction](https://github.com/eliottcassidy2000/each-problem/commit/57105c72783d0261b70983afabd54066d5ee4f63). No general comparison-query optimum or algorithmic ranking-quality theorem is asserted.