# Transfer 722 (S8): exact zero-phase pair-comb component from four residue cuts

Logical index 3004, kind-pasteur:2026-07-05:S8. [Actual LRC PairWalk source](https://github.com/eliottcassidy2000/math/commit/e19c12415f1d902392224c9125b2396f275cf5f5), 339 lines through EOF: 3-step boundary walk proves min(u,v) times covered closed interval length <12/25 and the 22B pair rung under the lower-order citation. The subsequent [archived phase-blind connected-cover formula](https://github.com/eliottcassidy2000/math/commit/3f58d3cff4224c6ef96ba2fd19ab79b53e294ca1) already treats free alignment. Here the new result is the exact physical ZERO-phase connected component length for arbitrary integer speeds, with O(1) candidate residue reads instead of scanning all possible relative phases. Not a Lean replay.

Let 0<u<=v integers, bad radius 2/25, d=gcd(u,v), and K=25uv. On the real line use OPEN teeth. Every connected component contains at most one slow tooth: consecutive slow teeth leave a gap 21/(25u), exceeding every fast tooth width 4/(25v). A component with no slow tooth is just a fast tooth and cannot outperform a slow tooth.

Translate a slow tooth centered at m/u to zero. Set s=mv mod u; the possible s are exactly 0,d,...,u-d. In units 1/K the slow tooth is (-2v,2v), and fast centers are 25(nu-s) with half-width 2u. Write H=2(u+v). The extremal fast teeth actually overlapping the slow one have indices
    n0=floor((25s-H)/(25u))+1,
    n1=ceil((25s+H)/(25u))-1.
Strict inequalities exclude mere tangencies between open teeth. If n0>n1, the component has length 4v/K. Otherwise its exact span in integer units is
    A(s) = max(2v,25(n1u-s)+2u)
         + max(2v,-25(n0u-s)+2u).
The largest component of the physical pair union has length max_s A(s)/K. A closed interval of length L can be covered at SOME clock iff L is strictly less than this largest open component. For a prescribed anchor the component location remains necessary.

## Four-cut compiler

As s varies continuously on the residue circle of circumference u, A(s) is affine on each interval between changes of the extrema or of which tooth extends an endpoint. The only cut positions are, modulo u,
    ±2(u+v)/25, ±2(v-u)/25.
The first pair changes which teeth overlap; the second pair changes which endpoint they extend. Evaluate A at the lattice points nearest either side of every cut AND at the cut itself when it lies on the lattice; include s=0,u-d. This covers each affine interval's two extreme lattice sites and each possibly discontinuous endpoint. It needs at most 18 evaluations, independent of u or v. The executable version below includes a redundant neighbor on each side to avoid floor/ceil endpoint conventions. This is the actual zero-phase restriction absent from the free alignment formula.

For v/u<=21/4, at most one fast tooth overlaps any slow tooth. In this range a still shorter closed formula is
    Amax=max(4v, 2(u+v)+25d floor((2(u+v)-1)/(25d))).
Indeed each possible center offset is 25 times a multiple of d, and the largest admissible absolute offset is the largest such strictly below H; when a fast tooth remains inside the slow one it adds nothing. For v/u>21/4, at most two fast teeth can extend the ends, so Amax<=4v+8u (there can be many fast teeth wholly inside the slow tooth). Thus uniformly for all integer speeds
    u*Lmax <= (4/25)(1+u/v)  when v/u<=21/4,
    u*Lmax <= (4/25)(1+2u/v) when v/u>21/4.
The universal supremum is 8/25, approached by consecutive u,v=u+1 tending to infinity: d=1, and the largest permissible offset lies within one integer of H/25. This supplies sharpness for the phase-blind minimum-speed-only ladder constant in S7; it cannot be improved by the pair geometry alone. The named ratio and gcd do improve individual cases: u=5,v=6 has u Lmax=4/25, far below the free-alignment bound.

## Arithmetic pair rung

For the lower-order citation margin 1/11 and ten retained speeds <=B, the safe window has length at least 6/(275B). If adding u,v destroys every 2/25-point, then
    6uv < 11 B max_s A(s)
by the strict length comparison. In particular min(u,v)<44B/3, as already obtained by the sharp mass envelope in [S7](https://github.com/eliottcassidy2000/each-problem/commit/0ff0e2863e4296264c91eedbea8932752419878d), but the four-cut formula is strictly more informative for specified pairs. It retains a separate named component before applying the complement-band constraints. No unrestricted LRC conclusion.

## Exact replay

For every 1<=u<=v<=200, 20,100 pairs, compare the constant-size residue read with enumeration of all u/d slow-tooth phases. 981,898 full phase reads, 258,434 constant-bank reads, all agree. Independent direct literal union of scaled open intervals over [-1,2], merging only strictly overlapping intervals, agrees for all 820 pairs through v=40. Example consecutive pair (100,101) has integer span 802 and normalized 802/(25*101)>0.3176.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function A(u,v,s){
 let H=2*(u+v),n0=Math.floor((25*s-H)/(25*u))+1,
     n1=Math.ceil((25*s+H)/(25*u))-1;
 if(n0>n1)return 4*v;
 return Math.max(2*v,25*(n1*u-s)+2*u)+Math.max(2*v,-25*(n0*u-s)+2*u);
}
function compiler(u,v){
 let d=gcd(u,v),n=u/d,S=new Set([0,n-1]);
 for(let x of [2*(u+v),-2*(u+v),2*(v-u),-2*(v-u)]){
   let y=((x%(25*u))+25*u)%(25*u),j=Math.floor(y/(25*d));
   for(let k=-1;k<=2;k++)S.add((j+k+n)%n);
 }return Math.max(...[...S].map(j=>A(u,v,j*d)));
}
for(let u=1;u<=200;u++)for(let v=u;v<=200;v++){
 let d=gcd(u,v),M=0;for(let s=0;s<u;s+=d)M=Math.max(M,A(u,v,s));
 if(M!==compiler(u,v))throw Error("phase mismatch");
}
```

Three source lenses, read:
- [Free-alignment pair length](https://github.com/eliottcassidy2000/math/commit/3f58d3cff4224c6ef96ba2fd19ab79b53e294ca1): the original exact floating-phase ceiling, not duplicated as a new theorem.
- [Switching boundary compression](https://github.com/eliottcassidy2000/math/commit/8bf5c568338f3deb1b526c823beb88d609d26698): retain the actual interface before claiming the minimal generator reads the target.
- [Equal-budget Collatz endpoint transfer](https://github.com/eliottcassidy2000/math/commit/e78b7f828e23b861641da3a56ee9a163df21b4a5): physical endpoint imposes a residue condition not captured by total budget.
The [named collar exception](https://github.com/eliottcassidy2000/each-problem/commit/735c2fc1f601ffa91c72b6b2e777d556ea1c3290) is exactly the distinction between maximum and lower safe mouths. The four-cut receiver keeps the maximum open pair component precisely, not a scalar proxy for all safe mouth positions. For three or more combs a connected component can pass through multiple slow teeth; that is the unresolved next geometry.
