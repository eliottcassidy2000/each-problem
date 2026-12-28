# Multi-depth blue deletion: exact rectangular visibility and first-detection law

Transfer 501/5415, index 5146, S130 (2026-10-31), [pinned archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session130_blue_black_theorems_20261031/README.md). S130 establishes the one-endpoint deletion law (two blue lifts if the central restriction passes). The extension below treats every number of deleted endpoints, two-sided trimming, and the whole color-revelation clock.

Let E_n consist of pairs (i,j), 1<=i<j<=n, j-i>=2, the free bits after fixing the marked Hamilton path. Reflection R(i,j)=(n+1-j,n+1-i). Blue means the bit vector is R-fixed, not just that the tournament is self-converse. Let
    m(n)=binom(n-1,2), f(n)=floor((n-1)/2),
    r(n)=(m(n)-f(n))/2, o(n)=(m(n)+f(n))/2.
Here m counts free bits, f fixed bits, r nontrivial reflection pairs, o orbits. For n=0,1,2 take m=f=r=o=0 (the formula already works for 1,2).

Delete k successive vertices from one end, with retained length L=n-k>=3. More generally trim a vertices from the left and b from the right, k=a+b, retaining a contiguous L-site interval I. Put c=max(0,n-2 max(a,b)), the size of the intersection I cap R(I). Then the exact lift law is

    all lifts per lower tiling = 2^(m(n)-m(L));
    blue lifts per compatible lower tiling = 2^(o(n)-m(L)+r(c));
    blue lifts per incompatible lower tiling = 0.

Compatibility is exactly reflection symmetry of the free bits on the c-site central interval. Exactly 2^(m(L)-r(c)) lower tilings are compatible. For complement lines the same lift multiplicities hold: each line has two distinct tilings at L>=3 and its upper lifts likewise pair under free complement. This includes arbitrary parallel edges and loops without collapsing merged nodes.

Proof: the known bits form the free-arc set U of I. Its paired orbits both of whose entries are known are precisely the r(c) nontrivial pairs on I cap R(I). The known bits touch m(L)-r(c) distinct reflection orbits. Compatibility is equality on each of the r(c) pairs, independent binary constraints. Every touched orbit has its bit fixed, every untouched orbit can be independently chosen. This proves all counts, including when the central intersection is empty.

For a single-end trim k with n>=2k+1, simplifying the exponent gives o(n)-m(n-k)+r(n-2k)=k(k+1)/2. Thus compatible lower tilings have exactly 2^(k(k+1)/2) blue lifts independently of the original order throughout that regime. At n=2k it is k(k+1)/2-1; for deeper trims use the general formula. The independence threshold is c<=3, and more generally balanced trimming minimizes max(a,b), revealing color earlier than one-sided trimming with the same total retained sites.

## Distribution and first hit

Under uniform upper tilings, the blue probability is 2^(-r(n)). Given blue, the retained tiling is uniform on the compatible set. Under unconditional sampling it is uniform on the complete L-cube. Hence their total variation is exactly
    1-2^(-r(c)).
For n>=4, conditional blue versus conditional black has total variation
    (1-2^(-r(c)))/(1-2^(-r(n))).
This is derived from the mixture of conditional distributions, not extrapolated from degree or adjacency. It holds for the whole literal retained tiling or retained complement line, not necessarily when further merged by tournament isomorphism.

Read a nested sequence of retained intervals from small to large (any monotone expansion), with central intersection lengths c_0<=...<=c_T=n. At stage j the known unequal pairs certify black with probability 1-2^(-r(c_j)). The first failure at stage j has unconditional mass
    2^(-r(c_(j-1)))-2^(-r(c_j))
and conditional mass on black obtained by dividing by 1-2^(-r(n)). A blue source never fails. The equality factors are actual disjoint marked pairs freshly visible, not independent outcomes postulated for arbitrary quotient nodes.

For example, at n=7, trim depths k=1,2,3 give central orders 5,3,1, with blue lift multiplicities 2,8,64. A one-sided observer starts distinguishing color only once the central restriction reaches order 5. The two-sided formula identifies the exact extra information from balancing the two ends. No graph isomorphism quotient can increase the total variation, so these formulas also give information ceilings for downstream compressed observers.

## Independent check
Literal complete marked cubes through n=7, every possible one-sided trim leaving L>=3, verified all 1184 lower-tiling fibers with exact integer multiplicities and compatibility (including the 2,8,64 example). A short independent reproduction:
```python
from collections import Counter
def edges(n): return [(i,j) for i in range(n) for j in range(i+2,n)]
def r(n): return sum(i+j!=n-1 for i,j in edges(n))//2
for n in range(4,8):
    E=edges(n); R=[E.index((n-1-j,n-1-i)) for i,j in E]
    for k in range(1,n-2):
        U=[i for i,(a,b) in enumerate(E) if a>=k]
        allc,blue=Counter(),Counter()
        for mask in range(1<<len(E)):
            lower=sum((mask>>i&1)<<j for j,i in enumerate(U))
            allc[lower]+=1
            if all((mask>>i&1)==(mask>>R[i]&1) for i in range(len(E))):
                blue[lower]+=1
        c=max(0,n-2*k)
        for lower,count in allc.items():
            ok=all(R[i] not in U or (lower>>j&1)==(lower>>U.index(R[i])&1) for j,i in enumerate(U))
            assert count==2**(len(E)-len(U))
            assert blue[lower]==(2**(len(E)-r(n)-len(U)+r(c)) if ok else 0)
```
Three archive lenses: [binary parity cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md), [marked support finite gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The peer's [literal marked cut-deck noise budget](https://github.com/eliottcassidy2000/each-problem/commit/1a0eb9edc7ea3437bd2c31ff78108f6729ba0630) is a natural next extension: errors alter physical pair tests, unlike losing complete quotient coordinates. No unrestricted colored-node dynamics or Chan-Pak realization follows.