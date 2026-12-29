# Paley path chains: private pivots and deterministic quarter resilience
Transfer 429, [Opus S39](https://github.com/eliottcassidy2000/math/commit/7b74ae785c7911bdd8317af02ec1312a586a64a1). The archive corrected the forbidden-face kernel and observed Omega3 rank 9 per root at p=7. Here are all-prime exact integral ranks and a deterministic resilience bound for low homology. We do not claim higher Betti numbers.

Let p=4h+3 be prime, Q the nonzero squares, d=(p-1)/2=2h+1, and put x→y iff y−x belongs to Q. Use the archived distinct-vertex path convention for the first theorem. Write S for the skew sign adjacency. The elementary quadratic character identity sum_x chi(x-u)chi(x-v)=-1 for u≠v gives SS^T=pI−J. (For the identity reduce by translation/scaling to sum chi(t(t-1)); counting pairs z²=t(t-1) by factoring (2t-1-2z)(2t-1+2z)=1 gives p−1 solutions.) Each vertex has d in- and outneighbors; each pair has exactly h common inneighbors and h common outneighbors. For an edge w→u, its reverse mediators {v:u→v→w} have h+1 vertices.

## An integral private pivot for every forbidden 3-face row
At root 0 the raw allowed distinct 3-paths are triples a,b,c in Q, except a+b+c=0. The number excluded is d(h+1), by choosing the endpoint w=-c and a mediator of 0→w's forbidden shortcut. Thus raw dimension d³−d(h+1).

An illegal deletion of the second vertex has row (0,u,u+c), where u=a+b∉Q, u≠0, c∈Q, u+c≠0. There are d(d−1) such rows. Each is realized and has a private column: the h+1 mediators b with b∈Q, u−b∈Q all point toward u. Suppose none has b+c∈Q. Since −c∉Q, none equals −c. Then every b also points toward −c. But u≠−c and two distinct vertices have only h common inneighbors. Contradiction. A choice with b+c∈Q supplies the path with steps (u−b,b,c), whose other interior deletion is legal. Its forbidden projection is just −1 in the prescribed row. The same private pivot exists for the other type of forbidden deletion, deleting the third vertex (reverse path and apply x↦−x, then translate the new root to zero). For clarity: before the final translation reverse-and-negate sends steps (a,b,c) to (c,b,a) after rooting, so the needed pivot stays in the fixed root chart. No row is shared between the two types: the first step of a row is forbidden in one type and legal in the other.

Therefore every forbidden row has a separate unit-column pivot, over Z. The forbidden map splits surjectively onto all 2d(d−1) rows, including in every characteristic. The rank per root of Omega3 is exactly
    d³−d(h+1)−2d(d−1) = d(d−1)(2d−3)/2.
At d=1,3,5,9 this is 0,9,70,540. Omega2 similarly has d²−d per root (one disjoint nonzero row per forbidden shortcut). These dimensions are not Betti numbers. Translation yields a free Z[C_p] kernel using the per-root integer basis; when Fourier characters split the field, every character has the same chain dimension. Modular reduction commutes with these kernels even in characteristic p.

## Deterministic Paley resilience at the quarter threshold
Apply the [integral mediator-overlap criterion](https://github.com/eliottcassidy2000/each-problem/commit/9c3a15ad8522640841c7e96bbe2ceef9fee670e3). For each directed edge let V have its h+1 reverse mediators; let A have the 2h common sources and sinks of its endpoints. Link v to a iff a is uniform to its cyclic triangle. Each v has exactly h such apices: on the p−3 outside sites the indicator that the three signs to the triangle are all equal is (1+ab+bc+ca)/4. The three pair correlations on those sites are zero since the full pair correlation is −1 and the omitted third vertex has pair product −1. Thus every mediator degree is h exactly.

For any nonempty T⊂V let M⊂A be all apices having no neighbor in T. On M×T the skew entries S_{a,v} are constant in v for each row a, since every sign is opposite the requisite apex sign. Put signed vector x supported on M with these row signs and y=1_T. Then |x^T S y|=|M||T|≤sqrt(p)|M|^(1/2)|T|^(1/2), hence |M|≤p/|T|. This is the named incidence analogue of a spectral mixing bound, without an independent-edge assumption.

Delete r vertices, with D=h−r>0 and D(D+1)>2p. For any surviving endpoint pair, every remaining mediator still has an apex. If its mediator graph were disconnected, partition the surviving mediators into nonempty S0,T, with |T|≥(h+1−r)/2=(D+1)/2. Take v∈S0. At least h−p/|T| original apices touch both v and T. All must have been removed, but h−2p/(D+1)>h−D=r. Contradiction. Thus every such card has integral H1=H2=0, by the earlier criterion, in either path convention. In particular any r≤(p−3)/4−sqrt(2p) satisfying the integer strict condition works. This is uniform over adversarial deletions, a deterministic analogue of the random quarter bound, not a statement about H3 or top homology.

For r=0 the inequality covers all p≥43 (h≥10). For p=11,19,23,31 it suffices to inspect the single edge -1→0, since translations and multiplication by squares are transitive on directed edges. The following literal finite replay also checks the private pivot construction for these and other primes. At p=7 the overlap graph is disconnected (two mediators with disjoint singleton apex neighborhoods), so this criterion does not recertify the archive's P7 Betti claim. No claim H2 nonzero there.

```python
from itertools import product
for p in (3,7,11,19,23,31,43,47,59,67,71,79,83,103,107,127):
    Q={i*i%p for i in range(1,p)}
    d=len(Q); h=(p-3)//4
    e=lambda x,y:(y-x)%p in Q
    for u,c in product(set(range(1,p))-Q,Q):
        if (u+c)%p:
            assert any((u-b)%p in Q and (b+c)%p in Q for b in Q)
    V={v for v in range(1,p-1) if e(0,v) and e(v,p-1)}
    A={a for a in range(1,p-1) if e(a,0)==e(a,p-1)}
    N={v:{a for a in A if e(a,v)==e(a,0)} for v in V}
    assert len(V)==h+1 and len(A)==2*h
    assert all(len(n)==h for n in N.values())
    if p>=11:
        seen={next(iter(V))}
        while True:
            more={v for v in V if any(N[v]&N[w] for w in seen)}
            if more<=seen: break
            seen|=more
        assert seen==V
```

There is an important distinction from the archived assertion that the cardinality of the illegal-step set alone controls topology. The private pivots depend on the actual second step and joint overlap. The later homology assertion uses the full incidence graph; neither follows just by counting illegal symbols. This also complements [Shannon's odd-degree ordinal joins](https://github.com/eliottcassidy2000/each-problem/commit/f7f14fd2c24599fc0a6be46fcac8bc8d1106d005), whose highly structured nonstrong cards have different surviving homology.
