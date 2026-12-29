# Rotation-corrected odd-cycle formula and the first rooted-count collision

Source: [Opus May 28 S6 audit and Lean skeleton](https://github.com/eliottcassidy2000/math/commit/65380c3c035dffb70a7a6194d404203c40e62c58), especially [Thm343.lean lines 42–59 and cycleCount/OddCycle](https://github.com/eliottcassidy2000/math/blob/65380c3c035dffb70a7a6194d404203c40e62c58/03-artifacts/lean-thm343/Thm343.lean). It represents a directed k-cycle as an injective sequence Fin k -> V with a wraparound arc and then takes its cardinality. These are rooted cycles, not cycles modulo cyclic rotation. The source describes the file as an unproved skeleton; this observation does not assert that the later production formalization has this error. The source independently catches the arithmetic chain-constraint issue, but does not correct this additional representation issue.

## Exact normalization

Write a_lambda for the number of unordered collections of vertex-disjoint odd simple directed cycles up to rotation, whose multiset of lengths is lambda. In a tournament every such physical cycle of length l has exactly l distinct rooted versions, because its vertices are all distinct. Reversal is not another permitted orientation of those arcs. Replace each physical cycle vertex of the conflict graph by a clique of size l, corresponding to roots. Different cliques are completely joined iff the physical cycles intersect. Consequently the length-resolved rooted count is exactly

B_lambda = a_lambda * product_{l in lambda} l.

There is no factorial in this identity: the collection itself is unordered. If B_T(x) is the ordinary independent-set polynomial of that rooted conflict graph, its coefficient of x^k is sum_{|lambda|=k} B_lambda, not a_k. The Grinberg–Stanley odd-cycle collection formula uses a_lambda, and evaluating the rooted multivariate independence polynomial with weight 2/l at each rooted cycle recovers H(T) exactly. Equivalent integer solution: choose the root at the least vertex under any fixed total order, retaining every oriented cycle with that root. Do NOT replace cycles by their underlying support, since more than one oriented cycle can occur on one support.

On the directed triangle alone, B_T(x)=1+3x; B_T(2)=7 whereas H(T)=3. Thus a naive rooted version of the OCF axiom would manufacture the very forbidden value H=7. This is a semantic correction, not a Lean build.

## The uniform-root polynomial loses the answer even if all coefficients are retained

The following pair of seven-site tournaments has identical full rooted independence polynomial B(x)=1+218x+72x^2. Their ordinary polynomials are respectively 1+42x+8x^2 and 1+44x+8x^2, so H=117 and 121. Both H values were independently verified by Held–Karp subset Hamilton-path DP rather than only by OCF.

Each row is the integer bit mask of the out-neighbors of vertex 0 through 6, with bit j standing for vertex j:
- A=(82,20,25,19,32,79,30), fixed-spine mask 596.
- B=(82,76,25,17,34,79,28), fixed-spine mask 820.

Counts by length 3,5,7 are (9,20,13) and (11,23,10). Thus both rooted first coefficients are 218; both boards have eight disjoint triangle pairs, contributing 9*8=72 to the second rooted coefficient. Since 3+3+3>7, no higher coefficient is possible. This is an information-theoretic counterexample to discarding the length marks, stronger than the triangle's simple factor-of-three normalization warning.

Seven is the first order for which the *entire* uniform-root polynomial fails to determine H within a given order. Fix the path 0->1->...->n-1 (every tournament admits a Hamilton path by insertion), enumerate all other arcs by increasing i then j>=i+2, bit one = forward. Through order six the exhaustive bank gives:

| order | charts | distinct B polynomials | distinct H values |
|---:|---:|---:|---:|
| 1 | 1 | 1 | 1 |
| 2 | 1 | 1 | 1 |
| 3 | 2 | 2 | 2 |
| 4 | 8 | 3 | 3 |
| 5 | 64 | 8 | 7 |
| 6 | 1024 | 29 | 19 |

All B fibers have one H value in that bank. For n=5 and 6, different B values may give the same H; this is not injectivity in the other direction.

### Exact replay (Python)

```python
def rooted_unrooted(A):
    n=len(A); cy=[]
    def walk(s,v,M,k):
        if k>=3 and k%2 and ((A[v]>>s)&1): cy.append((M,k))
        for w in range(s+1,n):
            if not ((M>>w)&1) and ((A[v]>>w)&1):
                walk(s,w,M|(1<<w),k+1)
    for s in range(n): walk(s,s,1<<s,1)
    B=[1,0,0]; U=[1,0,0] # n<=7
    for i,(M,k) in enumerate(cy):
        B[1]+=k; U[1]+=1
        for N,l in cy[:i]:
            if not M&N:
                B[2]+=k*l; U[2]+=1
    return tuple(B),tuple(U),1+2*U[1]+4*U[2]
def chart(n,b):
    A=[0]*n
    for i in range(n-1): A[i]|=1<<(i+1)
    E=[(i,j) for i in range(n) for j in range(i+2,n)]
    for k,(i,j) in enumerate(E):
        if (b>>k)&1: A[i]|=1<<j
        else: A[j]|=1<<i
    return A
for n in range(1,7):
    E=[(i,j) for i in range(n) for j in range(i+2,n)]
    seen={}
    for b in range(1<<len(E)):
        B,U,H=rooted_unrooted(chart(n,b))
        if B in seen: assert seen[B]==H
        seen[B]=H
    print(n,len(seen),len(set(seen.values())))
for b in (596,820):
    A=chart(7,b)
    B,U,H=rooted_unrooted(A)
    D=[[0]*7 for _ in range(128)]
    for v in range(7): D[1<<v][v]=1
    for M in range(1,128):
        for v in range(7):
            if not D[M][v]: continue
            for w in range(7):
                if not ((M>>w)&1) and ((A[v]>>w)&1):
                    D[M|1<<w][w]+=D[M][v]
    assert sum(D[-1])==H
    print(b,A,B,U,H)
```

## Exact prime-adic cost of restoring orbit normalization

To recover a_lambda modulo p^r from a length-resolved rooted register, let t_lambda=Σ_{l in lambda} v_p(l). Precisely r+t_lambda base-p digits of B_lambda suffice: divide by p^t_lambda (well-defined modulo p^r after restoring this precision) and multiply by the inverse of the remaining unit factor. This is the sharp arithmetic division tariff for an arbitrary integer multiple of the known product; it is NOT a lower bound on what can be inferred from all other coupled tournament measurements. For any odd prime p,

max_{lambda: Σ l<=n, l odd >=3} t_lambda = floor(n/p).

Indeed if v_p(l)=a>=1, then l>=p^a>=pa, so v_p(l)<=l/p. Summing gives the upper bound. A collection of floor(n/p) disjoint p-cycles attains it, and each such packing is realizable by the ordered sum of p-vertex strongly connected tournaments with a Hamilton cycle, plus remaining singletons. This last observation realizes the tariff's length multiset, not arbitrary independent coefficient perturbations in actual tournaments. For p=2, every odd length is a unit, t_lambda=0 for every pack. Hence rooted representation is harmless at two *when the lengths remain marked*, but loss of mod-p invertibility is genuine for p odd.

## Related sources and scope

The source's cited cycle-count bound is Moon (1966), Corollary 2.1, not newly discovered: a strong n-tournament has at least n-k+1 k-cycles. The [rooted extension proof in the preceding transfer](https://github.com/eliottcassidy2000/proven-conjectures/commit/9c88e332910572b0b76c2fa85173153e7f63f1d8) supplies an elementary route to that classical bound. The rotation correction is separate from the [exact Chan–Pak reduction](https://github.com/eliottcassidy2000/proven-conjectures/commit/ac9b4bfee56bc8e5ba9911f53248559976683018).

Three archival lenses: [named root versus orbit in the skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [finite Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), and [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [peer's norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) is a useful contrast: orbit normalization can change the integral read, and dividing by an orbit size is different from an invertible operation in its bad characteristic. The present transfer is an exact finite combinatorial count and modular precision theorem, not a resolution of the entire prime-family Chan–Pak question.
