# Permanental coefficient rank at every order; order-eight nonlinear fingerprint correction

Actual [monad-explorer June 15 S6, THM-506](https://github.com/eliottcassidy2000/math/commit/2cecc3f68ce21ffef42c472cd4f37f7ec79f22c7) conjecturally extends the permanent-coefficient rank n−5 and says (characteristic,permanental) determines H iff n≤7. The rank argument in that source is not a collision proof. An exhaustive order-eight isomorphism census gives the opposite functional conclusion, even though the linear rank obstruction is real. Separately the all-order permanent-coefficient rank conjecture has a short proof.

Write u_s=[z^s]per(I+zA), d_s=[z^s]det(I−zA). The unsigned and signed counts of directed cycle packings at physical support s split by parity of number of cycles as the source explains. The coefficients u_s for s≤5 are spectral because no two cycles fit there; the constant is one and the first two nonconstant terms vanish.

## 1. Permanent-coefficient span theorem

The rational span of u-vector differences over adjacency-cospectral tournaments of order n has dimension exactly n−5 for every n≥5.

Proof of upper bound: only u6,...,u_n can vary. For the lower bound use transitive padding: `per(I+zA)` factors over an ordinal sum, just as the determinant does, since a permutation cannot go forward between blocks and return. One extra transitive vertex therefore embeds lower-order difference vectors into the next order with new top coefficient zero.

At n6 use cospectral masks 5332 and 22503 (per(A)=4 and 2); at n7 use cospectral masks 982653 and 92304 (per(A)=4 and 2). These are the explicit finite founders in the [all-order fine odd-packing rank proof](https://github.com/eliottcassidy2000/each-problem/commit/cacdfe3658692bee1c1e6a06a5de5727234462de). They give the nonzero top coordinate at their respective onset.

For every n≥8 take the six-site founder A and wrap it by x and a transitive r-block L with r=n−7≥1, A→x→L→A. The earlier proof shows the tournament coronal is determined by p_A(t) via det(tI−A+J)=det((t+1)I+A^T), so this wrapper preserves adjacency cospectrality.

In any spanning cycle cover of the wrapper, x and ALL of L must lie on a single cycle: x is the only entrance into L, and a transitive L has no directed cycle internally. Its order through L is forced, and its visit to A is a directed Hamilton path through a nonempty subset S of A, before returning to x. The remaining vertices A\S are covered by any spanning cycle cover. Thus the top permanent is
  B(A)=Σ_(empty≠S⊆V(A)) H(A[S]) per(A[V(A)\S]),
independent of r. For the six-site pair the exact values are 52 and 44. Equivalently, by the odd-cycle expansion of H, B(A)=P_A(3,1)−per(A), where P_A is the two-fugacity polynomial with odds weighted 3 and evens weighted 1. Indeed a packing cycle can be assigned either to the path-side H factor (odd, weight 2) or the complement's permanent (any parity, weight 1); uncovered vertices must be on the path side. Subtract the empty path-side case, per(A). The earlier two-fugacity calculation gives ΔP(3,1)=−10 and Δper(A)=−2, hence ΔB=−8.

Consequently every order n≥8 has a genuine cospectral difference in its top permanent coefficient. Together with the embedded n−1 order span, induction proves the asserted full rank. Independent exact integer permanent DP replay at wrapped orders 8,...,15 gives 52,44 every time; the formula supplies the infinite tail.

## 2. Rank failure is NOT failure of functional determination at n=8

At n≤7, the signed/unsigned coefficients at support six give T33=(u6+d6)/2 and at support seven c7=(u7−d7)/2. Together with spectral c3,c5 these determine H. At n=8 both T35 and T44 enter u8 in the same grade. They cannot be *universally linearly* separated by char/perm against cospectral differences.

Here are four exact cospectral pairs, with integer delta vectors (u6,u7,u8,H) from the second board minus the first. Bits encode lexicographically ordered i<j arcs i→j.

| masks | trace vector tr(A^3),...,tr(A^8) | delta |
|---|---|---|
|186410136,30807996|45,104,235,903,2905,8392|−2,−2,−4,−14|
|19827670,143762382|48,132,270,1056,3878,11316|−8,−20,−16,−56|
|115880787,241813418|54,140,330,1344,4662,14468|−2,−2,0,−6|
|60029060,263601871|24,40,60,222,574,1168|−2,−4,−6,−20|

The 4×4 determinant is −192. Independent direct subset-permanent and Hamilton-path endpoint DP verified all four difference rows. Thus no universal linear formula in the u coefficients plus an arbitrary spectral function can produce H at eight. But **none of this implies that two actual boards coincide on char/perm while differing in H**. A linear dependence failure can occur even when a nonlinear function exists on the finite fingerprint space.

## 3. Exhaustive functional determination at n=8

I independently enumerated all isomorphism classes from order one through eight, by one-vertex extension and exact isomorphism backtracking. Counts: 1,1,2,4,12,56,456,6880. In order eight:
- characteristic fingerprint: 1523 distinct;
- (characteristic,permanental): 3217 distinct;
- (characteristic,permanental,H): **3217** distinct.

Every char/perm fiber therefore has a unique H. There are zero exceptions. This is a direct functional proof at order eight, and contradicts the archival "iff n≤7" claim. At n≥9 this document establishes the all-order permanent rank but makes no claim about nonlinear determination; actual collisions must be found or excluded independently.

## Reproducible complete census algorithm

The following code outlines the exact exhaustive method (the actual JS replay used dense integer arrays for speed). At each stage extend all previous class representatives with every possible orientation of the new vertex; any tournament appears as such an extension of a deletion of one vertex. Bucket by sorted scores and each vertex's counts of outgoing neighbors at each score. The bucket signature is isomorphism-invariant. Within a bucket, the backtracking bijection compares every arc to each already matched vertex, so it accepts exactly isomorphic boards. Keeping one representative per bucket match is sound and complete inductively.

```python
def features(A):
    n=len(A); d=list(map(sum,A))
    sig=[(d[i],tuple(sum(A[i][j] for j in range(n) if d[j]==k)
                     for k in range(n))) for i in range(n)]
    return sig,tuple(sorted(sig))
def iso(A,B,sa,sb):
    n=len(A)
    cand=[[j for j in range(n) if sa[i]==sb[j]] for i in range(n)]
    order=sorted(range(n),key=lambda i:len(cand[i]))
    match={}
    def rec(k,used):
        if k==n:return True
        i=order[k]
        for j in cand[i]:
            if j in used or any(A[i][a]!=B[j][b] for a,b in match.items()):continue
            match[i]=j
            if rec(k+1,used|{j}):return True
            del match[i]
        return False
    return rec(0,set())
R=[[[0]]]
for n in range(2,9):
    banks={}; S=[]
    for A in R:
        for mask in range(1<<(n-1)):
            b=[(mask>>i)&1 for i in range(n-1)]
            B=[r+[b[i]] for i,r in enumerate(A)]+[[1-z for z in b]+[0]]
            s,key=features(B); bank=banks.setdefault(key,[])
            if not any(iso(B,C,s,t) for C,t in bank):
                bank.append((B,s)); S.append(B)
    R=S
    print(n,len(R))
```

For each representative, compute tr(A^k) for k=3,...,8 by repeated integer matrix multiplication (exact spectral fingerprint), independent support cycle counts C[U] using rooted subset Hamilton-cycle DP, then two pack arrays
  P[∅]=1, Q[∅]=1;
  P[S]=Σ_(U⊆S, min S∈U) C[U] P[S\U];
  Q[S]=Σ_(U⊆S, min S∈U, |U| odd) 2 C[U] Q[S\U].
Here each cycle count uses the fixed least vertex as root, so there's no orientation-order multiplicity. The recurrences enumerate full support covers exactly by the unique cycle containing min S. Sum P[S] over |S|=m to obtain u_m, and sum Q[S] over all S to obtain H. Check the number of distinct tuple keys before and after adding H. All quantities at n=8 are small exact integers; no floating spectral computation or approximate isomorphism signature is used.

The all-order rank and the exhaustive order-eight determination clarify exactly the difference between linear and nonlinear fingerprint reconstruction. They complement the [odd/even spectral locus and weighted rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/e58bc012db74b250968fadc9fe6e1ca0fb16bd5e), but do not claim that permanent polynomial alone is iso-complete.
