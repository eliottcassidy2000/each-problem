# Explicit soluble cubic fourfold with nine transitive ordinary nodes and two Q2-insoluble Veronese pencil roots

This is an exact counterexample to the pencil-root-only selector discussed in the cubic primitive-recursion program, not a counterexample to cubic Hasse principles. It strengthens the [generic existence theorem](https://github.com/eliottcassidy2000/each-problem/commit/c752ddd50be02749cd18fbba3ff4fcf35c3829b7) to small explicit coefficients. Independently Ramanujan obtained another transitive example; this one uses different Kummer classes (6,−5).

Set
g=x³+2y³+4z³, h=3x³+14y³+52z³.
With M=[[X,u,v],[u,Y,w],[v,w,Z]], put

F=3X³+28Y³+208Z³+10(3XYu−u³)+32(3XZv−v³)+80(3YZw−w³)−239 det(M).

At M=I, F=3+28+208−239=0, so F has an explicit rational point. Neither g nor h has a Q2 point: the valuations of their coefficients are 0,1,2 mod3. At any nonzero triple the finite term valuations are therefore distinct modulo 3, and the least cannot cancel.

By the [cross-polarization identity](https://github.com/eliottcassidy2000/each-problem/commit/88a122b65f968062a5b6934add391c2f6f954d30), F(xxᵀ)=gh, and each intersection mark is ambient singular. Solving g=h=0 gives z≠0 and x³=6z³, y³=−5z³. These nine points are distinct. Over K=Q(ζ3) the two radicands 6 and −5 give linearly independent classes modulo cubes, because valuations at primes above 2 and 5 distinguish them (these primes are unramified in K). Hence Kummer extension degree9 over K and transitive Galois action on all nine marks. In particular they are one degree-nine closed orbit over Q.

## Exact geometric singularity certificate, independent modular replay

Let R=Q[X,Y,Z,u,v,w], J=(∂F), homogeneous ideal of all six partials. Compute monomial multiple coefficient matrices modulo 101. The ranks are

degree | columns | J | J+(X)
---|---:|---:|---:
2 |21|6|12
3 |56|36|51
4 |126|111|126
5 |252|243|252
6 |462|453|462

These are exact finite-field Gaussian eliminations (independent JS replay). The nonzero minors also have nonzero rational determinants. In particular (J+(X))_4=R_4, which implies the same in every higher degree, so multiplication by X on R/J is surjective from degree 3 onward. The rank at degree5 gives dim(R/J)_5≤9, and consequently every subsequent Hilbert function value is ≤9. Since the projective singular scheme contains the nine distinct geometric marks, it has length at least9. It follows that it has exactly length9, with no other points or nonreduced structure. At each mark the corresponding affine-chart singular scheme has zero tangent space; equivalently the local Hessian has full rank5. Thus all nine are ordinary double points. The finite singular set also excludes reducibility and cones (a cone either has a rational vertex and positive-dimensional singular rays through its nine marks, or its entire singular locus is a single vertex).

## Replay (Python 3, no external dependencies)
```python
P=101
terms=[
(3,(3,0,0,0,0,0)),(28,(0,3,0,0,0,0)),(208,(0,0,3,0,0,0)),
(30,(1,1,0,1,0,0)),(-10,(0,0,0,3,0,0)),
(96,(1,0,1,0,1,0)),(-32,(0,0,0,0,3,0)),
(240,(0,1,1,0,0,1)),(-80,(0,0,0,0,0,3)),
(-239,(1,1,1,0,0,0)),(-478,(0,0,0,1,1,1)),
(239,(1,0,0,0,0,2)),(239,(0,1,0,0,2,0)),(239,(0,0,1,2,0,0))]
def mons(d,n):
    if n==1:
        yield (d,)
    else:
        for i in range(d+1):
            for e in mons(d-i,n-1):
                yield (i,)+e
grads=[[(c*e[i],tuple(v-int(j==i) for j,v in enumerate(e)))
        for c,e in terms if e[i]] for i in range(6)]
def rank(d,addx=False):
    cols=list(mons(d,6)); idx={e:i for i,e in enumerate(cols)}
    piv={}
    def add(row):
        for j,a in enumerate(row):
            if not a: continue
            if j in piv:
                r=piv[j]
                for k in range(j,len(row)):
                    row[k]=(row[k]-a*r[k])%P
            else:
                b=pow(a,-1,P)
                piv[j]=[(b*x)%P for x in row]
                return
    for g in grads:
        for m in mons(d-2,6):
            row=[0]*len(cols)
            for c,e in g:
                j=idx[tuple(x+y for x,y in zip(m,e))]
                row[j]=(row[j]+c)%P
            add(row)
    if addx:
        for m in mons(d-1,6):
            row=[0]*len(cols); row[idx[(m[0]+1,)+m[1:]]]=1
            add(row)
    return len(piv)
assert rank(4,True)==126
assert rank(5)==243
assert [rank(d) for d in range(2,7)]==[6,36,111,243,453]
```

This explicit arithmetic demonstrates that the ambient double constraints, isolated nodes, noncone condition, transitive orbit, and actual rational solubility together STILL do not price a successful Veronese-pencil root. The separate rank-two or rank-three parameterization must be used instead. Parmenides' independent Selmer-root example goes further by making both pencil curves everywhere locally soluble but globally insoluble.

Three archive lenses: [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [Smith corrections and marked roots](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8).
