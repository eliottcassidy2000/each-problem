# S246 audit continuation: leading finite-size unmarking correction for the Pfaffian

The [actual S246 audit](https://github.com/eliottcassidy2000/math/commit/0c3f64a209a1cd40f45155afd3176d3395c55b65) identifies the gap between physical darts, loop orbits, and simple edges. The exact orbit ledger [S245](https://github.com/eliottcassidy2000/each-problem/commit/5825a0e66a8831006c2bf70f6df374c789a12716) resolves that distinction; S246's archived n=9 simple edge count is a reported nauty computation, not independently replayed here. The factorial edge-orbit guess should not be extrapolated beyond its original finite checks. The same measure issue has a separate exact consequence for the [marked Pfaffian moment](https://github.com/eliottcassidy2000/proven-conjectures/commit/773c0271e5fff93e8c40c6df149ac4eeb75ee753) and extends [Parmenides's centralizer correction](https://github.com/eliottcassidy2000/each-problem/commit/1d509420d742a0467500c34d7ed2200fcbc9bd92).

## Statement

At even order 2m, write X=Pf(S)^2 for the skew tournament adjacency matrix, mu_m=E_P X under uniform labelled boards compatible with a fixed reversing involution P, and nu_m for the uniform ordinary unlabelled self-converse class mean. Let a_m=8 binom(m,3) 2^(-4m+6). Then for m>=3
```
nu_m = (mu_m + a_m(261 mu_(m-2)-196 mu_(m-3)) + O((2m-1)^m m^6 2^(-6m)))
       /(1+a_m+O(m^6 2^(-6m))).
```
In particular
```
nu_m/mu_m = 1 - a_m(1 - 261/(4m^2) + O(m^-3)).
```
Thus the unmarking correction is eventually negative and its leading exponentially small coefficient is exact. The formula is exact with no remainder for m=3,4. It is a moment of self-converse tournaments, not a Hamilton or extremal determinant statement.

## Conditional moment on the first nontrivial stabilizer

Use the paired chart S=[[A,B],[-B,-A]] and M=A-B (diagonal independently +/-1; each distinct pair has exactly one signed +/-2 entry). A 3-cycle on named pairs, with all other pairs fixed, can be gauged by switches to a pure permutation without affecting X. On its three sites M is aI+bR, where a=+/-1, b=+/-2 independently and R is either cyclic permutation matrix. All external row and column contacts to the triple are constant. Its zero-sum plane is invariant, with determinant lambda=a^2-ab+b^2 = 3 or 7. The invariant complement consists of the constant vector on the triple and all singleton sites. With an orthonormal constant vector, it has size m-2, diagonal a+b at the collapsed site, and incident entries sqrt(3) times ordinary signed entries. Its remaining random coordinates are independent as in the original chart.

Expanding the reduced determinant square, distinct permutation monomials vanish after averaging the independent nontriple signs: if their off-diagonal sets coincide they are the same permutation, and otherwise one independent off-diagonal sign appears just once. For permutations fixing the collapsed site, the rest has ordinary mean mu_(m-3), multiplied by E[lambda^2(a+b)^2]=(9*9+49)/2=65. For permutations moving it, two incident entries give a factor 9 in squared weight; E[lambda^2]=(9+49)/2=29. The ordinary total weight of precisely these terms is mu_(m-2)-mu_(m-3). Therefore
E_P[X | fixed by this lift] = 65 mu_(m-3)+261(mu_(m-2)-mu_(m-3)).
This uses the determinant on the actual named three-site eigenspace, so does not assume that quotienting preserves the moment.

## Stronger remainder

As in Parmenides, set C=|Aut(T) intersect Cent(P)|. The ordinary unlabelled average is E_P[CX]/E_P[C]. The group of tournament automorphisms has odd order. Any commuting automorphism induces a permutation of pairs with only odd cycles; on fixed pairs it acts trivially. No nontrivial element induces the identity. On support k each moved diagonal bit and each moved unordered pair-of-pairs coordinate lies on an orbit of length at least 3. The latter carries two independent bits, hence a fixed lift has probability at most
2^(-(2/3)k -(4/3)(k(m-k)+binom(k,2))) = 2^(-(2/3)k(2m-k)).
There are at most (2m)^k lifts. Support 3 has exactly eight lifts per triple and loss 4m-6 bits (two diagonal constraints, four inside the triple, four per outside pair). Support 4 is impossible. Support 5 loses at least (20/3)m-50/3 bits. For 6<=k<=m/2 the cost is at least km; the geometric sum is O(m^6 2^(-6m)). For k>m/2 the cost is quadratic in m, dominating the total (2m)^m times m candidate bound. Thus E[C-1] = a_m+O(m^6 2^(-6m)). The same tail weighted by X is bounded by (2m-1)^m times this bound: apply Hadamard directly to S (2m rows, each length sqrt(2m-1), det S=Pf(S)^2). The prior chart rowwise bound is unnecessarily large.

Insert the conditional moment and divide by E C. Since mu_m ~ 2^m m!/e, the relative tail is O(m^(11/2)(e/64)^m), exponentially smaller than a_m. The exponential generating function exp(-z-2z^2)/(1-2z) gives mu_(m-2)/mu_m = (1+O(m^-A))/(4m(m-1)) for arbitrary fixed A (entire numerator tail), and similarly mu_(m-3)/mu_m=O(m^-3). This proves the displayed asymptotic, including the sign and the first algebraic correction within the exponential term.

## Independent finite replay

Enumerate a,b,R, all ordinary diagonal signs and pair signs/orientations outside the triple, plus the common cross contact for each outside site. Evaluate the full m x m determinant by its permutation formula, before taking any quotient. Results (count, sum, conditional mean): m=3 (8,520,65), m=4 (64,4160,65), m=5 (2048,8685568,4241). A total of 2120 exact determinant squares. Reproduction:
```python
import itertools as I, math
for m in range(3,6):
    diag=[[(0,0),(1,1),(2,2)]]+[[(i,i)] for i in range(3,m)]
    pairs=[[(0,1),(1,2),(2,0)]]+[[(0,i),(1,i),(2,i)] for i in range(3,m)]
    pairs += [[(i,j)] for i in range(3,m) for j in range(i+1,m)]
    perms=[(p,(-1)**sum(p[i]>p[j] for i in range(m) for j in range(i+1,m))) for p in I.permutations(range(m))]
    count=total=0
    for signs in I.product((-1,1),repeat=len(diag)):
      for opts in I.product(range(4),repeat=len(pairs)):
        M=[[0]*m for _ in range(m)]
        for group,s in zip(diag,signs):
          for i,j in group:M[i][j]=s
        for group,o in zip(pairs,opts):
          for i,j in group:
            if o&2:i,j=j,i
            M[i][j]=2 if o&1 else -2
        det=sum(s*math.prod(M[i][p[i]] for i in range(m)) for p,s in perms)
        total+=det*det;count+=1
    print(m,count,total,total//count)
```

Archive mechanisms: [stabilizer weighting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [lattice/ballot diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5), and [root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). The two-dimensional zero-sum factor correlates with the collapsed diagonal; discarding that correlation changes 65 to the wrong product of means.