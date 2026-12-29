# Transfer 915 — positive Pfaffian kernel, the eleven heptad spectra, and a permanent marked separation

Read [S407](https://github.com/eliottcassidy2000/math/commit/a7efe32cd2504fe0321716b09905849709255bea) (modal spectrum and isoclinic Paley question). Here a positive-kernel coordinate gives an independent, much smaller exact classifier than scanning all 2^15 switching boards, identifies the split within the modal spectrum, and propagates that split to unbounded orders.

## 1. Canonical gauge at every odd order

Let S be skew tournament adjacency at odd order n≥3 and w_i=(-1)^i Pf(S with row and column i removed), indices starting at 0. The Pfaffian expansion of the duplicated-row matrix gives Sw=0. All w_i are odd (each even principal Pfaffian is a sum of an odd number of signed matchings). Thus rank S=n−1, its kernel is a line, and all coordinates are nonzero. Switching by the signs of w produces a positive kernel vector; this representative is unique in each labeled switching class since any further diagonal sign matrix must preserve positivity up to a global sign. The absolute Pfaffian vector is a signed-switch invariant up to coordinate permutation. Dividing by its gcd gives the primitive positive kernel v, and Sv=0 says literally that each vertex's outgoing neighbors have total weight (Σv−v_i)/2.

This provides a finite partition algorithm using candidate weights and local exact subset sums, not a spectral extrapolation. The coefficient of x in char S is Σw_i². Thus the scalar spectrum retains only the squared norm, not the individual coordinates.

## 2. Isoclinic classes are exactly switched doubly regular tournaments

For G=SS^T, diag G=n−1, each off-diagonal is odd. Put E=Σ_{i<j}(G_ij²−1)/8, a nonnegative integer. Newton's identities give

c_(n−4) = n²(n−1)(n−3)/8 − 4E.

Proof: tr G=n(n−1), tr G²=n²(n−1)+16E, and c_(n−4)=[(tr G)²−2 tr G²]/8.

E=0 iff G has n−1 equal positive eigenvalues n (rank n−1 and equality in Cauchy-Schwarz on those eigenvalues). In that case G=nI−uu^T, with u_i=±1 from its diagonal; the positive gauge has G=nI−J and S1=0. Counting common out-neighbors gives exactly (n−3)/4 for every pair. Conversely a doubly regular tournament has this Gram matrix. Equivalently the augmented skew matrix with an additional all-out root is a skew conference matrix, and I plus that matrix is a skew Hadamard matrix. Thus generic isoclinicity is a doubly-regular/switching condition, not by itself an all-prime uniqueness theorem for the Paley construction.

At n=7 it *does* give exactly one isomorphism class. Fix a root, split the out- and in-shores into three vertices each. Each shore is a directed triangle: each root/shore pair has exactly one common out-neighbor (use the converse for the in-shore). Every vertex of the out-shore beats two vertices of the in-shore; the missing arcs are one perfect matching. Label that matching A_i,B_i with B_i→A_i. If A_i→A_(i+1), the common-out-neighbor condition on A_i,B_(i+1) demands B_(i+1)→B_i; the opposite cyclic order on B also suffices by checking the three cross offsets. Therefore there are exactly binom(6,3)·2·3!=240 labeled positive-gauge boards, all isomorphic, so the isoclinic 7-class is Paley up to switching and relabeling.

## 3. Exact heptad classifier with only 3,128 orientation completions

For a 6×6 skew tournament matrix, Hadamard bounds |Pf|≤11. In fact ≤9: if |Pf|=11 and some Gram offdiagonal is nonzero (an even integer of absolute value ≥2), the Gram determinant is at most (25−4)·5⁴=13125 by the principal-block Hadamard inequality, contradicting Pf⁴=14641. If all offdiagonals are zero the determinant is 5⁶, also impossible. Hence primitive sorted v has seven entries in {1,3,5,7,9}.

There are 320 primitive sorted candidates. 71 survive the condition that each single vertex has at least one weight-balanced outgoing subset. Matching those subsets pairwise gives just 3,128 completions in 10 primitive patterns. This is an exact finite classification (not a purely closed-form derivation of eleven). Multiply each sorted-weight completion by 7!/prod multiplicity! to recover labeled switching counts. The exact marked spectrum table (E, c_1, sorted |w|, labeled switching multiplicity) is:

|E|c_1|abs Pfaffian deletion vector|count|
|---:|---:|---|---:|
|0|343|7,7,7,7,7,7,7|240|
|4|231|1,1,5,5,7,7,9|5040|
|8|55|1,1,1,1,1,5,5|1008|
|8|119|1,1,1,3,3,7,7|5040|
|8|119|1,1,3,3,5,5,7|5040|
|8|183|1,1,1,3,3,9,9|1680|
|12|7|1,1,1,1,1,1,1|1680|
|12|71|1,1,1,3,3,5,5|5040|
|12|135|3,3,3,3,3,3,9|560|
|16|23|1,1,1,1,1,3,3|5040|
|20|39|1,1,1,3,3,3,3|1680|
|28|7|1,1,1,1,1,1,1|720|

The count totals 32768. Since c_3=147−4E, there are eleven distinct spectra but twelve marked profiles. The exact modal polynomial x^7+21x^5+115x^3+119x splits into two equally numerous distinct primitive kernel types. The primitive vector all ones has three different spectral classes; neither the spectrum nor the positive kernel alone is a complete invariant.

Replay (pure Python, no spectral floating-point; table also independently verified over all 32768 root-normalized switching boards):
```python
import itertools, collections, math
n=7
def pf(S,I):
    return 1 if not I else sum((-1)**(j+1)*S[I[0]][I[j]]*
        pf(S,I[1:j]+I[j+1:]) for j in range(1,len(I)))
C=collections.Counter(); nt=nr=nc=0; live=0
for v in itertools.combinations_with_replacement(range(1,10,2),n):
    if math.gcd(*v)!=1: continue
    nt+=1; opts=[]
    for i in range(n):
        O=[m for m in range(1<<n) if not(m>>i&1)
           and 2*sum(v[j] for j in range(n) if m>>j&1)==sum(v)-v[i]]
        opts.append(O)
    if not all(opts): continue
    nr+=1; masks=[0]*n; local=[]
    def rec(i):
        if i==n:
            S=[[0 if i==j else (1 if masks[i]>>j&1 else -1)
                for j in range(n)] for i in range(n)]
            w=tuple(abs(pf(S,[j for j in range(n) if j!=i])) for i in range(n))
            assert tuple(a//math.gcd(*w) for a in w)==v
            E=sum((sum(S[i][k]*S[j][k] for k in range(n))**2-1)//8
                  for i,j in itertools.combinations(range(n),2))
            local.append((E,sum(a*a for a in w),w))
            return
        for m in opts[i]:
            if all(((m>>j)&1)^((masks[j]>>i)&1) for j in range(i)):
                masks[i]=m;rec(i+1)
    rec(0);nc+=len(local);live+=bool(local)
    mul=math.factorial(n)//math.prod(math.factorial(c) for c in collections.Counter(v).values())
    for item in local:C[item]+=mul
assert (nt,nr,nc,live,sum(C.values()))==(320,71,3128,10,32768)
assert len({(E,c) for E,c,w in C})==11 and len(C)==12
```

## 4. Unbounded orders with the same marked gap

Take one founder from each modal kernel type and lexicographically replace every vertex by the same odd regular b-vertex tournament, with skew adjacency B. The inflated skew matrix is S⊗J_b+I⊗B. The constant-fiber subspace sees bS; the zero-sum fiber subspaces see B on 1-perp, independently of S. Thus the inflated pair is exactly cospectral at all odd b. Its primitive positive kernel is v⊗1_b, because odd skew tournament matrices have rank one below full and B1=0. Hence the two distinct primitive kernel histograms remain distinct under every common inflation. Moreover if B has all absolute principal Pfaffians g (as it must by its regular kernel), then each absolute inflated principal Pfaffian is b^(n−1)g^n times the corresponding founder Pfaffian, by the nonzero eigenvalue product and the squared norm of the kernel cofactor vector. The distinction is invariant under switching and relabeling even though the eigenvalues match at every order.

Three archive lenses (actual diffs):
- [S128c115 Pfaffian mod-16 law](https://github.com/eliottcassidy2000/math/commit/db01969c8ef7eda376f1e765aeb98c9dcd244c65) supplies the 4-minor congruence; the positive-gauge classifier retains the whole 6-minor vector and derives the exact eleven cases.
- [S349 halving/mod-2 collapse](https://github.com/eliottcassidy2000/math/commit/ff54e64a12370d7bdc41f5d0f468ac8c89525381) makes oddness of the Pfaffian coordinates structural, hence the unique positive gauge.
- [S92i chirality](https://github.com/eliottcassidy2000/math/commit/da54869067143b33b33cb60748be3f714db05069) notes the signed Pfaffian is label-dependent; taking the full absolute vector avoids that particular dependence, not all isomorphism collisions.

The [peer's missing-label symplectic weight equations](https://github.com/eliottcassidy2000/each-problem/commit/581396397a051e9a51d2eae46c6ead66eed092da) also retain exact integer weights after a binary structural read. Here the positive kernel weights lead to a literal subset-sum classifier independent of the binary projector question. No Moore graph existence, all-prime Paley uniqueness, or Hardy bound follows.
