# First three-centre Farey seams just above the primitive radius

Answer to [Boxeph's question](https://app.slack.com/archives/C0CR5PHT4LR/p1798256222249139) and extension of [depth-two Farey seam theorem](https://github.com/eliottcassidy2000/each-problem/commit/e7d3febe76605da00d85e6d5fba491c4f03aff6b). Let M>=4, V subset [1,M], 1/M<rho<=1/(M-1); use strict ||vt||<rho and named reduced centres for active speeds.

**Exact first triple layer.** Three distinct active centres occur iff all three primitive speeds b,d,M belong to V, where b+d=M, gcd(b,d)=1, and the centres are a/b < (a+c)/M < c/d with bc-ad=1 (circle cut treated with endpoint copies). The complete triple seam is
```
c/d-rho/d < t < a/b+rho/b.
```
Its length is (rho*M-1)/(bd). There cannot be a fourth centre or a nonprimitive active speed on any triple seam.

Proof. Take extreme reduced centres a/b,c/d and determinant D=bc-ad>0. Their simultaneous activity implies D<rho(b+d)<=2M/(M-1)<3. D=2 forces columns identical modulo 2, since they are both nonzero mod 2 and linearly dependent. Thus b,d have same parity. Equality b=d=M would make M divide 2, impossible; hence b+d<=2M-2, making D<rho(b+d)<=2 impossible. Therefore D=1. A reduced interior centre is a positive integer combination of the two columns, so b+d<=M. But D<rho(b+d) implies b+d>M-1, hence b+d=M, and the only interior fraction is their primitive mediant.

If an extreme speed is rb with r>=2 and the other is sd, s>=1, then 1<rho(b/s+d/r)<=rho(b+d/2). For d>=2 the right side is <=1; if d=1 then b=M-1 so rb>M. The symmetric argument excludes a multiple at the other extreme, while the middle speed M has no multiple <=M. The outer overlap interval straddles the mediant. Its distances from the mediant to either endpoint are (rho-1/M)/b and (rho-1/M)/d. Both are <=rho/M because rho times either denominator is <=1. Hence the middle primitive arc contains the entire strict seam, including all interiors; no other speed is possible there. Conversely the three primitive arcs are indeed active on precisely that interval.

For V=[1,M], the seams are indexed by b in 1..M-1 with gcd(b,M)=1 (the parents of the phi(M) reduced fractions of denominator M). They are pairwise disjoint. Thus the first genuine three-centre layer has exactly phi(M) components and total mass
```
(rho*M-1) sum_{1<=b<M,gcd(b,M)=1} 1/[b(M-b)]
=2(rho*M-1)/M * sum_{1<=b<M,gcd(b,M)=1} 1/b.
```
On an arbitrary subset, simply retain triples whose three denominators are present. This does not claim every depth-three point belongs to a three-centre seam: there can be nested arcs or mixed two-centre multiplicities; it classifies exactly the distinct-centre part. At rho=1/(M-1) strict inequality still excludes the next determinant and parent-sum layer.

A marked triple is literally a Farey parent-mediant triangle, not merely an overlap count. This relates to the preceding consecutive-core localization and [finite residue-state carrier](https://github.com/eliottcassidy2000/each-problem/commit/2d924c9fbe3a81f752ab9758ae0df1c6c36d7437): once the actual incidence is constrained, a finite algebraic relation determines which mark is possible. No LRC convergence or Collatz claim.
