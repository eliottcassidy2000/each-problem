# Independent CRT example: soluble cubic fourfold, nine conjugate nodes, both pencil roots locally insoluble

This is an explicit CRT version of [Selmer's existence theorem](https://github.com/eliottcassidy2000/each-problem/commit/c752ddd50be02749cd18fbba3ff4fcf35c3829b7), complementary to the [small diagonal example](https://github.com/eliottcassidy2000/each-problem/commit/8a9af44eecdcfa6234bd71f890776db579b3adbc). Set
    g=−15x³−14y³+28z³+8yz²,
    h=−7x³−6y³+4z³+56xyz.
Modulo 8 both reduce to x³+2y³+4z³. A primitive 2-adic zero is impossible because the distinct valuation classes force a unique least valuation ≤2. Modulo 7 the complete intersection is yz²−x³=y³−3z³=0, finite étale with irreducible x⁹−3 in z=1, using ord₅₄(7)=9. Hence it lifts to nine distinct transitive geometric sites in characteristic zero, as in the cited proof.

Use the crossed tensor T of the [four-dimensional theorem](https://github.com/eliottcassidy2000/each-problem/commit/88a122b65f968062a5b6934add391c2f6f954d30). Multiply tensors by 6 to have integer entries, take twice the cross lift and subtract its value at I times det. This gives F(I)=0 and restriction 72gh. In coordinates (a,b,c,d,e,f) for [[a,d,e],[d,b,f],[e,f,c]], the exact integer polynomial is represented by the following (exponent, coefficient) list.

```python
terms=[[[3,0,0,0,0,0],7560],[[1,0,0,1,1,0],-30240],[[1,1,0,1,0,0],20304],[[0,0,0,3,0,0],-6768],[[2,0,0,0,0,1],-30240],[[1,0,1,0,1,0],-27648],[[0,0,0,0,3,0],9216],[[0,1,0,1,0,1],-28224],[[0,2,0,0,1,0],-28224],[[0,3,0,0,0,0],6048],[[0,1,1,0,0,1],-24192],[[0,0,0,0,0,3],8064],[[1,0,0,0,1,1],-4032],[[0,0,0,1,2,0],2016],[[0,0,1,1,0,1],16128],[[0,0,0,0,1,2],16128],[[0,1,0,0,0,2],-1728],[[0,0,2,0,0,1],2304],[[1,0,1,1,0,0],-2016],[[0,2,1,0,0,0],-1728],[[0,0,2,1,0,0],56448],[[0,0,1,0,1,1],56448],[[0,0,3,0,0,0],8064],[[1,1,1,0,0,0],-19944],[[0,0,0,1,1,1],-39888],[[1,0,0,0,0,2],19944],[[0,1,0,0,2,0],19944],[[0,0,1,2,0,0],19944]]
```

The six gradient quadrics have the nine known Veronese singular marks. Over F101 the degree-five homogeneous quotient on a=0 is zero (rank 126/126). On a=1 the truncated affine quotient has nine nonpivot columns, all of degree ≤2 (rank 243/252). In decreasing graded monomial order this means every degree-five monomial reduces to lower degree and every truncated vector to those nine monomials. The same selected minors over Q give a degree-five-to-lower-degree reduction and at most nine-dimensional affine quotient. In particular over Q, rank 243 alone is not the logical reason: the rank of the full degree-five column block and the low-degree complement must be retained. The nine known marks are inside a≠0: mod 7 x≠0; if any lifted geometric mark had x=0 it would reduce into the forbidden locus by finite étaleness (or use transitivity and full span). They attain the degree bound, so the singular scheme is precisely their reduced length-nine union. A reduced isolated singular subscheme of a hypersurface means its local gradients span the maximal ideal mod its square, hence its projective Hessian has full rank; the nine are ordinary double points.

## Reproducible affine and infinity check
```python
p=101
def mons(d,n=5):
    if n==1: yield (d,); return
    for i in range(d+1):
        for t in mons(d-i,n-1): yield (i,)+t
grad=[[(tuple(x-int(i==j) for i,x in enumerate(e)),c*e[j]%p)
       for e,c in terms if e[j]] for j in range(6)]
def bank(infty):
    m=list(mons(5)) if infty else [x for d in range(5,-1,-1) for x in mons(d)]
    tails=list(mons(3)) if infty else [x for d in range(3,-1,-1) for x in mons(d)]
    ix={e:i for i,e in enumerate(m)}
    piv={}
    for t in tails:
        for f in grad:
            row={}
            for e,c in f:
                if infty and e[0]: continue
                j=ix[tuple(x+y for x,y in zip(e[1:],t))]
                row[j]=(row.get(j,0)+c)%p
            row={j:v for j,v in row.items() if v}
            while row:
                j=min(row); a=row[j]
                if j not in piv:
                    u=pow(a,-1,p)
                    piv[j]={k:v*u%p for k,v in row.items()}
                    break
                for k,v in piv[j].items():
                    w=(row.get(k,0)-a*v)%p
                    if w: row[k]=w
                    elif k in row: del row[k]
    return len(m),len(piv),[e for i,e in enumerate(m) if i not in piv]
assert bank(True)==(126,126,[])
n,r,free=bank(False)
assert (n,r)==(252,243)
assert max(map(sum,free))==2
```

This instance uses a mixed cubic rather than simultaneous diagonalization. Thus the countermodel mechanism persists beyond the diagonal chart. It does not disprove the general primitive-recursive cubic decision goal. The three lenses are [same-end theta incidence](https://github.com/eliottcassidy2000/math/commit/c0ac06e341718571f1345c858af6da7a36e941fd), [marked Hensel](https://github.com/eliottcassidy2000/math/commit/9a8d21d4cff3a310451bf7569162a58587b08519), and [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The rank proof is a literal retained-column test rather than a geometric genericity assertion.
