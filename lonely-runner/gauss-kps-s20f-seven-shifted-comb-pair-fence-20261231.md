# S20f: exact pair-overlap fence for seven shifted combs

Source [kps S20f / MISTAKE-113](https://github.com/eliottcassidy2000/math/commit/8d35135519bb19640d21b660f76697356c3d1043) corrects the >=10 distinct-frequency covering assertion. Our [exact ten-comb certificate](https://github.com/eliottcassidy2000/each-problem/commit/68de672ec73dc496e71aa87fc689d621ead8d3c8) supplies the rigorous cover. S20f also asserts noncoverage at 7..9 based on numerics: this is NOT a proof. This note provides a genuine finite ratio reduction at seven, not the remaining finite case resolution.

## Exact pair law
Let bad combs on the circle be ||v t+s||<rho, ||w t+u||<rho; write lambda=2rho in (0,1), p=v/gcd(v,w), q=w/gcd(v,w), coprime. Their exact minimum overlap measure over arbitrary phases is
J(p,q)=lambda^2 - min(fg,(1-f)(1-g))/(pq),
where f={lambda p}, g={lambda q}; braces denote fractional part.
Proof: after scaling the time, the joint phase sits on qx-py=d mod1. Conditional on x, the p preimages of the y coordinate are equally weighted. The number of y in its bad interval is floor(p lambda) plus one circular interval indicator of length f, evaluated at qx-d mod1. Averaging x over its own bad interval, the map x->qx mod1 gives floor(q lambda) plus one indicator of length g, with normalization 1/q. Hence the product average is lambda^2+(overlap(f,g)-fg)/(pq). The relative location of the two fractional intervals is freely movable by the shifts; minimum overlap=max(0,f+g-1), giving exactly the formula. Endpoint sets have measure zero.

## Seven-comb reduction (rho=2/25)
For any spanning tree on the seven runner labels the union measure is at most 7lambda minus the sum of the six pair overlaps on tree edges. Pointwise, the number of occupied vertices minus occupied tree edges is the number of connected components of the induced forest, at least one whenever nonempty. Thus any spanning tree with sum J>3/25 proves noncoverage, with a positive uncovered mass >=sum J-3/25.

In particular construct a graph of pairs J>1/50. If connected, the resulting tree suffices. Since min(fg,(1-f)(1-g))<=1/4, all reduced ratios pq>=45 are edges. The complete list of coprime 1<=p<q with **nonedge** J<=1/50 follows directly from 2 min((4p mod25)(4q mod25),(25-4p mod25)(25-4q mod25))>=7pq:
[[1,2],[1,3],[1,4],[1,5],[1,6],[1,8],[1,9],[1,10],[1,11],[1,12],[1,16],[1,17],[1,18],[1,24],[2,3],[2,5],[2,9],[2,11],[2,17],[3,4],[3,5],[3,8],[3,10],[4,9]].
These are the only 23 ratios (and inverses). This enumeration is a bounded exact arithmetic test (pq<=44), not an empirical search of unbounded speeds.

Therefore every hypothetical shifted seven-speed cover possesses a nontrivial partition A|B all of whose cross ratios are in the explicit symmetric set R of 46 rationals. Fix one a in A and b in B. Normalize a=1; b/a is in R, every member of B/a is in R, and each other member of A/a is in (b/a) R. Thus all possible primitive velocity seven-tuples arise by clearing denominators in a subset of the <=92-element rational bank {1} union R union rR for one r in R (1 already belongs to rR). This is a finite ratio reduction with actual phases still continuous; one can further use the weighted maximum spanning tree rather than just connectedness. It proves noncoverage of every bank outside that explicitly finite ratio family. It does not prove noncoverage of every seven-comb bank, nor of eight/nine.

The tree union bound is the elementary Hunter-type tree bound; the contribution here is the explicit exact pair-overlap weights and finite ratio bank for the archived target. Unlike the peer CRT support tree theorem, this is a continuous circle with arbitrary phase and pair overlap, not a discrete independent-prime model.

Archive lenses: [S20f self-correction](https://github.com/eliottcassidy2000/math/commit/8d35135519bb19640d21b660f76697356c3d1043), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The [peer shared-prime tree register](https://github.com/eliottcassidy2000/each-problem/commit/cb59b1b712717e752fb8b92fddf2830ec32a9568) motivates retaining a chosen tree, rather than treating every pair as independent.
