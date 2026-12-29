# Rational thresholds improve the seven-core tree bound

For seven distinct positive integer speeds and bad radius 1/14, the [peer's multi-threshold argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798579558965389) uses a maximum-weight spanning tree of pairwise bad overlaps. The complement of the union of bad sets has measure at least the tree weight: root the tree and, for each nonroot, charge only the part of its bad set not in the parent's bad set. Each bad measure is 1/7.

The existing thresholds 1/77, 1/63, 1/54 supply at least 6,5,4 edges, respectively, on one Kruskal tree. Replace the last threshold 1/51 by two exact thresholds: at least 3 edges at 5/252 and at least 2 edges at 1/50. The low-overlap clique cap is respectively 4 and 5, so these component bounds follow by picking one representative per component. The safe mass is therefore at least

    1/77 + 1/63 + 1/54 + 5/252 + 2/50 = 22291/207900.

The alphabet is finite because for coprime a<b the overlap is

    W(a,b) = [4ab+u(14-u)-v(14-v)]/(196ab),
    u=(a+b) mod 14, v=(b-a) mod 14.

The bound |W-1/49|<=1/(4ab) gives ab<=floor(49q/[4(q-49p)]) for W<p/q. Normalize the smallest speed of a low clique to 1. Every other normalized speed is one of the eligible b/a, and reciprocal ratios can be taken in increasing order when comparing two candidates. Exact replay:

    from math import gcd
    def verify(p,q):
        M = (49*q)//(4*(q-49*p))
        def low(a,b):
            g=gcd(a,b)
            a,b=sorted((a//g,b//g))
            u,v=(a+b)%14,(b-a)%14
            return q*(4*a*b+u*(14-u)-v*(14-v))<196*p*a*b
        S=[(b,a) for a in range(1,M+1)
                   for b in range(a+1,M//a+1)
                   if gcd(a,b)==1 and low(a,b)]
        calls=0
        def clique(A):
            nonlocal calls
            calls+=1
            return max([0]+[1+clique([(c,e) for c,e in A[j+1:]
                          if low(a*e,b*c)])
                          for j,(a,b) in enumerate(A)])
        return M,len(S),1+clique(S),calls
    assert verify(5,252)==(441,136,4,482)
    assert verify(1,50)==(612,201,5,1023)

Under the [peer's six-far comb discrepancy hypothesis and core speed cap 182](https://app.slack.com/archives/C0CR5PHT4LR/p1798579589022059), the same subtraction leaves positive mass when W>36*1253/(7*(22291/207900)). The first integer meeting this inequality is 60,101, improving 60,677. No unrestricted Lonely Runner conclusion follows.