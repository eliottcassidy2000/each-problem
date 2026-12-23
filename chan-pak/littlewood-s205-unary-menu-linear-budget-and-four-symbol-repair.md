# S205: uniform unary menu budget, and an exact four-symbol stateful escape

**New results.** The S205 obstruction to finite selector-free word morphism menus has a uniform quantitative version: every nonempty image word, however long the fixed surrounding contexts, succeeds at most **six** positive unary exponents. A single-letter image succeeds at most two, an empty image at most one. Hence covering all unary inputs 1^n, 5<=n<=N by fixed-context morphisms requires at least ceil((N−4)/6) distinct rules. Conversely a very small *stateful* rewrite exactly repairs the entire unary ray:

    1^n  ->  1^(n−4) 0103       (n>=5).
    H(1^(n−4)0103)=2^(n+1)+3=2H(1^n)+1.

This is a literal fixed-length replacement of the last four letters, not a fixed-context morphism of the entire word. It does not establish a closed language on which arbitrary repeated plus steps work.

Source: [S205 unary-ray barrier and 28-state certificate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/unary-ray-menu-barrier/UNARY_RAY_BARRIER.md), [source verifier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/unary-ray-menu-barrier/verify_unary_barrier.py), [S205 arithmetic reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/finite-oz-tail-bank/ARITHMETIC_REDUCTION.md). The latter treats the distinct O/Z grammar. We use S205's physical two-apex endpoint-forest matrices in this result, with apex arc 0→1 and four-letter chain masks.

## 1. No transient at zero even for arbitrary products

Let A_a be the four exact 28-by-28 integer matrices; all have rank 18 and are simultaneously triangular in the archived order. Every nonempty word v of length k gives a product M=A_v whose common-order diagonal has ten 0, twelve 1, five 2^k, one 3^k entries. Therefore rank(M)>=18 (the positive-diagonal principal minor), but rank(M)<=18 since each factor has rank 18. The same reasoning gives rank(M²)=18. Thus zero is semisimple for every nonempty product. S205 did not assume product rank stability; this proves it by elementary rank inequalities.

The Jordan lengths at all remaining eigenvalues can be bounded by a common directed graph. Form the union of the four strictly triangular nonzero patterns. Every off-diagonal entry of any product is supported by a path in this DAG. For a triangular M, the resolvent entry of (zI−M)^(-1) is a sum over directed triangular paths of products of off-diagonal entries divided by products of (z−diagonal entry) on each path. A product-graph path can expand each off-diagonal step into a path in the union DAG, retaining all its old vertices. Consequently the pole order at λ is at most the maximum number of λ-labelled vertices on a union-DAG path.

In the S205 state numbering, the following maximum same-diagonal visit counts are obtained, independently replayed from the endpoint patterns (one maximizing path for each):

| diagonal | maximum | path |
|---:|---:|---|
|0|3|23,7,14,11,15,1|
|1|3|23,22,26,25,9,1|
|2|2|23,22,19,25,9,1|
|3|1|23,22,19,3,9,1|

The zero estimate is replaced by the stronger rank proof. So **all word products** of length k>=1 have minimal polynomial dividing

    t(t−1)^3(t−2^k)^2(t−3^k).

For the single letters the sharper exact annihilator is t(t−1)(t−2)(t−3), as verified by multiplying the four matrices; every letter is diagonalizable. The two-letter products separately give four semisimple diagonal types and twelve with maximal 1 and 2 Jordan lengths 2; three- and four-letter products attain the bound above.

## 2. Absolute number of successful unary exponents

For arbitrary p,q and v=phi(1), put H_pvq(n)=ell A_q M^n A_p x. The case v empty is constant, hitting the strictly increasing target 2^(n+1)+3 at most once. If k>=1, rank stability removes the zero term for every positive n. For k>=2,

    H_pvq(n)−2^(n+1)−3
     = P_1(n)+P_2(n)(2^k)^n+P_3(n)(3^k)^n−2·2^n,

where deg P_1<=2, deg P_2<=1, deg P_3<=0. The four bases 1,2,2^k,3^k are positive and distinct. The expression is not identically zero because its base-2 coefficient is −2.

An exponential polynomial with distinct real exponents and polynomial coefficients has at most Σ(deg P_j+1)−1 distinct real zeros unless identically zero. Elementary proof by induction on the sum of degrees plus one: divide by the smallest exponential, differentiate (the lowest coefficient loses one degree or disappears; others keep degree), and apply Rolle between consecutive zeros. If the derivative is identically zero the divided function is nonzero constant and has no zeros. Thus the total effective dimension at k>=2 is at most 3+2+1+1=7, giving at most six positive integer coincidences, *independent of fixed context lengths and word lengths*. At k=1 the diagonalizable matrix reduces the defect to constant coefficients on 1,2,3; it cannot vanish identically because n=1 would realize forbidden H=7 in a literal two-apex tournament. So it hits at most twice.

The menu union therefore covers at most six exponents per rule. In particular no finite menu, even chosen separately for a large finite target horizon, can cover a linear number of unary exponents with sublinear rule count. This refines S205's qualitative eventual barrier. It applies equally to a fixed finite menu of composed morphic/context operations, because each composition has the same form. It does not impose a memory lower bound on arbitrary streaming transducers.

## 3. Exact stateful escape on the SAME ray

A bounded-context search discovered q=0103. Let t=n−4. With M=A_1 and V=A_3 A_0 A_1 A_0 (chronological suffix 0,1,0,3), direct state calculation, independently verified by literal Hamilton-path subset DP, gives

    ell V M x=67,   ell V M² x=131.

The inherited unary vector recurrence is (M−I)(M−2I) Mx=0. Thus for all t>=1 the scalar is α+β2^t; the two checks force α=3, β=32. Hence H(1^t0103)=3+32·2^t. For t=0 the actual value is 33, not 35: the zero spectral contribution explains why the identity cannot be continued to n=4. For n>=5, H(1^n)=2^n+1, so output=2H+1 exactly.

This rewrite can be implemented by a deterministic transducer on unary input: skip the first four identical letters (four-count prefix controller), emit 1 for each subsequent letter, append 0103 at end. It keeps length n, changes only the final four positions, and repairs every exponent that mattered to the S204 criterion on this ray. By contrast p phi(1^n) q must use all n input letters symmetrically. The missing ingredient in the old theorem is therefore genuinely finite state/boundary information, not an impossible scalar landing.

Finite context scan (exploratory, not a minimality theorem): deduplicate exact prefix-column and suffix-row vectors up to length 5, yielding 1280 and 1025 vectors and 5,248,000 letter/row/column candidate checks. Search for a sequence H(p a^t q)=3+2^(s+1)2^t using the exact single-letter recurrence. For s=1,2,3 none found in that bank; s=4 found p empty, a=1, q=0103. Other skips included s=5 suffix01003, and s=6 p=0,a=3,q=13111. No inference about all possible longer contexts.

Literal subset DP for t=0,...,10 returned 33,67,131,259,515,1027,2051,4099,8195,16387,32771. These independently verify the word orientation convention, not merely scalar formula substitution.

## Reproduction supplement

Run the archived verifier to construct A, P, order; then execute this supplement (SymPy, ordinary integer arithmetic). It does not require testing infinitely many products.

```python
import runpy
d=runpy.run_path("verify_unary_barrier.py")
A,P,order,x,ell,S=[d[k] for k in ["A","P","order","x","ell","S"]]
diag=[A[0][i,i] for i in range(28)]
assert all(m*(m-S.eye(28))*(m-2*S.eye(28))*(m-3*S.eye(28))==S.zeros(28) for m in A)
for lab,want in [(0,3),(1,3),(2,2),(3,1)]:
    dp=[0]*28
    for i in order:
        dp[i]=int(diag[i]==lab)+max([dp[j] for j in order if j!=i and any(m[i,j] for m in A)]+[0])
    assert max(dp)==want
z=x
for t in range(11):
    y=z
    for a in [0,1,0,3]: y=A[a]*y
    assert (ell*y)[0] == (33 if t==0 else 3+32*2**t)
    z=A[1]*z
```

Three historical motifs: S204 multiport exact-response budgets, S205 unary triangular transfer, S13 marked finite-bank residues. The common polynomial versus physical zero register meets Gauss's S191 integral continuation lattice and Shannon's S154 joint-state reconstruction. The four-site repair suggests comparing fixed prefix control against finite-state reset grammars (Euclid S246); next test whether an input-dependent last-four controller can certify a class containing the outputs as well as the original unary ray. No unrestricted Chan–Pak proof.
