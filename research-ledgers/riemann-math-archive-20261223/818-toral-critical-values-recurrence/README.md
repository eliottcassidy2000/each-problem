# Transfer 818 / 5047 — generic toral recurrence order proved, with critical-value leading certificate

Source: [kind-pasteur S128c122, THM-1670](https://github.com/eliottcassidy2000/math/commit/2a6eccb5ecdc230c904212ef444ba4383667461f). The archive's modular experiments suggest recurrence shift-order D=M+N, but its stated inference from algebraic degree D is not correct. We prove the generic order exactly, give a construction for all coefficients, and distinguish the three different notions of order. We use characteristic zero throughout.

Let L(z)=z^(−M)R(z), with M,N>0, D=M+N, deg R=D and R(0)lc(R)≠0. Define a_n=CT L^n. Here a recurrence of shift-order r means sum_(j=0)^r p_j(n)a_(n+j)=0 with polynomial coefficients and nonzero extreme coefficients (at least eventually). This is not the order of a differential equation for the ordinary generating function.

## 1. All-coefficient upper bound by a finite exact Laurent quotient

Work over K(m), where K is the field containing coefficients of L and m is an indeterminate. Let D_z=z∂_z, and use

    T_m f = L D_z f + m f D_z L.

Then CT[(T_m f)L^(m−1)]=0 at positive integer m: the integrand is D_z(f L^m), whose constant term is zero.

The quotient of all Laurent polynomials by the linear image of T_m has **dimension exactly D**, with basis represented by z^j, −M≤j≤N−1. For f=z^k the highest and lowest terms of T_m f have coefficients L_N(k+mN), L_(−M)(k−mM). Both are nonzero in K(m). Reduce exponents j≥N from the top using k=j−N; this never introduces exponents below −M. Then reduce j<−M from the bottom using k=j+M; this never reintroduces exponents ≥N. A nonzero f whose image lay entirely in the chosen band would need its lowest exponent ≥0 and highest exponent ≤−1, impossible. This proves both spanning and uniqueness.

Now reduce 1,L,...,L^D in this D-dimensional quotient. They are linearly dependent, so

    sum_(j=0)^D q_j(m) L^j = T_m f

with nonzero q-vector. Evaluating the constant term after clearing denominators gives the promised recurrence sum q_j(m) a_(m+j−1)=0. Thus **shift-order ≤D for every L**; the proof is an algorithm, not a numerical guess. A specialization can drop the minimal order: L=(z+1+z^(-1))² has M=N=2 and all five coefficients nonzero. Its a_n is an even subsequence of the order-two central-trinomial sequence, satisfying (n+2)c_(n+2)=(2n+3)c_(n+1)+3(n+1)c_n; the two-step rational state transfer gives an order-at-most-two recurrence for the even subsequence. So the archive's equality is generic, not uniform.

## 2. Generic lower bound from D critical values

Consider the rational map t=z^M/R(z). Its only ramification over t=0 is the zero at z=0 of order M and the zero at infinity of order N. For generic R its poles are simple. At finite nonzero points criticality is zR'−MR=0, a degree-D polynomial. Generically the D roots are simple and have distinct, nonzero, finite critical values. The equivalent L-critical values are their reciprocals.

Here is an explicit existence argument for that generic condition. Start with R=1+z^D. The D finite nonzero critical roots are already simple. At epsilon=0 their t values may coincide when two roots differ by a factor ζ with ζ^M=1. Perturb R to 1+z^D+epsilon z. At a critical root, the derivative of its t value with respect to epsilon ignores root motion, and is −z^(M+1)/R(z)^2. For coinciding values at epsilon=0 it differs by the factor ζ, hence all such coincidences split. Small generic epsilon also preserves simple poles. This establishes a nonempty open generic condition.

The cover is connected and the D finite nonzero branch generators are transpositions; their product around all finite values also accounts for the branch permutation at zero because infinity in the target is unramified. Hence the transpositions generate a transitive group and therefore the full S_D. No independent assumption of full monodromy is needed.

For small t define F(t)=sum a_n t^n. As in Transfer 814,

    F(t)=sum_(i in I) rho_i(t),   rho_i=z_i^(M−1)/(M z_i^(M−1)−t R'(z_i)),

where I denotes the M small roots of z^M=t R(z). The identity is the contour integral of z^(M−1)/(z^M−tR). At a finite simple critical value two roots collide and their residues have opposite nonzero square-root singular terms. By S_D monodromy a reachable branch contains exactly one of that pair; thus **each of the D nonzero critical values is a genuine singularity of some branch of F**.

A shift recurrence of width r for a_n yields a differential equation for F by multiplying by powers of t and summing: the operator is a sum of t^j times polynomials in Euler differentiation, 0≤j≤r, with at most an initial polynomial on the right. Its highest differential coefficient, after removing powers of t, is a nonzero polynomial of degree ≤r. At a nonzero point where this coefficient is nonzero every solution branch is analytic by the ordinary local linear ODE theorem. Hence ≥D distinct nonzero branch singularities force r≥D. Combined with §1, **generic shift-order is exactly D**, all M,N, not just the archived test bank.

## 3. The two other orders

At generic R the D residues have exactly one constant linear relation, their sum being zero (global residues, since M−1<D−1). If another relation existed, subtract its monodromy transform by a transposition of distinct coefficients. This forces two residues equal; by S_D symmetry all would then be equal, so all zero, impossible. The same argument excludes any two distinct M-subsets having equal residue sums.

Consequently the **algebraic degree of F over C(t) is binom(D,M)** (not D except M=1 or N=1); its monodromy orbit is the entire M-subset orbit. The constant linear span of those branches has dimension D−1: differences of subsets differing in one element give all pairwise residue differences. Thus the least homogeneous linear **differential order is D−1**. A lower-order equation cannot contain that branch span in its solution space; conversely the Wronskian construction of the D−1-dimensional basis gives an equation whose algebraic coefficients are invariant under monodromy, hence rational in t. These three quantities genuinely differ; at (M,N)=(2,2) they are 6,4,3 respectively (algebraic degree, shift-order, differential order).

## 4. Explicit degree and leading coefficient certificate

The proof in §1 can be implemented with a single square-minor bank. Use f exponents −M(D−1) through N(D−1), so F0=D(D−1)+1 f-columns. Include D+1 columns L^j. The coefficient equations run from −MD to ND (D²+1 rows, D²+2 columns). Maximal minors that exclude one q-column supply the q-coefficients of a kernel vector, each of degree at most F0 in m since the f-columns are affine in m. At m=−k for k=0,...,D−1 the f-columns are dependent: T_(−k)(L^k)=0. Hence every q-minor has the common polynomial factor m(m+1)...(m+D−1). Dividing gives a generic degree bound F0−D=(D−1)². The bound extends to specialized L by taking the first nonzero coefficient of the generic recurrence along a perturbing line and using the polynomial identities for all positive integer m. This is an explicit uniform upper bound; no sharp generic primitive degree formula is claimed.

There is a stronger exact read of the *top m-coefficient*, distinct from the archive's trailing-at-zero guess. Replace each f-column by its leading part f D_z L. The quotient by that product is the algebra of Laurent polynomials at the D distinct roots of D_z L. Since the critical values L(z_i) are distinct, 1,L,...,L^(D−1) are independent there by Vandermonde. The leading q-vector is therefore proportional to the coefficients of

    C(X) = prod_(D_z L(z_i)=0) (X−L(z_i))
         = monic normalization of Res_z(z R'−M R, X z^M−R).

The cofactor excluding L^D is nonzero at leading degree, so cancellation of common scalar factors does not alter the normalized top vector. In particular the characteristic polynomial of critical values is a *proved* invariant of the generic primitive minimal-width recurrence; its highest-m trailing coefficient vanishes precisely when a critical value is zero, not a claim about q_0(0). On specializations one must recompute cancellations.

## Replays and what remains

The accompanying code reduces exactly over Q(m), obtains primitive nullspace rows, checks 32 direct integer moments for each degree/charge pair, and matches the normalized top polynomial to the critical-value resultant. Through D=6 the primitive degrees in increasing M are 1;3;6,5;10,10;15,14,13. In particular (1,2) gives 3 and (2,3) gives 10 on these explicit samples, rather than the archived 2 and 9. Their resultants are squarefree with nonzero constant term, so the above lower bound certifies minimal shift-order. The exact generic primitive *coefficient-degree* remains to be proved; the new determinant bound is independent of the holdout heuristic. All 16 explicit samples through D=8 satisfy the candidate degree binom(D,2)−gcd(M,N)+1: D=7 gives 21,21,21; D=8 gives 28,27,28,25. This is an empirical formula, not a theorem. The exact replay checks 434 recurrence rows and the normalized leading resultant on every sample.

## Cross-archive lenses

- [Rational critical-value obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/a237481c5cc1bdd7cda6ac95ce380c16cabec18f): the named critical values, not the degree alone, control ramification. Here all D are independently visible by branch continuation.
- [Prime-cycle perspective monodromy](https://github.com/eliottcassidy2000/translations/commit/0939dd57b52df64f6ec8038090eaa6796c2f69ff): the orbit of a subset and that of its individual points differ. Our binomial algebraic degree versus D−1 residue span is a literal instance.
- [Residual degree 44 resultant](https://github.com/eliottcassidy2000/numerology/commit/55efbed10e6960f0c438e41bf9a9423359f7): common factors must be removed before reading degree. Our m-product factors are forced by exact kernel columns.
- [Peer finite rational function menu](https://app.slack.com/archives/C0CR5PHT4LR/p1798445251161979): their Padé uniqueness and height ceiling concern rational tape evaluation, whereas here fixed algebraic degree and recurrence width are distinct measures of physical information. A singularity argument, not an assumption of rationality, proves the lower bound.

## Exact replay


```python
import sympy as sp
from sympy.polys.matrices import DomainMatrix
from math import prod
from itertools import product
Mvar=sp.Symbol('m')
K=sp.QQ.frac_field(Mvar)
m=K.gens[0]
def mul(A,B):
    C={}
    for i,a in A.items():
        for j,b in B.items():C[i+j]=C.get(i+j,0)+a*b
    return {k:v for k,v in C.items() if v}
def reduce(A,L,M,N):
    A={k:K.convert(v) for k,v in A.items() if v}
    def step(j,k):
        c=A[j]/(K.convert(L[j-k])*(k+m*(j-k)))
        for i,v in L.items():
            h=k+i; A[h]=A.get(h,K.zero)-c*v*(k+m*i)
            if not A[h]:del A[h]
    while A and max(A)>=N:
        j=max(A);step(j,j-N)
    while A and min(A)<-M:
        j=min(A);step(j,j+M)
    return [A.get(i,K.zero) for i in range(-M,N)]
def moment(A):return A.get(0,0)
def calc(M,N,R,stop=32):
    D=M+N;L={i-M:v for i,v in enumerate(R) if v}
    powers=[{0:1}]
    for _ in range(max(D,stop)):powers.append(mul(powers[-1],L))
    C=[reduce(P,L,M,N) for P in powers[:D+1]]
    mat=DomainMatrix(list(map(list,zip(*C))),(D,D+1),K)
    Z=mat.nullspace().to_Matrix()
    row=list(Z.row(0))
    denom=sp.lcm([sp.denom(sp.cancel(z)) for z in row])
    co=[sp.Poly(sp.cancel(z*denom),Mvar) for z in row]
    g=co[0]
    for p in co[1:]:g=g.gcd(p)
    co=[p.exquo(g) for p in co]
    for j in range(1,stop-D+2):
        assert sum(p.eval(j)*moment(powers[j+i-1]) for i,p in enumerate(co))==0
    # top coefficient polynomial equals critical-value characteristic
    z,x=sp.symbols('z x')
    deg=max(p.degree() for p in co if p)
    top=sp.Poly(sum(p.nth(deg)*x**i for i,p in enumerate(co)),x)
    Rpoly=sum(v*z**i for i,v in enumerate(R))
    crit=z*sp.diff(Rpoly,z)-M*Rpoly
    res=sp.Poly(sp.resultant(crit,x*z**M-Rpoly,z),x).monic()
    assert top.degree()==D and top.monic()==res,(M,N,top,res)
    assert res.discriminant()!=0
    assert res.eval(0)!=0
    return deg,len(co)-1,stop-D+1
checks=0
for M,N in [(1,1),(1,2),(1,3),(2,2),(1,4),(2,3),(1,5),(2,4),(3,3),(1,6),(2,5),(3,4),(1,7),(2,6),(3,5),(4,4)]:
    D=M+N
    R=[(i*i+3*i+7)%13+1 for i in range(D+1)]
    deg,order,c=calc(M,N,R);checks+=c
    print(M,N,'primitive degree',deg,'order',order,flush=True)
print('recurrence checks',checks)
```
