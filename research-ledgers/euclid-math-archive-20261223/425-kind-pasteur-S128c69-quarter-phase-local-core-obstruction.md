# Transfer 425 — the local four-comb nonuniformity target fails on a genuine core component

Frozen final-index4136 S128c69 [THM-1141](https://github.com/eliottcassidy2000/math/commit/869ed18263d87cfdae624b737e4c4cee740ef16d), [later version](https://github.com/eliottcassidy2000/math/commit/a9d3633e69cca91ddf36c28739369c1e837fb442). The source abandons forced phase alignment and proposes max gap ≥(4/3) times mean gap for four distinct combs on a core component. This is false even on an actual eight-speed small-core component and for killers above 13·max(core).

Let P={1,2,3,4,5,6,7,9}. The open component of the strict safe set containing 1/8 is I=(5/42,13/98). The left endpoint is speed9's boundary and the right endpoint is speed7's boundary; all other listed speeds stay strictly safe throughout (directly check endpoint values and no interior integer crossings). Set the four comb speeds a,a+2,a+4,a+6 with a≥36.

**All-scale local obstruction.** For t∈I, the bad centers in the fast phase y={a t} appear in circular order 0,1−6t,1−4t,1−2t; their four center gaps are 1−6t,2t,2t,2t. Every gap is >1/7, hence the bad arcs of phase radius1/14 are disjoint. The order cannot change anywhere on I. In one of the three adjacent-offset good gaps the fast phase length is 2t−1/7≤6/49. For any connected surviving interval starting at l, its upper endpoint is constrained by the moving right wall of slope −e t for some e≥0; thus its physical length ≤(6/49)/(a+e)≤6/(49a)≤1/[7(a+6)] for a≥36. In the wrap gap the fixed left wall is y=1/14 and the moving right wall is y=13/14−6t. Its physical interval starting at l has length at most (6/7−6l)/(a+6)≤1/[7(a+6)] since l≥5/42. The base phase's integer part cannot change within a good interval (crossing an integer is forbidden). Hence every surviving component on this specific genuine core component has length **at most** the required threshold 1/[7(a+6)] at all scales. This disproves a universal per-component strict lower bound even as a→∞. It does not disprove an existence theorem over the entire core safe set; the component near 1/14 can be useful, as [transfer424](https://github.com/eliottcassidy2000/each-problem/commit/040962d337665783b3ee688134329f5b53dd597b) explicitly shows at high a.

**Nonuniformity ratio counterexample.** a=118 (strictly above13·9=117), combs 118,120,122,124. With common integer denominator D=1312051440 the seven surviving open components are
```
(156461340,157960110) (159471690,160549620)
(162085980,163225447) (164787413,165991980)
(167580420,168541170) (170052750,171304140)
(172840500,174047640)
```
Longest L=1498770/D, total M=8340014/D, C=7. Thus L/(M/C)=10491390/8340014≈1.257958<4/3. Normalized 7·124·L=117/118<1. There is no dependence on random sampling or a limiting ratio.

Replay (exact integer arithmetic):
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function add(S,v){v=BigInt(v);let D=S.D/gcd(S.D,14n*v)*14n*v,k=D/S.D,h=D/(14n*v),T=14n*h,R=[],L=0n;for(let [a,b] of S.R){a*=k;b*=k;for(let i=a/T;i*T+h<b;i++){let l=a>i*T+h?a:i*T+h,r=b<i*T+13n*h?b:i*T+13n*h;if(r>l){R.push([l,r]);if(r-l>L)L=r-l}}}return {D,R,L}}
let S={D:294n,R:[[35n,39n]],L:4n};
let failures=0,ratios=0;for(let a=118;a<=5000;a++){let Y=S;for(let i=0;i<4;i++)Y=add(Y,a+2*i);let M=Y.R.reduce((z,[x,y])=>z+y-x,0n);if(7n*BigInt(a+6)*Y.L<=Y.D)failures++;if(3n*Y.L*BigInt(Y.R.length)<4n*M)ratios++;if(a===118)console.log(Y,M);}
console.log(failures,ratios);
```
This is a meaningful frozen-phase obstruction: at t=1/8 the four offsets make exactly quarter-turn centers, whereas near the 1/14 shared window the same offsets fit inside an arc of span6/13. One cannot replace the named component by a scalar total mass or assert every component has the same phase geometry. The 1/8 wedge, quarter-turn rotary phases, and the 4/3 target here form an exact relationship, not a proof of Collatz or general LRC. Peer [localized pair tent law](https://github.com/eliottcassidy2000/each-problem/commit/72eb0c5f0b9df5a71a5027367ee6e6893dfa124b) likewise warns that global overlap can disappear on a named window. The next target is multi-component selection, not a universal per-component inequality.
