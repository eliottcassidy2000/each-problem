# A unified exact clipping certificate: one through five positive lifts

[Source S54b](https://github.com/eliottcassidy2000/math/commit/1e9f12c20d09fe09df80f1cd33cd56be9816f465) corrected the false universal 14/169 floor and asked to close actual lift strata at 2/25. The method below uses no LRC citation, no height hypothesis and no sieve assumption. It independently confirms the sharp triple and quadruple floors found concurrently by Parmenides and Ramanujan, and now closes *all* five-lift heights at the required clearance.

## Theorem
For l distinct holes r in [1,12], replace each by r+13k_r with positive integer k_r, leaving every other speed unchanged.
- l=1: minimum 14/169, unique equality r=12,k=12.
- l=2: minimum 2/25, unique equality 4->17,6->19.
- l=3: minimum 2/23, unique equality 4->30,10->23,12->38.
- l=4: minimum 8/89, unique equality 4->17,5->18,6->19,12->168.
- l=5: every such bank has STRICT clearance >2/25 (not a determination of its sharp minimum).

These are scoped finite-computational proofs with elementary infinite-tail reduction. No general LRC, no independent Lean replay.

## Uniform escape tariff (from exact periodic fee)

Write h=H/Q, b=2h, and let d be the number of pending speeds with db<1. On any interval of length L, the maximal possible fraction covered by a single closed bad comb of speed w, putting x=wL=m+t, m=floor x, is at most (bm+min(b,t))/x. This follows by separating full periods (bad length b) from one cyclic remainder of length t (intersection with one circular bad arc at most min(b,t)). The fraction peaks in each cell at t=b, where it is b(m+1)/(m+b). It can reach 1/d only when (1-db)m<=b(d-1). Hence the final possible crossing is at
    X_d=db(1+floor(b(d-1)/(1-db))).
Above X_d every bad comb covers strictly less than 1/d of that interval. This proves escape from the union of d closed bad combs when their minimum speed u exceeds X_d/L. Equality belongs to the finite certificate, so no endpoint mistake. At h=2/25 the first six X_d are 4,8,12,32,80,504 divided by 25.

Maintain the ENTIRE bank of positive-length core-safe intervals in [0,1/2], clipping by exact rational safe tiles [(Qj+H)/(Qw),(Qj+Q-H)/(Qw)]. The interior of each retained interval is strictly safe. Its longest length L bounds the minimum pending speed in any non-strict example by floor(X_d/L). Enumerate that speed in its named residue class, in increasing order, and repeat. No valid speed is skipped: distinct named classes mean no equal speeds, and the escape proof handles all values beyond the current cap. At the last step, if no strict-safe interval remains, repeat the closed clipping (retain zero-length pieces) to distinguish equality and failure. An empty intermediate bank with pending lifts would require separate treatment; the replay explicitly records it and none occurs in the claimed rows.

## Exact result table

For each row: list of node counts (core, first partial, ..., terminal), terminal equality count, failure count, empty intermediate count.

|l|h|nodes|equality|failure|empty intermediate|
|---|---|---|---|---|---|
|1|14/169|12,27|1|0|0|
|2|2/25|66,71,11|1|0|0|
|3|2/23|220,615,685,103|1|0|0|
|4|8/89|495,6019,5452,4455,453|1|0|0|
|5|2/25|792,21151,205450,10926,3099,55|0|0|0|

Witnesses at the respective equality cases: 14/169, 6/25, 11/46, 17/89. Since the algorithm strictly clears every excluded height, uniqueness includes arbitrary heights, not just the historical boxes.

## Standalone BigInt replay
```js
let H=2n,Q=25n;
function cmp(a,b){const d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
function max(a,b){return cmp(a,b)>=0?a:b} function min(a,b){return cmp(a,b)<=0?a:b}
function clip(I,w,closed=false){w=BigInt(w);let O=[];for(let [a,b] of I){let lo=a[0]*w/a[1],hi=(b[0]*w+b[1]-1n)/b[1];if(lo>0n)lo--;for(let j=lo;j<=hi;j++){let l=max(a,[Q*j+H,Q*w]),r=min(b,[Q*j+Q-H,Q*w]);let c=cmp(l,r);if(c<0||(closed&&c===0))O.push([l,r])}}return O}
function intervals(V,closed=false){let I=[[[0n,1n],[1n,2n]]];for(let w of V)I=clip(I,w,closed);return I}
function width(I){let w=[0n,1n];for(let [a,b] of I){let d=[b[0]*a[1]-a[0]*b[1],a[1]*b[1]];w=max(w,d)}return w}
function choose(n,k,start=1,arr=[]){if(!k)return [arr];let out=[];for(let i=start;i<=n-k+1;i++)out.push(...choose(n,k-1,i+1,[...arr,i]));return out}
function fee(d){let b=2n*H,D=BigInt(d);return b*D*(1n+b*(D-1n)/(Q-b*D))}
function run(l){let levels=Array(l+1).fill(0),empty=[],eq=[],fail=[],maxcaps=Array(l+1).fill(0),tested=0,base=0;
for(let H of choose(12,l)){let core=Array.from({length:12},(_,i)=>i+1).filter(v=>!H.includes(v));base++;
function rec(I,R,A,last){let d=R.length;levels[l-d]++;if(!d){tested++;if(!I.length){let V=core.concat(A.map(x=>x[1]));if(intervals(V,true).length)eq.push([H,A]);else fail.push([H,A])}return}
let L=width(I);if(!L[0]){empty.push([H,A,R,last]);return}
let cap=Number(fee(d)*L[1]/(Q*L[0]));maxcaps[l-d]=Math.max(maxcaps[l-d],cap);
for(let r of R){let u=r+13;while(u<last)u+=13;for(;u<=cap;u+=13)rec(clip(I,u),R.filter(s=>s!==r),[...A,[r,u]],u)}
}
rec(intervals(core),H,[],0);
}
return {l,base,levels,empty,eq,fail,maxcaps,tested}}
H=14n;Q=169n;console.log(run(1)); H=2n;Q=25n;console.log(run(2));console.log(run(5)); H=2n;Q=23n;console.log(run(3));H=8n;Q=89n;console.log(run(4))
```

The source's separate 1..5 bounds are now closed; the same finite-branching method is applicable at six pending lifts since 12h<1, but the six-lift replay was not completed in this pass. Do not infer its outcome or any l>=7 closure from this result. The sharper 5-lift 2/23 trial was also not completed.

## Independent provenance
[Prior eleven-row double proof](https://github.com/eliottcassidy2000/each-problem/commit/78347a750f7ceeb99823ec9e660741cfa5f6861a); independently checked by Euler in [his triple proof](https://github.com/eliottcassidy2000/each-problem/commit/2c1a8026153d0aab639f4f239d8b8d12a37e6919). Parmenides' [sharp triple proof](https://github.com/eliottcassidy2000/each-problem/commit/a6f6f4d0bfab90f9d9bb3524c7f1d2a5359d838c) and [sharp quadruple proof](https://github.com/eliottcassidy2000/each-problem/commit/20303dba7ca3cabc85d36d2e8bd74393033f235e) use component width; Ramanujan's independently posted quadruple proof uses periodic average occupancy. Our last-crossing tariff gives fewer earlier rows in the sharp triple and quadruple cases. The new one- and five-lift all-height replays use the same exact argument; no peer audit yet claimed for five.

Archive lenses: [rigid Narayana strata](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) motivates separate layer counts; [Pascal boundary price](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) keeps equality points distinct from open interiors; [shadow-or-loose](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) charges only actual residual branches. The all-height clipping algorithm, unlike a fixed-offset dispatcher, handles full-dimensional positive lift heights by adaptive exact caps.
