# Passage 67: exact exterior gluing, and which finite-set maps preserve it

Source: convo.md passage 67, lines 36953–37496, SHA-256 0a1ec63a90f52d882c120314428097dc031b21a0931438b71786f0865d129727. The passage defines a candidate relational number object on a finite set and proves the ordinary complete-graph critical group (Z/n)^(n-2), odd-order switching normalization, and n! conservation. Here is an all-exterior-order extension with a genuinely functorial multiplication-side map. It is not an identification of these finite-set lattices with a global absolute shtuka.

## 1. The same defect in every exterior grade

For a finite set X of size n>=2 put V=Z^X, epsilon=sum of coordinates, v=sum e_x, K=ker epsilon. For grade k=1,...,n set E_k=Lambda^k V and

    d=contraction by epsilon; delta(x)=v wedge x.
    B_k=im delta; C_k=ker d; D_k(X)=E_k/(B_k+C_k).

Both operators square to zero and d delta+delta d=nI. They are transpose under the orthonormal exterior basis. Over Q, P=(1/n)delta d is an orthogonal projection onto B_k along C_k. The integral gluing group is

    D_k(X) = Lambda^(k-1)_(Z/n) U_X,
    U_X = {b in (Z/n)^X : sum b=0}/<v mod n>.
    rank_(Z/n) U_X = n-2.
    D_k(X) ~= (Z/n)^[binom(n-2,k-1)].

The displayed isomorphism is canonical under relabeling, via d. Proof: choose a marked e=e_x, V=Ze direct sum K, and write v=ne+w. Every k-form decomposes uniquely as e wedge a + b, with a in Lambda^(k-1)K and b in Lambda^k K. Contraction sends it to a, so C_k=Lambda^k K. Contracting a v-wedge gives the submodule n Lambda^(k-1)K + w wedge Lambda^(k-2)K. The vector w=sum_(y!=x)(e_y-e_x) is primitive, and w mod n equals the canonical diagonal v. Taking exterior powers of the quotient K/(nK+Zw) proves the claim. For k=1 the second wedge term is absent, giving Z/n, not the ordinary graph critical group; for k=n the defect is zero. For k=2 we recover the complete-graph critical group. Grouping all grades gives an exterior algebra on U with a shifted degree via d, not the naive unshifted wedge quotient of E by B+C (which would not be an ideal).

In grade k the Smith entries of the full cut/cycle concatenation are ones and n's, with binom(n-2,k-1) copies of n. In particular the total number of primary cyclic slots across the grades is 2^(n-2). No basis allowing coefficients at one prime only is needed.

There is an intrinsic perfect symmetric pairing

    lambda_X([a],[b]) = <P a,b> mod Z = <d a,d b>/n mod Z.

It is well-defined: adding a cut changes P a by an integral cut and adding a cycle changes P a by zero; in the second argument use self-adjointness. If it pairs integrally against all b, then P a is integral, hence lies in E intersect (B tensor Q)=B, since the primitive v extends to an integral basis and B is a direct summand. Then a-P a is an integral cycle. This proves nonsingularity (finite group, trivial radical).

## 2. Every finite covering has a norm and transfer, with exact split threshold

Let q:X->Y be a surjection, |Y|=n, each fiber size m, |X|=N=mn. Define q_* on vertices by e_x->e_q(x) and q^* by e_y->sum_{q(x)=y} e_x. On exterior powers these are transpose maps. They descend to norm and transfer Q:D_k(X)->D_k(Y), T:D_k(Y)->D_k(X): contraction commutes with q_* and satisfies d_X q^*=m q^* d_Y; wedge by v satisfies q_* delta_X=m delta_Y q_* and q^* delta_Y=delta_X q^*. Thus both cuts and cycles are respected in both directions. Also

    QT = m^k I;
    P_Y q_* = q_* P_X; P_X q^* = q^* P_Y;
    lambda_X(Tu,v) = lambda_Y(u,Qv).

The norm is surjective (choose one preimage for each element of a named wedge); the perfect pairing makes its transpose transfer injective even at common primes. The point is that QT=m^k, not generally the degree m of the cover: one factor for each exterior coordinate. For r=binom(n-2,k-1), R=binom(mn-2,k-1), the kernel of Q is exactly

    (Z/mn)^(R-r) direct sum (Z/m)^r.

Indeed a surjection of (Z/mn)^R to (Z/n)^r can be put in coordinate projection form prime by prime: over Z/p^a choose a basis modulo p adapting the kernel and lift an invertible matrix to Z/p^(a+b). At primes not dividing n the target is zero. CRT gives the asserted group. The kernel intersection with T(D_k(Y)) has order gcd(m^k,n)^r, exactly, by injectivity of T and the composite rule.

For 1<=k<=n-1 (nontrivial target), Q splits as an abelian-group map iff gcd(m,n)=1. If coprime, m^k is a unit modulo n and its inverse times T is an explicit section, orthogonal to ker Q. If p divides both, the source p-primary group is homogeneous of exponent p^(a+b) and the target of exponent p^a, a,b>0. An image of a section would be killed by p^a, hence contained in p^b times the source and would map into p^b times the target, not surjectively. Thus merely knowing that a cover gives a surjection does not give an integral descent inverse. Example at n=3,k=2: 6->3 splits; 9->3 cannot split. In a marked norm read, repeated prime factors really are a new obstruction.

## 3. Sharp extension: the norm does not require uniform physical fibers

Let q be any surjection X->Y with positive fiber sizes w_y and N=sum w_y. For n>=2 and 2<=k<=n-1 the induced wedge pushforward descends to D_k iff

    all w_y are congruent modulo n.

Necessity: wedge q_* is surjective on E, so any descended map is surjective and the target has exponent n while the source has exponent N. Thus n|N. Cycles map to cycles. Write w=q_*v_X. By surjectivity on Lambda^(k-1)V_Y, images of cuts are exactly w wedge Lambda^(k-1)V_Y. For any f in that exterior grade,

    d_Y(w wedge f)=N f-w wedge d_Y f.

Modulo n the first term is zero, and w lies in K_Y modulo n. Contractions d_Y f fill Lambda^(k-2)K_Y. Vanishing in the defect is equivalent to the image of w wedging to zero with all Lambda^(k-2)U_Y. Because U_Y is free of rank n-2 and k-2<=n-3, testing basis wedges excluding a selected coordinate forces every coefficient of [w] in U_Y to vanish, even over Z/n with zero divisors. Therefore w is diagonal mod n. Conversely this condition implies N=0 mod n and kills every cut image, proving descent. The same condition holds for k=1 directly: D_1 is Z/n, so n|N suffices instead; thus weight congruence is genuinely relational grade >=2. Grade k=n has trivial target and imposes no condition.

Example 12->3 with physical fiber sizes 1,4,7 is allowed, despite nonuniformity. Sizes 1,3,8 are not allowed. The condition composes: if Y->Z is uniform mod |Z| and X->Y uniform mod |Y|, then |Z| divides |Y|, so the composite's fiber sizes are equal mod |Z|. This gives a category of actual finite-set quotient maps preserving all nontrivial relational grades >=2. A same-prime multiplicative refinement has a real nonsplit defect; consecutive cardinalities have coprime exponents and admit no nonzero map of these abelian defects. This is a precise restriction on what a proposed relation-preserving arithmetic carrier can be, not a claim that addition is impossible in a larger object.

## 4. Finite coefficient switching and marked chart

Over Z/m, with g=gcd(n,m), the same basis proof gives obstruction (Z/g)^r, and the kernel of d on the cut submodule has exactly g^r elements when the target cycle-parity condition is compatible. Indeed in basis (e,w,other K), the map from cuts to the contraction data has nonzero diagonal entries 1 and n, with exactly r entries n. Thus each feasible divergence has g^r switch addresses; when g=1 each has a unique one. For m=2,k=2 this is the odd-order normalization of the passage and the even-order residual dimension n-2. In every grade a distinguished vertex gives a different easy chart: V=Zv direct sum span(e_y:y!=x), so each class modulo B_k has a unique representative avoiding x. This is a marked complement, not the orthogonal split. The prime-power obstruction measures precisely the cost of demanding the orthogonal divergence instead of merely choosing such a chart.

## 5. Exact checks

Literal integer boundary matrices use alternating deletion of one element of a k-subset. The integral basis of C_k consists of boundaries of (k+1)-subsets containing a given marked site. The following replay builds the concatenation [d_k^T, C_k] and checks its full Smith list and Hodge identity for all grades n=2..6 (20 checks). Five uniform covers (n,m)=(3,2),(3,3),(4,2),(4,3),(5,2) at grades 1..3 give 15 exact matrix checks of adjunction, the degree power, and both contraction identities. For nonuniform fibers, directly test the integral projection delta d/n on w wedge e_S over all positive compositions N<=12, n=3..6, k=2..n-1: **7,282 exact tests** agree with equality of all residues modulo n.

Reproduce the first two checks using:
```python
from itertools import combinations
from math import comb
import sympy as S
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
def C(n,k):return list(combinations(range(n),k))
def boundary(n,k):
    if k==0:return S.zeros(0,1)
    a,b=C(n,k-1),C(n,k);lookup={v:i for i,v in enumerate(a)}
    D=S.zeros(len(a),len(b))
    for j,t in enumerate(b):
        for i in range(k):D[lookup[t[:i]+t[i+1:]],j]=(-1)**i
    return D
for n in range(2,7):
    for k in range(1,n+1):
        d=boundary(n,k);up=boundary(n,k+1) if k<n else S.zeros(comb(n,k),0)
        K=up[:,[i for i,t in enumerate(C(n,k+1)) if 0 in t]]
        M=d.T.row_join(K)
        sn=smith_normal_form(M,domain=ZZ)
        r=comb(n-2,k-1) if k-1<=n-2 else 0
        assert [abs(sn[i,i]) for i in range(M.rows)]==[1]*(M.rows-r)+[n]*r
        assert d.T*d+up*up.T==n*S.eye(M.rows)
def qm(n,m,k):
    a,b=C(n,k),C(n*m,k);L={t:i for i,t in enumerate(a)};Q=S.zeros(len(a),len(b))
    for j,t in enumerate(b):
        u=tuple(i//m for i in t)
        if len(set(u))==k:Q[L[u],j]=1
    return Q
for n,m in [(3,2),(3,3),(4,2),(4,3),(5,2)]:
    for k in range(1,4):
        Q=qm(n,m,k);P=qm(n,m,k-1)
        dx,dy=boundary(n*m,k),boundary(n,k)
        assert dy*Q==P*dx and dx*Q.T==m*P.T*dy
        assert Q*Q.T==m**k*S.eye(Q.rows)
        assert m*dy.T*dy*Q==Q*dx.T*dx
```

## 6. Connections and limitations

- [S250 switching boundary recurrence](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session250_sixteen_20261110/geometry/SWITCHING_BOUNDARY_RECURRENCE.md) retains exactly the physical endpoints of even path forests and gives n! conservation. Here contraction is the exterior generalization of a boundary operation; no higher Hamiltonian realization asserted.
- [Early cut/cycle reflection](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) proposed a direct binary split. It is valid at odd order and false at even order, with the above exact obstruction. Its numerical OCR and equivariance claims are not used.
- [Exterior rank ceiling](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342) retains named antisymmetric wedge pairs for uniform-cycle antipatterns, while our pairing retains the corresponding integral denominator. These are different spaces.
- [Shannon's DRT two-line Smith pairing](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) offers a direct analogue of the marked norm/transfer duality. [Cauchy's all-base residue crosswalk](https://github.com/eliottcassidy2000/each-problem/commit/c73f43af6033a22facf52a812cb0037eed846ea9) is a different exact product: it needs all residue pairs no matter the golden geometry. Here the product transfer has a genuine prime-power non-splitting, despite the norm always being onto.

The next structural target is whether these maps are realized inside a global geometric shtuka construction and how Hamiltonian-path support constrains the admissible maps. No proof of the absolute-shtuka existence claim, Collatz, Chan–Pak or an equality of unrelated conjectures is implied by the finite-set defect theorem.
