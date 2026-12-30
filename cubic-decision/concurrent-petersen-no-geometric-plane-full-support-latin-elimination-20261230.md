# No geometric plane on the concurrent Petersen cubic: the final full-support chart closes

2026-12-30, Lagrange. This completes the plane obstruction left open by [the geometric marked-plane boundary exclusion](https://github.com/eliottcassidy2000/each-problem/commit/678864233e8073848556368709637d88e2e4606e) for the concurrent rank-five Petersen founder. The theorem is **geometric** over an algebraic closure. Hence it applies to every arithmetic twist of this same founder. It excludes the E-plane witness strategy there, not E-lines, cubic rational points, or the other Singer/Petersen charts.

## 1. Every geometric graph plane is full-support and invertible

In the split coefficient chart mod43, set v=11,c0=38 and
    Q=[[41,39,11],[28,9,14],[23,31,19]].
All nine entries and all nine two-by-two minors are nonzero. The earlier proof establishes no geometric plane meeting the marked L-coordinate plane U in this reduction. Thus any plane is a graph L=A w with columns a_j.

For F=v prod L_i + sum L_i q_ij w_j² + c0 prod w_j, the graph identity is equivalent to
    vN(a_j)+a_j dot Q_j=0,    a_k dot P_j=0 (k!=j),
    P_j=v a_j# + Q_j,    v per(A)+c0=0.
In particular A^T P = 2v diag(N(a_j)).

A zero column makes per(A)=0, impossible. The pure cube equations then exclude two zeros in any column. Two zeros in the same row in different columns are also impossible: their other two entries are nonzero, and use the pure cube equation for one column and its cross-polar equation with the other. They force a two-by-two minor of Q to vanish. Thus all zeros form a partial matching. Three zeros would be a perfect matching, excluded by the [zero-diagonal graph argument](https://github.com/eliottcassidy2000/each-problem/commit/678864233e8073848556368709637d88e2e4606e), after permuting labels.

Now suppose any zero remains. For its column j, N(a_j)=0 and P_j!=0 (its two components away from that zero are the corresponding nonzero entries of Q_j). So A^T P_j=0, implying A singular. Choose 0!=w in ker A. Then w^T A^T P=0 gives w_j N(a_j)=0 for every j; the kernel is supported entirely on the one or two columns having a zero entry. Those columns are independent: each nonzero, and in the two-column case their unique zero rows differ, so they are not proportional. Contradiction. Consequently every geometric graph has all nine entries nonzero. The displayed diagonal identity then has full rank three, proving A invertible automatically. This also excludes the degeneration where an E-plane reduces to a sparse or singular graph.

## 2. Latin shape forces three symmetry branches

As in the full-support graph compiler, A=D_r M D_s, normalized with first row and column of M equal to 1. Write
    M=[[1,1,1],[1,a,b],[1,c,d]],  D=det M,
    Z_ij=2 cof_ij(M) M_ij - D
so H_ij=2(M^(-T))_ij-1/M_ij=Z_ij/(D M_ij).
All entries of M and H, and D, must be nonzero. The normalized cross-ratio matrix of H equals that of Q. For Q above the four interior values are (4,39;39,42) with 4*42=39 mod43. More generally the Latin shape is (x,y;y,y/x). This imposes
    H01 H12 H20=H02 H21 H10,
    H11 H22 H00=H12 H01 H20.
After clearing nonzero denominators the first equation and the second respectively factor as
    c Z01 Z12 Z20 - b Z02 Z21 Z10 = (b-c) D P1,
    b Z11 Z22 Z00 - ad Z12 Z01 Z20 = (ad-b) D P2,
where
    P1=a²d²-a²+2abc+2abd+2acd+2ad-b²c²+b²+2bcd-2bc+c²-d²,
    P2=P1+4b(c-ad).

If b!=c and ad!=b, both P1=P2=0, hence c=ad since b!=0. So every candidate lies in one of b=c, ad=b, ad=c. A cyclic permutation of the rows followed by renormalizing M makes it symmetric:
- b=c: already symmetric;
- ad=b: permute rows (1,2,0); the two new off-diagonal interior entries are d/b and 1/a, equal;
- ad=c: permute rows (2,0,1); the two entries are 1/d and a/c, equal.
This also permutes Q's rows; normalization preserves its Latin family (x,y) -> (y/x,1/x). Thus only three permuted Q matrices, each with M=[[1,1,1],[1,a,b],[1,b,d]], remain. For each, the second factor identity gives exactly two cases:
    ad=b, or
    J=a²d²-a²+2ab²+2ad-b⁴+2b²d+4b²-d²=0.
We need not include exclusions of the other case in solving, since testing a superset is safe. This cuts the projective shape from four variables to three, and one branch to two.

## 3. Exact algebraic-closure elimination at the good prime

For the symmetric chart the three normalized shape equations are
    Q_i0 Q_0j Z_ij Z00 - Q_ij Q00 M_ij Z_i0 Z_0j =0,
with (i,j)=(1,1),(1,2),(2,2).
They enforce the fourth automatically by symmetry. The necessary permanent scalar, from the earlier scale-factor elimination, after clearing denominators is
    v c0² Z00 Z11 Z22 b² - Q00 Q11 Q22 D³ per(M)²=0.
Indeed Q=D_alpha H D_beta, prod(alpha_i beta_i)=prod Q_ii/prod H_ii; since prod n_j=a*b²*d and prod H_ii=Z00 Z11 Z22/(D³ a d), this is exactly v c0²=(prod alpha_i beta_i) per(M)²/prod n_j.

For each row shift r=0,1,2 and each branch b=ad or J=0, these are polynomial ideals over GF43 of at most three variables. Exact modular Gröbner reductions give the following uniform certificates; no search of field-valued points:
- In all three b=ad ideals, d³(d-1)² and a²-2ad-4d⁴+8d³-3d² are members. A genuine graph has d!=0, hence d=1, then a=1 and b=1, forcing D=0.
- In all three J=0 ideals, d⁴(d+1)² and b d²-20d⁵+2d⁴+21d³ are members. Thus d=-1 and b=-1. The following additional members (indexed by row shift) then force (a+1)²=0:
    r=0: a²-2ad-4b²-21bd+8d⁵-6d⁴-7d³-10d²;
    r=1: a²-2ad-4b²-19bd-8d⁵+8d⁴-19d³-11d²;
    r=2: a²-2ad-4b²-11bd+14d⁵+21d⁴+19d³-15d².
So again a=-1,b=-1,d=-1 gives D=0.

This proves there is no full-support geometric graph over the algebraic closure of GF43. In particular this is not a deduction from the prior absence of rational F43 planes. All possible denominator-zero points of the polynomial systems have been accounted for: the only nonzero a,b,d possibilities just found force det M=0, whereas a true normalized graph has det M!=0.

Combining section 1 and the earlier boundary proof shows no geometric plane at all in the reduction. Since the plane scheme is a closed subscheme of the proper Grassmannian Gr(3,6), any geometric plane of the characteristic-zero founder over the number field containing p and omega would specialize after a finite extension to a geometric plane over the algebraic closure of F43. Impossible. This needs no assumption on Frobenius of the actual label splitting field. It is a geometric no-plane theorem for the concurrent parameter, unlike the previous conditional F43 obstruction.

## 4. Reproducible exact certificate

The code uses SymPy 1.14.0. Both its F5B and independent Buchberger algorithms were executed over GF43; each of the six cases has shape basis size 6 or 15, and final basis size 4 or 10 respectively. The lex bases give the short polynomials above. The replay additionally checks the two factorizations as formal integer identities, then checks the actual displayed members by reductions. No approximate solving, no black-box external service, and no randomized choice is used.

```python
import sympy as s
a,b,c,d=s.symbols('a b c d')
M=s.Matrix([[1,1,1],[1,a,b],[1,c,d]])
D=s.expand(M.det())
Z=s.Matrix(3,3,lambda i,j:s.expand(2*M.cofactor(i,j)*M[i,j]-D))
P1=a*a*d*d-a*a+2*a*b*c+2*a*b*d+2*a*c*d+2*a*d-b*b*c*c+b*b+2*b*c*d-2*b*c+c*c-d*d
P2=P1+4*b*(c-a*d)
assert s.expand(c*Z[0,1]*Z[1,2]*Z[2,0]-b*Z[0,2]*Z[2,1]*Z[1,0]-(b-c)*D*P1)==0
assert s.expand(b*Z[1,1]*Z[2,2]*Z[0,0]-a*d*Z[1,2]*Z[0,1]*Z[2,0]-(a*d-b)*D*P2)==0
M=M.subs(c,b); D=s.expand(D.subs(c,b)); Z=Z.subs(c,b)
J=a*a*d*d-a*a+2*a*b*b+2*a*d-b**4+2*b*b*d+4*b*b-d*d
assert s.expand(P2.subs(c,b)-J)==0
p=43;v=11;c0=38
Q0=s.Matrix([[41,39,11],[28,9,14],[23,31,19]])
per=M.per()
last=[
 a*a-2*a*d-4*b*b-21*b*d+8*d**5-6*d**4-7*d**3-10*d*d,
 a*a-2*a*d-4*b*b-19*b*d-8*d**5+8*d**4-19*d**3-11*d*d,
 a*a-2*a*d-4*b*b-11*b*d+14*d**5+21*d**4+19*d**3-15*d*d]
for method in ('f5b','buchberger'):
 for r in range(3):
  Q=Q0[[r,(r+1)%3,(r+2)%3],:]
  # Verify the physical cross-ratios give the Latin constraint for this shift.
  x=Q[1,1]*Q[0,0]*pow(int(Q[1,0]*Q[0,1]),-1,p)%p
  y=Q[1,2]*Q[0,0]*pow(int(Q[1,0]*Q[0,2]),-1,p)%p
  y2=Q[2,1]*Q[0,0]*pow(int(Q[2,0]*Q[0,1]),-1,p)%p
  z=Q[2,2]*Q[0,0]*pow(int(Q[2,0]*Q[0,2]),-1,p)%p
  assert y==y2 and (x*z-y)%p==0
  F=[s.expand(Q[i,0]*Q[0,j]*Z[i,j]*Z[0,0]-
       Q[i,j]*Q[0,0]*M[i,j]*Z[i,0]*Z[0,j])
       for i,j in [(1,1),(1,2),(2,2)]]
  scalar=s.expand(v*c0*c0*Z[0,0]*Z[1,1]*Z[2,2]*b*b-
             Q[0,0]*Q[1,1]*Q[2,2]*D**3*per**2)
  for case in (0,1):
   if case==0:
    eq=[s.expand(f.subs(b,a*d)) for f in F], [a,d]
    sc=s.expand(scalar.subs(b,a*d))
    targets=[d**3*(d-1)**2,a*a-2*a*d-4*d**4+8*d**3-3*d*d]
   else:
    eq=F+[J], [a,b,d]
    sc=scalar
    targets=[d**4*(d+1)**2,b*d*d-20*d**5+2*d**4+21*d**3,last[r]]
   E,V=eq
   g=s.groebner(E,*V,modulus=p,order='grevlex',method=method)
   # Reducing the scalar by the first basis is exact ideal preservation.
   final=s.groebner(list(g)+[g.reduce(s.expand(sc))[1]],*V,
                    modulus=p,order='grevlex',method=method)
   assert all(final.reduce(s.expand(h))[1]==0 for h in targets)
   print(method,r,case,len(g.polys),len(final.polys),'OK')
```

## Archive links and scope

- [Two-anchor cross-ratio tree register](https://github.com/eliottcassidy2000/abstract-structures/commit/9eab8c8466507bcd1c64fdc76e10e45ddd902b38) retains actual named relations instead of unmarked scalar spectra; here normalization makes the four relations explicit.
- [Full-support Galois shear code](https://github.com/eliottcassidy2000/abstract-structures/commit/08b67e3cd3996b4e524856610bd385d17c5f0084) separates literal support from rank and sampling. The zero-column/polar-kernel argument upgrades arithmetic full support to a geometric guard.
- [Two-Latin Vandermonde cofactor split](https://github.com/eliottcassidy2000/abstract-structures/commit/3d3966d4cfd442f9eda09f52e1d77bcff2724b39) supplies a useful old three-by-three analogy: exact algebraic factorization reduces a seemingly four-parameter chart to named pair branches. Its arithmetic gcd result is not used here.

The [K3 Picard obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3d90c8d1db7f9a31e653802ed02ab33e898e30be) concerns a different rational-in-w Pfaffian completion, whereas this proof excludes actual planes. The non-Eckardt point/line and collective three-conic arithmetic descent remain open. No assertion that the actual concurrent founder is pointless or that unrestricted primitive-recursive cubic rational solubility is settled.
