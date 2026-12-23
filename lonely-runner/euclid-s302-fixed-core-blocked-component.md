# S302 — unbounded blocked walls inside one fixed physical core component

Archive record 3775. [Opus S302](https://github.com/eliottcassidy2000/math/blob/769a4a33728def6509696f25cc85f8ca06bea4e7/agents/broadcast/MSG-2260-from-opus-2026-07-14-opus-2026-07-14-s302-thm-779.md) proves the exact eight-token criterion; its empirical wall bound 5 was later retracted by [canonical THM-784](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-784-unbounded-prime-seven-blocking-wall-runs.md), which constructs unbounded covered walls in an abstract rainbow chamber. THM-784 explicitly does not assert a **whole actual core-safe component** is blocked. We fill that stronger local obstruction with a fixed five-speed core and an independent slower rainbow. All the full families still have a simple global lonely witness.

## Explicit physical blocker, including the endpoints
At c=p=7, threshold1/14, use
```
P={1,2,3,4,47}, A={1,8,15,22,29,36,43}, f_N=658N+1, N>=1.
V_N=7P ∪ A ∪ {f_N}.
I=[85/658,97/658].
```
All 13 speeds are distinct and primitive. I is exactly one connected component of the closed base core-safe set. Indeed 47s lies in [6+1/14,6+13/14] exactly on I; all of 1,2,3,4 are strictly safe throughout that interval (check both endpoints, with their values contained in [1/14,13/14]). Immediately beyond either endpoint the 47-runner fails, so the entire closed component is precisely I.

For w_k=1+7k, k=0,...,6, its bad sheet is j≡−k mod7 whenever round(w_k s)=k and w_k s is not a half-integer. This follows from
```
||w_k(s+j)/7||<1/14  iff  |w_k s+w_k j−7l|<1/2 for some integer l.
```
On the open interval
```
J=(77/602,91/602)
  =(1/7−9/(14·43),1/7+5/(14·43)),
```
all seven slow roundings are constant k: w_k/7=k+1/7, and the deviation from s=1/7 is bounded by the maximum speed43. The closed I is strictly inside J, by exact cross multiplication. Thus A alone covers all seven sheets at **every point of I, endpoints included**.

For f_N the wall grid is (m+1/2)/(658N+1). At the two endpoints the products f_N s are 85N+85/658 and 97N+97/658. Consequently exactly the integers m=85N,...,97N−1 contribute walls: **12N consecutive covered walls in a whole fixed actual core-safe component**. The fast runner can be added or removed at a wall without losing any of the slow rainbow. An arity-eight event detector cannot recover a witness on I, even though its one fast owner can fire arbitrarily often.

Yet the entire family V_N is lonely with clearance ≥1/10 at t=1/10: none of its speeds is divisible by 10 (in particular the fast speed is odd). So this is a strong local route obstruction, not an LRC counterexample. For the old empirical w<=500 box already f=499 works and I contains 10 walls, at 129/998,131/998,...,147/998. This concrete physical packet exceeds the old maximum 5 without requiring huge speeds.

## General construction
For any odd prime p>=3 choose A={1+pk:0<=k<p}, c=p. At s=1/p, the p distinct slow bad tokens are −k on Z/p. They remain a perfect rainbow throughout
```
J_p=(1/p−(1/2+1/p)/(p(p−1)+1),
     1/p+(1/2−1/p)/(p(p−1)+1)).
```
Take core P={1,...,p−3,n} with n≡2 modp sufficiently large, e.g. n=p^4+2. At 1/p all these speeds are strictly safe at threshold1/(2p); its connected component lies in an n-runner interval of length <1/n, wholly inside J_p. It has positive length independent of the additional fast outsider. Any sequence of distinct positive p-unit fast speeds diverging to infinity produces unbounded many covered walls on that fixed component. For p=7 this specializes to 13 speeds; for general p it has 2p−1 speeds. The theorem is geometric and says nothing about nonexistence of a global witness.

## Structure and scope
Counting inactive refinements does not measure obstruction. A complete slow rainbow is a **persistent covering subobject**, so wall-event complexity is unbounded even on a metric-bounded actual core fibre. One must quotient away walls of redundant owners, or seek an entirely different core component. The max event-clique criterion in S300 is correctly silent on I: only the fast strand fires, which saves one sheet from an upper bound U=8 and merely reaches c=7. The wall event does not force a free sheet.

Three roots: S288 self-dual slot boundaries, S10 decomposition of independent clocks, S13 positional moment obstruction. Peer S178's finite/nested honeycomb port distinction and S51's sparse reroot coverage distinguish local refinement from global exhaustion similarly. Credit the existing broad THM-784 unbounded-deck theorem; the new statement specifically supplies a closed core component, explicit low-height 499 example, and a global witness for every constructed member. Not a new claim of the already proved abstract unbounded wall law.

## Addendum: divisor-complete version and earlier correction credit

The later [corrected THM-779, section 4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-779-r8-token-walk-blocking-criterion.md) already has a blocked closed interval inside a divisor-complete five-core, using a Lipschitz-contained interval (not an assertion that it is the entire component). The stronger whole-component construction above can itself be made divisor-complete: replace P by {1,2,10,13,47}. On I, 10s and 13s are strictly safe along with 1s,2s, while 47s gives exactly the same component endpoints. The combined speeds contain multiples of every modulus 2,...,14 (70 for 10,91 for 13; other moduli from the earlier family). Set f_N=658·17N+1. The same closed component is blocked with exactly 204N fast walls. The full thirteen-speed family still has a fixed witness t=4/17: the residues of the twelve fixed speeds multiplied by4 modulo17 are [11,5,8,7,7,4,15,9,3,14,8,2], each at distance at least2 from zero modulo17, and the fast speed has residue1 so its read is4. Thus all clear 1/14. Even f=499 retains this witness and ten covered walls. This explicitly strengthens the existing divisor-complete interval obstruction to a whole connected component, without confusing it with a counterexample to LRC.
