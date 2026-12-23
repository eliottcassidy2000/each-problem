# S6000: every nontrivial common suffix continuation separates the collision pair

Source [exact collision fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_joint_placement_20261117/arithmetic/PROOF.md) constructs same-count, same-sum pairs (u,w) and (v,q)=(u+4G,w−4G), G=2^k>=4, with odd/even complementary low suffixes r=3,s=G−4. The common one-arc continuation w,q→w+2,q+2 separates the counts by 2053G. We extend that exact mixed response to **every simultaneous low-suffix replacement** and prove there is no nontrivial common low-suffix continuation preserving equality. Prefixes stay fixed; the parity constraints and physical +2 reflection remain exactly as in the source.

## Exact response

Write u=GU+r, w=GW+s, v=G(U+4)+r,q=G(W−4)+s, with r+s=G−1. Allow any r' odd and s' even in [0,G), replacing the r suffix in both left arms and the s suffix in both right arms. Let δ_r=r'−r, δ_s=s'−s and ΔR_r=rev_k(r')−rev_k(r), ΔR_s=rev_k(s')−rev_k(s). Then

    H(v',q')−H(u',w') − [H(v,q)−H(u,w)]
       = 1024 G (δ_s−δ_r) + 20(ΔR_s−ΔR_r).       (1)

Indeed the source H=81+142(u+w)+256uw+5(F(u)+F(w)). All linear height terms cancel in this mixed difference; the product term is 256·4G(δ_s−δ_r). The exact suffix identity

    F(GX+b)=F(X)+(G−1−rev_k(b))X+[leading bit of b=0][X odd]+F(b)−1

shows that changing X by +4 changes the suffix-response difference by −4Δrev, and changing it by −4 gives +4Δrev. Parity corrections cancel exactly. This gives (1) at all heights, including arbitrary multiple-bit replacements. The source's one bit w→w+2 has δ_s=2,δ_r=0,ΔR_s=G/4, so (1) returns 2053G.

## Exact noncollision after every nontrivial common suffix change

**Lemma.** The graph of fixed-width bit reversal contains no nontrivial three-term arithmetic progression that is equally spaced in both coordinates. In particular if x−d,x,x+d all lie in [0,2^k) and d>0 then

    rev_k(x−d)+rev_k(x+d) != 2 rev_k(x).

Proof: if d odd, the endpoints have opposite parity to the center. Reversal maps that parity to the top bit, so both endpoints lie strictly in the other half of the output interval. Their average cannot equal the central value. If d even the three input parities agree; remove that parity bit from each input (and hence remove the same top output bit), divide inputs and d by two, and repeat until d is odd. The same arithmetic-progression identity would survive every reduction, contradiction. QED.

Suppose the original counts agree. If δ_s−δ_r !=0, the first term in (1) dominates the second: its magnitude is at least 1024G, whereas the latter is <40G. Therefore equality requires common shift δ_s=δ_r=d. Since s=G−1−r, one then has s'=G−1−(r−d), r'=r+d. Complementation commutes with fixed-width reversal, so ΔR_s−ΔR_r=2rev_k(r)−rev_k(r−d)−rev_k(r+d). The lemma implies this vanishes only at d=0. Thus the same count is preserved after the common low-suffix change **iff no suffix changes at all**. The statement also holds for complementary suffix seeds other than r=3,s=G−4 wherever an initial physical collision exists.

Independent exact integer control: for k=2..8, generate the source's collision at its first integral z choice, check starting equality by the F recursion, then enumerate EVERY odd r', even s' replacement. All 21,844 checks satisfy (1) and equality occurs only at the unchanged suffix pair. The proof is all-order independently of the check.

## Decoding and exact separation in two useful cuts

If only the right suffix varies, (1) becomes 1024Gδ_s+20ΔR_s, with remainder magnitude <20G. Rounding the observed collision discrepancy divided by 1024G recovers δ_s exactly, then the reversal remainder is forced. Thus all G/2 even right suffixes give distinct continuation discrepancies, with adjacent ordered suffixes separated by at least 2048G−20(G−1)>2028G.

If preserving the address sum, s'=G−1−r' so δ_s=−δ_r, ΔR_s=−ΔR_r. The discrepancy is −2048Gδ_r−40ΔR_r. This too is injective on the G/2 permissible odd r' and recovers the displaced suffix by nearest-integer rounding. These are two full independent choices of how to separate the original collision scalar; the theorem does not claim their displacements add independently. In fact (1) has two mixed registers and may identify different arbitrary two-suffix replacements.

For the source collision family, all replacements keep the high prefix, the same widths and odd/even addresses; all are physical in the free seam and both arms retain their exact reflected +2 partners. This proves a strong deterministic distinguishability property of an already constructed count collision, NOT the ability to place it at a prescribed absolute count.

Three historical roots: graded octal-band obstruction, variable physical Farey flank irrational rotation, quadratic dyadic collision recurrence with roots 4,2,1. Euclid S298's named missing-slope pairs and Hardy S90's two-hub odd-cycle decoder are analogous: retaining the actual reversed coordinate reveals information the aggregate scalar cannot encode. The proof here uses elementary bit reversal and the exact physical suffix law, not any Chabauty–Kim theorem.
