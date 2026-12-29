# Different seams cannot rescue a one-apex mixed doubling fork
2026-12-29. Extends the [all-order mixed same-seam classification](https://github.com/eliottcassidy2000/each-problem/commit/ae714f0e1b873b19e67bb7a72b01eddfb4abbb94) and the [original insertion tariff](https://github.com/eliottcassidy2000/each-problem/commit/4de2e5cbecb8b7fd1d9f122ac5a7add07a85b1e8). This closes the different-seam option in the literal one-apex word grammar, not arbitrary Chan–Pak realization or two-apex refits.

A word w begins 1 and ends 0 (strong one-apex chart). H(w)=Hamilton path count, f(w)=H(w)−1. We freely identify a binary word with its binary value after removing leading zeros: f unaffected by leading zeros and trailing ones. For a word M of length ell, let m be its binary value and v the binary value of its reverse-complement. Reverse-complement preserves f, so f(M)≤min(m,v), using the peer's exact f bound. At seam L|R, write P for binary L and Q for reverse-complement R. The insertion increments are D0=P(Q+1)+[11] and D1=Q(P+1)+[00]. The zero-increment tariff D0 is constant across each zero run, and D1 is constant across each one run (directly from the formulas). A mixed fork asks for D0=H−1 at one seam and D1=H+1 at another; the opposite assignment is obtained by reverse-complement.

**Theorem.** Any mixed fork necessarily has a common seam. In particular all forkable heights even with arbitrary insertion seams are precisely the same ones classified by Shannon: 5,9,19,23,79 and (2^k+3)^2 for k≥3.

## Proof by the intervening word
Let A be the zero-minus seam, B the one-plus seam. If the associated zero and one plateaus touch, their common seam is a literal mixed fork. Otherwise they are disjoint. In either order write w=L M R where M is the nonempty word between the plateau endpoints nearest one another, P=binary L, Q=reverse-complement R, m=binary M, v=reverse-complement M, s=2^ell. Mark l as the last bit of L and r as the first bit of R. In both cases P,Q>0: the outer strong first 1 and last 0 survive the chosen endpoints, and a zero-minus seam cannot have P=0 or a one-plus seam Q=0. For the second ordering, the one plateau can extend through the initial ones and the zero plateau back through the terminal zeros, so taking their nearest endpoints ensures both outer words nonempty.

The exact split identity is
    H−1 = F + Pv + sPQ + mQ + eps,
    F=f(P)+f(Q)+f(M),
where eps counts the adjacent 10 corrections on the two boundaries of M. This is simply the weighted inversion sum on the three segments.

**A before B.** Choose A rightmost in its zero plateau and B leftmost in its one plateau. M begins 1 and ends 0, so m,v≥2 and eps=0. The two insertion equations are
    F+mQ=P+[l=1],
    F+Pv=Q+[r=0]−2.
Indeed D0=P(sQ+v+1)+[l=1] at A and D1=Q(sP+m+1)+[r=0] at B; compare with H−1 and H+1 respectively. F≥0 implies P≥2Q−1 and Q≥2P+1. Together with P,Q>0 impossible.

**B before A.** Choose B rightmost in its one plateau and A leftmost in its zero plateau. M begins 0 and ends 1, so ell≥2, m,v≤s/2−1 and eps=l+1−r. Now
    D0(A)=(sP+m)(Q+1)+r,
    D1(B)=(sQ+v)(P+1)+(1−l).
Consequently
    F=(s−v)P+m+r−eps,
    F=(s−m)Q+v+(1−l)−eps−2.
Since F≤P+Q+m and F≤P+Q+v, respectively,
    (s−v−1)P ≤ Q+2,
    (s−m−1)Q ≤ P+4.
If ell≥3 both coefficients are at least 4. Thus 4P≤Q+2 and 4Q≤P+4 imply 15P≤12, impossible for positive integer P. For ell=2, M=01, m=v=1, f(M)=0, and the equations reduce to
    f(P)+f(Q)=3P+2r−l=3Q−1−2l+r.
So 3(Q−P)=1+l+r∈{1,2,3}, forcing l=r=1 and Q=P+1. Then f(P)+f(Q)=3P+1> P+Q, again impossible.

Both disjoint plateau orderings ruled out. QED.

## Full height-level consequence
Combining with the peer same-seam theorem, the only mixed forkable heights are {5,9,19,23,79} and (2^k+3)^2, k≥3. The [same-digit classification](https://github.com/eliottcassidy2000/each-problem/commit/4de2e5cbecb8b7fd1d9f122ac5a7add07a85b1e8) adds only height 5, already in that set. Thus arbitrary recharting plus arbitrary one-apex *one-bit insertion* still cannot sustain a complete signed-doubling binary tree: the only links between forkable heights are 5→9→19. In particular neither 45 nor 47 admits a full signed doubling fork in any one-apex rechart, even allowing different seams or same-digit branches. This is a constraint on this specific construction grammar, not on Hamilton count realizability.

## Exact replay
Enumerated every strong binary word of lengths 2 through 22, exactly 2^21−1=2,097,151 words. For each, checked every seam, both literal insertion tariffs, and intersection of eligible seam sets for zero-minus/one-plus. No disjoint-plateau fork occurred. The all-order proof does not depend on this bound. A minimal replay:
```python
def f(w):
    P=H=0
    for i,b in enumerate(w):
        if b=='0': H+=P+int(i>0 and w[i-1]=='1')
        P=2*P+int(b)
    return H
for n in range(2,23):
    for m in range(1<<(n-1),1<<n,2):
        w=bin(m)[2:]; H=f(w)+1
        A=set(); B=set()
        P=0; Q=sum(2**j for j,b in enumerate(w) if b=='0')
        for i in range(n+1):
            l=w[i-1:i] if i else ''
            r=w[i:i+1]
            if P*(Q+1)+int(l+r=='11')==H-1: A.add(i)
            if Q*(P+1)+int(l+r=='00')==H+1: B.add(i)
            if i<n:
                P=2*P+int(w[i])
                Q=(Q-int(w[i]=='0'))//2
        assert not A or not B or A&B
```
