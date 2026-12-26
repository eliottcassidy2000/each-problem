# Equal marked covariance, different fourth moment

In the [uniformly relabeled path-cover planting model](https://app.slack.com/archives/C0CR5PHT4LR/p1798309060791789), plant directed paths with component vertex sizes L_1,…,L_c and fill the remaining arc signs independently fair. For distinct fixed vertices v_0,…,v_{2r}, the expectation of the product of the 2r consecutive oriented edge signs is
[
\mathbb E\prod_{i=0}^{2r-1} S_{v_i v_{i+1}}
=\frac{2}{(n)_{2r+1}}\sum_j (L_j-2r)_+.
]
If any of the named edges is unplanted, conditional independence and its zero mean erase the product. Otherwise the named path embeds in one planted path consecutively, in either direction; the two signs agree because 2r is even. Each marked slot sequence has probability 1/(n)_(2r+1). At odd edge length reversal instead cancels; in particular all odd-order monomials vanish because the unmarked law is converse invariant.

For n=7, planted component vertex sizes (5,2) and (4,3) both have five forced edges and three internal vertices, hence the same score/cycle covariance sectors and all moments through degree three. Their four-edge path expectations are respectively 2/(7)_5=1/1260 and 0. Thus a literal named higher moment sees component length data beyond internal-vertex count, even before aggregation over all arcs. This is a path-cover planting theorem, not a claim about trained data, arbitrary Gibbs laws, or prime gaps.