# All literal same-seam mixed doubling forks in the one-apex tournament grammar

The [peer mixed-square fork](https://github.com/eliottcassidy2000/each-problem/commit/4de2e5cbecb8b7fd1d9f122ac5a7add07a85b1e8) establishes an infinite family and asks for a renewable rechart. We classify the entire same-seam case and show the height obstruction survives arbitrary one-apex recharting that keeps this branching rule.

Use the peer's notation: a strong word begins 1 and ends 0, L|R is an insertion seam, P is the binary integer L, Q the binary integer reverse-complement R. Write f(m)=H(binary m)−1, f(0)=0. From the weighted inversion formula (with adjacent 10 correction),
    f(2m)=f(m)+m+(m mod2), f(2m+1)=f(m).
Also 0≤f(m)≤m, with equality exactly when m=0 or m=2^a for a≥1. To see the equality criterion directly write f(m)=m−b−S+J, b the number of ones, S the weighted sum of pairs of ones, J the number of adjacent 10 transitions. Then J≤b and S≥0; equality requires at most one one and every one followed immediately by zero.

For a nontrivial seam P,Q>0 (end seams cannot have both positive increments), let δ_{ij} indicate last bit of L=i, first bit of R=j. The peer insertion formulas give
    H−1=f(P)+f(Q)+PQ+δ10,
    D0=P(Q+1)+δ11,
    D1=Q(P+1)+δ00.
A literal mixed fork with zero→2H−1 and one→2H+1 is equivalent to
    Q−P=2−δ00+δ11,
    f(P)+f(Q)=P+δ11−δ10.
The parity of P gives the left seam bit, the complement of Q's parity gives the right bit. The reverse-complement symmetry covers the opposite assignment of the signs.

**Theorem.** All possible (P,Q) for this assignment are
    (1,3), (3,5), (3,6), (7,10), (2,3),
    and (2^(a+2)+2, 2^(a+2)+3) for all integers a≥1.
Their heights are 5,19,23,79,9, and (2^(a+2)+3)^2. There are no others.

Proof by the four seam types.
00: P=2m, Q=2m+1. The equation is 2f(m)+m+(m mod2)=2m, or f(m)=floor(m/2). If m=2u>0 this requires f(u)+(u mod2)=0, impossible: a positive even integer has at least one inversion, an odd integer contributes the parity bit. Thus m=2u+1, requiring f(u)=u. Its solutions u=0 or 2^a (a≥1) give exactly (2,3) and the infinite family.
01: P=2m, Q=2(m+1). The left sum is f(m)+f(m+1)+2m+2, too big for 2m.
10: P=2m+1, Q=2m+3; the equation is g(m):=f(m)+f(m+1)=2m. The only solutions are m=0,1. Indeed for m=2u, g=2f(u)+u+(u mod2)≤3u+1<4u for u≥2, and u=1 fails directly. For m=2u+1, g=f(u)+f(u+1)+u+1+((u+1) mod2)≤3u+3<4u+2 for u≥2, and u=1 fails directly. The two small solutions give (1,3),(3,5).
11: P=2m+1, Q=2m+4. The equation reduces to f(m)+f(m+2)=m−(m mod2). If m=2u, the left sum is at least 2u+2, impossible. If m=2u+1 it reduces to g(u)=2u, so u=0,1 give (3,6),(7,10).
Direct substitution verifies every listed pair.

Consequences. In the positive odd-height directed doubling tree, the only heights admitting this exact mixed seam under ANY strong one-apex rechart are
    {5,9,19,23,79} ∪ {(2^k+3)^2:k≥3}.
Among these heights the only child links H→2H±1 between forkable heights are 5→9→19. For a square from the infinite family, both children lie strictly between its own value and the next square in the family, since 2(2^k+3)^2+1 < (2^(k+1)+3)^2 for k≥3; they also exceed the finite exceptional heights. The finite values check directly. Thus a complete renewable binary tree is impossible even with arbitrary one-apex recharting between births as long as the fork at every stage must be this literal same-seam mixed insertion. In particular the Chan–Pak seed 23 has a real fork to 45 and 47, but neither child is forkable anywhere in this grammar. This obstruction does not exclude different-seam mixed forks, multiple-apex moves, edge flips, or general count realizability.

Independent numeric replay for every P=1,...,100000 and Q−P=1,2,3 agrees with the full all-order classification (300,000 candidates). This is a proved sharp classification of a specific physical growth rule, not a claim that Chan–Pak fails.
