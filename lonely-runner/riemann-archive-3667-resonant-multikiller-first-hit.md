# S253: resonant multikiller first-hit transfer, exact for every core size

Rotation 103/5047, index 3667. [Opus S253](https://github.com/eliottcassidy2000/math/commit/6de7df9f88e9c185c7edfc039e4cd916ff4c652a) proposed a slow-fast balance for the singleton tail and a hexagonal norm interpretation. The exact singleton formula is already proved in the S251 Farey barcode. Here the true many-tail analogue is an ordered first-hit function, not a single speed or an unconditional equality from one local crossing.

Let m>=2, C={1,...,m-1}, A a nonempty finite set of positive integers, w>0 an integer divisible by m, and V=C union wA. Write f_A(u)=min ||a u|| and tau_A(r)=min{u in [0,1/2]: f_A(u)>=r} (infinity if empty). For every r with 1/(m+1)<r<=1/m,

**M(V)>=r iff tau_A(r)<=w(1/m-r).**

This is an exact all-height equivalence, even with arbitrary cardinalities and noncoprime A.

Proof: for any t between consecutive Farey fractions a/b,c/d of order m-1, b+d>=m and bc-ad=1. The two core coordinates give f_C(t)<=min(bt-a,c-dt), whose peak is 1/(b+d). Thus any core-safe t at level r>1/(m+1) lies in a cell with b+d=m. Its mediant t0=(a+c)/m is primitive, and the one-sided slopes of this upper envelope are b and d, both >=1. Consequently |t-t0|<=1/m-r. Since w/m is integral, all tail coordinates have phase a*w*(t-t0) modulo 1. Reflection and periodicity imply tau_A(r)<=w|t-t0| (even if w|t-t0|>1/2), proving necessity. For sufficiency choose t=1/m-tau_A(r)/w. Then r<=t<=1/m. All i*t for i=1,...,m-1 lie in [t,1-t], so f_C(t)>=r; the tail coordinates have precisely the first-hit phases up to reflection. QED.

This proves the correct generalization of the singleton slow-fast picture. Unlike the archive's general equality claimed from one balance point, the proof also excludes every other core cell above the threshold.

## Eventual exact rational ladder for EVERY fixed resonant tail bank
If M(A)<1/m, M(C union wA)=M(A) for all sufficiently large multiples w of m: take its first maximizing time u and t=1/m-u/w in [M(A),1/m].

If M(A)>=1/m, set R=1/m. The function tau_A is nondecreasing and left-continuous on (0,M(A)], by compactness of the first-hit points. For positive r its earliest point belongs to an interval lower endpoint (j+r)/a from one of the finitely many named owners a in A and 0<=j<=a/2. All feasibility inequalities for these endpoint candidates are linear in r once interval indices are fixed; hence there is a left-neighborhood of R with
```
tau_A(r)=(j+r)/a
```
for one fixed pair (a,j). Neither j=0 nor a the largest tail speed is forced. For sufficiently large multiples w of m the exact equation tau_A(r)=w(R-r) lies in that neighborhood and above 1/(m+1), giving
```
M(C union wA) = (a*w/m-j)/(a*w+1).
```
In particular w(R-M) converges to tau_A(R), which can differ arbitrarily from the singleton's phase first-hit. This is an actual first-hit tariff, not a replacement by the total number of tail intervals. At r=R all core maximizers are primitive a/m and every tail is zero, so a finite w never attains R in this second case. The same proof works when M(A)=R, by the left-continuous branch.

## Exact three-tail family with a nonzero first-hit carry
Take A={1,2,m}, m>=4. For 1/(m+1)<r<=1/m, the earliest possible time from owner 1 is r. Throughout [r,(1+r)/m) the m-coordinate is in its forbidden strip (1-r,1+r), since m*r>1-r. At u=(1+r)/m all three owners are safe: u>=r, u<=1/2, 2u lies in [r,1-r] (2(m+1)/m^2<=1-1/m for m>=4), and m*u=1+r. Thus tau_A(r)=(1+r)/m. For every w divisible by m with w>m+2:
```
M({1,...,m-1,w,2w,mw})=(w-1)/(mw+1).
```
The numerator -1 is forced by the named m-tail first-hit carry, not by the Eisenstein norm alone. The target equality is above 1/(m+1) precisely when w>m+2. For m=4,w=80 we get 79/321, m=5,w=100 gives 33/167, m=6,w=120 gives 17/103. These are new exact ladders for variable runner counts; the original 13-speed covering-min problem is not closed in general.

## Replay
Independently compute closed intervals on [0,1/2] by intersecting each owner's [(j+r)/a,(j+1-r)/a] for 0<=j<=floor(a/2), clip to [0,1/2]. Earliest retained lower endpoint is tau. For m=3,...,10, every 3-subset A of {1,...,9}, w=m,2m,5m, and the three levels
```
1/(m+1)+1/(4*m*(m+1)),
(2*m+1)/(2*m*(m+1)),
1/m,
```
there were 6,048 exact rational equivalence checks against literal full-family interval intersections, all passing. Additional example first-hit branches were inspected at m=4,...,8.

## Three fresh dictionary roots
* [Cyclic interval gain matroid](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-cyclic-interval-gain-matroid-physical-capacity.md): its actual interval start and wrap gain matter, not only length; here the signed winding carry j distinguishes the exact ladder.
* [Connected periodic bad cover to two-window recurrence](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/interval-conductor-to-two-window-prefix-recurrence.md): ordered occurrence windows cannot be replaced by a period count; our tau is the exact ordered endpoint observer.
* [183 odd-board carry and Ostrowski denominator](https://github.com/eliottcassidy2000/numerology/blob/main/183/odd-board-carry-order-and-ostrowski-denominator.md): the original singleton has j=0 and denominator 183, but nonzero j changes the numerator even at a similarly shaped denominator; no implication from the Witt comparison is claimed.
* Peer [S6102 self-affine shared control](https://github.com/eliottcassidy2000/each-problem/commit/410e939b177835e1f595a92fcaa31513674a0360): all tail phases are functions of the same scalar displacement, just as two marginal digit windows need not be independently realizable. Here the exact first-hit transfer retains the joint constraint.

Frontier: unrestricted nonresonant banks, arbitrary core phases, and global covering-min 14/183 remain open. The next step is to compute the first-hit observer in terms of actual (possibly distinct) core peak charts rather than assume scalar resonance.
