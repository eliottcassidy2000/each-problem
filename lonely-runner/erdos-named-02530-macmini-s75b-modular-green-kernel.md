# Mac-mini S75b: exact modular breakpoints and a low-dimensional Green determinant

[Archived S75b](https://github.com/eliottcassidy2000/math/commit/fec059f3ddb1a1bb0da150dbe996cb25400e91f5) conjectures that the rescaled pair intersection is piecewise linear with continued-fraction/three-gap breakpoints. The bounded table is valid, but the true algebra is simpler: fixed congruence walls, with a folded Dirichlet Green kernel. This extends [S75's exact Bernoulli comb law](https://github.com/eliottcassidy2000/each-problem/commit/5fb12aaf299fd4ea0f83d7781a08f479d5a97d53).

For a,b coprime positive integers and δ=r/(2P), gcd(r,P)=1, fold r a and r b modulo 2P to A,B in [0,P], assigning signs ε_a,ε_b according as their residues lie in [0,P] or (P,2P). At a boundary 0 or P the sign is immaterial. Then
```
K(a,b)=r²/P² + ε_a ε_b G(A,B)/(P² ab),
G(A,B)=min(A,B)[P−max(A,B)].
```
Proof: the periodic B2 difference from S75 is odd under replacing either argument r a or r b by its negative mod 2P, invariant under interchanging them. For 0≤A≤B≤P, B2((A−B)/(2P))−B2((A+B)/(2P))=A(P−B)/P² by elementary expansion, using B2(x)=B2(1−x). This yields the formula. Thus scaled covariance is periodic in each *reduced* speed mod 2P and the maximal absolute coefficient is floor(P²/4). For P=7 the coefficient bound is 12, attained for reduced pairs (3,17) and (3,11) with opposite signs.

## The exact wall law at threshold 1/14

For r=1,P=7 and a≤b define g(a,b)=7ab K(a,b) on coprime pairs. A direct interval-overlap count gives
```
g(a,b)=a + sum_{z>=1} max(0,min(2a,a+b−14z)).
```
Choose two centers k/a,l/b; by coprimality their physical separation is z/(ab) and each signed differential corresponds to exactly one pair modulo simultaneous integer translation. The overlap of the two intervals is the smaller full length or their half-width sum minus separation, whichever is smaller if positive. The zero differential contributes a after scaling by 7ab, the two signed nonzero differentials give the sum. This is an exact finite piecewise-linear extension on the real chamber 0<a≤b, with walls a+b=14z and b−a=14z, not continued-fraction convergents. On the coprime integer lattice one also has g(a+14,b)=g(a,b)+2b whenever both arguments satisfy coprimality; this follows from the folded formula and holds by symmetry beyond the ordered chamber. For noncoprime speeds first divide out the gcd (since Haar measure is invariant); do not apply the coprime recurrence indiscriminately.

For b=13 and 1≤a≤12 the sole nonzero differential contribution is max(0,min(2a,a−1))=a−1, yielding g=2a−1 exactly as archived. For a+b≤14 there is no noncentral contribution and g=a. The true continuation beyond the bank is a periodic modular Green register, not a three-gap recursion in the ratio.

## An exact small determinant for pairwise-coprime banks

On interior folded sites 1,...,P−1 the matrix G is P times the inverse of the Dirichlet tridiagonal second-difference matrix L (diagonal 2, adjacent entries −1); the jump in first difference of each G column is −P at its own index and zero elsewhere. Thus det(L)=P and det(G)=P^(P−2). For pairwise-coprime physical speeds s_i define the centered comparison matrix C_ij=K(s_i,s_j)−r²/P² and A_i,ε_i from the fold. Set R_{i,A_i}=ε_i if 0<A_i<P and use the zero row otherwise. Then the exact scaled covariance Gram is
```
T=P² diag(s) C diag(s) = D+R G R^T,
D_ii=r(P−r)s_i²−A_i(P−A_i).
```
Off-diagonal terms follow from the reduced kernel because the speeds are pairwise coprime; the diagonal of the physical covariance is r(P−r)/P², so it must be corrected as written. This correction is essential even for repeated folded residues.

In particular for r=1 and s_i≥2, D is strictly positive: if s_i<P, A_i=s_i and D=(P−1)s_i²−s_i(P−s_i)=P s_i(s_i−1)>0; if s_i≥P, A_i(P−A_i)≤P²/4<(P−1)s_i². Thus the full determinant reduces to size P−1:
```
det T=(prod_i D_ii) P^(P−2) det(L/P + R^T D^(−1) R).
```
The last correction matrix is diagonal, because each row of R has only one nonzero coordinate. The remaining determinant is a simple tridiagonal continuant, regardless of how many pairwise-coprime speeds are queried. At P=7 it is a six-site calculation. Speed1 may be retained separately (its D entry is zero); noncoprime physical pairs require their gcd-dependent reduced marks and are not covered by this small determinant. The covariance is not the entire cap or higher-order intersection bank.

## Exact replay

59,850 independent integer comparisons of folded kernel against the signed interval differential sum for P=2,...,17, every coprime r and all physical pairs from 1 to35. All 12 antipode values at b=13 match exactly. Replay:
```python
from fractions import Fraction as F
from math import gcd
def fold(x,P):
    v=x%(2*P)
    return (v,1) if v<=P else (2*P-v,-1)
for P in range(2,18):
    for r in range(1,P):
        if gcd(r,P)!=1:continue
        for s in range(1,36):
            for t in range(s,36):
                d=gcd(s,t);a=s//d;b=t//d
                A,e=fold(r*a,P);B,f=fold(r*b,P)
                pred=F(r*r*a*b+e*f*min(A,B)*(P-max(A,B)),P*P*a*b)
                total=0;z=0
                while 2*P*z<r*(a+b):
                    w=min(2*r*min(a,b),r*(a+b)-2*P*z)
                    total+=(2 if z else 1)*w;z+=1
                assert pred==F(total,2*P*a*b)
```

The finite Green matrix is a literal bridge to [the runner Green kernel](https://github.com/eliottcassidy2000/each-problem/commit/39f08e7557bd37a47dbcd89a5c0ec78cb6cd87d8), but the physical gcd and diagonal registers are indispensable. No unrestricted cap inequality or Lonely Runner theorem is implied.