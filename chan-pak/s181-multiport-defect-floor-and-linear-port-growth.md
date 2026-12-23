# S181: pair-deletion floor, no same-mark multiport return, and linear port growth

**Proved** all-order pair-deletion deficit bound, fixed multiport clock obstruction and representation-growth bound. Source: [S181 literal multiport +4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/multiport/PROOF.md). This source already realizes the actual 170807→512425 branch using five guarded reversals, all old names retained. Its physical root has two ports and nonzero defect3690; it is not a uniform zero-ready +4 lift. S181 also explicitly credits the independent historical zero-ready two-generation programs: there is no claim that the numerical +4 is missing globally. The outstanding task is reusable both-digit realization.

For any tournament B and named nonempty W, let h=H(B), t=|W|, F=sum_(w∈W) E_w(B,2), J=sum_(u,v∈W) J_B(u,v), with the S181 directed, disjoint two-path convention (first ends u, second starts v, both nonempty). Retain original named incidences. A prefix TT_s and the additional root r give H_s=c+2^sF, c=h−J; root defect J independent of s. The new results are:

    F≥t h, F−J≥h;
    J≥2 sum_{unordered {u,v}⊂W} H(B−{u,v})≥t(t−1).

In particular the root is zero-ready **if and only if W is a singleton**, within this attachment grammar. Arbitrary root/module structures outside this grammar are not classified.

## Pair-deletion proof

Fix distinct u,v and any Hamilton path P=(x_1,...,x_m) of B−{u,v}; m=0 uses the unique empty path. Let a_i=[u→x_i] and b_i=[v→x_i], and set a_0=b_0=0, a_(m+1)=b_(m+1)=1.

At a cut ℓ=0,...,m, try the two ordered path pairs

    (x_1 ... x_ℓ u, v x_(ℓ+1) ... x_m),
    (x_1 ... x_ℓ v, u x_(ℓ+1) ... x_m).

They are valid precisely when the respective indicators (1−a_ℓ)b_(ℓ+1), (1−b_ℓ)a_(ℓ+1) are one. The number of such valid pairs minus

    sum_ℓ [a_ℓ(1−b_(ℓ+1)) + b_ℓ(1−a_(ℓ+1))]

telescopes to (a_(m+1)+b_(m+1))−(a_0+b_0)=2. Thus at least two distinct covers arise from each P. The paths' marked endpoints and split lengths recover P uniquely on deletion of u,v and concatenation, so different source paths/cuts cannot collide. This proves

    J_B(u,v)+J_B(v,u) ≥ 2H(B−{u,v}).

There can additionally be covers whose deleted seam is backward; they are **not** counted as Hamilton paths by the proof. The floor is attained by adjacent ports in a transitive chain (and by a port pair on a directed triangle); this is not a universal equality assertion. Summing it over the named pairs gives the quadratic lower bound. J(u,u)=0 because the slots are disjoint. A one-port bank gives J=0 exactly; a larger one has J≥2. For arbitrary nonempty prefix A the S181 root defect is H(A)J, so the iff and lower bound persist, multiplied by H(A).

For F≥th split every Hamilton path just after each named port; distinct cut ports are distinct records. For F−J≥h, cut after the **last** member of W on each Hamilton path. The second slot is empty or starts outside W, so this injection lands in the good part of F. Therefore

    2h−F ≤ c ≤ h ≤ F.

This sharper signed-intercept bound is valid without requiring B strong.

## No fixed multiport evaluator tripling

The S180 fixed single-port return obstruction extends even though c can now be negative. For s≥1 the count is positive, and

    H_(s+1)/H_s = 2−c/H_s ≥5/3

because c≤F and a negative c only increases the ratio. Hence each evaluator pair (c,F) still hits at most one depth-n generation of the two-digit tree (endpoint ratio <3/2). No assumption that c>0 is needed. The two/four-generation exclusions in S180 do not automatically extend, since a negative c removes the ratio upper bound 2^k.

A true same-evaluator return H_(s+k)=3H_s+d, d∈{2,4}, requires

    2^s F (2^k−3)=2c+d.

Since H grows, k≥1. If k=1, left≤−2F while right≥4h−2F+d>−2F. If k≥2, left≥2F≥2th and right≤2h+4. For a strongly connected suffix with t≥2, h≥3 (a nontrivial strong tournament contains a directed triangle, whose three paths inject into the full tournament). Hence left≥4h>2h+4. Contradiction. Thus **no genuine multi-in-port strongly connected suffix can implement even one +2 or +4 ternary transition by changing only its transitive-prefix length**. This is stronger than the particular numerical clock mismatch of the 512425 witness. Re-marking to a different pair is not the same-evaluator operation.

## Unbounded port-set growth is necessary for fixed strong transitive skeletons

Adapt the S181 [single-port quotient-growth bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/branches/PROOF.md). Fix m nontrivial strong quotient types of order≤K, with every block a positive-length transitive tournament. Now allow **every** actual nonempty port subset W of the expanded suffix, not just a single port, with cap |W|≤t_n at generation n. Allow transitive prefix clocks, switching between types, and all nonphysical phase labels.

Let X_n=3^n(H0+2)−2; L=floor(log2(X_n−1)). Each expanded suffix block has at most L vertices: retain a cycle triangle of the strong quotient through its block, giving H(B)≥2^(block size)+1 by the inherited induced monotonicity. Since J≤F, the full count is ≥h+(2^s−1)F≥h, so this bound applies to every block of any represented count. There are at most m L^K length vectors, each at most KL physical positions. Names don't create new count pairs. By the one-hit-per-generation proof there is no additional prefix factor. Thus an actual fully branching grammar in this class must satisfy

    2^n ≤ m L^K Σ_(j=1)^min(t_n,KL) binom(KL,j).

Include one singleton-suffix clock by adding at most 1 to the right if desired.

Write a=K log2 3, so KL=a n+O(1) for fixed seed. The standard binomial bound Σ_(j≤r) binom(N,j)≤2^(N H2(r/N)) for r≤N/2 follows by multiplying the sum by the Bernoulli weight (r/N)^r(1−r/N)^(N−r) and comparing to total probability1; H2 is binary entropy. If t_n=o(n), the RHS is exp(o(n)), impossible. More precisely

    liminf_(n→∞) t_n/n ≥ a H2^(-1)(1/a),

where the inverse uses the increasing branch [0,1/2]. This holds as well with a polynomial-sized quotient menu (fixed K). For K=3 the constant is approximately 0.157975, so at least 0.157975n asymptotic port count is necessary along every sufficiently large depth cap, not merely unboundedly many ports. For K=4 it is approximately 0.145540. Together with J≥t(t−1), the maximal root defect among actual depth-n states must grow at least quadratically in n in this fixed-skeleton model. This is a necessary condition, not a sufficiency or global spectrum exclusion. Arbitrary nontransitive block interiors/nonuniform intermodule edges are outside its scope.

## Independent numerical controls

Exact subset DP over all labeled tournaments through order five: 10,650 unordered pair checks of the deletion floor, 32,767 actual nonempty port-bank checks of F≥th and F−J≥h. For S181's actual named suffix, reconstructing its 14-node induced rows from the source candidate gives h=18583, F=124383, J(4,21)=1206, J(21,4)=2484, and H(B−{4,21})=185. Therefore the pair-deletion floor is 370, and the true named defect 3690 has excess 3320. Approximate entropy constants are obtained by bisection of the explicitly stated monotone H2 equation; the theorem is exact.

Reproduction of small exact counts (Python standard library). dp[m][u] counts paths over m ending u; sp is the analogous starting count. Empty Hamilton count is one, but empty J slots have no endpoint entries.

```python
def calc(A):
    n=len(A); N=1<<n
    dp=[[0]*n for _ in range(N)]; sp=[[0]*n for _ in range(N)]
    H=[0]*N; H[0]=1
    for i in range(n):dp[1<<i][i]=sp[1<<i][i]=1
    for m in range(1,N):
        H[m]=sum(dp[m])
        for i in range(n):
            if not (m>>i&1):continue
            for j in range(n):
                if m>>j&1:continue
                if A[i]>>j&1:dp[m|1<<j][j]+=dp[m][i]
                if A[j]>>i&1:sp[m|1<<j][j]+=sp[m][i]
    F=[sum(dp[m][i]*H[N-1^m] for m in range(1,N))
       for i in range(n)]
    J=[[sum(dp[m][i]*sp[N-1^m][j] for m in range(1,N))
        for j in range(n)] for i in range(n)]
    return H,F,J
pcount=wcount=0
for n in range(1,6):
    for c in range(1<<(n*(n-1)//2)):
        A=[0]*n; b=0
        for i in range(n):
            for j in range(i+1,n):
                if c>>b&1:A[i]|=1<<j
                else:A[j]|=1<<i
                b+=1
        H,F,J=calc(A); N=1<<n
        for i in range(n):
            for j in range(i):
                assert J[i][j]+J[j][i]>=2*H[(N-1)^(1<<i)^(1<<j)]
                pcount+=1
        for W in range(1,N):
            I=[i for i in range(n) if W>>i&1]
            f=sum(F[i] for i in I); j=sum(J[i][l] for i in I for l in I)
            assert f>=len(I)*H[-1] and f-j>=H[-1]
            wcount+=1
assert (pcount,wcount)==(10650,32767)
```

## Fresh archive joins and peer research

- [THM-4162 mixed-two-ear tensor and Johnson cosets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4162-rooted-pair-mixed-two-ear-tensor-and-enumeration-free-johnson-cosets.md): directed-exposure capacity is joint and physical. The new pair-deletion lower bound is on the actual pair response rather than a marginal cut sum.
- [Quadratic port response and six-vertex scalar-growth obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/zero_heavy_ports_20261020g/profile_growth.md): the orphan paths after a vertex deletion are exactly why our two-end deletion argument counts only the joinable portion, not an equality.
- [Higher path-cover entropy and odd-cycle defect polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/slack_seminar_tournament_path_cover_cycle_defect_spectrum_20261210.md): distribution of defect occupancy matters. Our independent entropy bound prices named port-selection capacity, not the Rédei–Berge path-cover entropy itself.
- Peer [S136 odd-cycle contraction and Stirling read bank](https://github.com/eliottcassidy2000/each-problem/blob/main/chan-pak/s136-odd-cycle-contraction-profile-tomography.md) uses actual coefficient bank, not size alone, for saturation. Here actual pair-deleted H is the sharper local defect floor, and the count alone cannot assert zero-readiness absent the named W condition.

Support-repository searches for multiport defect, port entropy and 3690 did not produce a directly matching extra record. The construction target remains a changing suffix or different grammar achieving both clock-uniform affine targets and retaining the operative named endpoint fields.
