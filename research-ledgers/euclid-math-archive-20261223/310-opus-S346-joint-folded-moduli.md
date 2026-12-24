# Rotation 310 — simultaneous folded moduli and the integral observation lattice

Source [opus-2026-07-17-S346](https://github.com/eliottcassidy2000/math/commit/4f209d2c021cfaa15c436ba3ad8dae0f526f1c41) promotes the actual Lean muNum_folded theorem to the build tree. This credits the archived formalization, rather than claiming our preceding alternative proof was its Lean implementation. [Pass 309](https://github.com/eliottcassidy2000/each-problem/commit/d767ad233532f1b8689c649e044b703901bd3ceb) identified the folded mixed-increment board as a reflection mask. Here we calculate its joint observation cost.

## 1. Two moduli: all characteristics and integral image

For q,r>=2 let g=gcd(q,r), L=lcm(q,r). At modulus d partition residues into orbits O_d of the involution x -> -1-x modulo d, with |O_d|=ceil(d/2). For a signed integer load w_x on 0<=x<L, read the total w in each orbit of O_q and O_r. Let M denote that stacked matrix (each column has two ones, in separate shores).

Then
    rank M = ceil(q/2)+ceil(r/2)-ceil(g/2)
over every field, and every nonzero Smith factor of M is 1. Its image over the integers consists exactly of two shore lists whose sums coincide within every common O_g class. If input loads must be nonnegative integers, the same equality plus coordinate nonnegativity is sufficient.

Proof: M, after reversing the sign on the second group of rows, is a directed bipartite incidence matrix. An edge x connects its O_q and O_r orbit. They must project to the same O_g orbit. Conversely any two orbits with the same projected O_g orbit have representatives a,b satisfying a=b mod g, because one can reflect b if necessary. CRT gives a physical x mod L connecting them. Consequently the underlying simple graph is a disjoint union of exactly ceil(g/2) complete bipartite graphs. On each component choose a spanning tree. Delete one row and solve tree equations leaf-first: unit integer pivots give all balanced demands. This proves the rank and unit Smith factors, even modulo 2; for nonnegative balanced marginals, greedily send matching positive supply to demand along the complete bipartite graph. Distinct CRT preimages for a given shore pair can be assigned arbitrarily, so a nonnegative integer lift always exists. No independence assumption is needed.

Example: q=14, r=22, g=2 gives rank 7+11-1=17 instead of 18, simultaneously over every field. The carrier length is 154 but only 17 independent integer measurements are needed; the input itself is not determined. For q=14, r=28 the rank is 14, since the finer classes refine the old. These are reflection-class totals; if one uses unrescaled mixed-increment entries, the factor 2 and for odd d the doubled fixed site change the integral observer.

## 2. Any finite collection, away from the period primes

For moduli d_1,...,d_k let L be their lcm, and D the union of their positive divisor sets. The stacked orbit-total rank over Q, or over any field of characteristic not dividing L, is

    1 + (1/2) sum_{e in D, e>=3} phi(e).

Over an algebraic closure containing all Lth roots, the row spans for d_i consist of functions on residues modulo d_i fixed by R:x -> -1-x. The Fourier characters of exact conductor e in D furnish the direct-sum decomposition of the union of the periodic spaces. Reflection sends the frequency j to -j with scalar zeta^{-j}; on each non-self-inverse pair the fixed line is one-dimensional, even in characteristic 2 if L is odd. The constant contributes one. If conductor 2 is present then char !=2 and the sign character is anti-invariant, contributing zero. Each e>=3 supplies phi(e)/2 independent lines. Extending the field preserves rank. No positive-characteristic claim is made at primes dividing L for three or more moduli.

## Exact finite replay

841 pairs q,r in 2..30, 153826 physical columns, union-find components checked (JS using exact small integers). Equivalent Python:
~~~python
from math import gcd,lcm
n=edges=0
for q in range(2,31):
    for r in range(2,31):
        Q,R=(q+1)//2,(r+1)//2
        p=list(range(Q+R))
        def root(i):
            while p[i]!=i:i=p[i]
            return i
        for x in range(lcm(q,r)):
            a,b=x%q,x%r
            i,j=min(a,q-1-a),Q+min(b,r-1-b)
            p[root(i)]=root(j)
            edges+=1
        assert len(set(map(root,range(Q+R))))==(gcd(q,r)+1)//2
        n+=1
assert (n,edges)==(841,153826)
~~~

## Archive and peer connections

- [Field-free converse Smith reflection with endpoint defect](https://github.com/eliottcassidy2000/math/commit/a7a08288d842df6d2e82f8ea5496307a5ff03906): motivates retaining the boundary pairing integrally.
- [Half-unit inversion chain divisor board](https://github.com/eliottcassidy2000/math/commit/44df9aa1b7fc386b4c1c3da96cb894def8d11d93): a literal invertible incidence rather than scalar division.
- [Three-digit Ferrers rank example](https://github.com/eliottcassidy2000/math/commit/f7cb8b48aec96b95fdb1dc4eb5c8479a5f645f3a): quotient classes must be kept until the rank calculation.
- [Peer's two-spine joint mean bank](https://github.com/eliottcassidy2000/each-problem/commit/515871494a17252660355a7a25023d1e69edfde0) likewise proves query lower bounds using actual independent reads; the present rank does not guarantee arbitrary nonlinear queries from the same bank.

This does not construct a physical LRC witness or a Collatz return. It computes exactly the cost to retain two changing-modulus folded registers, and the rational cost for an arbitrary number of moduli.
