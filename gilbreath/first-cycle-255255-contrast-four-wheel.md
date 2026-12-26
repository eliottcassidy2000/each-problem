# First cycle of the six-prime contrast-four wheel

Use wheel M=255255=3·5·7·11·13·17. In each gap class c mod 4, a state (v,d) has current prime residue v and last gap d. Require v and v−d to be units mod M. The state can add an even gap e≡d mod 4 at contrast at most 4 when v+e is a unit.

The first cap with a cycle is 94. At cap 92, the class-2 and class-0 graphs have respectively 776790 and 731655 states, all removed by Kahn deletion. Their exact longest lengths in gaps are 12456 and 3286. Thus the [endpoint certificate](https://github.com/eliottcassidy2000/each-problem/commit/bd504646c092a2859e88379e99ec421973f2d2a3) works for all consecutive prime gaps capped by 92 and with adjacent contrasts ≤4, starting above 17, at dyadic depths ≥16384. This extends the independent cap-90 check. Only class 2 acquires new states at cap 94, where 238004 of 799065 states survive Kahn deletion.

A residual predecessor walk gives a cycle of length 11241, total displacement 510510=2M. Its gaps are 2 mod 4, but 5646 are 2 mod 8 and 5595 are 6 mod 8. Since the cycle length is odd, shifting by any power of two generates the cycle as a permutation. A nonconstant color word cannot be invariant under this shift. Therefore the cycle supplies a finite-wheel admissible block with different endpoint colors, and hence apex 4, at *every* dyadic depth. There is no claim that any such block consists of consecutive primes. This is a sharp obstruction to using this same wheel alone; it does not show that a larger wheel cannot suffice.

## Exact replay

    from math import gcd
    from collections import deque
    from array import array
    M = 255255
    U = bytes(int(gcd(v,M)==1) for v in range(M))
    def certify(cap, first):
        G = list(range(first,cap+1,4))
        L = len(G)
        R = [range(max(0,j-1),min(L,j+2)) for j in range(L)]
        I = [v*L+j for v in range(M) if U[v]
             for j,d in enumerate(G) if U[(v-d)%M]]
        indeg = bytearray(M*L)
        dep = array('I',[0])*(M*L)
        Q = deque()
        for i in I:
            v,j = divmod(i,L)
            prev = v-G[j]
            indeg[i] = sum(U[(prev-G[k])%M] for k in R[j])
            if not indeg[i]:
                Q.append(i)
                dep[i] = 1
        count,best = 0,0
        while Q:
            i = Q.popleft()
            count += 1
            best = max(best,dep[i])
            v,j = divmod(i,L)
            for k in R[j]:
                x = (v+G[k])%M
                if U[x]:
                    t = x*L+k
                    dep[t] = max(dep[t],dep[i]+1)
                    indeg[t] -= 1
                    if not indeg[t]:
                        Q.append(t)
        if count == len(I):
            return len(I),count,best,None
        i = next(i for i in I if indeg[i])
        seen,P = {},[]
        while i not in seen:
            seen[i] = len(P)
            P.append(i)
            v,j = divmod(i,L)
            prev = (v-G[j])%M
            i = next(prev*L+k for k in R[j] if indeg[prev*L+k])
        C = [(j//L,G[j%L]) for j in reversed(P[seen[i]:])]
        assert all(U[v] and (C[k-1][0]+d)%M==v and abs(C[k-1][1]-d)<=4
                   for k,(v,d) in enumerate(C))
        return len(I),count,best,C

    assert certify(92,2)[:3] == (776790,776790,12456)
    assert certify(92,4)[:3] == (731655,731655,3286)
    n,k,_,C = certify(94,2)
    assert (n,k,len(C),sum(d for v,d in C),sum(d%8==2 for v,d in C)) == (
        799065,561061,11241,510510,5646)

Smaller explicit extinction cutoffs appear in the [wide-gap ledger](https://github.com/eliottcassidy2000/each-problem/commit/713d1da008d7e30aef4b3a7e63ac95680eaed3a5).
