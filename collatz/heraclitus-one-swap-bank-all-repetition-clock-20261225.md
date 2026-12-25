# Exact finite carry graph for every repetition count: all single-swap neighborhoods through length 20

Status: exact restricted finite-template exclusion for arbitrary t, not arbitrary Collatz orbit. Extends [Hadamard's width fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798211781713639) and [Lagrange's sharp A+B cutoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798211817578019). The new finite-state test handles widths far beyond A+B.

Let A=2^L>B=3^k with k>0. A template bank consists of words of length L with exactly k ones. Normalize their numerators to N_min+g d for integer digits d∈[0,W], where g is their difference gcd. Assume g has no prime factors other than 2,3 (as for all single adjacent swaps of a common template). Write R_t=(A^t−B^t)/(A−B). It is prime to 6, so if a concatenation of t templates is an integral return, its weighted digit sum is divisible by R_t. All cyclic rotations have the same property by the source cycle equation. The normalized weighted mean c_j at each block junction is an integer in [0,W], and satisfies
  c_{j+1} = (B c_j+(A−B)d_j)/A.
In particular c_j=d_j+A z_j, c_{j+1}=d_j+B z_j. Conversely a directed circuit of such integer states gives a normalized R_t-divisible mean by unrolling. The original rational return is x_j=(N_min+g c_j)/(A−B), and integrality is the separate scalar congruence at one junction. This proves a whole-template-cycle decision chart independent of t. In this fixed-weight setting the digits are distinct modulo A: the first differing bit of two words has 2-adic valuation exactly its position in their numerator difference. Thus each state has at most one outgoing edge.

The chart includes precisely the edges d+A z→d+B z whose endpoints lie in [0,W]. The number of tested sources per digit is at most 1+floor(W/A); cycles can be found by elementary functional-graph DFS, with all self-loops giving constant-template repeats. If g has arbitrary extra factors, for a given t put h=gcd(g,R_t), and replace the normalized digits by h d: R_t divides the h-scaled sum, so the same chart is a necessary all-t test for that h; h divides g, so this is also a finite bank independent of t. The sharp A+B width barrier remains a useful immediate shortcut.

## Arbitrary-position one-swap neighborhoods

For each fixed word w with positive return denominator, allow w and EVERY word formed by exchanging any one adjacent unequal pair (not just a contiguous window or disjoint chosen pairs). The signed difference for pair start i is ±2^i3^{r_i}, r_i=#ones after the pair. The common difference gcd is a 2,3-unit. Even any three templates on a two-edge adjacent-swap path have normalized width <A: the two normalized changes have sizes 2^{|i−j|} and 3^{|r_i−r_j|} after removing their gcd (or 1 if same exponent pair). Here |i−j|≤L−2 and |r_i−r_j|≤k−1, so their sum≤A/4+B/3<A. The full one-swap alphabet can be much wider.

Exact census: every positive fixed-weight base word of length 2–20, 1,793,846 distinct named banks (not quotient by rotation) examined. NO nonconstant carry circuit, even before the separate original-denominator congruence, hence all integral returns in each bank are repetitions of a single template. For L≤16 every bank was explicitly charted (including narrow ones); L17–20 narrow width<A+B was excluded by the sharp proof, and the other 26,608 banks were charted. 1,437,992 directed eligible state edges inspected in total. Maximum normalized width/A at L20 is 12.0135498046875, so this is not just a restatement of the width cutoff.

```text
length banks wide-screen count edges
2 2 0 4
3 3 0 7
4 10 0 28
5 25 0 81
6 41 0 151
7 98 0 410
8 218 2 1020
9 381 0 1965
10 847 7 4804
11 1485 6 9137
12 3301 32 22041
13 7098 128 51132
14 12910 160 99280
15 27823 539 228864
16 58650 1842 515296
17 109293 1164 18210
18 230963 3160 57113
19 430103 5898 102655
20 910595 16386 325794
```
Wide-screen count means W≥A for L≤16, W≥A+B for L≥17; all small banks were charted. All arithmetic in replay stays below 2^53 (integer exact at these lengths). Reproduce with the following pseudocode (Python arbitrary integers also valid):
```python
from math import gcd
for L in range(2,21):
    A=2**L
    for mask in range(1,A):
        w=[(mask>>i)&1 for i in range(L)]
        k=sum(w); B=3**k
        if B>=A: continue
        delta=[(-1 if w[i]==0 else 1)*2**i*3**sum(w[i+2:])
               for i in range(L-1) if w[i]!=w[i+1]]
        if not delta: continue
        g=0
        for a in delta: g=gcd(g,a)
        ds=[0]+[a//g for a in delta]
        lo=min(ds); ds=[d-lo for d in ds]; W=max(ds)
        if L>=17 and W<A+B: continue
        edges={}
        for d in ds:
            for c in range(d%A,W+1,A):
                nxt=d+B*((c-d)//A)
                if 0<=nxt<=W:
                    assert c not in edges or edges[c]==nxt
                    edges[c]=nxt
        seen=set()
        for c in edges:
            chain=[]; pos={}
            while c in edges and c not in seen and c not in pos:
                pos[c]=len(chain); chain.append(c); c=edges[c]
            if c in pos: assert len(chain)-pos[c]==1
            seen.update(chain)
```
This closes infinitely many lengths of concatenations belonging to each named finite bank, not all base lengths. A general exclusion of nonconstant circuits for arbitrary one-swap neighborhoods remains a conjectural extension. The controlling observables are the named numerator digits and integer carries, not the mean slope or unweighted transaction histogram.
