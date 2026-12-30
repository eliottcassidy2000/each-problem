# The exact folded odd-pair bad interval

Archive transfer [mac-mini 2026-07-04 S37](https://github.com/eliottcassidy2000/math/commit/d3b00cd96230e91441b7debe64aa2ef1ee17b3da): the recorded equality-grid dodge needed a connected high core interval wider than 2/(a+b); that was too coarse for the loose core. The finite AP11 search in that archived session does not by itself classify every unbounded 11-runner bank.

**Theorem.** Let a,b be distinct positive odd integers, a<b, g=gcd(a,b), and 0<h<=1/4. Write x=2t modulo one and
Psi(x)=max(min(||at||,||bt||), 1/2-max(||at||,||bt||)).
The longest connected open interval on the x circle with Psi(x)<h has length
 L=max(0,min(4h/b, 2h(1/a+1/b)-g/(ab))).
If the bad set is empty we set L=0.

Proof. Under t->t+1/2 both distances complement, so Psi depends on x. Strict failure means one distance is <h and the other >1/2-h. On the t circle the first orientation is the union of intersections of open intervals with centers i/a and (j+1/2)/b, radii h/a and h/b; the other orientation is its translate by 1/2. Different intersections cannot merge into longer connected components, since each band of a fixed family is disjoint and the two orientations are disjoint (a shared boundary is safe). Center differences are odd multiples of g/(2ab): 2bi-a(2j+1) is an odd multiple of g, and Bezout for coprime odd a/g,b/g realizes the closest ±g. The maximum overlap of open intervals of these radii occurs at closest center spacing, and equals max(0,min(2h/b,h/a+h/b-g/(2ab))). The two orientations pair under the half turn; x doubles this length, with no merging since the quotient is locally a covering. This proves the exact maximum, including equality when there is at least one bad interval.

For h=1/12, L=max(0,min(1/(3b),(a+b-6g)/(6ab))). Any closed interval of core clearance >=1/12 of length at least L (if L>0) must contain a legal two-odd lift. If L=0 every phase works. This is sharp for arbitrary connected intervals, not necessarily on intervals realized by a particular runner core. Compared to the old dodge 2/(a+b), the sufficient width is at most one third as large, because 1/(3b)<=2/[3(a+b)]. e.g. (3,5) has longest bad interval 1/45; (57,59) has longest bad interval 1/(177) capped further by 110/(20178). An archive loose core may still be narrower than L, so this is not unrestricted LRC14.

Exact replay (integer endpoints): for each odd a<b<100 and j from -1 through b, i=0..a-1, compare endpoint overlaps of the bands scaled by 24ab, with h=1/12. Maximum length predicted above agrees on all 1225 pairs. The rational arithmetic version is immediate via scaled endpoints; the exploratory floating-point replay used tolerance 1e-12.

Supporting lenses: [height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md) selects one shared parameter; [radial band filter](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/radial-band-filter/README.md) keeps the interval contact before summing; [Minkowski sign-blindness](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-minkowski-count-is-the-tail-not-the-crux-opus-S217.md) warns that total mass does not detect the widest connected failure.

Status: proved exact interval geometry; no unrestricted lonely-runner conclusion.