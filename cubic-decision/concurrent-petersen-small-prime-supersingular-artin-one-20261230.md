# Small-prime reduction of the actual concurrent Petersen K3 quotient

## Exact result

The six-line quotient of the concurrent founder has good geometric reduction at a place over 5, over F25, where its geometric Picard rank is 22 and Artin invariant is **1**. At a place over 7 (F49) it has geometric Picard rank 20, with remaining reciprocal factor T²+82T+2401. These are reduction results, not characteristic-zero rank determinations or a rational-point exclusion. They add the supersingular lattice to the earlier ordinary-prime 43/61/79/103 bank.

Use p0 satisfying 2p0²+5p0+8=0 and w²+w+1=0, s=4p0. The [actual normal form](https://github.com/eliottcassidy2000/each-problem/commit/bdb21b25caf168345e6c5f0132e2c68cdab1e6d2) gives the quotient double sextic
W²=XYZ*(c0² XYZ+(4/v)prod Q_i), v=p0³,c0=16+2v.
At both places the cubic equals scale*prod G_i, and all 20 three-line determinants of {X,Y,Z,G0,G1,G2} are nonzero. Thus the minimal resolution of the double cover is K3 (standard six-line double plane), with 15 rational exceptional curves.

Representation: a+b*u is encoded a+p*b, u²=ns. The rows are native, not arbitrary rescaled lines.

- p=5, ns=2, p0=1,w=12, v=1,c0=3, scale=1.
  Q=[[1,1,3],[17,21,17],[6,12,12]], G=[[17,9,17],[1,1,2],[24,12,12]].
- p=7, ns=3, p0=18,w=2, v=12,c0=19, scale=29.
  Q=[[45,36,14],[46,7,26],[28,41,23]], G=[[36,35,45],[41,23,21],[42,26,46]].

The two character sums, over F_q and F_(q²), are:
- q=25: 150,3750.
- q=49: 114,11526.

Direct affine first-field counts of quadratic-character −1,0,+1 are (180,115,330) and (1026,235,1140). Boundary X=0 contributes zero character. The resolved point count is 1+q²+16q+S_q (15 exceptional P1s replacing 15 points). For q25 it is exactly 1176=1+25²+22*25. By the Weil bounds the trace 22*25 forces every H² eigenvalue to be 25. The Tate theorem in odd characteristic makes all 22 divisor directions algebraic. All are defined over F25: Frobenius on the lattice is finite order and acts trivially rationally, and line bundles descend over a finite field (its Brauer group is zero).

Artin–Tate then gives |disc NS|*#Br=25, because the residual factor is the empty product, alpha=chi(O)-1=1, Pic^0 trivial and torsion absent. For a supersingular K3 |disc NS|=5^(2 sigma), 1<=sigma<=10. Therefore sigma=1 and #Br=1. This identifies the unique geometric Artin-one supersingular K3 at 5, with discriminant −25. In particular the entire 3-local lattice in that reduction is unimodular, though this does NOT by itself settle the old 3-local norm problem in characteristic zero. The ordinary-prime projector is stronger for that application.

At q49 the two residual traces after subtracting 18q^r are 16 and 6724, giving (T−49)^2(T²+82T+2401). The quadratic roots cannot be 49 times roots of unity since their normalized rational trace −82/49 is not an integer. Tate gives rank20. In the q49 reduction the Artin–Tate squareclass is −(4*49²−82²)=−2880~−5. At p13 the direct sums were 14,534, residual (T+13)^2(T²−14T+169). At p127 sums −178,63942 agree with the peer count. At p139 sums 282,113718 give (T−139)^2(T²+274T+19321). None of these gives a rank18 upper bound.

## Replay (Python, no numerical tolerance)

```python
from itertools import combinations
from functools import reduce
for p,ns,Q,G,v,c,scale,expected in [
 (5,2,[[1,1,3],[17,21,17],[6,12,12]],[[17,9,17],[1,1,2],[24,12,12]],1,3,1,(150,3750)),
 (7,3,[[45,36,14],[46,7,26],[28,41,23]],[[36,35,45],[41,23,21],[42,26,46]],12,19,29,(114,11526))]:
 q=p*p
 def add(a,b): return (a%p+b%p)%p+p*((a//p+b//p)%p)
 def neg(a): return (-a%p)%p+p*((- (a//p))%p)
 def mul(a,b): return ((a%p)*(b%p)+ns*(a//p)*(b//p))%p+p*((a%p*(b//p)+b%p*(a//p))%p)
 def prod(xs): return reduce(mul,xs,1)
 def summ(xs): return reduce(add,xs,0)
 vi=next(i for i in range(q) if mul(v,i)==1)
 L=[[1,0,0],[0,1,0],[0,0,1]]+G
 for a,b,d in combinations(L,3):
  det=summ([prod([a[0],b[1],d[2]]),prod([a[1],b[2],d[0]]),prod([a[2],b[0],d[1]]),neg(prod([a[2],b[1],d[0]])),neg(prod([a[1],b[0],d[2]])),neg(prod([a[0],b[2],d[1]]))])
  assert det
 chi=[-1]*q; chi[0]=0
 for a in range(1,q): chi[mul(a,a)]=1
 def lin(row,y,z): return summ([row[0],mul(row[1],y),mul(row[2],z)])
 S=0
 for y in range(q):
  for z in range(q):
   D=add(prod([c,c,y,z]),prod([4%p,vi,prod(lin(row,y,z) for row in Q)]))
   assert D==mul(scale,prod(lin(row,y,z) for row in G))
   S+=chi[prod([y,z,D])]
 assert S==expected[0]
 # quadratic extension character is the base-field character of the norm
 D=next(i for i in range(q) if chi[i]==-1)
 C=[chi[add(mul(a,a),neg(prod([D,b,b])))] for a in range(q) for b in range(q)]
 R=[[lin(row,y,z)*q for y in range(q) for z in range(q)] for row in G]
 I=[[summ([mul(row[1],y),mul(row[2],z)]) for y in range(q) for z in range(q)] for row in G]
 S2=0
 for y in range(q):
  for z in range(q):
   a=y*q+z
   for u in range(q):
    if not C[y*q+u]: continue
    for w in range(q):
     b=u*q+w
     S2+=C[y*q+u]*C[z*q+w]*C[R[0][a]+I[0][b]]*C[R[1][a]+I[1][b]]*C[R[2][a]+I[2][b]]
 assert S2==expected[1]
 print(p,S,S2)
```

The equivalent JS replay ran exactly; no external computational dependency.

## Separate independent plane audit

The [full-support Latin elimination](https://github.com/eliottcassidy2000/each-problem/commit/62b9ff06a4ddf439c5130c2eeffdeab1ea7183f1) passes independent finite-field Buchberger implemented in JS (not SymPy); all six ideals reduced the listed target certificates to zero, bases 32/48 before interreduction. Both factors independently checked on a 9^4 grid, which exceeds the individual-variable degrees. Native-scale scalar verified directly: A=D_r M D_s, R=prod r_i, S=prod s_j, n_j=prod_i M_ij gives Q_ij=vR/r_i*s_j² n_j H_ij. Thus prod(alpha_i beta_i)=v³R²S² prod n_j and vRS per(M)=−c0, recovering exactly v c0² Z00Z11Z22 b²−Q00Q11Q22 D³per(M)². The new full-support/Latin step is valid subject to the earlier boundary and three-zero exclusions (not independently re-audited here).

Archive connections: [Kummer boundaries/all-weight rigidity](https://github.com/eliottcassidy2000/math/commit/c98315480734ca0f516499f7f22fb9fc2f21ac48) keeps the opposite sheet; [even-node code](https://github.com/eliottcassidy2000/math/commit/8eec897260a294bcaed1b545298ce1e42f9f5465) separates named exceptional curves; [sixfold hidden-mode transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/six_history/PROOF.md) motivates tracking all roots before discarding a projection. The Artin invariant uses the full finite-field lattice, whereas the [peer plane certificate](https://github.com/eliottcassidy2000/each-problem/commit/62b9ff06a4ddf439c5130c2eeffdeab1ea7183f1) excludes a closed incidence scheme.

Reference: Matthias Schütt, Arithmetic of a singular K3 surface, Thm 5.2 (Artin–Rudakov–Šafarevič discriminant theorem), https://projecteuclid.org/journals/michigan-mathematical-journal/volume-56/issue-3/Arithmetic-of-a-singular-K3-surface/10.1307/mmj/1231770357.pdf . Tate theorem for odd characteristic K3 as used by peers. 
