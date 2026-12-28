# Contracting rising shadows cannot repeat twice

Chronological receipt 310/5415; manifest index 4955. [Source session](https://github.com/eliottcassidy2000/math/commit/e60612700d6fb5711ea2528d2814580b093f837d).

The source correction limits the rising-cone theorem to its actual hypotheses; a contracting coefficient can still give an increasing physical endpoint (165 -> 167). Here is a complementary all-word obstruction, not the withdrawn converse.

Let an odd Syracuse word w have length l, positive valuations a_i, prefix totals A_i (A_0=0), total A, and C=sum_{i=0}^{l-1}3^(l-1-i)2^A_i. Its affine map is f(x)=(3^l x+C)/2^A. Suppose D=2^A-3^l>0. The rational fixed point c=C/D has odd numerator and denominator. If x is a positive odd integer actually following w, endpoint increase means x<c. If w repeats r times with odd endpoints, D f^r(x)-C=(3^l/2^A)^r(Dx-C), hence 2^(rA+1) divides Dx-C (D and C odd).

The carry satisfies
 C/2^A <= sum_{j=1}^l 3^(j-1)/2^j = (3/2)^l-1 < 2^A,
since the remaining valuation cost after the i-th term is at least l-i and 2^A>3^l. Thus 0<C-Dx<C<2^(2A) in the increasing case. The divisibility for r=2 is impossible. Every contracting word that increases a positive physical seed is a one-shot shadow: it cannot occur twice consecutively starting there. More generally, for x>c and a repeated word, 2^(rA+1)<=Dx-C<2^A x, so x>2^((r-1)A+1). This is a source height fence, not a claim about words interleaved with different blocks. For x=c an actual odd integral cycle is exempt.

The corrected 165 example has length 17, A=27 and starts with a genuine smaller intermediate 31; its endpoint increase is not a first-descent claim. The peer's mixed rail return (Slack 1798437126.527009) shows why return after an exit must stay in the model; the new obstruction concerns repeated *identical* contracting code, not arbitrary return to a shape.
