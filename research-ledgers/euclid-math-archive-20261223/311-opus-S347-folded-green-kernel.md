# Rotation 311 — signed Green kernel for the folded overlap floor

Sources [Opus S347 floor table](https://github.com/eliottcassidy2000/math/commit/99ad58948f2adcf887bde93dea5a111620d39c49) and [S347 window-average formalization](https://github.com/eliottcassidy2000/math/commit/af1794e012a6d57896a3a580ceeee5b923ee4f8d). They establish the recorded 49-defect lower bound and Fubini position step. New: resolve the folded defect into a signed integral Green matrix; don't infer that a freely chosen window is the actual predecessor window.

## 1. Exact signed kernel and improved pair floor

Let q=2m>=4 and f(x)=r(q-r), r=x mod q in 0..q-1. Write x=σ_x u_x (mod 2m), 0<=u_x<=m, σ_x in {+1,-1}, choosing either sign at 0,m. The folded correction from THM-965 is

    Δ(a,b)=f(a+b)-f(b-a)
          =4 σ_a σ_b K(u_a,u_b),
    K(u,v)=min(u,v)(m-max(u,v)).

Proof: f is even and periodic; if 0<=u<=v<=m then f(u+v)-f(v-u)=4u(m-v). Negating one residue reverses this difference; endpoint u=0 or m makes it zero.

For m=7 the exact maximum magnitude is 48, not 49, achieved on u=v=3 or 4. Negative only when the two signs differ and both are interior. For opposite parity of a,b, u,v have opposite parity, so u≠v and u(m-v)<=max_{u=0,...,6}u(6-u)=9: exact maximum magnitude 36. Both sharp for coprime pairs, e.g. (3,11) gives -48, (3,10) gives -36. If either is divisible by 7, zero. Hence for normalized coprime pair a,b the physical overlap floor is
    1/49 - 12/(49ab) (always),
    1/49 - 9/(49ab) (opposite parity),
    1/49 (one multiple of seven).
In particular for arbitrary physical pair use the coprime reductions first; opposite parity after reduction occurs exactly when their 2-adic valuations differ; 7 divides a reduction exactly when their 7-adic valuations differ. This tightens the archive bound by retaining local arithmetic classes, not by re-proving a loose scalar inequality.

## 2. Integral Green kernel structure

Restrict u,v to 1,...,m-1. Let T be the path Dirichlet Laplacian (2 on diagonal, -1 next to it). Then T K=m I: at every non-source vertex the function in u is linear, and at u=v its slope decreases by m. T is positive definite by the sum of squared successive differences with zero endpoint values, hence K is positive definite. The determinant of T is m by the two-term recurrence, and the (m-2)-minor using rows 1..m-2 and columns 2..m-1 is triangular with diagonal -1. Thus Smith(T) consists of m-2 ones and m. Multiplying its inverse by m and retaining unimodular bases gives Smith(K)=(1,m,...,m) with m-2 copies of m. At q14 the 6x6 matrix has forms 1,7,7,7,7,7 and determinant 7^5. The sign kernel over all q residues reduces to it by merging opposite signed row and column pairs, after dividing the correction by 4. This differs from the rank-seven *mixed derivative* of pass309.

## 3. Simultaneous deficit restriction

For any list of raw residues a_i and real weights w_i, set z_u=sum_{i:u_i=u} σ_i w_i for interior u. Then
    sum_{i,j} w_i w_j Δ(a_i,a_j)=4 z^T K z >=0,
equality iff every z_u=0. In particular ordered off-diagonal contributions cannot be collectively worse than the diagonal compensation. For any pairwise-coprime speed list, w_i=1/a_i converts this into a lower bound for the sum of all pair overlaps (subtract the explicit self-diagonal, divide by q²). This *does not* apply unchanged after pair-dependent gcd reduction, nor to arbitrary subsets of edges such as a fixed Hunter tree; it gives a different all-pairs certificate. Also no triangle can have three negative corrections among the raw nonendpoint residues, since negative-sign edges form a bipartite sign cut. For pairwise coprime speeds that is a physical simultaneous restriction. A tree can have all edges negative, so this is not by itself a tree-Hunter improvement beyond the sharpened individual floors.

## Replay

88,556 exact residue-pair tests for every even q from 4 to 80 (equivalent JS integer loop):
~~~python
n=0
for m in range(2,41):
    q=2*m
    def f(x):
        r=x%q
        return r*(q-r)
    for a in range(q):
        for b in range(q):
            u,v=min(a,q-a),min(b,q-b)
            s,t=(1 if a<=m else -1),(1 if b<=m else -1)
            assert f(a+b)-f(b-a)==4*s*t*min(u,v)*(m-max(u,v))
            n+=1
assert n==88556
~~~

Archive lenses:
- [Cyclic interval squared spectrum and integer minors](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) identifies the min matrix; the present K is its endpoint-conditioned version.
- [Corrected second-moment ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) retains the diagonal before removing it.
- [Six-core discrepancy correction](https://github.com/eliottcassidy2000/math/blob/5f54ce5ced453b8557544722fcff231b98767be9/07-reflections/the-six-core-equidistributes-in-the-good-set-a-working-union-bound-correcting-S258-opus-S259.md) distinguishes chosen windows from average density.
- [Degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) motivates keeping the exact kernel rather than aggregating a scalar.
- [Klein's cusp docking test](https://github.com/eliottcassidy2000/each-problem/commit/d53289c815fbe48de7a96a93b959adb01026e003) likewise uses an actual reduced residue obstruction, not arbitrary first-shadow existence.

No unrestricted LRC theorem follows.
