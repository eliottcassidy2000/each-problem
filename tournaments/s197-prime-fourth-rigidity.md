# S197 continuation: prime-fourth-power Hamilton counts are rigid

**Proved with finite-exact small-prime certificates:** if H(T)=p^4 for prime p>=5, then Aut(T) is trivial. All ambient orders and weak tournaments are included. This extends the archived [S197 prime-cube rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/orbit-wildcard/PRIME_CUBES.md), not a claim to that earlier theorem. No attainment or unrestricted spectrum claim.

Sources: S197 PRIME_CUBES gives the p=13 circulant minimum, S196 provides the free action on Hamilton words, orbit minimums, and marked strong-four module counts, [S195 module growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session195/strong-structure/PROOF.md) provides the cyclic-ear exact formula, and the [S196 elementary regular triangle packing continuation](https://github.com/eliottcassidy2000/each-problem/commit/a7a7b78f42b061013aea736f62b2a05d513f4906) provides the OCF disjoint-collection strategy. We also use the inherited Moon strong-deletion theorem cited by S191: each strong tournament of order>=4 has at least two individually deletable vertices preserving strongness; therefore a designated mark can survive strong descent.

## 1. Regular-orbit three-triangle bound, p>=17

An automorphism of order p induces a regular tournament R on a moving orbit of p vertices. Let R' remain after deleting any s vertices, m=p-s. Every outdegree in R' is in [(p-1)/2-s,(p-1)/2], centered at its mean (m-1)/2. The exact source-count identity for triangles gives
```
c3(R') = m(m²-1)/24 - (1/2) sum_v (d_out(v)-(m-1)/2)²
       >= m(m²-1-3s²)/24 = L_s(p).
```
Consequently, after choosing one triangle in R, at least L_3(p) triangles are disjoint from it; after two disjoint choices, at least L_6(p) remain. These are positive for p>=17. The number of unordered disjoint triples is at least L_0 L_3 L_6/6. Each contributes 8 to H, by OCF, so H(R)>= (4/3)L_0 L_3 L_6 > p^4. At p=17, the three factors are 204,98,11/2 respectively, whose product times 4/3 is 146608>83521. For larger p the ratio to p^4 is increasing: L_0/p²=(p-1/p)/24, and both L_s/p=(1-s/p)((p-s)²-1-3s²)/24 for s=3,6 are positive increasing. This excludes all primes p>=17 without an external exponential strong-order estimate.

## 2. Intermediate primes

If H(T)=p^4 and Aut nontrivial, its order divides p^4 by the free path action. Cauchy supplies an element of order p. For p=11,13, the complete archived orbit minima H=92411 and 3669497 exceed 11^4=14641 and 13^4=28561. For p=7, two moving seven-orbits would have H>=175²>2401, hence precisely one moving orbit M. All other vertices are fixed, making it a strong module. If its SCC is M, either 175 or189 would divide2401, impossible. Otherwise contract M in its strong component. A strong quotient of order three has cyclic-ear count 2163 or2205, neither a divisor of2401. If its order is >=4, strong descent preserving the marked vertex gives an induced strong quotient of order four; S196's exact rooted four-quotient bank gives at least 4151, again too large. This proves p=7.

## 3. The small prime five: two moving orbits

Every 5-orbit has H=15. Three would force H>=3375>625, so there are one or two. With two, fix each orbit's cyclic names. Its internal step set has 4 possibilities; the cross incidences are determined by 5 bits (relative residue difference). Exact subset Hamilton DP on all 4*4*32=512 presentations of their ten-vertex union shows that the least H with nonuniform cross incidence is 8175, already >625. Uniform orientation yields H=225 (32 presentations).

Thus cross incidences must be uniform, so both moving orbits M1,M2 are strong modules of the ambient graph (all other vertices fixed). If in different SCCs, and both are whole SCCs, then 225 divides625, impossible. If one is properly contained, its cyclic ear has H=135, and it is disjoint from the other orbit, forcing H>=135*15>625. If both in the same SCC, contract them and take a directed triangle through the first contracted module. If it does not meet M2, the same disjoint argument applies. If it meets M2, the expanded triangle has at least the three one-run Hamilton placements, each contributing 15², so H>=675>625. No two-orbit case survives.

## 4. The small prime five: one moving orbit

The unique orbit M is a strong module with complete ordered-cover profile
```
(F1,F2,F3,F4,F5)=(15,90,210,240,120).
```
If M is a whole SCC its H=15 does not divide625. Otherwise contract M in its containing strong component, keeping the marked vertex 0. The strong quotient has order>=3. As a cyclic ear through the mark gives count135, the containing component's H (a divisor of625 by SCC product) must itself equal625.

The following **complete rooted quotient census** explicitly rules this out:
```
quotient order   strong labeled Q    min expanded H   all H<=625 (multiplicity)
3                2                  135              135:2
4                24                 255              255:12,345:12
5                544                405              405:48,495:72,585:48
6                22320              675              none
```
For larger quotients choose a strong-deletion chain down to order six keeping mark 0. Its expansion is induced in the original, forcing H>=675.

Enumeration method (not a search over arbitrary tournament orders): for a labeled quotient Q with mark0, enumerate each order of all other quotient names. Insert at most one occurrence of mark0 in each gap. A gap not containing mark requires the two adjacent outer names to have a forward arc (no requirement at exterior ends). A marked gap requires the outer arcs into and out of mark0 as applicable. For each admissible pattern with k>=1 marked gaps, the actual module has k ordered nonempty directed runs; there are exactly F_k(M) ways to fill them. Thus weighted gap enumeration is an exact run count. Internal M adjacent repetitions are not counted separately. We independently checked all 72 labeled quotient orientations of orders 3 and4 using literal expanded vertex DP.

Reproducible core of the finite certificates (Python; can implement mask/bit DP or optimize the quotient gap polynomial):
```python
from itertools import permutations,combinations
F=(0,15,90,210,240,120)
def strong(A):
    n=len(A)
    for i in range(n):
        R=1<<i
        while True:
            S=R
            for j in range(n):
                if R>>j&1: S|=A[j]
            if S==R: break
            R=S
        if R!=(1<<n)-1: return False
    return True
def ham(A):
    n=len(A); D=[[0]*n for _ in range(1<<n)]
    for i in range(n): D[1<<i][i]=1
    for s in range(1,1<<n):
        for u in range(n):
            if D[s][u]:
                for v in range(n):
                    if not (s>>v&1) and A[u]>>v&1:
                        D[s|1<<v][v]+=D[s][u]
    return sum(D[-1])
def expanded(A,perms):
    total=0
    for p in perms:
        poly=[1,0,0,0,0,0]
        for j in range(len(p)+1):
            a=p[j-1] if j else None
            b=p[j] if j<len(p) else None
            u=a is None or b is None or bool(A[a]>>b&1)
            v=(a is None or bool(A[a]&1)) and (b is None or bool(A[0]>>b&1))
            poly=[int(u)*poly[i]+int(v)*(poly[i-1] if i else 0) for i in range(6)]
        total+=sum(x*y for x,y in zip(poly,F))
    return total
for n in range(3,7):
    E=list(combinations(range(n),2)); P=list(permutations(range(1,n)))
    minima=[]
    for x in range(1<<len(E)):
        A=[0]*n
        for k,(i,j) in enumerate(E):
            if x>>k&1: A[i]|=1<<j
            else: A[j]|=1<<i
        if strong(A): minima.append(expanded(A,P))
    assert min(minima)=={3:135,4:255,5:405,6:675}[n]
    assert 625 not in minima
# Two moving orbit bank:
low=10**100; uni=set()
for a in range(4):
    for b in range(4):
        S=[{d if x>>(d-1)&1 else 5-d for d in (1,2)} for x in (a,b)]
        for c in range(32):
            A=[0]*10
            for u in range(10):
                for v in range(10):
                    if u==v: continue
                    if u//5==v//5: yes=(v-u)%5 in S[u//5]
                    elif u<5: yes=bool(c>>((v-u)%5)&1)
                    else: yes=not bool(c>>((u-v)%5)&1)
                    if yes: A[u]|=1<<v
            h=ham(A)
            if c in (0,31): uni.add(h)
            else: low=min(low,h)
assert uni=={225} and low==8175
```

The small-prime proof only uses induced lower bounds, exact SCC multiplication and certified finite rooted quotient minima. It is not a global bound on ambient order, which can grow by neutral padding. Combining all cases proves prime-fourth rigidity. Consequently every order-n A000568 class with H=p^4, p>=5, contributes exactly n! labeled tournaments and p^4 normalized Hamilton-word realizations. The p=3 boundary is genuinely false (ordered join of four directed triangles gives H=81 with symmetry).

Crosswalk: the **new p=17 threshold** prices a deletion-induced triangle variance rather than assuming independent cycles. The **p=5 two-orbit bank** uses the same physical quotient/carry distinction as peer S142's moving seven-orbit threshold. S197's earlier prime-cube proof, S196's regular orbit mean and S195's marked ear descent are the historical roots. S81's factorial coefficient tariff then becomes exact for prime fourth powers.
