# Opus S526: every AP slab is essential, at all orders

Source [S526 permutohedron attempt](https://github.com/eliottcassidy2000/math/commit/ace6e9732561375acc5f46d0d919f99ceb6fa0da) corrected the Bonferroni direction and reported that the 13 AP slabs are essential. The attempted universal redundancy lemma has an exact obstruction at EVERY order, with explicit private open witnesses and a bounded rational denominator.

For total N≥3, speeds V={1,...,N−1}, threshold 1/N, and any named speed v∈V, construct a time where exactly v is strictly bad and all other speeds are strictly safe.

If v>(N−1)/2, take t=1/v. No other speed is divisible by v and all nonzero residues have circular distance ≥1/v>1/N. The chosen speed is zero.

If v≤(N−1)/2, choose q∈[N+v,2N−1] with q≡1 mod v; the interval contains at least v consecutive integers. Let a be the inverse of v mod q, and take t=a/q. Every speed w∈V is nonzero mod q. Since N<q<2N, the only nonzero strictly bad residues are ±1. Multiplication by a is injective, and w a≡±1 means w≡±v mod q. The positive representative of −v is q−v≥N, absent from V. Hence v alone is bad, with distance 1/q<1/N, and every other w has distance ≥2/q>1/N. The strict inequalities persist on an open neighborhood. For v=1 choose q=N+1 (all integers are congruent to 1 mod1).

Thus each of the N−1 named forbidden slabs contributes an exclusive open zone, even though the AP itself has a finite closed safe set. Deleting any one slab strictly increases the safe measure. A universal proof by showing one of the AP's slabs redundant cannot work, for any N. Every private witness used here has reduced denominator <2N, and the construction does not require prime denominators.

More quantitatively the clearance slack in the small-v construction is at least min(1/N−1/q,2/q−1/N)>0. Dividing by max velocity W=N−1 gives a guaranteed symmetric neighborhood radius around the witness (or smaller to keep strict endpoints), since each circular norm is W-Lipschitz in t. This is a local physical certificate, not a claim that arbitrary speed sets have no redundant slabs or a solution of unrestricted LRC.
