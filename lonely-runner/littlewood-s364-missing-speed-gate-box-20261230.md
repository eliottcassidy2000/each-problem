# S364 transfer: a missing-speed witness for the entire small gated box

Source [S364](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-composite-gate-feedback-s364.md). The archived 14- and 15-runner scans found only positive-gap gated sets up to speeds 17 and 18 respectively. The following elementary argument proves those entire boxes without exhaustive search and extends them to all n>=12.

Let V be any set of n-1 distinct positive speeds <=M, containing n, with n<=M<2n. Denote the target clearance by 1/n. Since n occupies one slot, some r in [1,n-1] is absent.

**Missing-speed lemma.** If r>M/2, t=1/r is strictly safe because no speed in V is a multiple of r. Otherwise, if there exists an integer q with M+r<q<2n and gcd(r,q)=1, use t=r^{-1}/q (the inverse taken modulo q). For every v in V, the residue v r^{-1} modulo q cannot be 0 because v<=M<q. It cannot be +1 because that would force v=r (absent), nor -1 because that would force v=q-r>M. Thus all distances are at least 2/q>1/n. This is a common strictly safe point, not just one protected endpoint. A positive open interval around it follows, with half-width at least (2/q-1/n)/M if the second construction is used, or (1/r-1/n)/M if the first is used, by the M-Lipschitz minimum clearance.

## Uniform extension of the archived boxes

Take M=n+3, n>=12. For any absent r<=floor(M/2), the interval of candidate q contains n-4-r consecutive integers. For n>=25 and r>=7, this length is at least r/2. Every such interval meets a unit modulo r, using the following explicit unit banks:
- odd r: 1,(r-1)/2,(r+1)/2,r-1 give consecutive cyclic gaps at most max(2,(r-3)/2)<=r/2;
- r=2m, m even: 1,m-1,m+1,2m-1 give gaps at most max(2,m-2)<=r/2;
- r=2m, m odd>=5: 1,m-2,m+2,2m-1 are coprime to r and gaps at most max(4,m-3)<=r/2.
For r<=6 the largest cyclic unit gap is at most 4, also less than the candidate interval length when n>=25. For n=12..24 the finite remainder is small: for every r<=floor((n+3)/2), choose the first q>=n+4+r coprime to r. All are <2n by direct integer enumeration. The absence r>M/2 is already covered. Consequently every n-gated set with max speed <=n+3 has a positive gap for all n>=12. This proves the archived n=14 and 15 gated boxes and gives a cheap specific witness for each set. No statement for unrestricted speeds follows.

## Wider asymptotic gated box, via explicit elementary coprime counts

In L consecutive integers, inclusion-exclusion over prime factors of r counts units modulo r at least L phi(r)/r-2^omega(r). The ratio 2^omega(r) r/phi(r) is at most sqrt(30r): for p>=7, 2p/(p-1)<=sqrt(p), and the extra factors at 2,3,5 collectively are sqrt(30). Thus the candidate interval is guaranteed nonempty in units if

    2n-M-floor(M/2)-1 > sqrt(30 floor(M/2)).

This is sufficient uniformly for all r<=M/2. In particular every gated set in a box M<=4n/3-O(sqrt(n)) with sufficiently large explicit constant has positive gap. More generally for any fixed epsilon>0, the product 2^omega(r)r/phi(r)<=C_epsilon r^epsilon, since 2p/(p-1)<=p^epsilon beyond a finite prime cutoff; absorb the finitely many small-prime factors into C_epsilon. Hence the excluded gated range reaches M<=4n/3-O_epsilon(n^epsilon). The leading 4/3 is a sufficient-range asymptotic, not an optimality claim: the method ignores additional missing velocities and more elaborate marked denominator choices.

## Replay
All 133 pairs (n,r) in the finite remainder n=12..24 pass the q condition. Independently enumerated all 1,820 gated sets at n=14,M=17 and all 2,380 at n=15,M=18; chose the first missing r, constructed the rational witness, and checked every distance by exact integer residue comparison. All 4,200 sets pass strictly. The proof above is uniform and does not depend on the number of enumerated sets.

Connections: the [marked Farey skeleton](https://github.com/eliottcassidy2000/each-problem/commit/2e8617307cd373e48603d77c7c35a22dffb1dd9c) identifies the actual named unit residue; the [odd primorial sandwich](https://github.com/eliottcassidy2000/each-problem/commit/71633c6d64da88289fae3fbc89e3d622b41cae24) uses the same distinction between raw quotient density and coprimality; [S460 quarter-turn fork](https://github.com/eliottcassidy2000/each-problem/commit/a6df826fbff6104efb8d39c0515e8f2c7cd85649) demonstrates a different bounded-speed obstruction with two physical witness times. Gauss's [all-safe-components recurrence](https://github.com/eliottcassidy2000/each-problem/commit/0a339e30601d9e211f22598249174b2d123a35a8) is complementary: once an explicit strict witness gives an interval, it can be retained rather than reset in scale transfer. No general LRC proof.
