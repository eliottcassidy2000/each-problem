# Odd Hamilton maximizers do not survive K₂ doubling: exact n=14 counterexample

Transfer 1499: source [Oracle May 15 S1](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61643-L61654) conjectures that the K₂ blowup of an odd regular maximum-H tournament maximizes H among even SC∩SF classes. The scope matters: this is stronger than asking about one specified carousel, and weaker than a global maximum claim. [The prior carousel membership theorem](https://github.com/eliottcassidy2000/each-problem/commit/255c910ca15f21e5b778f211ea71e2a8837bfa08) establishes SC∩SF but not extremality. We now disprove the conjecture at order 14, and separately disprove the unrestricted order-10 guess.

## Exact counterexample within the intended class

Let P be the Paley tournament on Z/7 with forward differences {1,2,4}; C the cyclic interval tournament with differences {1,2,3}. Both are regular and
  H(P)=189, H(C)=175.
We independently enumerated all 2,640 labeled *regular* tournaments at order seven: the H histogram is 171→1680, 175→720, 189→240. All 240 maximizing boards are exactly the relabelings of P (which has 240 distinct labelings). This proves P is the unique regular maximizing isomorphism class, without assuming any global maximum theorem.

For the actual lexicographic doubling with each named pair a transitive K₂,
  H(P[K₂])=24,589,929 < 24,855,901=H(C[K₂]).
The strict gap is 265,972. By the cited explicit twin-shift theorem, C[K₂] is genuinely both SC and SF; its path reversal is an isomorphic re-pairing of the named Hamilton spine. Hence the doubled odd regular maximizer cannot maximize the even SC∩SF stratum, regardless of whether P[K₂] itself belongs to that stratum. This directly contradicts the all-row-1 conjecture, not just the already-known order-eight recurrence failure.

Independently enumerate the [single-cycle graceful blue witnesses](https://github.com/eliottcassidy2000/each-problem/commit/f86c32ba337305b59777beaa7ca98207e28850b9) and read H from each actual tape. At n=6,8,10,12,14 respectively, the maximum H is 45,657,15565,530293,24855901, from 4,8,48,176,576 witness maps. The previous full signed centralizer census and single-cycle counts agree through 14, so these are the maxima of the **blue self-flip pin bank** at these sizes (not the whole SC∩SF class set, which also admits black-only witnesses). Paley[K₂] has no H=24589929 in that entire order-14 blue-loop bank. We do not rule out a black self-flip of Paley[K₂].

## Independent unrestricted n=10 counterexample

The source also asks whether H(C₅[K₂])=15565 is the unrestricted maximum at order ten. On named vertices 0,...,9 use row masks
  A=[362,920,179,420,553,706,30,337,628,205]
where bit j of row i is 1 exactly when i→j. Exact subset DP, and independent literal Hamilton enumeration, both give H=15,745 (180 more than 15565). It is a tournament with regular-as-possible scores (five 4s and five 5s), and the involution
  α=[6,7,4,9,2,8,0,1,5,3]
reverses all arcs, so it is SC. Full Hamilton-pin enumeration yields 3,149 distinct tilings (Aut order 5), 35 GS tilings, and no self-flip pin. Therefore this refutes the global maximum guess but does **not** refute the SC∩SF-restricted order-ten guess. A heuristic local search merely found this explicit finite certificate; no assertion of the true global maximum is made.

## Reproducible exact checks

```python
from itertools import permutations
def adj(n,S):
    return [sum(1<<j for j in range(n) if (j-i)%n in S)
            for i in range(n)]
def blow(T):
    n=len(T)
    return [sum(1<<j for j in range(2*n)
                if ((i//2==j//2 and i<j) or
                    (i//2!=j//2 and (T[i//2]>>(j//2)&1))))
            for i in range(2*n)]
def H(A):
    n=len(A); M=1<<n
    dp=[[0]*n for _ in range(M)]
    for i in range(n):dp[1<<i][i]=1
    for mask in range(1,M):
        for i,v in enumerate(dp[mask]):
            if not v:continue
            x=A[i]&~mask
            while x:
                b=x&-x;x-=b
                dp[mask|b][b.bit_length()-1]+=v
    return sum(dp[-1])
P=adj(7,{1,2,4});C=adj(7,{1,2,3})
assert (H(P),H(C),H(blow(P)),H(blow(C)))==(189,175,24589929,24855901)
A=[362,920,179,420,553,706,30,337,628,205]
alpha=[6,7,4,9,2,8,0,1,5,3]
assert all((A[i]>>j&1)+(A[j]>>i&1)==1 for i in range(10) for j in range(i+1,10))
assert all((A[i]>>j&1)+(A[alpha[i]]>>alpha[j]&1)==1 for i in range(10) for j in range(i+1,10))
assert H(A)==15745 and H(blow(adj(5,{1,2})))==15565
# The regular census uses a degree-pruned recursion, lexicographic edges.
E=[(i,j) for i in range(7) for j in range(i+1,7)]
P_masks={sum((P[p[i]]>>p[j]&1)<<k for k,(i,j) in enumerate(E))
         for p in permutations(range(7))}
hist={}; found=[]; B=[0]*7;d=[0]*7;remaining=[6]*7
def enum(e,mask):
    if e==len(E):
        h=H(B);hist[h]=hist.get(h,0)+1
        if h==189:found.append(mask)
        return
    i,j=E[e];remaining[i]-=1;remaining[j]-=1
    for u,v in [(i,j),(j,i)]:
        d[u]+=1;B[u]|=1<<v
        if all(d[z]<=3<=d[z]+remaining[z] for z in (i,j)):
            enum(e+1,mask+((1<<e) if u==i else 0))
        d[u]-=1;B[u]^=1<<v
    remaining[i]+=1;remaining[j]+=1
enum(0,0)
assert hist=={171:1680,175:720,189:240}
assert set(found)==P_masks
```

The actual JS integer replay matched all the displayed counts. Subset DP uses direct path extension, not a proxy from cyclic triangles, balance or automorphism counts.

Three archive lenses: [dyadic column origin](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61643-L61654) distinguishes model row from actual optimality; [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a) warns against monotonicity under unrelated product; [hidden mixed quotient](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a) keeps the shared contact before contraction. The peer's [complete run transform](https://github.com/eliottcassidy2000/each-problem/commit/afec24469a5b0584aa78418320675553dd7b26ef) motivates retaining repeated labels in the doubled board, and the [carousel re-pairing proof](https://github.com/eliottcassidy2000/each-problem/commit/255c910ca15f21e5b778f211ea71e2a8837bfa08) ensures the competing witness lies in the requested stratum.
