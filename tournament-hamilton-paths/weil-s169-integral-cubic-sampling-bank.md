# S169 transfer: the entire cubic guard sampling lattice

Source: [S169 quadratic lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session169_runner_jacobian_20261103/quadratic/NOTE.md) proves exact index64 degree-two lattice and explicitly leaves degree-three all-odd-characteristic interpolation open. [S166 finite-field cutoff](https://github.com/eliottcassidy2000/each-problem/commit/50f5a77d2bd8d997b0a39ffc7c47363868bdbf16) shows full-word completeness at each odd prime but does not give one small integral bank. This note supplies that bank and its exact all-word index. No claim about Keller-map invertibility or a universal word-length-optimal ten-node bank.

Use v0=(1,2,0), C(s,u,d)=(u,s+u+d,s), D(s,u,d)=(s+d,2u,0), with words read temporally. In the monomial order
(d³, u d², u²d, u³, s d², s u d, s u², s²d, s²u, s³),
let L_R be the row lattice of all cubic evaluation vectors from physical words of length <=R.

**Theorem.** The complete all-word cubic sampling lattice is L_4=L_5 and has index 65536=2^16 in Z^10. It is generated already by the following eleven radius-four words:
C, DC, empty, DD, CCC, CCD, CC, DCC, CCCC, DCCC, CCDC.
Therefore this fixed physical bank detects every homogeneous cubic over every field of odd characteristic, or over any ring in which 2 is a unit. Radius four is optimal even allowing arbitrarily many bank rows: the full radius-three word ball has rank only 8 over F3. The eleven-row bank is at most one above the dimension lower bound of ten; minimal possible cardinality of an all-odd-prime physical bank is not claimed.

Exact row Hermite normal form of L_4 and L_5 (and of the displayed eleven rows) is:
```
1 1 1 1 0 0 0 0 0 0
0 2 0 2 0 0 0 0 0 0
0 0 8 0 0 0 4 0 2 0
0 0 0 8 0 0 4 0 2 0
0 0 0 0 2 2 2 0 0 0
0 0 0 0 0 4 0 0 0 0
0 0 0 0 0 0 8 0 0 0
0 0 0 0 0 0 0 2 2 0
0 0 0 0 0 0 0 0 4 0
0 0 0 0 0 0 0 0 0 1
```
Every cubic row transforms by an integer 10×10 symmetric-power matrix under C or D. Since each generator of L_4 from a physical word maps into L_5=L_4, the latter lattice is stable under both matrices. It contains the seed; induction gives all longer words. Thus the finite HNF equality proves the infinite assertion, not an empirical stabilization assumption. The product of the displayed diagonal entries is 2^16. Any nonsingular ten-word determinant must be divisible by that index; we do not assert it is attained. At degree four the universal odd-prime problem fails altogether by the explicit characteristic-three Frobenius alias from S166/S169.

## Reproducible integer verification
This Python uses elementary unimodular row operations; a Bezout combination replaces rows with determinant-one transformations and clears one pivot column exactly. It reproduces every arithmetic claim without a computer-algebra dependency.

```python
def egcd(a,b):
    x,y,u,v=1,0,0,1
    while b:
        q=a//b
        a,b=b,a-q*b
        x,u=u,x-q*u
        y,v=v,y-q*v
    return (a,x,y) if a>=0 else (-a,-x,-y)
def hnf(a):
    a=[list(r) for r in a];r=0
    for j in range(10):
        k=next((i for i in range(r,len(a)) if a[i][j]),None)
        if k is None:continue
        a[r],a[k]=a[k],a[r]
        for i in range(r+1,len(a)):
            if not a[i][j]:continue
            A,B=a[r][j],a[i][j]
            g,x,y=egcd(A,B);u,v=a[r][:],a[i][:]
            a[r]=[x*e+y*f for e,f in zip(u,v)]
            a[i]=[-(B//g)*e+(A//g)*f for e,f in zip(u,v)]
        if a[r][j]<0:a[r]=[-x for x in a[r]]
        for i in range(r):
            q=a[i][j]//a[r][j]
            a[i]=[x-q*y for x,y in zip(a[i],a[r])]
        r+=1
    return a[:r]
def row(w):
    s,u,d=1,2,0
    for x in w:
        s,u,d=(u,s+u+d,s) if x=='C' else (s+d,2*u,0)
    return [s**a*u**b*d**(3-a-b) for a in range(4) for b in range(4-a)]
def words(R):
    out=[''];layer=['']
    for i in range(R):
        layer=[w+x for w in layer for x in 'CD'];out+=layer
    return out
H4=hnf([row(w) for w in words(4)])
H5=hnf([row(w) for w in words(5)])
bank=['C','DC','','DD','CCC','CCD','CC','DCC','CCCC','DCCC','CCDC']
assert H4==H5==hnf([row(w) for w in bank])
expected=[
[1,1,1,1,0,0,0,0,0,0],[0,2,0,2,0,0,0,0,0,0],
[0,0,8,0,0,0,4,0,2,0],[0,0,0,8,0,0,4,0,2,0],
[0,0,0,0,2,2,2,0,0,0],[0,0,0,0,0,4,0,0,0,0],
[0,0,0,0,0,0,8,0,0,0],[0,0,0,0,0,0,0,2,2,0],
[0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,1]]
assert H4==expected
def rank3(a):
    a=[[x%3 for x in r] for r in a];r=0
    for j in range(10):
        k=next((i for i in range(r,len(a)) if a[i][j]),None)
        if k is None:continue
        a[k],a[r]=a[r],a[k];inv=pow(a[r][j],-1,3)
        for i in range(r+1,len(a)):
            q=a[i][j]*inv%3
            a[i]=[(x-q*y)%3 for x,y in zip(a[i],a[r])]
        r+=1
    return r
assert rank3([row(w) for w in words(3)])==8
```
