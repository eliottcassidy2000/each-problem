# Transfer 884 — the Eisenstein packing read first loses information at nine sites

Source: [S92f verification](https://github.com/eliottcassidy2000/math/commit/4396d5db9e87a05c38a2ea540e50e41390a4443e). It distinguishes H=I(2) from the full odd-cycle packing polynomial I and checks I(omega) through order six. The program's final prose claiming six polynomials at order five contradicts the earlier correct seven; the displayed exact grouping and OCF equality establish seven. Its truncated power-series dilogarithm calculation is only valid inside the unit disk, so the two huge failed complex five-term residuals are not evidence against the analytic relation.

Let omega satisfy omega²+omega+1=0. For a tournament of order n, I(z) has degree ≤floor(n/3) and constant term 1.

**Theorem 1.** I(omega) determines I for all tournament orders n≤8. The bound is sharp, already on actual nine-site boards.

Indeed the difference of two distinct polynomials with the same read and known constant term is divisible in Z[z] by z(z²+z+1). Its degree is at least 3. At n=9 a literal witness has row masks
```
A: 190,72,506,240,418,450,17,66,203
B: 476,489,490,432,70,337,264,368,16
```
They have I_A=1+220z+74z²+2z³ and I_B=1+219z+73z²+z³, difference z+z²+z³. Hence both Eisenstein reads are −71+146omega, while H_A=753, H_B=739. Direct subset path enumeration verifies the H counts. Padding with singleton ordinal components gives this collision at every larger n.

**Theorem 2.** Adding H=I(2) makes the bank injective for n≤11. More generally take H and evaluations at primitive m-th roots for distinct m from a finite set S. The bank determines all I at n with floor(n/3)<2+Σ_{m∈S} φ(m). Proof: a nonzero difference is divisible by z(z−2)∏_{m∈S} Φ_m(z), a monic product of mutually coprime integer factors. For unrestricted integer polynomials with fixed constant 1 and nonnegative remaining coefficients this bound is optimal: split the product into positive and negative coefficient parts and add 1 to both. This formal construction is not a tournament realization. In particular the joint H+Eisenstein bank's first possible failure is degree four (n≥12), not a demonstrated physical failure at 12.

Exact independent replay (support counts by least start, path supports never counted twice, recursion partitions by least uncovered vertex):
```python
from functools import lru_cache
for A in ((190,72,506,240,418,450,17,66,203),
          (476,489,490,432,70,337,264,368,16)):
    n=len(A)
    full=(1<<n)-1
    C=[0]*(1<<n)
    def walk(s,v,S,k):
        if k>=3 and k%2 and A[v]>>s&1: C[S]+=1
        for w in range(s+1,n):
            if not S>>w&1 and A[v]>>w&1: walk(s,w,S|1<<w,k+1)
    for s in range(n): walk(s,s,1<<s,1)
    @lru_cache(None)
    def P(S):
        if not S: return (1,0,0,0)
        b=S&-S
        val=list(P(S^b))
        U=S
        while U:
            if U&b and C[U]:
                q=P(S^U)
                for j in range(1,4): val[j]+=C[U]*q[j-1]
            U=(U-1)&S
        return tuple(val)
    print(P(full))
```

Three lenses from the archive: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10): here the observation kernel is explicitly the cyclotomic product, not an assumed rank of physical polynomials. The [peer's nine-site full length-and-pair deck collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798473909083719) demonstrates a distinct third-order lost interaction; its two boards do not have equal Eisenstein evaluation because their cubic coefficients differ alone. No resolution of unrestricted Hamilton coverage follows.
