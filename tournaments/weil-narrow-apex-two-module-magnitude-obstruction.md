# Narrow one-apex source inside the two-module magnitude selector

The literal [two-module selector](https://github.com/eliottcassidy2000/each-problem/commit/afed2a0d2839faf06b58752c447845a9de474914) uses marked exterior K,w with h=H(K), q=H(K−w), p the count of ordered prefix/suffix path-cover charts with suffix beginning at w. Its exact output is h+2q−pa−qb+pab with a=2^L,b=2^M, L,M≥1. Combine with the [narrow CRT theorem](https://github.com/eliottcassidy2000/each-problem/commit/d45955e8828a951f0a118aa59d6237f49273e726).

For K a strong one-apex word beginning in B=10 and then using A=0,B=10, choose w to be its apex. The spine is transitive, so q=1. A suffix path from w is either just w or w followed by an increasing subsequence of spine sites whose first bit is1. The prefix is then forced to be the complementary increasing subsequence. Thus p=1+the binary value of the physical word=2t+1. In the narrow word grammar t is a positive integer with no adjacent binary ones; every such t occurs (its leading 1 is formed by B). And h=2(d+t)+1 where
[
 d=-\sum_{j:\operatorname{bit}_j(t)=1}\left\lfloor t/2^{j+2}\right\rfloor .
]
Indeed each B subtracts exactly the prior t-register, which is the prefix above its appended two bits; A leaves d unchanged. Every t determines one h,p,q triple; neutral leading padding does not change this triple. Moreover the quantity 3d+t is initially zero, rises by t under A and by1 under B. Hence after the first B, 3d+t≥1, and d≤0. In particular (2p+3)/3≤h≤p.

**Exact local and magnitude statements.** At any M=2^k n, n odd, the residue of (d,t) is selectable precisely under the no-adjacency condition on low k bits of t, by the previous CRT theorem. This gives the named h,p,q residues via p=2t+1 and h=2(d+t)+1, q=1; it does not give a freely selectable integer height. For the actual selector there is in fact a strong quantitative obstruction:

[
 \#\{H\le X:\ K\text{ a narrow }0/10\text{ source},\ L,M\ge1\}
      = O(X^{\log_2\varphi}),\qquad \varphi=(1+\sqrt5)/2.
]

Proof: H=h+2−pa−b+pab=p a(b−1)+h−b+2. Since p≥3, a,b≥2 and h≥1, H≥pab/2−b+3≥pab/3. Thus p≤3X/(ab). The number of nonconsecutive binary t≤Y is O(Y^α), α=log₂φ, by the Fibonacci recurrence for binary words with no adjacent ones (restrict to the smallest dyadic interval containing Y). For each L,M the output count is bounded by the number of t, O((X/2^{L+M})^α); zero is automatic if the range admits no positive t. Summing over all positive L,M converges after factoring out X^α. Therefore even the two-module magnitude selector built on this locally universal narrow family has zero density. This does not rule out unrestricted one-apex binary sources, other exteriors, or further nested selectors. It answers the marked-triple question for one explicit actual source carrier without pretending the local residue theorem gives absolute magnitude.

The output formula was independently checked by literal subset Hamilton DP for all 124 graphs with initial B and up to four additional A/B blocks and each L,M in {1,2}. The asymptotic bound follows from the exact grammar and geometric sum, not that finite replay. 
