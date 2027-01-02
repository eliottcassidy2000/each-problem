# S56 transfer 1119: all-depth one- and two-phase target compiler for Cryptid A6

Actually read [S56 README](https://github.com/eliottcassidy2000/math/blob/2807ee83497f47e06311463c9e4fc5dc9dcf752e/05-knowledge/results/bb6_cryptids_odd_orbits_20261025/README.md) and [audit](https://github.com/eliottcassidy2000/math/blob/2807ee83497f47e06311463c9e4fc5dc9dcf752e/05-knowledge/results/bb6_cryptids_odd_orbits_20261025/AUDIT.md). We work on the cited macro rules, not a Lean/native-machine replay. A6 blank-tape nonhalting/halting, long landing combs and entire sweep basins remain open.

## 1. Invert the exact first phase

Use the source's P(v0,w0)=J(0,v0,w0), A=v0+6. The cascade endpoint at depth j is
```
V=A*2^j-6, W=w0-2A(2^j-1)+3j, 0<=W<=2V+8.
```
Conversely any nonnegative endpoint in that range has exactly one potential preimage for each j>=0 such that 2^j|(V+6) and (V+6)/2^j>=6:
```
v0=(V+6)/2^j-6, w0=W+2(V-v0)-3j.
```
All these preimages are legal at that depth. Reverse one cascade step: Vold=(V-6)/2, Wold=W+V+3. Its continuation inequality Wold>=2Vold+9 is precisely W>=0. This continues inductively with nonnegative coordinates; the range condition ensures stopping at the intended endpoint.

The corrected capture family F in S56 has v even>=4 with w=4v+29, or v odd>=5 with w=4v+33. The COMPLETE set of phase endpoints that next enter F is:
```
V>=14, V=2 mod4, W=V+14;
V>=16, V=0 mod4, W=V+18;
13<=V<=27, W=57-2V;
(V,W)=(28,1),(29,0).
```
Proof: for W>=3 put t=floor((W-3)/2), u=V+3-t, eps=(W-3) mod2. If eps=1 and odd u>=3, the source gives P(u,4t+5). Capture requires u>=5, t=u+7, hence V=2u+4 and W=V+14. If eps=1 and even u>=4, it gives P(u+4,4t+1), so t=u+11, V=2u+8, W=V+18. If eps=0 and u even>=2, it gives P(8,2u+4t+1); equal w=61 iff u+2t=30, i.e. t=27-V, u=2V-24. The remaining small-W table yields precisely the last two points. All other labels return or halt. The HALT endpoint is W=2V+8 exactly.

In particular from P(0,w0), V=6*2^j-6. The exact first-phase capture starts are N_j=18*2^j-3j-4 for j>=2, and the single additional w0=51 at j=2. All first-phase halts are T_j=24*2^j-3j-16 for j>=0. The second source's warning about P(2,37) is essential: it reaches P(3,45), which is not captured.

## 2. All-depth two-phase compiler

For a sweep start of first depth d let V=6*2^d-6 and base=12(2^d-1)-3d. Physical start w0=base+W. Apart from W<=2, any first phase returning a phase-state P(x,y), not a sweep return, lies on one of three affine lines in t:
```
eps=1, odd u:  x=V+3-t, y=4t+5
eps=1, even u: x=V+7-t, y=4t+1
eps=0, even u: x=8,     y=2V+7+2t
```
Here W=2t+3+eps; all original guards still apply. For each potential second depth j, its endpoint
```
V2=(x+6)2^j-6, W2=y-2(x+6)(2^j-1)+3j
```
is affine in t. Intersect the line with each of the five target lines W2=a V2+b given by (a,b)=(2,8),(1,14),(1,18),(-2,57),(0,1),(0,0). (Six lines counting both isolated endpoints separately.) Solve exactly for integer t, and test the target parity/range guards, first and second depth and original phase outputs. Then check the small W<=2 starts separately. Reject first-phase halts or captures when counting *exactly* two phases.

There is no zero slope in the resulting equations: for x=x0-t (y slope 4), slope of W2-aV2 is 2+(a+2)2^j, positive for a>=-2; for x=8 the slope is 2. Also j cannot exceed d+4: y<=24*2^d+5, x+6>=6, and j>=1 continuation at level j-1 forces 2^j <= y/(2(x+6))+1+3j/(2(x+6)) <= 2*2^d+2+j/4, false for j>=d+4. Thus O(d+1) candidate equations suffice regardless of the exponential window length. This is an exact finite-depth *phase* compiler (not two complete sweeps).

## 3. Replay

Direct cascade and label table, v0<150, w0<2000: 300,000 one-phase cases, exactly 536 immediate capture states, all predicted. Direct all starts across depths 0..12 (overlapping at most at the empty initial lower boundary) match the two-phase compiler. Exactly-two-phase targets as offsets from 24*2^d:
```
d=2 C:-56 H:-29
d=4 H:-90
d=6 C:-249
d=7 H:-1352,-63
d=8 H:-1254 C:-500
d=10 C:-3153
d=11 H:-20576
d=12 H:-19698
```
Other d<=12 none. All-depth compiler run through d=500; maximum number of exactly-two-phase targets on d=13..500 is 3 first at d=68. Not an all-depth constant bound. Earlier complete-sweep extra starts may require additional phases, so this cannot resolve the observed combs.

Three actual archive lenses: [Mahler carry stabilization](https://github.com/eliottcassidy2000/math/blob/2807ee83497f47e06311463c9e4fc5dc9dcf752e/01-canon/theorems/THM-2228-mahler-three-halves-carry-tail-and-integral-stabilization.md), [root-27 forced leaf](https://github.com/eliottcassidy2000/math/blob/97f0fde6f26d7ad732442b78593b598eb5484df4/05-knowledge/results/root27_machine_bridges_20261026/anchor/README.md), [S56 audit's corrected macro translation](https://github.com/eliottcassidy2000/math/blob/2807ee83497f47e06311463c9e4fc5dc9dcf752e/05-knowledge/results/bb6_cryptids_odd_orbits_20261025/AUDIT.md). Peer [Weil's exact class completion DAG](https://github.com/eliottcassidy2000/each-problem/commit/16d850ec235e6200012b6daf0a0bdc5c0c4f00be) likewise compresses marked target feasibility rather than enumerating all raw states; unlike that finite DAG the unbounded A6 phase depth and histories still require control.
