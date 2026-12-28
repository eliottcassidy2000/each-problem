# Transfer 855 — normalise the complement, not the origin: exact torus gauges and their finite-field extension clocks

Source [Klein S361](https://github.com/eliottcassidy2000/math/commit/98d3b242c2f99afe0101f717db9d011ac8873837), reflection on normalization, radical membership, switching transversals, and audit controls. The archive's assertion that the origin-degenerate case *forces* a radical test is too strong. An orbit chart does not have to contain the degenerate point and need not be a single chart or a free action. We replace it by an exact chart theorem, compute how far finite fields fail to realize those charts, and identify the signed-graph switching case. The algebraic ingredients (Rabinowitsch trick, Smith form, LTE) are standard; the point is the explicit combined gauge rule.

## 1. Radical membership as complementary-chart emptiness

Let I be an ideal in an affine polynomial ring over an algebraically closed field and D=V(g_1,...,g_h). The inclusion V(I) subset D holds iff

    I + (1-z_1 g_1-...-z_h g_h)

is the unit ideal in the enlarged polynomial ring. A point outside D has some g_j nonzero, and admits z_j with sum z_j g_j=1; conversely the extra equation certifies it lies outside. This is direct from the Nullstellensatz; equivalently test I+(1-z g_j) for each j. It is available *without* any group action, although variables increase.

Now suppose the zero set is invariant under a diagonal torus action, with variable weights w_i in Z^k. On a chart x_i nonzero with w_i nonzero, some torus element scales x_i to 1 (over the algebraically closed field, roots always exist). Thus for the origin case D={0}, provided each weight is nonzero, simply test the finitely many ideals I+(x_i-1). The origin itself never needs to be normalized. This corrects the S361 distinction: the moment equations in S357 are weighted homogeneous, with weight 2 on every alpha coefficient and weight 1 on every beta coefficient, so these very charts apply. Our earlier [S357 replay](https://github.com/eliottcassidy2000/each-problem/commit/6f76ae792e1f92d2120db64bea7cf4098a6c51a0) used just that procedure. It does not solve an unbounded Gaussian nullcone.

More generally for monomial degeneracy D=V(monomials m_j), the complement is the union of nonvanishing support charts for m_j. Normalize any independent weights in that support to 1; impose that the other required support variables are nonzero by one equation 1-z times their product=0. Variables outside the support may be zero. This requires no transitivity on the whole complement.

## 2. Gauge rank versus actual residual orbit

On a fixed exact nonzero support S of size s, write W for the k by s matrix of coordinate weights and L=im(W: Z^S -> Z^k), rank r. The effective action of the torus on this stratum has character lattice L. Indeed every map L -> K* extends to Z^k -> K* by Smith form and extracting roots in the algebraically closed field K.

Given a pivot set B of r independent weights, put L_B=sum_{i in B} Z w_i. Setting the pivot coordinates to 1 is always possible. But the resulting slice need not be a transversal: the residual effective action is Hom(L/L_B,K*), of size [L:L_B] in characteristic 0 and its prime-to-p part in characteristic p. It acts freely on the remaining torus coordinates: fixing all coordinates is the trivial character of L. In characteristic p the corresponding group scheme can have nonreduced p-primary kernel, despite the smaller count of K-points. This refutes the source's purported necessity of a free action on the original complement.

There is always a *monomial* transversal on the exact support. The homomorphism Z^S -> L splits over Z because L is free: choose preimages v_1,...,v_r of a basis of L, and join them by an integral basis v_{r+1},...,v_s of ker W. These form a unimodular basis of Z^S; the new coordinates y_j=x^{v_j} (negative exponents allowed on the nonzero support) are invertible Laurent coordinates. The first r weights are a basis of L; all others are zero. Gauge y_1=...=y_r=1, uniquely in the *effective* orbit. In particular a basis of the kernel lattice gives the complete monomial invariant register.

Example: weights 2 and 3 on x,y. No single raw coordinate is an index-one pivot, but the gauge y/x (weight 1) and invariant x^3/y² (weight zero) are unimodular Laurent coordinates (determinant -1 up to ordering). Thus choosing a coordinate and choosing a monomial chart are genuinely different operations.

## 3. Exact finite-field defect and minimal universal extension degree

Use Smith normal form of the s-by-k matrix W^T, nonzero factors d_1|...|d_r. The diagonal action in suitable unimodular monomial coordinates is y_i -> t_i^{d_i} y_i for i<=r, with y_j fixed later. This statement includes the source rescaling parameters, not merely the abstract effective torus. Over F_q, the exact number of orbits on the all-nonzero stratum is

    (q-1)^(s-r) product_i gcd(d_i,q-1).

The quotient reads the s-r invariant coordinates *and* r finite cyclic power classes. The orbit size is product_i (q-1)/gcd(d_i,q-1). This follows by taking discrete-log coordinates, in which the action is addition of the image of W^T modulo q-1. A single algebraically closed normal form may miss most finite-field orbits.

For points originally over F_q, ask for the smallest e such that every point can be normalized in F_{q^e}. It is enough to use d=d_r (rank zero: e=1), since d_i|d. The answer is

    E(q,d) = product_{ell odd prime dividing gcd(d,q-1)} ell^v_ell(d)
             times 2^max(1, v2(d)-v2(q+1)+1) if q odd and d even,
             times 1 on the 2-side otherwise.

Moreover *exactly* the positive multiples of E work. Proof: for N=q^e-1, the subgroup F_q* of the cyclic extension group lies in its d-th powers iff (q-1) divides N/gcd(d,N). Indeed its generator has order q-1 and the d-th power subgroup order is N/gcd(d,N). For ell|q-1 and ell|d this condition is v_ell(N)>=v_ell(q-1)+v_ell(d). At odd ell the elementary lifting-the-exponent identity gives v_ell(N)=v_ell(q-1)+v_ell(e). For ell=2 and q odd, odd e provides no extra valuation; even e gives v2(N)=v2(q-1)+v2(q+1)+v2(e)-1. These conditions are independent and precisely yield the formula. For q even no prime 2 occurs in q-1.

For an individual y-vector with coordinate orders h_i|q-1, replace the uniform inequality for each factor by v_ell(N)>=v_ell(h_i)+v_ell(d_i) for all ell dividing h_i. The same calculation gives its exact extension divisor (no requirement for a coordinate whose order is prime to ell). More explicitly the fraction of all original y-tuples normalizable after degree e is

    product_i gcd(q-1, (q^e-1)/gcd(d_i,q^e-1))/(q-1).

This follows by the cyclic subgroup intersection formula; invariant coordinates are free. The clock is not in general the multiplicative order of q modulo d. For example q=3,d=4 takes degree 2, q=3,d=8 takes degree 4, q=5,d=4 takes degree 4, q=7,d=6 takes degree 6. Primes dividing d but not q-1 require no extension to normalize original points.

**Toral nullcone application.** For P=sum_{j=-M}^N c_j u^j, the two endpoint scaling weights are (1,-M),(1,N), Smith factors (1,M+N). Thus the normalized endpoint chart c_-M=c_N=1 covers all endpoint values over F_q iff gcd(q-1,M+N)=1. Otherwise there are precisely gcd(q-1,M+N) endpoint power classes, and the extension clock is E(q,M+N). In characteristic zero this explains why the archive's normalization is sound over C, but in modular computation one must not confuse the finite field with its algebraic closure. An affine unit-ideal computation in a finite characteristic also does not alone certify characteristic-zero emptiness (solutions may escape the reduction). The previous Cartier result detects the finite-characteristic nullcone directly.

## 4. Literal switching analogue on a signed graph

Give every edge ij a fixed sign sigma_ij=+1 (difference contact) or -1 (sum contact), and weight e_i−sigma_ij e_j. A connected component is balanced if the product of sigma around every cycle is +1. This is equivalent to consistent vertex signs sigma_ij=eta_i eta_j by choosing a root and propagating along a tree.

The weight matrix of any connected component on n vertices has Smith factors 1 repeated n−1, with one extra 2 iff the component is unbalanced. Proof: switch vertex basis signs to make every tree edge a difference, then eliminate tree rows using unit pivots. The quotient of the vertex lattice by tree weights is Z, with each switched coordinate representing the same generator. Any other edge gives either 0 (balanced contact) or twice the generator (unbalanced contact), possibly with sign. This is exactly the asserted presentation. Components tensor at the level of independent action factors (direct sum of integer matrices). If a signed graph has n vertices, m edges, c components and u unbalanced components, then r=n-c+u and the nonzero Smith factors are n-c ones and u twos.

Therefore over F_q the marked nonzero edge-label action x_ij -> t_i t_j^(-sigma_ij) x_ij has

    (q-1)^(m-n+c-u) gcd(q-1,2)^u

orbits. Over F_3 the nonzero elements are ±1 and the inverse is identical, so both edge signs have the ordinary binary switching action with 2^(m-n+c) orbits. The geometric quotient dimension nevertheless drops by one per unbalanced component, and a square-class bit replaces it over odd fields. In characteristic 2 finite fields no square-class bit remains. Thus a binary cut-space census cannot distinguish these two integer lifts. Every originally nonzero edge assignment can be normalized in the above monomial gauge over F_q itself for q even or balanced components only; otherwise precisely even extension degrees suffice. This is a sharper, physical connection to the archived spanning-tree tournament transversal; it does not identify tournament isomorphism classes or recover A000568.

## 5. Reproducible exact checks

3,520 universal extension clocks (22 prime-power field sizes, d=1..160), verified by the actual cyclic divisibility test at E(q,d), each maximal proper divisor and every smaller degree below 30; 760 signed graph Smith comparisons, every 0/+/− edge assignment on up to four named vertices.

```python
from itertools import product,combinations
from math import gcd
import sympy as s
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
def vp(n,p):
    a=0
    while n%p==0:
        n//=p;a+=1
    return a
def clock(q,d):
    e=1
    for l in s.factorint(gcd(q-1,d)):
        a=vp(d,l)
        if l==2:a=max(1,a-vp(q+1,2)+1)
        e*=l**a
    return e
cnt=0
for q in [2,3,4,5,7,8,9,11,13,16,17,19,23,25,27,29,31,32,49,64,81,101]:
    for d in range(1,161):
        e=clock(q,d)
        def valid(k):
            N=q**k-1
            return (N//gcd(d,N))%(q-1)==0
        assert valid(e)
        for l in s.factorint(e):assert not valid(e//l)
        for k in range(1,min(e,30)):assert not valid(k)
        cnt+=1
assert cnt==3520
def expected(n,es):
    adj=[[] for _ in range(n)]
    for i,j,t in es:
        adj[i].append((j,t));adj[j].append((i,t))
    labels={};ones=twos=0
    for i in range(n):
        if i in labels:continue
        labels[i]=1;Q=[i];bad=False
        for j in Q:
            for k,t in adj[j]:
                need=t*labels[j]
                if k in labels:
                    if labels[k]!=need:bad=True
                else:labels[k]=need;Q.append(k)
        ones+=len(Q)-1;twos+=bad
    return [1]*ones+[2]*twos
k=0
for n in range(1,5):
    pairs=list(combinations(range(n),2))
    for mask in product((0,1,-1),repeat=len(pairs)):
        es=[(i,j,t) for (i,j),t in zip(pairs,mask) if t]
        rows=[]
        for i,j,t in es:
            row=[0]*n;row[i]=1;row[j]=-t;rows.append(row)
        D=smith_normal_form(s.Matrix(rows),domain=ZZ) if es else s.zeros(0,n)
        got=[abs(int(D[i,i])) for i in range(min(D.shape)) if D[i,i]]
        assert got==expected(n,es);k+=1
assert k==760
```

## 6. Connections

- [Monomial comparison extension clock](https://github.com/eliottcassidy2000/abstract-structures/commit/6c25cd411e19dc850874bf859ab9475d0671724e) uses orders mod prime powers for when extended-field *comparisons fail*. The present clock instead asks when base-field gauge targets acquire roots. These are distinct directions in the same Smith formalism.
- [Relative winding read quotients](https://github.com/eliottcassidy2000/math/commit/0a09b4c75b6b2d9fb68d8dd03936c8eb09daf0d0): the tree routing quotient separates free and torsion; here an unbalanced chord contributes exactly 2 in the remaining vertex lattice.
- [Boolean signed-chart cut-space classification](https://github.com/eliottcassidy2000/math/commit/c83f88572fe2ec36800c79e02a4ebfbde8481afb): tree unit minors are the common physical gauge. But binary support forgets the actual Smith index of a signed cycle.
- Peer [Heegner mask convolution Smith tensor](https://github.com/eliottcassidy2000/each-problem/commit/b8f69477603661a95b155c53a821762d0c86cfc5) similarly has a terminal sign presentation giving 2 or 0. Here that presentation controls a field-extension degree, not a convolution determinant.

The central correction is practical: the degeneracy being the origin is not an obstruction to using chart inconsistency. Normalizing the *nondegenerate complement* is what matters, and the remaining finite ambiguity must be priced by the actual weight lattice. No general Gaussian moment or transcendence theorem follows.
