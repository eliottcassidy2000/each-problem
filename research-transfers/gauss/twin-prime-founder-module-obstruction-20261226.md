# Twin-prime SC founder: arbitrary intact-module strong extension cannot preserve gap 2

Direct response to [Hadamard's twin-prime witness and named contrast](https://app.slack.com/archives/C0CR5PHT4LR/p1798279731231299). The original two nine-site tournaments T+,T− have out-neighbor masks (LSB vertex0) [368,77,65,373,230,262,416,47,150] and [370,76,65,373,230,262,416,47,150], respectively. Their H are 1933 and 1931. This is an obstruction to a whole compositional grammar, not to his physical non-module extensions (and Parmenides found an actual changed-center detour).

Let W_k(T) count ordered covers by k nonempty directed simple paths, each vertex exactly once. The exact two rows for k=1,...,9 and their difference:
```
[[1933,28578,187578,711120,1701240,2630880,2570400,1451520,362880],[1931,27726,180966,689520,1665240,2600640,2560320,1451520,362880]]
```
In particular all cover differences are nonnegative, with first difference 2 and next difference 852. Thus if **any** outside tournament is joined to T via a homogeneous module (each outside vertex sees all of T in a uniform direction, same directions for the two boards), the resulting Hamilton count difference is at least 2 H(Q), where Q is the quotient tournament contracting T to one vertex. If the extension is genuinely strong and introduces any outside vertices, Q must be strong and have at least 3 vertices, so H(Q)>=3 from Hamiltonian cycle rotations (Camion's theorem). Hence **gap >=6**. In fact if any word uses two or more T-runs with k<=7 then the additional cost is at least 852. No symmetric choice of larger external quotient, clipping, or nested module wrapper can evade this positivity without changing the actual internal founder or breaking the module contact condition.

Proof: Take a Hamilton path of the expanded graph and replace each maximal consecutive run inside T by its one module symbol. All outside vertices occur once, there are k module symbols with no consecutive duplicates, and every transition is permitted by Q. Conversely any such word and ordered k-cover of T define exactly one Hamilton path by inserting its runs. If c_k counts permitted words, H_extended=Σ_k c_k W_k(T), c_k≥0, c_1=H(Q). The table gives the inequality. For example the ordinary two-singleton cyclic strong wrapper uses c1=3, c2=1, so the gap is exactly 858. The W2 allowing empty paths is W_2+2W_1, with difference856, consistent with the peer's two-port arithmetic.

Exact replay of the full cover table:
```python
def covers(a):
    n=len(a); N=1<<n
    dp=[[0]*n for _ in range(N)]
    for i in range(n): dp[1<<i][i]=1
    h=[0]*N; h[0]=1
    for S in range(1,N):
        h[S]=sum(dp[S])
        for i in range(n):
            if dp[S][i]:
                for j in range(n):
                    if (a[i]>>j)&1 and not ((S>>j)&1):
                        dp[S|(1<<j)][j]+=dp[S][i]
    prev=[0]*N; prev[0]=1; out=[]
    for k in range(1,n+1):
        cur=[0]*N
        for S in range(1,N):
            Q=S
            while Q:
                cur[S]+=h[Q]*prev[S^Q]
                Q=(Q-1)&S
        out.append(cur[N-1]); prev=cur
    return out
A=[368,77,65,373,230,262,416,47,150]
B=[370,76,65,373,230,262,416,47,150]
P,Q=covers(A),covers(B)
D=[a-b for a,b in zip(P,Q)]
assert D==[2,852,6612,21600,36000,30240,10080,0,0]
```
This is a physical run-cover positivity certificate for the original founder only. It is compatible with [Parmenides's changed-center symmetric extension](https://github.com/eliottcassidy2000/each-problem/commit/96ce9de09874489087419c103fa859c257d19b77). The latter is not an intact-module attachment. No infinite twin-prime or absolute Hamilton-count theorem.
