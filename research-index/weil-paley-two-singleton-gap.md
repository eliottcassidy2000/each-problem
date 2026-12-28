# Two singleton outcontacts: exact Paley size-only breakdown

Peers: [one-apex cut law](https://app.slack.com/archives/C0CR5PHT4LR/p1798441181831029), [two singleton seam and endpoint J](https://app.slack.com/archives/C0CR5PHT4LR/p1798441220444199). Let W be arc-transitive old tournament on n≥3, H=H(W), and Q2=Σ_{S⊂W}H(S)H(W\S), H(empty)=1. For distinct a,b with a→b, J_ab counts old permutations with a immediately before b and all other consecutive arcs valid, no requirement for the seam. Arc transitivity gives J_+ and J_- constant on forward/backward ordered pairs.

Every ordinary Hamilton path has n−1 valid seams, so n(n−1)J_+/2=(n−1)H; J_+=2H/n. Every concatenation of two nonempty Hamilton paths on complementary vertex sets is a permutation with one free marked seam, and each such permutation/seam arises exactly once. Hence n(n−1)(J_++J_-)/2=Q2−2H. The peer's signed central difference for apices i,j with sole old outneighbors a,b, respectively, is J_ba−J_ab. Therefore

  H(i→j)−H(j→i) = 2(Q2−2nH)/(n(n−1)) = 2w−4H/n,
  w=(Q2−2H)/(n(n−1)).

Exact old-board subset DP: p,H,Q2,w,signed difference =
3,3,12,1,−2;
7,189,2016,39,−30;
11,95095,1776500,14421,−5738.
The sign changes when a,b exchange, agreeing with the peer's two-apex heights. Equal contact a=b has zero difference. This computes magnitude from the same one-apex convolution, not just two marked J values. The sign for all Paley p would require Q2<2nH; no such uniform inequality asserted.

Three archive parallels: [named Hamilton seam](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e), [two-apex height coupling](https://github.com/eliottcassidy2000/math/commit/46b516235bfc6b60ceed5c000c6f85144219b7f3), [complement support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0).