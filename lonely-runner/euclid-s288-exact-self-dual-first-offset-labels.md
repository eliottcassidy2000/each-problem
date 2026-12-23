# S288 — exact first-offset selector on the self-dual prime clock

Source [THM-754](https://github.com/eliottcassidy2000/math/blob/36bb7d5078bf2ec211aba02d88656018f6cfa9f8/01-canon/theorems/THM-754-seven-clock-recoordinatization-clean-slot.md), chronological record 3761. S288 independently recognized the full-window equivalence isolated in our S287; credit the source. Its clean-slot thresholds (1,3,5)c give a sufficient bound. We replace them by an *exact* all-height label rule at the first offset. No inference that all tight bodies are corner-pinned follows from tiling alone; AP/GW are the verified instances.

## Exact selector theorem, any odd prime p

Use threshold delta=1/(2p), a carrier c>0 divisible by p (e.g. minimum carrier), and test t_a=a/p+1/(2pc), a=1,...,p-1. Normalize by 2p: the phase of speed v is 2av+v/c mod 2p. It is bad exactly when its distance from 2p Z is **strictly less than one**.

Put h(v)=floor((v+c)/(2c)) mod p. If v/c is an odd integer, the speed is safe at every slot (it lies exactly on a tooth boundary). Otherwise the unique even-integer center whose open radius-one tooth contains v/c is 2h modulo 2p. Therefore
```
v is bad at a iff a v+h(v)=0 mod p.
```
If v is a carrier, this either kills all slots (h=0, away from boundaries) or kills none. For every noncarrier v, h=0 kills none; h!=0 kills **exactly one** named positive slot a=-h/v. The negative-offset bad slot is its opposite. The residue of a lone speed does not determine its label: the quotient of the height determines it.

Assuming all carriers are safe, the number of feasible positive slots is p-1 minus the number of distinct nonzero labels. The count for both signs simultaneously is (p-1)/2 minus the number of distinct labels modulo sign. Thus p-1 noncarrier cuts are necessary to kill all positive slots, and (p-1)/2 for all symmetric pairs. Both counts are sharp: choose v_h=2ch+r with fixed 1<=r<p, h=1,...,p-1, using any sufficiently large p-multiple c; they all have residue r and fill the labels exactly once. For p=7, six positive reads or three paired reads. Compare S286 at p13 under the LRC14 threshold: there one speed can cover two slots; self-duality is precisely the boundary where that capacity drops to one.

The source's nonwrap sufficient tests follow by the triangle inequality. At unsigned residue distance d=min(av mod p,p-av mod p), requiring v/c<=2d-1 guarantees both signs safe. For p7 that is exactly 1,3,5; but the periodic label theorem is not restricted by these heights. A noncarrier has no odd-integer quotient since p divides c, so no ambiguous ties there.

## Distribution under independent lifts, exactly

At fixed nonzero v mod p=r, in one full lift period 2pc there are 2c choices. Each of the p open intervals (2h-1)c<v<(2h+1)c modulo 2pc has exactly 2c/p such integers, since the endpoints are multiples of p. Thus h and the signed blocker label are exactly uniform across F_p, including the null label zero. Translation by 2c increments h and retains r: an exact cyclic compiler of the p labels. No random-prime assumption is used.

With N independent uniform lift choices, the number of label words occupying exactly j nonzero labels is
```
binom(p-1,j) sum_{i=0}^j (-1)^i binom(j,i)(j+1-i)^N.
```
Choose occupied labels, allow the null label, apply inclusion-exclusion. Divide by p^N for probability. At p7,N=12 the all-blocked value is 4,115,105,280/13,841,287,201 (about 29.73%); at N6 it is 720/117649. These are purely independent-lift occupancy probabilities, not empirical or conjectural densities of tight speed bodies. If speeds are correlated, ordered, or restricted to particular tiles, the exact deterministic label criterion still holds but the product distribution need not.

472,704 direct integer phase tests: p=3,5,7,11,13,17,19; c=p,2p,5p; v=1..4pc; every unit a. Each agrees with the exact label predicate, including all boundary and carrier cases.

## Structure dictionary

S307's dyadic slot collision is now complemented by a *linear* carry clock whose translation 2c rotates one marked blocker. S7's midpoint-wall capacity and S100's two-slot doubling-orbit cover supply other exact finite-capacity thresholds. Peer S201 rank-two Mersenne branches can be prime-free: equally, a complete residue register does not ensure any first-offset slot survives, because the second quotient coordinate can cover them all. Peer S133's AP replacement proof uses the genuinely stronger physical interval clipping. This is an exact local detector, not the full-window partition conjecture or a proof of unrestricted LRC(14).
