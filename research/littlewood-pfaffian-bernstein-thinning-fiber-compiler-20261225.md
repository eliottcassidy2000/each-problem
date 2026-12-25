# The Pfaffian x-deformation is a Bernstein mixture and has an exact fiber compiler

Transfer 588/5413, index 324. [Opus S68](https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675) asks whether H>=|Pf| has a meaningful x-deformation. The single directed triangle is its example: (1+x)^2−(1+x³)=−x(x−2)(x+1). The observation for x>2 is correct, but x=2 is not an isolated admissible value: the entire conjectural interval [0,2] follows from the endpoint inequality on induced cards. This is an equivalence of conjectures, not a proof of the endpoint in general.

Let A be tournament adjacency, D_T(w)=det(I+A diag(w_i)), and I_T(z) the independence polynomial of the intersection graph of directed odd cycles, with each cycle (not each vertex) weighted z. Thus I_T(2)=H(T) by the odd-cycle packing identity. Write F_T=det(I+2A)>=1. The square root of F_T is the absolute skew Pfaffian for even order, and absolute bordered skew Pfaffian for odd order.

## 1. Exact thinning and a sharpened conditional inequality

For independent retained vertices with probabilities p_i in [0,1],
   
D_T(2p)=E[F_(T[S])].
   
Indeed the determinant is multi-affine in its column weights: expand by principal minors or take the multi-affine interpolation from the vertices of the cube. The identity holds over any commutative ring as a polynomial, while probability supplies the real interpretation. Every corner F_(T[S]) is an odd square: for even order, I+2A=J+K with K=A−A^t, invertible since its Pfaffian is a sum of an odd number of ±1 terms; the rank-one determinant correction vanishes since 1^t K^(-1)1=0. For odd order the bordered skew matrix [[K,1],[-1^t,0]] has even order and odd Pfaffian; its determinant equals det(K+J) by adjugate expansion (det K=0). Empty order gives F=1. In particular D_T(w)>=1 throughout [0,2]^n. If all p_i>0 and T contains a cyclic triangle, then D_T(2p)>1 when all p_i<1, since that exact three-vertex retained set has positive probability and F=9.

Suppose H(U)^2>=F_U for every induced card U of T. The assumption is precisely the unresolved Pfaffian inequality restricted to the hereditary family of T. Then
D_T(2p) <= E[H(T[S])²]
        = sum_(P,Q) 2^(|P|+|Q|) prod_(v in supp(P)∪supp(Q)) p_v
        <= (sum_P 2^|P| prod_(v in supp(P)) sqrt(p_v))²,
where P,Q independently range over vertex-disjoint odd-cycle packs of T. The final step is termwise, because each p_v<=sqrt(p_v), and a common vertex has weight p_v on both sides. This is a named anisotropic statement, not merely an unweighted scalar substitution.

For uniform p, every odd cycle uses at least three vertices. Therefore
D_T(2p) <= I_T(2 p^(3/2))² <= I_T(2p)².
The second inequality is strict for cyclic T when 0<p<1. Thus the universal x-deformation I_T(x)^2>=det(I+xA) on [0,2] is equivalent to the universal endpoint H>=|Pf|: one implication is the calculation above on every induced card, and the other is substitution x=2. The interval cannot extend beyond 2, since the directed triangle has negative defect for every x>2. No isolated positive-integer-root argument is needed; the interpolation is a physical vertex-thinning model.

There is also a complex nonvanishing disk independent of the endpoint conjecture. If |1−w_i|<1 for every i, then Re(1/w_i)>1/2. The Hermitian part of A+diag(1/w_i) is J/2+diag(Re(1/w_i)−1/2), positive definite. Hence D_T(w) is nonzero throughout this polydisk. With a uniform weight x, every finite determinant root lies outside the open disk |x−1|<1. This is a determinant stability result, not a root theorem for I_T.

## 2. Unequal transitive fibers: exact x-compiler

Let T=B[L_(a_1),...,L_(a_r)] where L_a is the transitive a-vertex tournament, a_i>=1, and all cross arcs follow base B. For any complex x,
   
det(I+x A_T)=D_B(w_1,...,w_r),  w_i=1−(1−x)^(a_i).

To prove this, block diagonalize the internal matrices M_i=I+x A_(L_ai), upper triangular with unit diagonal. Off-diagonal cross blocks x A_B(i,j) 11^t are rank one. Sylvester's identity det(I+UV)=det(I+VU) reduces their determinant to the base determinant with weights x1^t M_i^(-1)1. Solving from the final row gives the geometric progression (1−x)^j, j=0,...,a_i−1, so the weight is exactly 1−(1−x)^ai, including x=0 by polynomial identity.

At x=1 all sizes disappear; at x=2 even sizes have zero weight, odd sizes weight 2. Thus the ordinary Pfaffian square retains only the base card on odd fibers, even with uneven lengths. Equal b gives literal polynomial composition D_(B[L_b,...,L_b])(x)=D_B(1−(1−x)^b); the substitutions form the multiplicative semigroup b*c. Each base root z lifts to b roots of (1−x)^b=1−z with multiplicities. In particular their distances from 1 are |1−z|^(1/b), respecting the zero-free disk.

The all-card endpoint inequality is inherited by such inflation: the odd-fiber card O satisfies F_T=F_(B[O]), while H(T)>=H(B)>=H(B[O]). The first comparison expands each base Hamilton path by its transitive fibers, and the second inserts missing vertices into each given Hamilton path (possible by examining the change from domination to being dominated down its ordered sequence). Insertion is injective on the old orders because restriction recovers them. The same reasoning applies to every induced card of T, since it has smaller transitive fibers over an induced base. In particular every transitive inflation of any base with its entire endpoint-card bank certified satisfies the real inequality throughout [0,2]. This gives an infinite family from a finite verified base without resolving arbitrary tournaments.

## 3. A full named determinant deck from a single deformation

The variable at x=1 is useful for precisely what the scalar Pfaffian at x=2 forgets. Set t=1−x and choose lengths a_i=2^i, for i=0,...,r−1. Then D_B(1−t^(a_i)) is a degree <=2^r−1 polynomial. The coefficient of t^(sum_(i in R) 2^i) is precisely (−1)^|R| times the sum of det(A_B[S]) over S containing R: expand the principal-minor formula. All these exponents are distinct, and upper-set Möbius inversion recovers every named principal determinant. In particular the three-site minors give the complete named cyclic-triangle deck. The observation is exponentially expensive in physical vertices and does not contradict the peer's near-quadratic query budget; it is an exact univariate encoder with a different cost model. Unlike arbitrary real multiaffine data, actual tournament decks are highly constrained, so an exponential physical-size lower bound is NOT asserted for reconstructing tournaments.

## 4. Reproduction of the finite exact checks

The following is a standalone integer replay of the checks (5490 inflation evaluations on every labeled base through order 4, every fiber size vector in {1,2}^n and x=-1,0,1,2,3; 1099 Bernstein checks on every labeled board through order 5, with nonconstant probabilities p_i=(i+mask) mod 5 /4). For a matrix M, use exact Bareiss elimination; the identity for rational weights is tested after clearing 4 from each column.

```python
from itertools import product
from math import prod
def det(M):
    A=[list(r) for r in M]; n=len(A)
    if not n: return 1
    d=s=1
    for k in range(n-1):
        j=next((j for j in range(k,n) if A[j][k]),None)
        if j is None: return 0
        if j!=k: A[k],A[j]=A[j],A[k]; s=-s
        p=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                z=A[i][j]*p-A[i][k]*A[k][j]
                assert z%d==0
                A[i][j]=z//d
        for i in range(k+1,n): A[i][k]=0
        d=p
    return s*A[-1][-1]
def board(n,mask):
    A=[[0]*n for _ in range(n)]; k=0
    for i in range(n):
        for j in range(i+1,n):
            A[i][j]=(mask>>k)&1; A[j][i]=1-A[i][j]; k+=1
    return A
def mat(A,w,d=1):
    return [[a*w[j]+(d if i==j else 0) for j,a in enumerate(row)]
            for i,row in enumerate(A)]
count=0
for n in range(1,5):
    for mask in range(1<<(n*(n-1)//2)):
        B=board(n,mask)
        for a in product((1,2),repeat=n):
            V=[(i,j) for i in range(n) for j in range(a[i])]
            T=[[int(u<v) if i==j else B[i][j] for j,v in V] for i,u in V]
            for x in (-1,0,1,2,3):
                assert det(mat(T,[x]*len(V)))==det(mat(B,[1-(1-x)**i for i in a]))
                count+=1
assert count==5490
count=0
for n in range(1,6):
    for mask in range(1<<(n*(n-1)//2)):
        A=board(n,mask); p=[(i+mask)%5 for i in range(n)]
        total=0
        for bits in product((0,1),repeat=n):
            S=[i for i,b in enumerate(bits) if b]
            c=det(mat([[A[i][j] for j in S] for i in S],[2]*len(S)))
            assert c>=1
            total+=c*prod(p[i] if b else 4-p[i] for i,b in enumerate(bits))
        assert total==det(mat(A,[2*x for x in p],4))
        count+=1
assert count==1099
```

## Three archive lenses and peer bridge

* [Charged Heisenberg blowup address intertwiner](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/01-canon/theorems/THM-3250-charged-heisenberg-blowup-address-intertwiner-and-pointed-multiplicity-gate.md) separates a multiplicity contraction from a determinant gate; the compiler retains the named fiber weight rather than only total size.
* [Frieze-bundled odd-cycle determinant gauge](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/research/frieze-bundled-cross-brackets-odd-cycle-determinant-gauge.md) uses an odd cycle to close a missing scale; here three-site principal minors recover exactly the cyclic triples, not all arc directions.
* [Fermat modular Pfaffian sign channel](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/05-knowledge/results/fermat_tournament_modular_pfaffian_sign_channel_20261212.md) already retains odd-fiber parity in a relative sign ratio. The compiler extends that endpoint mechanism to arbitrary x, including complex values, without claiming the same sign ratios away from x=2.

In the current Slack discussion the [adaptive named triangle bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798218985501929) recovers a typical tournament up to converse using N+O(n log n) queries. The multiaffine determinant is another exact joint register for those bits, but the simple physical single-variable encoder is exponential. Is a polynomial-size marked inflation sufficient to recover the triangle deck on a typical tournament from the full determinant polynomial? That is the next problem; no generic reconstruction, Pfaffian inequality or Chan-Pak claim follows.
