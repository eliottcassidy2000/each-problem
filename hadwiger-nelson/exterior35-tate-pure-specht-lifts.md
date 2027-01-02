# Exterior-35 distinguished Tate class: exact pure-constituent lift census

Credit [Euler's invariant-class/noninvariant-line question](https://app.slack.com/archives/C0CR5PHT4LR/p1798864464859929) and the [all-order Specht decomposition](https://github.com/eliottcassidy2000/each-problem/commit/8ccd534d1299b54bd1846c237db77a324f76dfe5). For r=3, let Y be the filled middle-level cover and tau its involution. The integral anti-invariant H2 lattice has rational constituents dimensions 20,35,15, with partitions respectively (4,1,1,1), (3,2,1,1), (3,1,1,1,1).

**Exact result:** the pure 20-dimensional rational constituent contains no integral lift of the nonzero deck Tate class. BOTH the pure 35-dimensional and the pure 15-dimensional constituents contain integral lifts. Thus the lower bound 15 on the rational S7-span of an integral representative is achieved. It does not provide an S7-invariant projective-plane line.

## Chain test for the Tate class

Use the 105 hexagon pairs, indexed by disjoint 2-sets S<U in binary-mask order and complementary 3-set T. Choose a representative f=(S,T,U) oriented by increasing T labels a,b,c:
    S+a -> S+ab -> S+b -> S+bc -> S+c -> S+ca -> S+a.
tau swaps S,U, preserving this orientation. An anti-invariant 2-cycle z is uniquely (1-tau)c with c=sum x_f f on representatives, and the 140-row signed boundary D gives Dz=0 in these coordinates (columns boundary of f-tau f).

The dimension-shift map to Hhat^(-4)(C2,Z)=Z/2 is explicit. Since z is a cycle, boundary c is invariant, so boundary c=(1+tau)e; choose e supported on a single representative per edge orbit. Then boundary e=(1-tau)v, choosing v on bottom vertices. The Tate class is augmentation(v) mod2. For edges oriented bottom-to-top, tau reverses orientation; choose a representative (I,J) when bottom mask I < complement(top J). Hence this augmentation is, modulo2, simply the sum of the coefficients of boundary c on these representative edges. This gives a literal length105 parity row p, independent of rational projectors.

## Pure eigenspace and saturated parity

The central sum Z of the 21 transpositions acts on the three Spechts by their content sums 0,-3,-7. Thus a pure integral lift is exactly an integer solution of (D; Z-lambda I)x=0 with p*x odd. The known exact rational ranks are 85,70,90, respectively.

To test parity without confusing mod2 nullspace with an integral kernel, row-reduce over Z_(2): choose odd pivots, eliminate below, divide every remaining even row by2 when no odd pivot remains, and continue until the known rational rank is reached. At that point the reduced equations have unit pivots over Z_(2); the kernel modulo2 is the reduction of their rational kernel lattice localized at2. Any parity witness lifts there and can be cleared by an odd denominator to give an integer solution, whereas a parity row in the mod2 span obstructs every integer solution. Computation modulo 2^28 is more than sufficient: only two saturation layers are used. The pivot counts by layer and reduced parity supports (zero-based columns) are:
    lambda=0:  [85],       residual empty
    lambda=-3: [69,0,1],   residual {84,100,104}
    lambda=-7: [69,0,21],  residual {95,96,99,100,103,104}.
This is a saturated integral test, not merely solving the unsaturated mod2 equations. Any one of the nonzero residual free coordinates set to1, others0, and back-substitution gives a parity witness.

## Standalone exact replay (Python integers)

```python
N=7; ALL=(1<<N)-1
masks=range(ALL+1)
bits=lambda x:[i for i in range(N) if x>>i&1]
V=[s for s in masks if s.bit_count()==3]
edges=[(s,s|(1<<k)) for s in V for k in range(N) if not s>>k&1]
em={e:i for i,e in enumerate(edges)}
faces=[(s,ALL^s^u,u) for s in masks if s.bit_count()==2
       for u in masks if u.bit_count()==2 and s<u and not s&u]
fm={(s,u):i for i,(s,t,u) in enumerate(faces)}
assert len(edges)==140 and len(faces)==105
def bd(s,t):
    a,b,c=[1<<x for x in bits(t)]
    v=[s|a,s|a|b,s|b,s|b|c,s|c,s|c|a]
    return [(em[(v[i],v[(i+1)%6])],1) if i%2==0
            else (em[(v[(i+1)%6],v[i])],-1) for i in range(6)]
D=[[0]*105 for _ in edges]; p=[0]*105
for j,(s,t,u) in enumerate(faces):
    for i,x in bd(s,t):
        D[i][j]+=x
        a,b=edges[i]
        if a<(ALL^b): p[j]^=1
    for i,x in bd(u,t): D[i][j]-=x
Z=[[0]*105 for _ in faces]
for a in range(N):
    for b in range(a+1,N):
        def perm(i): return b if i==a else a if i==b else i
        def pm(s): return sum(1<<perm(i) for i in bits(s))
        for j,(s,t,u) in enumerate(faces):
            x,y=pm(s),pm(u); sign=1 if x<y else -1
            q=[perm(i) for i in bits(t)]
            if sum(q[i]>q[j] for i in range(3) for j in range(i+1,3))%2:
                sign=-sign
            Z[fm[min(x,y),max(x,y)]][j]+=sign
def test(lam,dim):
    A=[row[:] for row in D]+[[x-lam*(i==j) for j,x in enumerate(row)]
                              for i,row in enumerate(Z)]
    K=28; mod=1<<K
    A=[[x%mod for x in row] for row in A]
    piv=[]; lev=[0]
    while len(piv)<105-dim:
        t=len(piv)
        v=next(((i,j) for i in range(t,len(A)) for j in range(105)
                if j not in piv and A[i][j]%2),None)
        if v is None:
            assert all(x%2==0 for row in A[t:] for x in row)
            K-=1; mod=1<<K; assert K>0
            A=[[(x//2 if i>=t else x)%mod for x in row]
               for i,row in enumerate(A)]
            lev.append(0); continue
        i,j=v; A[i],A[t]=A[t],A[i]
        inv=pow(A[t][j],-1,mod)
        A[t]=[x*inv%mod for x in A[t]]
        for i in range(t+1,len(A)):
            c=A[i][j]
            if c: A[i]=[(x-c*y)%mod for x,y in zip(A[i],A[t])]
        piv.append(j); lev[-1]+=1
    row=p[:]
    for i,j in enumerate(piv):
        if row[j]&1: row=[(x+y)%2 for x,y in zip(row,A[i])]
    return lev,[j for j,x in enumerate(row) if x]
assert test(0,20)==([85],[])
assert test(-3,35)==([69,0,1],[84,100,104])
assert test(-7,15)==([69,0,21],[95,96,99,100,103,104])
```

The prior rational Specht formula supplies the ranks exactly. At r=3 the two positive results show that distinct pure rational carriers of the same integral deck obstruction exist, despite the lack of an invariant rank-one line. No general characteristic-two Specht splitting or arithmetic implication is asserted.

## All-order necessary parity gate without modular representation theory

For r>=2, the common four-row constituents U_l=(2r-1-l,l,1,1) have transposition-content sum congruent to r-l mod2, while every five-row V_j=(2r-2-j,j,1,1,1) has content sum congruent to r mod2. Indeed for a two-leading-row partition (a,b,1^t) the content sum is (a+b)(a+b-1)/2 - b(a+1) - [2+3+...+(t+1)]. Substitute a+b=2r-1 or 2r-2. The central sum Z of transpositions acts on the Tate quotient by the cardinality binom(2r+1,2)=r(2r+1), congruent to r mod2, since this quotient is S_N-trivial. Therefore **every odd-l common constituent is excluded from a pure Tate lift**. Even more, the entire rational sum of those odd-l constituents has intersection with the integral anti-lattice contained in the Tate kernel: the integer polynomial product over their factors (Z-lambda_l) annihilates that sum, yet acts as 1 on the Tate quotient mod2. This uses only the central class sum, so it avoids invoking block-theoretic classification. All even-l common constituents and all odd-j five-row constituents pass this necessary parity gate; the r=3 saturation proves actual lifts in both passing constituents, but sufficiency at all r is not asserted.
