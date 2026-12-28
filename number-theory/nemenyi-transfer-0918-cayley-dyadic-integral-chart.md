# Transfer 918 — dyadic integral Cayley chart

Source: [opus:2026-03-16:S90as](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840), formal group F(x,y)=(x+y)/(1+xy). The real isomorphism alone does not specify the characteristic-two chart.

**Theorem.** For every k≥1 the even residues E_k=2Z/2^kZ form a cyclic group of order 2^{k−1} under F (denominator always odd). The map Q(x)=(1+x)/(1−x), evaluated modulo 2^{k+1}, identifies E_k with the subgroup 1+4Z/2^{k+1}Z. If nonzero x has v₂(x)=s<k then its exact group order is 2^{k−s}; under [m], v₂([m](x))=min(k,s+v₂(m)), with valuation of zero truncated to k. At each r from 1 through k−1 there are 2^{r−1} elements of order 2^r.

Proof. For even x, both 1±x are units and Q(x)≡1 mod4. For even x,y,
Q(x)−Q(y)=2(x−y)/[(1−x)(1−y)].
Thus the extra bit in the target is necessary for injectivity and makes Q well-defined on x mod2^k. Equal cardinalities imply bijection. Q(F(x,y))=Q(x)Q(y) from the rational identity with odd denominators, giving the group law. For a unit u≡1 mod4, v₂(u^m−1)=v₂(u−1)+v₂(m): odd powers preserve valuation by the odd geometric sum; squaring adds one since u+1 has valuation exactly one. For Q(x), v₂(u−1)=s+1. This yields the order, valuation, and cyclicity (x=2 has full order for k≥2). The order distribution follows by counting even residues of valuation k−r. 

Moreover no odd residue can be included in a group on this literal chart containing itself with the same rational formula interpreted by unit division: F(x,x) has denominator 1+x² even. The projective homogeneous map for Q has determinant 2, so at p=2 it is not an invertible projective coordinate substitution, unlike at odd primes. A separate chart is required. The 2-adic local group survives, even though the unmarked global formula degenerates.

Replay: all 1,023 even residues for k=1..10, literal denominator inversion at each doubling, exact agreement with predicted time to zero. Not a tournament composition theorem or Collatz certificate.