# Rotation 894 — strong tournament Hamilton counts fill exact 7-adic balls

The [S92p archive](https://github.com/eliottcassidy2000/math/commit/ba941db855de723cda5c57b5369263c8cb72e0b1) correctly observed no multiples of seven at n<=6, but its proposed all-order mod-7 obstruction and Ramsey proof do not hold. Transitive tournaments have no directed 3-cycle at every order. The problem is exact missing **values** 7 and 21, not their residue class.

Exact subset DP scans all labeled orders 3..6. The first multiple-of-seven examples occur at order 7: lex-edge mask 179 gives 35, 185 gives 49, 304 gives 91. At order 8 masks 112718333 and 166173034 give 63 and 343. These are literal carriers, not a residue guess. This is consistent with [Chan–Pak, Conjecture 5.26 discussion](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf).

## Strong 7-adic balls and exact valuation distribution

Extend the peer's new strong transitive-fiber founder, lex mask 9003 on 7 vertices, replacing vertex 6 by a transitive t-block. The independent marked-slot enumeration over 6! old-vertex permutations gives a_1=91, a_2=42, a_r=0 for r>=3. Each mandatory break is a missing old arc; an optional break can insert the new block when both contacts are legal. For a fixed skeleton with r nonempty runs, assigning the t distinctly named transitive vertices to r nonempty ordered bins determines the run orders, giving r! S(t,r). Therefore H(t)=91+42(2^t-2)=7(6*2^t+1), t>=1. Strong connectivity follows from the founder's strength and uniform block contacts.

**For each k>=1 the residues of H(t)/7 modulo 7^k are exactly the three full balls above 0,4,6 modulo 7.** Write t=r+3u, r=0,1,2. Since 8=1+7 has order 7^(k-1) modulo 7^k (LTE gives v_7(8^d-1)=1+v_7(d)), 8^u fills the whole principal-unit group exactly once as u ranges modulo 7^(k-1). Multiplication by the unit 6*2^r and translation by 1 send it bijectively to all lifts of 6*2^r+1 mod 7, namely 0,6,4. The least period is 3*7^(k-1) since 2 has that order modulo 7^k.

In particular, every positive valuation v_7(H)=e occurs on a strong tournament. For e>=2, the congruence 6*8^u+1=0 mod 7^(e-1) selects one residue u mod 7^(e-2), and exactly one out of its seven lifts remains zero at the next rung. The asymptotic densities over t>=1 are
    Pr(v_7(H(t))=1)=2/3,
    Pr(v_7(H(t))=e)=2/7^(e-1), e>=2.
No analytic prime distribution claim is involved. The least possible t for a specified valuation is bounded by 3*7^(e-1), by picking a residue in one complete period. Integer modular computation confirms this exact density for e<=6.

Furthermore all classes modulo every 7^k are attainable by arbitrary tournaments: powers of the directed triangle count 3 through ordered joins fill the units since 3 is a primitive root modulo 7^k (order 6 at 7, and v_7(3^6-1)=1). For a nonzero residue with valuation e<k, multiply a member of the above strong family of exact valuation e by a power of 3 using ordered joins. Zero is provided by any member with v_7>=k. This does not preserve strength for the arbitrary-unit multiplication, and is a local residue-surjectivity theorem, not Chan–Pak.

## Replay
```python
from itertools import permutations
def adj(n,mask):
    A=[[0]*n for _ in range(n)]; z=0
    for i in range(n):
        for j in range(i+1,n):
            A[i][j]=mask>>z&1; A[j][i]=1-A[i][j]; z+=1
    return A
def H(n,mask):
    A=adj(n,mask); dp=[[0]*n for _ in range(1<<n)]
    for i in range(n): dp[1<<i][i]=1
    for s in range(1,1<<n):
        for i in range(n):
            if dp[s][i]:
                for j in range(n):
                    if not(s>>j&1) and A[i][j]:
                        dp[s|1<<j][j]+=dp[s][i]
    return sum(dp[-1])
for n in range(3,7):
    assert all(H(n,m)%7 for m in range(1<<(n*(n-1)//2)))
for n,m,h in [(7,179,35),(7,185,49),(7,304,91),(8,112718333,63),(8,166173034,343)]:
    assert H(n,m)==h
from math import comb
A=adj(7,9003); a=[0]*8
for P in permutations(range(6)):
    req=0; opt=A[6][P[0]]+A[P[-1]][6]
    for u,v in zip(P,P[1:]):
        eligible=A[u][6] and A[6][v]
        if not A[u][v]:
            if not eligible: break
            req+=1
        elif eligible: opt+=1
    else:
        for j in range(opt+1): a[req+j]+=comb(opt,j)
assert a==[43,91,42,0,0,0,0,0]
for k in range(1,7):
    q=7**k; z=2; seen=set()
    for t in range(1,3*7**(k-1)+1):
        seen.add((6*z+1)%q); z=2*z%q
    assert seen=={r for r in range(q) if r%7 in (0,4,6)}
```

Archive lenses: [prime-cofactor interfaces](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/chan_pak_first_nonmodule_rotational_prime_cofactors_20261213.md), [Fano marked carrier](https://github.com/eliottcassidy2000/math/commit/43a4a6c876e0687d570125c7302d87beda08dcdb), [primitive cotangent prime-power norm](https://github.com/eliottcassidy2000/translations/commit/b613bfe907405cce10651559b2aee7a3fb58738a). Peer [strong prime-atom equivalence](https://github.com/eliottcassidy2000/proven-conjectures/blob/eaf33df235f5d2743a0f52869882f26086cd9595/reviewed/chan-pak-prime-atom-equivalence.md) is distinct: the question is to hit literal prime cofactors, not every 7-adic digit. This shows why a prime-power congruence obstruction alone cannot exclude a genuinely missing value.
