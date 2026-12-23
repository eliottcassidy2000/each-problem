# S280 — projective ancestry and exact totient fibers of the missing coordinate

Archive [hidden-itinerary theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/ancestry/PROOF.md). Rotation index 5335.

Use the inherited thin strip 0<=d<=A<=W<2A, A odd, W=d mod2, and active word matrix
M(A,W,d)=(hA+bW-d,aA+tW,A), t=2^n, n>=2, t/2<a<t odd. The letter is uniquely specified by (t,a). Physical seeds and reachability remain necessary.

**Theorem 1 (content-preserving homogeneous orbit).** gcd(A,W,d) is conserved by every active word. Consequently the pair of exact ratios N/D,V/D for output (N,V,D) recovers the entire itinerary from any fixed seed, even without the absolute size. The seed's content is the only scale sidecar. Two primitive seed packets on the same projective ray are identical; all positive odd multiples of a packet have identical projective itineraries.

Proof: any common divisor of the output divides D=A and tW=V-aD. Since A is odd this divisor divides W, then also d=hD+bW-N. The converse is immediate. Recover the primitive triple by clearing denominators jointly and dividing the common gcd; multiply by seed content and run the archived inverse. If two different seeds are on the same ray, one cannot infer original scale without the sidecar. If the seed is known, scale is recovered exactly. Both ratios are observable from the archived three physical probes, but the ratios are not independent prescribed counts.

**Theorem 2 (one projective ratio exact ambiguity).** Suppose that only the ratio V/D is given. Its strict dyadic scale interval uniquely determines t. Write V/D=v/q reduced, q positive odd. Set a=v q^(-1) mod t (canonical), reject if not active, then p=(v-aq)/t. Reject unless q<=p<2q. The old W/A=p/q is exact; gcd(p,q)=1. Among PRIMITIVE formal thin predecessors satisfying A<=B, the number with this given output ratio is, for B>=q,
 
    (q+1)/2 + (q/2) sum_{3<=k<=B/q, k odd} phi(k).

If B<q it is zero. Thus asymptotically for fixed admissible ratio the number is B²/(pi² q)+O(B log(2B/q)), and every one has a distinct second output ratio N/D. The ambiguity is already quadratic in the denominator budget even after eliminating pure scale.

Proof: because the old A is odd, reducing V/D divides numerator and denominator by an odd integer, preserving the modular-unit decoder. The exact ratio equation forces A=kq,W=kp with k positive odd. Primitive content iff gcd(k,d)=1. For k=1, exactly (q+1)/2 d in [0,q] meet the parity requirement. For k>1, each reduced residue mod k has q lifts in [0,kq], and the involution d->kq-d pairs all admissible residues with opposite parity. Hence exactly q phi(k)/2 satisfy the requested parity. Injectivity of projective output for primitive packets follows from Theorem 1 and the source inverse. For the asymptotic, use phi(k)=k sum_{e|k} mu(e)/e and sum of odd m<=x = x²/4+O(x). The resulting leading constant for the odd totient sum is (1/4) product_{p odd}(1-1/p²)=2/pi². The divisor tail and harmonic sum give O(K log(2K)).

Finite exact check (3834 cases): for odd q<=31, every reduced q<=p<2q and odd k<=35, count d in [0,kq] with d=kp mod2 and gcd(k,d)=1; compare to the formula. Every case matches. The result concerns the formal strip, not the number of physically owned packets in a fixed seed orbit; quadratic ambiguity cannot be interpreted as a physical count lower bound.

Three archive connections: S279's mixed Smith factors distinguish full integer matrix images from primitive points; S116's bad-prime seam identifies the determinant's sole prime as harmless on the odd coordinate; the October26 guarded composition chart requires the actual image predicate even when homogeneous data reconstruct a formal point. The totient fiber is the same primitive-ray counting geometry as the odd-mod multiplication-table unit rails; an exact projective strip rational count, not a Collatz orbit proof. Kaczynski S204's full ancestry tree keeps physical ownership after scalar compression; here both ratios retain the entire unique ancestry and one ratio forgets a genuinely growing coordinate. Investigate which of these primitive formal ancestors actually belong to the physical orbit, rather than declaring the scalar-selection obstruction solved.
