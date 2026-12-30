# A directional residue lift beyond the large-multiple perturbation bound

Source [opus S571, HYP-2102](https://github.com/eliottcassidy2000/math/commit/2456d9dc099a8fc2c8296575f292cb3bcdfc12dc). The archive's reduction C' (a multiple of n forces M>1/n) must be restricted to primitive tuples, since scaling a floor-tight tuple by n preserves clearance but makes every speed divisible by n. Its large-multiple partial result uses LRC(n−1) and the ratio v>(n−1) max(other speeds). Here are more local bounds requiring neither the smaller-runner theorem nor that ratio.

Let n>=3, V a set of n−1 distinct positive integer speeds, v=nw∈V, and X=max(V\{v}) (when this set is nonempty). Define residue classes of the other speeds modulo n.

**Unit directional lift.** Suppose v is the only multiple of n, v>X, and some unit residue r modulo n is absent from the other speeds. Then the safe set at threshold1/n has strictly positive measure. Consequently if a primitive set with a unique multiple of n, which is its largest speed, is not strictly lonely, then every unit residue modulo n must occur among the other speeds. In particular whenever φ(n)>n−2, including all prime n, this configuration is strictly lonely.

Proof. Set j=r^{-1} modulo n and t0=j/n. All other phases are nonzero multiples of 1/n and hence safe weakly. No phase equals1/n because r is absent. Move in the negative t direction. Every other phase initially at 1−1/n moves inward; every strict interior phase has at least1/n margin before reaching the lower boundary. More explicitly, the first lower boundary for c occurs at displacement (x_c−1/n)/c>=1/(nX), where x_c is its representative at t0. Thus at t=t0−δ, 0<δ<1/(nX), all other phases are strictly safe and no wrap occurs. The marked v has phase −vδ mod1, safe strictly when δ∈(1/(nv),(n−1)/(nv)). These two open intervals overlap since v>X. This gives an open true safe interval. Reflection exchanges a missing r and the corresponding possible opposite contact, with the same conclusion.

**Divisor lift.** More generally let d be a proper divisor of n with 2<=d<n. Suppose no other speed is divisible by d, and write h=n/d. At t0=1/d, all unmarked phases are at distance >=1/d=h/n. The interval |δ|<(h−1)/(nX) around t0 is therefore strictly safe for all unmarked speeds. As above, intersect its positive half with (1/(nv),(n−1)/(nv)): there is an open strict witness whenever
\[
v(h-1)>X.
\]
This can handle a marked speed which is not the maximum. No other multiple of n can coexist under this divisor condition because it would be divisible by d.

An example with n=14, v=14 and d=2, choose the other 12 speeds to be 1,3,...,23. All are odd and X=23, while v(h−1)=14·6=84>23; thus strict safe measure, despite the marked speed being smaller than X. The n−1-induction ratio in the archive would have required 14>13·23, which fails.

**Exact one-sided lift bank.** Both proofs are special cases of a literal rational interval test. Pick an integer j with every unmarked residue c j mod n nonzero. Set x_c=(cj mod n)/n, and compute
\[
L=\min_c (x_c-1/n)/c,\qquad
R=\min_c (1-1/n-x_c)/c.
\]
These are nonnegative. The open interval (j/n−L,j/n+R) is strictly safe for the unmarked runners when nonempty (each phase stays between the two endpoints; neither crosses an integer). For the marked v divisible by n the bad arc centered at j/n has radius1/(nv). If max(L,R)>1/(nv), an open true safe interval for all exists. Conversely if max(L,R)<=1/(nv), this *particular local unmarked safe interval* is completely covered by the marked forbidden arc; this says nothing about other unmarked safe intervals or other times. The test is exact for the component containing the anchor (with zero-length on a side for floor contacts). Direction, not just the symmetric radius, matters.

Thus any remaining C' obstruction must simultaneously evade the unit residue missing-side condition, every qualifying divisor lane, and the exact one-sided lift bank. These are sufficient local gates, not a proof of C' or LRC. They preserve the actual speed labels and connect the archive's mod-odd multiplication-table marks, signed pinch endpoints, and the S569 factor-support decomposition.


**Several marked multiples (cluster extension).** Let W be all marked multiples of n, with min speed A and max B, and nonempty unmarked set U with X=max U. At a unit anchor t0=j/n with one missing signed contact residue, the unmarked one-sided open interval of width at least1/(nX) is strict, exactly as above. For every marked speed simultaneously choose the same displacement magnitude δ in
\[
(1/(nA),\ (n-1)/(nB)).
\]
Throughout this interval every marked phase has distance strictly>1/n, without needing a wrap or a lower-runner conjecture. It is nonempty and intersects the unmarked strict interval whenever A>X and B<(n−1)A. At a proper divisor anchor d with no unmarked speed divisible by d, replace the first bound A>X by A(n/d−1)>X. Thus an entire cluster of multiples is handled even though the original no-other-multiple assumption is dropped; the aspect-ratio bound is only sufficient. For instance n=14 and marked speeds 14,28,56, unmarked odd speeds 1,3,...,19 give 13 distinct speeds; at t0=1/2, h=7, A(h−1)=84>19 and B<13A, so all have a strict positive interval. This does not invoke LRC for the cluster or any independence.