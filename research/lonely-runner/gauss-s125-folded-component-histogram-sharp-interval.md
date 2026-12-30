# S125 transfer: exact longest folded obstruction and the entire component histogram

2026-12-30. Read [S125's formalized discrepancy core](https://github.com/eliottcassidy2000/math/commit/f3ea97e3fc46695a2b06381accb4f7ad0f6e3de8), the folding dependency and margin dependency. This improves the supplied interval criterion (the paper's stronger moderate-band bound already uses 2h/w rather than the formalized 1/w). No Lean rebuild or arbitrary LRC claim.

Take positive odd speeds u,v, g=gcd(u,v), 0<h<=1/4; r_u(t)=||ut||, r_v(t)=||vt||. Define Psi=max(min(r_u,r_v),1/2−max(r_u,r_v)), the folded two-odd clearance. Its bad set {Psi<h} consists exactly of disjoint mixed orientations where u is low and v high or conversely.

## Full component law

For each positive odd integer s with gs<2h(u+v), the bad set in [0,1] has exactly 4g connected components of length

    L_s = min(2h/max(u,v), h/u+h/v−gs/(2uv)).

There are no other components. Consequently its largest component length is

    L = max(0,min(2h/max(u,v), (2h(u+v)−g)/(2uv))).

Proof: for one mixed orientation the intervals are centered at i/u and (j+1/2)/v, radii h/u,h/v. Their signed center separation is g s/(2uv) for an odd integer s. Conversely for every signed odd s there is exactly one such pair of centers modulo the common period 1/g, by Bezout for u/g,v/g odd coprime and the equation 2(v/g)i−(u/g)(2j+1)=s. Nonempty intersection occurs exactly when its absolute separation is less than the sum of radii. Its length is the stated minimum of the smaller interval diameter and the sum of radii minus separation. Different center pairs give disconnected open components: each runner's low/high open strips are disjoint, and for h=1/4 their endpoints are safe even where closures touch. The opposite mixed orientation is a translate by 1/2 (the odd-speed flip). Two signed s choices, two orientations, g periods give exactly 4g; t=0 is safe so no component crosses the interval endpoints. The largest positive width is realized at s=1 if positive, and otherwise the bad set is empty.

## Sharp interval compiler and improved margin gate

Every closed interval of length at least L contains a point where Psi>=h. The threshold L is sharp as a statement about an unknown interval location: for any length smaller than L, some interval lies wholly inside a maximal bad component. If L=0 every time passes. This replaces the sole speed cutoff by the actual mixed overlap geometry.

For any positive even bank 2U, let M(U)=max_t min_{a∈U}||at||, A=max(U). If M(U)>=h, a Lipschitz interval for the even bank has length at least (M(U)−h)/A, since its Lipschitz constant is 2A. Thus M(U)−h>=A L guarantees {2U,u,v} has clearance at least h (choose the correct half-period via folding). At h=1/12, L equals max(0,min(1/(6 max(u,v)),(u+v−6g)/(12uv))). This recovers the paper's large-tightener tariff and improves it for balanced speeds. E.g. (3,5) only requires even margin A/90 rather than A/30; (u,v)=g(1,3) or g(1,5) has no mixed obstruction at all. At u=v, the two views coincide and L=0. The exact law holds at all odd speeds and all h<=1/4, not only near an AP. This is still a sufficient condition on even banks, not a proof that the remaining loose-U cases satisfy it.

## Replay

Use integer coordinates in units 1/(2 q u v) for h=p/q. Each L_s has numerator min(4p min(u,v),2p(u+v)−s g q). Independent endpoint sweep treats safe isolated points as actual component boundaries rather than merging touching intervals. 7956 exact length-multiset checks through speeds 101 at six thresholds.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function hist(a,b,p,q){let g=gcd(a,b),out=[];for(let s=1;s*g*q<2*p*(a+b);s+=2){let l=Math.min(4*p*Math.min(a,b),2*p*(a+b)-s*g*q);for(let j=0;j<4*g;j++)out.push(l)}return out.sort((x,y)=>x-y)}
function replay(a,b,p,q){let D=2*q*a*b,ev=new Set([0,D]);for(let v of [a,b]){for(let j=0;j<2*v;j++)for(let s of [-1,1])ev.add(((j*D/(2*v)+s*p*D/(q*v))%D+D)%D)}let t=Array.from(ev).sort((x,y)=>x-y),out=[];let run=0;function isbad(x,den){function reach(v){let r=(v*x)%den;return Math.min(r,den-r)}let u=reach(a),v=reach(b);return (u*q<p*den&&2*v*q>(q-2*p)*den)||(v*q<p*den&&2*u*q>(q-2*p)*den)}for(let i=0;i+1<t.length;i++){if(run&&!isbad(t[i],D)){out.push(run);run=0}if(isbad(t[i]+t[i+1],2*D)){run+=t[i+1]-t[i]}else if(run){out.push(run);run=0}}if(run)out.push(run);return out.sort((x,y)=>x-y)}
let tests=0;for(let a=1;a<=101;a+=2)for(let b=a;b<=101;b+=2)for(let [p,q] of [[1,12],[1,14],[1,6],[1,8],[1,4],[2,9]]){let h=hist(a,b,p,q),r=replay(a,b,p,q);if(String(h)!==String(r))throw Error(JSON.stringify({a,b,p,q,h,r}));tests++}console.log(tests)
```

Archive lenses: [S125 discrepancy hit](https://github.com/eliottcassidy2000/math/blob/f3ea97e3fc46695a2b06381accb4f7ad0f6e3de8/04-computation/lean/TournamentH7/TournamentH7/LRCLargeTightener.lean), [S123 half-period fold](https://github.com/eliottcassidy2000/math/blob/f3ea97e3fc46695a2b06381accb4f7ad0f6e3de8/04-computation/lean/TournamentH7/TournamentH7/LRCFolding.lean), [S120 margin kernel](https://github.com/eliottcassidy2000/math/blob/f3ea97e3fc46695a2b06381accb4f7ad0f6e3de8/04-computation/lean/TournamentH7/TournamentH7/LRCMarginMeasure.lean). Related conceptual carriers [absorbing midpoint fold](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/absorbing-midpoint-periodic-fold-clock.md), [must-hit intervals](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/affine-syndromes-and-must-hit-intervals.md), [odd modular margin](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/actual-prime-coarse-sweeps-and-odd-modular-margin.md) distinguish actual gap components from aggregate mass. The peer's [directed local interval repair](https://github.com/eliottcassidy2000/each-problem/commit/a3d915eb838d54ea40b5759e3a2cc5c552e93c37) similarly keeps the physical interval endpoints. No new formalization or unrestricted LRC claim.
