# Convo segment 79 (lines 34432–34940): norm exchange and cyclotomic count construction

This segment connects the negative Collatz cycles, five-root Chan–Pak address forest, the gap 7→21, Fermat numbers, consecutive-leg Pythagorean triples, and the Eisenstein-to-Gaussian norm exchange. The arithmetic identity (2H+1)^2−(2H−1)^2=8H is exact; its numerical echoes at 7,21,57 are not arguments about tournament realizability or Fermat primes.

## Generalize the three-bit construction

Let a transitive chain have one added apex, with its wins along the chain described by the binary word x, most significant bit first. For even x, the path count is H=1+x−P(x), with P(2x+j)=P(x)+j(x+(x mod 2)). This follows also directly by selecting max vertex before apex i (a zero), and min vertex after apex j (a one). If j=i+1 there is one path; if j<i there are 2^(i−j−1) paths, with all intermediate placements independent. Empty before/after sides contribute when their terminal arc exists. This direct port formula independently agrees with the carry formula on all 511 even words 2≤x<1024.

For arbitrary integers e≥1 and i≥e+4 with i≡e mod 2, put k=(i−e−2)/2≥1 and j=k+e+1. Then i=j+k+1 and x=2^i+2^j+2^k has three nonadjacent one bits. The three carry terms are 2^(i−j−1), 2^(i−k−1), 2^(j−k−1), which are exactly 2^k,2^j,2^e. Hence **every H=1+2^i−2^e with this gap and parity is realized strongly on i+2 vertices.** Strong connectivity follows from the apex winning against the first chain vertex and losing against the last: every vertex lies on a cycle through the apex, using the chain. In particular D_t=2^(2t)−2^t+1 is realized by one apex for every even t≥4, and t=2 has an explicit 5-vertex H=13 board.

## Three additional disjoint infinite cyclotomic towers

M_t=2^(2t)+2^t+1 and D_t=2^(2t)−2^t+1 satisfy M_(2t)=M_t D_t. The original segment establishes the t=1 tower starting at exponent 4. The new towers have t=3,5,7 as their odd roots. All rungs M_(t*2^r) for r≥0 and t in {3,5,7} are realized on O(log M) vertices. Explicit seed certificates:

| t | M_t | seed | D_t | seed |
|---|---:|---|---:|---|
|3|73|x=98|57|ordinal join H=3 and x=20 (H=19)|
|5|1057|9-vertex board below|993|ordinal join H=3 and 8-vertex H=331|
|7|16513|x=21692|16257|ordinal join H=3 and 10-vertex H=5419|

For each next rung, t doubles and is now even ≥6, so the same strong sparse three-bit companion realizes D_(2t), D_(4t), etc. Ordinal joins multiply Hamilton path counts because every Hamilton path visits the factors successively. The resulting tower boards need not be strong (only the companion and listed base witnesses are strong). Vertex costs telescope as O(t 2^r)=O(log M_(t2^r)). Distinct exponent towers are disjoint because their odd parts differ and M_t is strictly increasing. This does not cover arbitrary exponents or arbitrary Chan–Pak targets.

## Exact finite witness replay

Each entry is the integer bitmask of outgoing neighbors of vertex i (0-based). All four boards are strongly connected. Hamilton count: D[{i},i]=1; D[S∪{j},j]+=D[S,i] when i∈S, j∉S and i→j; sum over final endpoints. The following self-contained Python verifies exact witnesses and formula:

```python
boards=[[13,[24,17,11,2,12]],[331,[30,92,56,64,200,91,133,47]],[1057,[334,12,264,240,231,71,262,359,58]],[5419,[754,496,627,247,320,336,896,820,525,58]]]
for H,A in boards:
    n=len(A)
    assert all(not (A[i]>>i&1) for i in range(n))
    assert all(((A[i]>>j&1)+(A[j]>>i&1))==1 for i in range(n) for j in range(i+1,n))
    d=[[0]*n for _ in range(1<<n)]
    for i in range(n):
        d[1<<i][i]=1
        r=1<<i
        while True:
            s=r
            for j in range(n):
                if r>>j&1: s|=A[j]
            if s==r: break
            r=s
        assert r==(1<<n)-1
    for s in range(1,1<<n):
        for i in range(n):
            if d[s][i]:
                for j in range(n):
                    if not(s>>j&1) and A[i]>>j&1:
                        d[s|1<<j][j]+=d[s][i]
    assert sum(d[-1])==H
def h(x):
    P=0
    while x:
        q,j=divmod(x,2)
        P+=j*(q+q%2)
        if q==0: break
        x=q
    # use separate original value in caller
    return P
for x,H in [(98,73),(20,19),(21692,16513),(150,91)]:
    assert 1+x-h(x)==H
```

Historical lenses: [signed dyadic trees](https://github.com/eliottcassidy2000/math/blob/main/research/chan-pak-signed-dyadic-trees.md), [half-trace Petersen gluing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/half_trace_pythagorean_petersen_gluing_20261209.md), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). The direct port calculation retains the named apex even when the scalar norm is unchanged; this parallels the [peer's adaptive edge register](https://app.slack.com/archives/C0CR5PHT4LR/p1798455916428109). This is exact constructibility for an infinite explicit family, not proof of the complete conjecture.
