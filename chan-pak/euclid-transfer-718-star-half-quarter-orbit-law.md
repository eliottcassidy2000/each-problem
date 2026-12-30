# Joint half and quarter folds after star quotient

Transfer 718, final index 4429, Klein S335. Source: [THM-1410](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1410-the-half-fold-permutes-the-quarter-fold-translates.md) and [Python replay](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/halfquarter_starsplit_klein_S335.py), both read. This extends the archived star split to joint reflection/translation orbits, not tournament isomorphism classes.

Let n>=5, H=K_n minus its fixed path, m=binom(n-1,2), C=cut(H) over F_2, V=F_2^m/C, d=m-n+1. Reflection rho(i)=n+1-i induces sigma on V. Antipode phi translates by e=all-one edges mod C. Put h=floor(n/2), f=floor((n-1)/2), F=(m+f)/2-h.

**Theorem.** sigma fixes 2^F points, phi none. sigma phi fixes 2^F points for even n, none for odd n. Thus half-fold orbit count (2^d+2^F)/2; joint count (2^d+(1+[n even])2^F)/4. The size-two joint orbit count is 2^F for even n, 2^{F-1} for odd n, all remaining orbits of size four. The common linear invariant bank has dimension F for even n and F-1 for odd n.

Proof. Dual V is cycle space Z. The dimensions of ker(I+sigma) on V and Z agree by dual rank. In reflection-invariant edge space there is one bit per orbit, (m+f)/2 bits. Its boundary has one parity per reflected vertex pair; for odd n the central fixed vertex automatically has even degree, its neighbors being paired. Every fixed mirror edge maps to the unit column of its pair. At odd n all h mirror edges are present, giving rank h. At even n the central adjacent pair lacks a fixed edge, but the quotient graph on pairs is connected because H is connected. Every nonfixed interpair edge orbit maps to sum of the two pair unit columns, which together with at least one fixed-edge column span all h coordinates. Therefore dim Z^sigma=F. This proves the sigma fixed count.

The mixed affine fixed equation is (I+sigma)v=e in V. For even n let S be the first h vertices. The cut delta_H(S) is reflection invariant and contains every fixed mirror edge. The invariant vector e+delta_H(S) in F_2^m has zero on fixed edges. Choose one edge of each doubled orbit where that vector is 1, giving an edge vector t satisfying (I+sigma)t=e+delta_H(S); hence a solution in V. For odd n the triangle on 1,h+1,n is reflection invariant and consists of H edges (h>=2). It annihilates cuts and the image of I+sigma but pairs to 1 with e. Hence no solution. Any nonempty fixed locus is a translate of ker(I+sigma), size 2^F.

Phi is free because H contains triangle 1,3,5. It commutes with sigma and Burnside gives counts above. No point is fixed by both sigma and sigma phi (their product phi is free). Their fixed points lie in size-two orbits, explaining the entire stabilizer count. Common linear forms are reflection-fixed cycles of even edge cardinality. At even n the preceding cut construction makes the parity functional identically zero on fixed cycles; at odd n the symmetric triangle makes it nonzero. This gives the respective ranks. Equivalently on V/<e>, sigma has fixed dimension F for even n, F-1 for odd n. This separates orbit identification from just permuting named coordinates: the half fold does lose information if reflection orbits are identified, despite not being a translation.

Independent GF(2) elimination checked n=5..40. Rows n,d,F, mixed-fixed nonempty, half, joint:
5,2,2,no,4,2
6,5,3,yes,20,12
7,9,6,no,288,144
8,14,8,yes,8320,4224
9,20,12,no,526336,263168
10,27,15,yes,67125248,33570816

```python
def rank(cols):
    B={}
    for v in cols:
        while v:
            p=v.bit_length()-1
            if p in B: v^=B[p]
            else: B[p]=v; break
    return len(B)
for n in range(5,41):
    E=[(u,v) for u in range(n) for v in range(u+2,n)]
    m=len(E); idx={e:i for i,e in enumerate(E)}
    stars=[0]*n; cols=[]
    for i,(u,v) in enumerate(E):
        stars[u]^=1<<i; stars[v]^=1<<i
        cols.append((1<<i)^(1<<idx[n-1-v,n-1-u]))
    R=rank(stars+cols)
    F=(m+(n-1)//2)//2-n//2
    assert m-R==F
    assert (rank(stars+cols+[(1<<m)-1])==R)==(n%2==0)
```

The [all-order combined path/star connectedness](https://github.com/eliottcassidy2000/each-problem/commit/cca20f69942a7774f720488043190c13acea2072) proves that a marked path is essential. The peer [intrinsic cyclic mesh order](https://github.com/eliottcassidy2000/proven-conjectures/commit/d620bf656e9a5d1d20f90487c3dac35fed7858c8) similarly retains the relevant geometry. Next: shortest named cycles giving a basis of the common linear invariant bank. No Hamilton invariant or extremal claim.
