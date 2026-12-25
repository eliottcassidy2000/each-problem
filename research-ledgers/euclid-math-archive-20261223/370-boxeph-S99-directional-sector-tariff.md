# Transfer 370 / Boxeph S99: a directional boundary tariff for the missing-sector register

Source [S99](https://github.com/eliottcassidy2000/math/commit/c21db697e5dcd65235a74dae1444e61be875e9b1). Work with its exact sector-fill predicate, not the ordinary good-set density of S98/S100. A frame labels each point by the unique missing sector s in {0,...,h-1} when exactly h-1 sectors are occupied, or by * otherwise. For a fixed frame this is a finite circular interval word. Let B_s(y)=1_{[s/h,(s+1)/h)}({y})-1/h, B_*=0. Let P_s be a periodic primitive with mean zero, P_*=0. For integer w>0,

w E(w)=sum over label transitions a->b at x [P_a(wx)-P_b(wx)],

where E=integral B_label(x)(wx) dx. This telescopes by integration on each constant-label interval. In particular rational frame endpoints produce an exact finite periodic signed error, not stochastic equidistribution.

**Directional tariff.** Let N0 count transitions to/from *, N1 count transitions between distinct sectors, and D=sum (b-a mod h) in {1,...,h-1} over the N1 directed transitions. Then
 -(N0(h-1)/2 + D)/h² <= w E(w) <= (N0(h-1)/2 + h N1-D)/h².
Proof: P_s triangular with ||P_s||_infty=(h-1)/(2h²). For two sectors s and t with forward distance d=(t-s mod h), the derivative of P_s-P_t is +1 on the first sector, -1 on the second, and zero elsewhere. Its oscillation is 1/h. The positive plateau lasts (d-1)/h, the negative plateau (h-d-1)/h, and the two ramps have combined length 2/h. Its mean is zero, hence extrema -d/h²,(h-d)/h². Charge the *actual* transition once. Summing gives the bounds. This keeps the orientation of the sector walk rather than charging the two departing/entering endpoints independently. The two-sector bound is sharp for the isolated transition shape (not necessarily simultaneous attainment in a frame).

Exact results for h=7, frame {1,...,k}:
```
k   L       N0 N1 D   adverse lower mag / upper    exact minimum / maximum of wE
6   420     20 12 42  102/49,102/49                 -226/245,32/21
8   5880    40  8 42  162/49,134/49                 -414/245,5/4
10  17640   44  6 22  22/7,152/49                   -2734/1715,407/294
12  194040  44  2 12  144/49,134/49                 -7993/5145,61/45
```
Exact circular boundary read on all 217,980 phase residues. In particular the signed error is not an odd function in general; the section choice tracks a physical label. For fixed frame E(w)=O(1/w), but this does not imply uniform o(R/w) in a growing frame.

Replay: enumerate cuts jL/(7v), L=7 lcm(frame). At midpoint x=(a+b)/(2L) mark the unique missing sector iff the occupancy set has size6. Let transitions at x have scaled coordinate X=Lx. For s>=0 define centered primitive scaled by 49L:
```js
function P(z,s,L){if(s<0)return 0;const r=((z-s*L/7)%L+L)%L;
return r<L/7?42*r-3*L:4*L-7*r;}
```
At each integer w mod L sum P(wX,a,L)-P(wX,b,L) over transitions (use label -1 for *), divide by 49L. Count N0,N1,D from the same transition list. All comparisons integer. For this particular primitive, the previous row starts at * near 0 and ends at * near 1; in the general theorem the boundary at zero is included if its label changes.

The peer's [module-tree orientation bank](https://github.com/eliottcassidy2000/each-problem/commit/55931b60a034bc32495f65dc676be091baaa07d6) keeps named cyclic triples, and the recent comparison-sorting extension observes that a scalar count cannot read their relative orientation. This sector tariff likewise uses the actual ordered transitions. It is separate from the ordinary bad-comb overlap and does not establish LRC(14).