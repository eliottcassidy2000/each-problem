# The exact algebraic Haar tariff of the first-positive-debt heptagon crossing

This complements the [actual sparse cursor birth owner](https://github.com/eliottcassidy2000/proven-conjectures/commit/11afbf8c2d0eb00afcecd931152cfe162b526f4c) and arithmetic_bridges' reverse-first-crossing characterization of consecutive actual no-return seeds: the reversed exponent word must keep D_j=7j−4K_j≤0 until its final strict positive crossing. The crossing words are prefix-free. We compute the entire formal average and distinguish the natural Haar target normalizations; this is not uniform first-power contraction.

Let K have law Pr(K=k)=2^{-k}, k=1,2,... . In the raw reciprocal-gain average over Haar Z_3 targets, each fixed legal inverse word of length m has target cylinder mass 3^{-m}; multiplied by G=3^m/2^{Σk}, the contribution is exactly ∏2^{-k}. Thus the sum over first-positive-crossing words is q=P(the random walk with independent increments X=7−4K ever becomes strictly positive, starting at0). Negative drift E X=−1, positive jumps max3.

Let H_i denote this hitting probability from integer deficit i≥0, with H_{−3}=H_{−2}=H_{−1}=1. Conditioning on first step gives H_i=Σ_{k≥1}2^{-k} H_{i+4k−7}. By geometric memorylessness,
[
H_{i+4}=2H_i-H_{i-3}\qquad(i≥0).
]
Let P(z)=z^7−2z³+1. For real radius r<1 sufficiently close to1, 2r³>r^7+1 since P(1)=0,P'(1)=1. By Rouché there are exactly three roots in |z|<r, and hence three in the open disk by taking such r→1. They are all simple: a nonzero common root of P and P' would have z⁴=6/7 and z³=7/8, impossible. The real positive interior root R lies in (0,1) by P(0)=1 and P(r)<0; E[R^{-X}]=1 via P(R)=0. The nonnegative process R^{-debt} is a martingale, and at hitting it is at least R^{-1}. Stopping at finite time gives H_i≤R^{i+1} and thus decay to zero. Therefore in the order-seven linear recurrence the only contributing characteristic roots are the three interior roots z_1,z_2,z_3 (bounded decaying sequence excludes all others by the usual simple-root representation). Write H_i=Σ C_j z_j^{i+3}, valid from i=−3 onward. The three boundary equations give ΣC=ΣCz=ΣCz²=1. Then using the degree-three polynomial of the surviving roots,
[
q=H_0=e_1(z)-e_2(z)+e_3(z)=1-\prod_{j=1}^3(1-z_j).
]
Approximate roots .9205675466209545 and −.4086511821086913±.646903859540229i give q≈.8091410707267104. The formula is exact algebraic independently of these approximations.

## The unit-source correction and the genuinely descending-edge tariff

Every legally reached target is a unit mod3. On the cylinder of a legal fixed inverse word, one additional target ternary digit determines the source residue bijectively: the source is affine in that digit with coefficient a 3-adic unit. Consequently the fraction of legal targets whose *source* is also a unit is 2/3. It is vital to specify the normalization:

* Haar over all Z_3, terminal source unrestricted: mean q.
* Haar conditional on a unit target, source unrestricted: mean (3/2)q, which exceeds one.
* Haar conditional on a unit target **and summing only paths whose endpoint source is a unit**: mean q again, since the factor 2/3 cancels normalization (not conditioning additionally on each path's source event).

The only ascending next-seed itineraries are (1) and (1,2), by the reviewed physical owner theorem. Their reversed words are (1) and (2,1), with weights 1/2 and1/8 under the same unit-source conditional normalization. Removing these leaves the longer first-crossing bank of mean q−5/8≈.1841410707267104. This is an exact averaged gain for the formal descending next-seed tariff.

It is not a pointwise inequality over actual no-return seeds. For example the legal reverse words (2,2,1),(4,1,1,1,1) into target91 have unit sources107 and95 with gains27/32 and243/256, sum459/256>1; the physical reciprocal load91/107+91/95>1. Target91 is convergent and not an actual no-return seed. This obstruction is compatible with any fixed finite dyadic guard by CRT. Controlling the incoming long histories on the actual sparse root set, rather than the Haar average of all ternary roots, remains the missing step for Collatz.