# Shifted carry sharpens the Mersenne no-meeting window

Chronological receipt 320/5415; manifest index 4965. [Source session](https://github.com/eliottcassidy2000/math/commit/983493f8753a8f3b10932a5eb6dd79bb8ca6427).

S21's no-meeting lemma uses an upper bound with 4^N in the carry. Centering at the Mersenne pole -1 removes one entire dyadic factor. Use U=x+1 for the Terras shortcut map T; U goes to 3U/2 when x odd, and (U+1)/2 when x even. Thus a length m word with A odd steps gives U_m=(3^A U+C)/2^m, where C is a nonnegative integer and C<3^A 2^m: expand the recurrence C' =3C (odd), C'=C+2^i (even), and bound each term by 3^A 2^i.

For a fan parent exponent E and child E-D, let V=2*3^(E-D-1), so their post-run shifted values are 3^D V and V. Compare proposed times m,m' and odd counts A,B. Clearing denominators and dividing 2^min(m,m') gives
 V(3^(A+D) 2^(m'-b) -3^B 2^(m-b))=2^(m-b) C' -2^(m'-b) C, b=min(m,m').
The right side has absolute value strictly less than 2^max(m,m') * 3^max(A,B), because both summands are nonnegative and each is bounded by that common quantity. If V is at least this bound, the integer coefficient on the left must vanish. Unique factorization then implies m=m' and A+D=B, and the carry constants agree. This is exactly a simultaneous affine absorption, not merely a numerical meeting.

In particular uniformly for m,m'<=N, it suffices that E >= D+1+(1+log_3(2))N (round upward); V >=2*3^N*2^N. The archive's sufficient fence E >= D+2+(1+log_3(4))N is therefore improved from slope 2.26186 to 1.63093, with a sharper actual-odd-count fence if the parities are known. The named child and the parent still require the physical height condition, not just equal moduli. This theorem does not certify the orbit of the large residual or resolve the level-two cluster.
