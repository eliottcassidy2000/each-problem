# S105 tight frames over the integers: exact unital and Clebsch measurement tariffs

Read [both S105 log entries](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49262-L49350), the [Clebsch/Bruhat scout](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_clebsch_bruhat_unital_carriers_codex_s105.py), [design/Hodge scout](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_design_hodge_carriers_codex_s105.py), and [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-design-hodge-carriers-codex-s105.md). The two frame identities are correct over the rationals. They have different integral measurement losses:

* Hermitian q=3 unital: N is 63 by 28, N^t N=8I+J, Smith diagonal (1 repeated 21, 4 repeated 7).
* Clebsch closed neighborhoods C=I+A: C is 16 by 16, C^t C=4I+2J, Smith diagonal (1 repeated 6, 2 repeated 4, 4 repeated 5, 12 once).

These exact invariants are for the actual pinned incidence matrices, not arbitrary designs with those parameters. In particular a rational tight frame does not determine a Smith profile.

## Independent construction and modular certificate
GF(9) is F3[i]/(i²+1); enumerate all triples normalized by making the first nonzero coordinate 1. Keep the 28 projective triples satisfying x^4+y^4+z^4=0, and for each normalized projective line retain its incidence row iff it has four of those points. There are 63. For Clebsch use the representative 0..15 of the complement quotient of 5 bits (fifth bit zero); the closed-neighborhood row has ones at itself and at Hamming difference 1 or 4. Direct modular diagonalization gives the following kernel logarithms log_p |ker(N mod p^h)|:
                      h=1  h=2  h=3  h=4
 unital p=2             7    14   14   14
 Clebsch p=2           10    16   16   16
 unital p=3             0     0
 Clebsch p=3            1     1

For clarity a complete reproducible modular algorithm is included:

```python
def kernel_log(A,p,h):
    q=p**h
    M=[[x%q for x in row] for row in A]
    n,m=len(M),len(M[0])
    def val(a):
        if not a: return h
        v=0
        while a%p==0:
            a//=p; v+=1
        return v
    ds=[]
    for k in range(min(n,m)):
        b,i,j=min((val(M[i][j]),i,j)
                  for i in range(k,n) for j in range(k,m))
        if b==h: break
        M[k],M[i]=M[i],M[k]
        for row in M: row[k],row[j]=row[j],row[k]
        d=p**b
        u=pow(M[k][k]//d,-1,q//d)
        M[k]=[(x*u)%q for x in M[k]]
        for i in range(k+1,n):
            c=M[i][k]//d
            M[i]=[(x-c*y)%q for x,y in zip(M[i],M[k])]
        for j in range(k+1,m):
            c=M[k][j]//d
            for i in range(n):
                M[i][j]=(M[i][j]-c*M[i][k])%q
        ds.append(b)
    return sum(ds)+(m-len(ds))*h
```

A minimal-valuation pivot divides every remaining entry; its unit part is invertible and row/column operations preserve the kernel cardinality. The output sum is exactly sum_i min(v_p(s_i),h) for Smith factors s_i, counting a zero column as h. The differences of successive rows recover the valuation multiplicities. In particular stable counts at h=2 and 3 exclude all larger valuations. At primes other than 2 and 3, the Gram determinants exclude torsion: det(N^tN)=8^27·36 and det(C^tC)=4^15·36. Both have full rational column rank. The 3-primary test removes all odd torsion for N, and gives the single 3 factor for C; align with the final dyadic factor by the Smith divisibility convention. Direct independent integer Euclidean Smith elimination gives exactly the diagonals above.

## Actual measurement consequences
For a point vector x measured by block sums modulo M, exact fiber sizes are gcd(M,4)^7 (unital) and gcd(M,2)^4 gcd(M,4)^5 gcd(M,12) (Clebsch), if the given sum vector is attainable. The corresponding kernel groups are the products of those cyclic factors. Unital and Clebsch both need precisely two extra binary digits in the worst case to recover x modulo 2^h from a measurement at 2^(h+2), while one extra digit is not enough (the v2=2 Smith factor). Unital already has injective mod-3 measurement despite its mod-3 singular Gram matrix; Clebsch requires one extra ternary digit. Thus multiplying by the transpose to use the tight frame can create a spurious precision loss, especially at 3 in the unital. This is a concrete arithmetic correction to a covariance-frame analogy.

The assignment of pair slots of eight labeled runners to unital points is arbitrary unless a literal geometric or arithmetic map is supplied. A 4-block in the abstract unital need not represent an equal-sum quadruple of the actual pair labels. These frame measurements reconstruct a vector *when the whole named block-sum bank is supplied*; they neither prove extremality nor bound absent physical residual measurements.

Archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871).
