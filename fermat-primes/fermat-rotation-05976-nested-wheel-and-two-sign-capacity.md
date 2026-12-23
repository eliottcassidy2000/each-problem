# S5976 — Close nested wheel conjecture and exclude even-only two-sign wheels through 150

**Status:** rederivation of W1's corrected criterion and a new uniform even-only two-sign capacity certificate through 150. Chronologically next archive [wheel follow-up](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/unit_shields_wheel_followup_20261116/wheel/WHEEL_FOLLOWUP.md) already proved W1 and excluded N120 even with odd-order single-sign labels using a stronger specific argument. Credit that prior result; the tight named-census formula is this pass's extension. Chronological packet [WHEELS2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/wheels_spine14_shield_20261116/WHEELS2.md) also independently contains the very same opposed-parity capacity inequality (even stronger with odd-order single-sheet labels). Therefore the capacity proof is a rederivation, not a new theorem. Not a proof of least Sierpiński/Riesel number or of universal W3 nonexistence. Rotation pass 41, base 1274. Source [WHEELS.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_three_wheels_synthesis_20261116/WHEELS.md), THM-5254 and HYP-9823.

## Theorem 1 (exact nested reduction)
Let N=2^a m, m odd, and let W(N) contain every prime p with ord_p(2)|N. Then a one-sign wheel cover exists iff either the dyadic prime orders alone admit a cover of Z/2^a, or the projected odd-wheel classes (one per nondyadic prime of modulus oddpart(ord_p(2))) cover Z/m.

The forward implication rederives the corrected W1: choose ANY uncovered dyadic fiber c mod 2^a (if none, first alternative). Every nondyadic class intersects that fiber either not at all or in a single class modulo the odd part of its order. Parametrize by x=c+2^a t. Restrict the assumed cover to this fiber, and the surviving classes give a full cover of Z/m. Unused primes can be assigned arbitrary phases. Conversely every dyadic level has at least one prime as proved in the archive, so nest one at each binary level leaving one fiber, and CRT lifts the projected cover there. The first alternative is immediate by pulling back a dyadic cover. This only uses the existence of one prime per binary level; it is not valid in a base where a level is missing without extra hypotheses. As originally worded W1 omitted the dyadic-only case, so e.g. W(64) covers but its empty nondyadic wheel does not cover Z/1. For a<=5 the archived dyadic mass <1 excludes the first alternative; for a>=6 W(64) proves it. Thus no unfounded restriction on nonnested covers is necessary.

## Exact threshold census at prime odd part
If a<=5 and m=q is an odd prime, and the total nondyadic multiplicity c(a,q)=q, with at least one prime of order 2^a q, then EVERY cover is nested on its dyadic classes. Each uncovered binary fiber needs every one of the q nondyadic primes serving a distinct odd residue. The prime of full binary depth can meet only one such fiber. Thus exactly one binary residue x is uncovered, and total dyadic mass 1-2^-a forces disjointness. For each x, the one dyadic class at level i must be the sibling of x's i-bit prefix (induct on i, avoiding earlier classes); q! distinct assignments to the odd residues determine all nondyadic CRT phases. Exact number 2^a q!, with named primes. This proves the archived 48 patterns at 24 and gives 1920 at 80, 80640 at 112 using their exact multiplicities. Not a census of least coefficients.

## Theorem 2 (opposed-parity capacity, both signs)
Let nu(d) be order multiplicity. If there is a two-sign cover using an even-order prime wheel, with each prime's two phases constrained by d/2, then N even and
```
sum_(d|N, d>=4, 4|d) nu(d)/d
  + 2 sum_(d|N, d>2, d=2 mod4) nu(d)/d >= 1.
```
Proof: the unique order-2 prime is 3. Its phases cover opposite parity strata on the two signs. Select just the *uncovered* parity on each sheet, altogether N marked positions (N/2 each). Order 2 supplies zero positions there. Every higher even order d divisible by 4 has phase difference d/2 even; both classes have the same parity. They can contribute on at most one of these two selected strata, supplying at most N/d positions. If d=2 mod4 the phases have opposite parity; they may contribute on both selected strata, totaling at most 2N/d. Odd orders are absent in the self-dual model of W3. Counting proves the inequality. This does not assume disjointness of arbitrary higher phases or nested dyadic classes. If odd-order primes are allowed for only one sign, they contribute at most N/(2d) each for even N, giving a distinct weaker necessary condition for general Brier covers.

Apply the exact integer inequality by multiplying by N to the archived [order multiplicity table](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_three_wheels_synthesis_20261116/receipts/wheels2_base2_150.out) of 149 periods 2..150. None reaches N (odd N automatically cannot have an even-order cover). Largest capacity fraction among all rows is 106/120=53/60 at N120, then 117/144=13/16 at N144, 110/140=11/14 at N140. Thus **period 120 has NO self-dual even-order cover**, providing a uniform alternate certificate for the archived timeout, already settled more strongly in the next packet. This is a proof using the order multiplicities of the pinned factorization receipt, not a new unfactored period computation.

Replay:
```python
for line in open("wheels2_base2_150.out"):
    if not line[0].isdigit(): continue
    n,_,orders,*_=line.split("|")
    N=int(n)
    cap=sum((2 if d%4==2 else 1)*(N//d)*k
            for d,k in [tuple(map(int,s.split(":"))) for s in orders.split()]
            if d>2 and d%2==0)
    assert cap<N
    if N==120: assert cap==106
```
The capacity bound can be applied instantly at any higher period whose multiplicities are factored. It does not exclude all periods, or coefficients with two sign-specific sub-wheels containing odd-order primes.

**Cross-links.** Source 63 Zsigmondy gap forces 24 rather than12; the B24 von Staudt primes (2,3,5,7,13) match prime Coxeter numbers of the pure-A Niemeier lattice through divisors of 24; and the Leech shell identities at 196560 are separate arithmetic, not a cover mechanism. [Euclid S106](https://github.com/eliottcassidy2000/each-problem/commit/3bb3c9d2466c3d8d2d4872394eaca268e5c9491e) similarly fixes actual marked CRT peak fibers rather than relying on global density. The source's one-sign capacity and two-sign capacity are genuinely different, just as the 3x±1 overlays distinguish a shared physical edge from two independent phase choices.
