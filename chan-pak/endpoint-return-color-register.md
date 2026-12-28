# Endpoint return and the color-register hierarchy

Status: proved exact tournament construction and finite collision; obstruction to an unmarked scalar Collatz compiler, not a proof of either conjecture.

## The construction

Let H(T) be the number of directed Hamiltonian paths, taking H(empty)=1. For k>=1 define
F_k(T)=sum over ordered k-partitions (S_1,...,S_k) of V(T) of product_i H(T[S_i]),
where empty classes are allowed. Set F_0(T)=0 for nonempty T, F_0(empty)=1.

The source-sink return U(T) introduces two vertices a,b, with a -> T -> b -> a. For nonempty T,

F_k(U(T)) = k^2 F_k(T) + k F_(k+1)(T) - k F_(k-1)(T).    (1)

Proof: color the two new vertices. If their colors differ, then a is a source in its class and b is a sink in its class. Thus deleting both preserves the path choices independently, yielding k(k-1)F_k(T). If they share a color, the old subset S of that color can contribute Hamilton paths of two kinds: those not using b->a are exactly a followed by a Hamilton path in S followed by b; those using b->a partition S freely into an increasing-by-path order before b and after a. This gives H(S)+F_2(S), except when S is empty the only path is b,a, hence subtract one for the empty class. Summing over the k choices of common color gives k(F_k+F_(k+1)-F_(k-1)). Addition proves (1), even for empty T with the stated convention and k>=1.

The k=1 case for nonempty T gives H(U(T))=F_1(T)+F_2(T). Also F_k(T⊕T')=F_k(T)F_k(T') under ordered sum, since every nonempty color class crosses from the first tournament to the second exactly once.

## Exact visibility budget

Let h_r=H(U^r(T)) for nonempty T. Repeated substitution into (1) gives

h_r = r! F_(r+1)(T) + linear combination of F_1(T),...,F_r(T).

Indeed, the only way to increase the register index from 1 to r+1 in r steps is to increase at each step, having weight 1·2·...·r. The boundary F_0 is zero, including at every intermediate stage. Hence the first r+1 iterated Hamilton counts and the first r+1 color coordinates recover one another exactly over the rationals (the actual coordinates are integers). In particular a discrepancy first at color k becomes visible exactly after k-1 endpoint returns, scaled by (k-1)!.

For an n-vertex board the function F_k is a polynomial in k of degree n: classify set partitions by their number j of nonempty color classes, then choose j distinct ordered labels using the falling factorial (k)_j. The degree-n term comes only from singleton partitions with weight one. In fixed order n, at most n evaluations suffice (F_0=0), and thus at most n initial iterated Hamilton counts recover every later one. That is a size-dependent state bound, not a bounded universal scalar closure.

## Explicit equal-two-register witness

On vertices 0,...,7, use the lexicographic ordering of unordered pairs (i,j), i<j. Each mask bit 1 means i->j, bit 0 means j->i. The two masks are 183270160 and 152105467. Their exact counts are

|mask|F1|F2|F3|H(U)|H(U^2)|
|--:|--:|--:|--:|--:|--:|
|183270160|345|5640|45225|5985|118305|
|152105467|345|5640|44505|5985|116865|

The difference at the second return is 2*720=1440. Thus even remembering the exact first two color coordinates does not determine two successive endpoint-return counts.

Independent reproducible Python integer replay:

```python
def board(mask,n=8):
    out=[0]*n
    bit=0
    for a in range(n):
        for b in range(a+1,n):
            if (mask>>bit)&1: out[a]|=1<<b
            else: out[b]|=1<<a
            bit+=1
    return out
def Hsub(out):
    n=len(out);N=1<<n
    dp=[[0]*n for _ in range(N)];h=[0]*N; h[0]=1
    for i in range(n): dp[1<<i][i]=1
    for s in range(1,N):
        for j in range(n):
            if s>>j&1 and s!=(1<<j):
                p=s^(1<<j)
                dp[s][j]=sum(dp[p][i] for i in range(n) if (out[i]>>j)&1)
        h[s]=sum(dp[s])
    return h
def coords(mask):
    h=Hsub(board(mask));N=len(h); f=[0]*N;f[0]=1
    values=[]
    for k in range(1,4):
        g=[0]*N
        for s in range(N):
            a=s
            while True:
                g[s]+=f[s^a]*h[a]
                if a==0: break
                a=(a-1)&s
        f=g; values.append(f[-1])
    return values
assert coords(183270160)==[345,5640,45225]
assert coords(152105467)==[345,5640,44505]
for mask in [183270160,152105467]:
    h,f,g=coords(mask)
    print(h+f, h+f+4*f+2*g-2*h)
```

The witness was found with a deterministic random-mask search and checked by integer subset-path dynamic programming; no claim of smallest witness order.

## Implications for a Collatz/Chan–Pak compiler

Chan–Pak asks whether every odd number other than 7 and 21 is attainable as H. It is tempting to identify a single numerical state H (or the first two color counts) with the current Collatz integer and to use a graph return for its next step. The explicit pair disproves any universally well-defined iteration of this kind based only on those two coordinates: they give identical first output, then different second output, whereas the same Collatz integer has a unique next integer and trajectory. This rules out a proposed compiler architecture, not all possible encodings. A canonical subfamily with a separate invariant or an exact larger read is still possible.

The recurrence (1) is a concrete discrete differential operator mixing k+1,k,k-1; it differs from Gilbreath absolute differences because sign and k weights are literal. The factorial amplification is the exact cost of hiding a higher color coordinate. The register width grows with the number of returns unless a polynomial-degree bound is retained.

Archive lenses: [two-port reset](https://github.com/eliottcassidy2000/each-problem/commit/4ce38bf50e6c63959f9ba3d32d64ff145e90ed87), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). 
