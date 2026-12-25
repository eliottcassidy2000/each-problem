# Full punctured transversals: conditional Moore-57 primary ranks a,b >=165

Extends [the four-branch cross-kernel bound b>=148](https://github.com/eliottcassidy2000/each-problem/commit/1644a13af27e1e3175523466b0ae1171bb9b76b9), [Gauss's triple holonomy/discriminant ledger](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/gauss-cycle-025-moore57-branch-lattice-discriminant-holonomy.md), and [Cauchy's primary Smith parameter](https://github.com/eliottcassidy2000/each-problem/commit/860dc3767485255fef9747d7f708fd42cdfcd715). No hypothesis beyond a hypothetical diameter-two degree-57 Moore graph. The new ingredient is to stack ALL remaining branches and compare their exact integer color histograms, rather than seek a fourth branch with controlled support.

Let a,b be respectively the F3,F5 ranks of P+8I on the zero-sum leaf-branch space as in Gauss. For any triple return Q with e even cycles, c total cycles and f cycles with length divisible by 5:

    b >= 164+c+f >= 165;
    a >= max(165,163+2e).
    If no union of even cycles of Q has total length 38, a >= 165+2e.

Consequently Cauchy's t=b+56 is >=221, up from 204, while t<=1519 as before. All-2-cycle triples (maximal Petersen contribution) force b>=192, t>=248, and a>=219. These are necessary primary-rank inequalities, not nonexistence.

## 1. Literal punctured permutations

Gauge branches 0 to all others to the identity. Write P_ij for the permutation matrix block mapping slots from j into i; P_ji=P_ij^T. For j>=2 set Q_j=P_1j. For each fixed j and each pair of slots s,t, the perfect matching between branch0 and j is identity; if s!=t their unique common neighbor is exactly one intermediate branch i≠0,j, at slot s of i. Thus

    Σ_(i≠0,j) P_ij = J-I.

Likewise between branch1 and j, the two-edge walk through the variable branch i has block P_1i P_ij and is present exactly for nonadjacent leaf pairs. Hence

    Σ_(i≠0,1,j) P_1i P_ij = J-I-Q_j.

These are identities of actual 0/1 matrices over Z. Transposes and the same formula for j=1 furnish all complementary lists below. Each fixed row across 54 intermediate branches samples the 56 named slots with precisely two omitted slots. At each step compare INTEGER multiplicities of values in the field, not their sums modulo that field.

## 2. Five-primary generalized kernel: no vector is invisible to the entire stack

Use the Schur complement from the previous proof after eliminating branches 0,1 (110 dimensions). Its diagonal S_jj=3(Q_j+Q_j^T-2I) has rank 56-c-f, kernel dimension h=c+f-1 on the 55-dimensional zero-sum space. For v in the kernel put w=(Q_j-I)v, so Q_j w=w. The exact cross equation is

    S_ij v= -P_ij v -(v+2w) - Q_i^T(v+4w).

Assume S_ij v=0 on every i≠0,1,j. Set X=v+2w, Y=v+4w. On each cycle, v is an affine progression with slope w; all nonzero-slope cycles have length divisible by 5. Thus Y has the same global value histogram N=(N_a : a∈F5) as v, including zeros. We show no nonzero v can satisfy the cross equations.

At a fixed slot s with v_s=A,w_s=W, the lists of (P_ij v)_s and (Q_i^T Y)_s across those i have respective multisets

    N - δ_A - δ_(A+W),
    N - δ_(A+4W) - δ_(A+3W).

The omitted entries are precisely v_s,(Q_jv)_s and Y_s,(Q_j^TY)_s, using Q_j^TY=Y-w. Cross-vanishing pairs the two lists by the reflection R_x(t)=-x-t of F5, with x=A+2W. Therefore

    N-R_x N = δ_A + δ_(A+W) - δ_(3A+4W) - δ_(3A).

If w is nonzero on a cycle, choose five sites there with fixed W≠0 and A running through all field values. Sum the displayed INTEGER histogram identities. The left side is 5N-56·1, because each of the five reflections occurs once. The right side is zero since all four affine shifts are bijections of A. Impossible: 56 is not divisible by 5. Thus w=0.

Now for any nonzero A with N_A>0, the displayed equality means N-2δ_A is invariant under t→-A-t. It follows N_(3A)=N_A-2, and N_0=N_(4A). The multiplication-by-3 orbit on nonzero F5 values is a four-cycle. If N_A>=8, the four successive compulsory subtractions of two return to A with a smaller value, impossible. Hence every nonzero color has N_A<=6. Then N_0>=56-4·6=32, contradicting N_0=N_(4A)<=6 if a nonzero color occurs. Therefore v=0, proving injectivity of the entire off-diagonal stack on the COMPLETE generalized kernel, regardless of cycle type.

Symmetric rank charge: split the nondegenerate part of S_jj off; the kernel's cross map retains full rank h since elimination does not alter its cross block. A symmetric matrix with zero diagonal block on a subspace and injective cross coupling on that subspace has rank at least twice its dimension (choose dual independent columns). Thus b>=110+(56-c-f)+2(c+f-1)=164+c+f. No finite enumeration of partitions is needed. In particular 28 two-cycles give b>=192, strengthening the earlier special equality test. If b=165 every rooted triple must be one 56-cycle, since c+f=1; this forces zero Petersen subgraphs by the rooted 2-cycle characterization. This extreme does not occur for the all-2 chart.

## 3. Three-primary: entire stack from a single branch, then the two-shore residual

Modulo 3 eliminate branch0, diagonal -I, dimension 55. The remaining matrix S has zero diagonal blocks and S_ij=P_ij+I. For a single branch1, a vector v in the kernel of the stacked off-diagonal blocks would satisfy P_i1 v=-v on every i≠0,1. At any slot this requires every other slot's value to equal its negative. Comparing three distinct slots gives v=0 as 2 is nonzero in F3. Thus rank S>=110 and a>=165.

To sharpen, take the two branches 1,j as a joint principal block. Its rank is 2(55-e); its kernel consists of vectors (v,w) with Q_j^T v=-v, Q_j w=-w (alternating constants on even cycles, zero on odd cycles). Each has histogram of the form (56-2B,B,B) or (56-2D,D,D), respectively, in order (0,1,-1). If its entire remaining cross stack vanishes, then for every i≠0,1,j,

    P_i1 v + P_ij w = -X, X=v+w.

At a site s, let A=v_s,B'=w_s. The two lists have their respective global histograms with the entries ±A, ±B' removed. The first must be the reflection of the second by t→-A-B'-t. If A+B'=0 this forces both global histograms equal. If A+B'≠0 there are exactly the following possibilities (up to simultaneous sign reversal):

    (A,B')  histogram v      histogram w
    (0,1)   (20,18,18)       (18,19,19)
    (1,0)   (18,19,19)       (20,18,18)
    (1,1)   (18,19,19)       (18,19,19)

These follow by matching the three integer counts and total 56; the included tiny replay checks every integer B,D between 0 and28. The unequal-histogram types cannot occur, because then A+B'≠0 at ALL sites and the only available type forces one entire vector zero, incompatible with its histogram.

If X=0 everywhere, then w=-v and P_i1 v=P_ij v. Multiply by P_1i to get P_1iP_ij v=v. The second punctured permutation identity above means for each slot every slot except itself and its Q_j-neighbor has the same value as itself. Since 56>=3 (indeed >=4 for comparing the two exceptional slots), all values agree; alternation forces zero. Thus a nonzero residual needs one nonzero X site, and necessarily both histograms are (18,19,19). From the table and the zero-X case, v_s=0 iff w_s=0. At a zero site s, multiply the original equation by P_1i; it becomes P_1iP_ij w + P_1i X=-v. Both left lists at s omit two zeros because Q_j w=-w, Q_j X=-X. The punctured permutation identities show that the global histograms of w and X must agree up to reflection t→-t, hence agree exactly (both are symmetric). Thus X has exactly 18 zero sites, already occupied by the common zeros of v and w. There can be no opposite nonzero pair. It follows w=v, of weight 38.

The invisible two-shore kernel is a linear space; each nonzero vector projects injectively to a single v of weight exactly 38. If its dimension is d≥1 and A' denotes the number of active slot coordinates, count pairs (nonzero vector, nonzero coordinate):

    38(3^d-1)=A'·2·3^(d-1).

Thus 3^(d-1) divides 38, and d<=1. Moreover weight38 can only be a union of entire even cycles. The full cross rank from the principal kernel is therefore >=2e-1 (or exactly 2e if no such union exists); applying the symmetric rank charge and adding the initial 55 gives the stated inequalities, supplemented by the separate universal 165 bound. In the all-56-cycle case e=1 and weight38 impossible, so a>=167.

Exact tiny histogram replay (executed independently in JS):

```python
from itertools import product
hits=[]
for A,B,b,d in product(range(3),range(3),range(29),range(29)):
    if (A+B)%3==0: continue
    v=[56-2*b,b,b]; w=[56-2*d,d,d]
    vv=v[:]; ww=w[:]
    for i in [A,-A%3]: vv[i]-=1
    for i in [B,-B%3]: ww[i]-=1
    if min(vv+ww)<0: continue
    if all(vv[t]==ww[(-A-B-t)%3] for t in range(3)):
        hits.append((A,B,v,w))
assert len(hits)==6
```

## Scope, source roots, and next test

- [Punctured Moore Latin transversals, abelian obstruction](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/05-knowledge/results/moore57_quadratic_tensors_20261125/LOCAL-LATIN.md): genuine shared two-hole lists, not hypothetical Latin completion, drive the proof. Here those lists carry field-value multiplicities, not abelian translations.
- [Summand/tiling involution parity law](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/07-reflections/the-summand-alternation-is-an-involution-parity-law-kps-S131.md): named fixed points under a reflection are the correct object; our reflected histogram constraints are exact over the integers.
- [Six affine markings for the tournament/even-graph correspondence](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/research/tournament-five-affine-royle-correspondence.md): a mark may be indispensable when going from unlabeled symmetry to labeled transport. Here the five affine reflections sum to a uniform integer multiplicity and give a divisibility obstruction.
- [Cauchy primary ledger](https://github.com/eliottcassidy2000/each-problem/commit/860dc3767485255fef9747d7f708fd42cdfcd715) is the literal Smith translation for t, not a new eigenvalue claim. The rank range still has hundreds of admissible values. No restriction here excludes every possible Moore57 graph.

Next: analyze whether the surviving one-dimensional three-primary residual can occur on an actual triple, and compare whole multi-branch rank rather than counting pairwise rank witnesses additively.
