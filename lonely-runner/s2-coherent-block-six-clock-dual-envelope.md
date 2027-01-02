# S2 correction and uniform coherent-block envelope for both Delsarte duals

Input: [claude-opus June 22 S2](https://github.com/eliottcassidy2000/math/blob/4bca50a91195da1cb7d7fff6c949cc130233aa0d/agents/broadcast/MSG-1248-from-claude-opus-2026-06-21-claude-opus-2026-06-22-s2-clos.md). It proposes that decorrelation reduces both extreme probabilities q0 and q6 and that the quartic concentration maximum is globally on a bounded shape. The first claim under literal addition of a fast speed is false; the second is a separate conjecture. Our result proves a restricted but all-offset coherent-block family, extending the [two-fast fifth-dual envelope](https://github.com/eliottcassidy2000/each-problem/commit/d38b0f6848fec7398a7b49830622dad5a6747a86).

## Why addition is not a concentration monotonicity argument

Let q_t be the missing-sector distribution on an anchored physical base. A uniform independent extra sector changes q0 to q0+q1/7 and q6 to q6/7. The former increases (unless q1=0). For quartic g=(10,0,0,1,0,0,10), normalized readout A=q0+q3/10+q6, the exact change is

    delta A=(10q1-3q3+4q4-60q6)/70.

For the actual base E={0,1,...,7}, the seven q numerators at denominator 2522520 are 825396,616044,429000,267696,204204,128700,51480 (exact S22 atom). Thus delta A=899/51450>0. An actual added far integer M has this positive limiting change as M tends to infinity by the single-fast switching primitive, so even A itself need not decrease by adding a fast clock. This is not a same-cardinality counterexample to bounded consecutive extremality.

## Exact cyclic mask envelope for an arbitrary coherent block

Keep a slow missing mask S among the six nonzero sectors. For r coherent clocks let their phases be y+delta_i, with a common uniform y and arbitrary relative phases delta_i. Partition y modulo 1/7 at the finitely many sub-sector corners. On each subinterval, the collection of sector labels as y advances through all seven cells is a rotation A+j of one subset A of Z/7, with 1<=|A|<=min(r,7). The distribution of y on the seven cells is uniform. Consequently for ANY delta_i, even ones depending arbitrarily on the slow x, the conditional mean of g is bounded by

    W_r(S)=max_{A subset Z/7, 1<=|A|<=r} (1/7) sum_{j=0}^6 g(|S minus (A+j)|).

The bound is sharp for a fixed S when relative offsets are unconstrained: select the maximizing A as literal sector offsets, and duplicate a phase if necessary. It does not assert all pointwise choices of A are jointly attainable by a family of linear clocks. For r>=7 the relaxed envelope is exactly g(0)=maximum (choose all seven sectors); the relaxation will not prove any strict cap there.

Now let k=8..13, base {0} and k-1-r distinct positive integer clocks in [1,14]. Exact breakpoint integration of W_r(S(x)) is possible using the same integer LCM. For r=2..6, there are 58059 full base/block-size rows, including nonprimitive bases. Both the quartic (Q) and fifth (F) normalized readouts clear EVERY source cap, with smallest margin 3415/29400 = 0.116156... (in both cases k=8, r=6; equivalently cap_8-13/49=683/5880). In particular all margins strictly exceed 1/9.

| k | r | base count | Q envelope | F envelope |
|---|---|---:|---:|---:|
| 8 | 2 | 2002 | 15/98 | 163/1176 |
| 8 | 3 | 1001 | 589/2940 | 107/588 |
| 8 | 4 | 364 | 31/147 | 569/2940 |
| 8 | 5 | 91 | 11/49 | 53/245 |
| 8 | 6 | 14 | 13/49 | 13/49 |
| 9 | 2 | 3003 | 29/98 | 1663/5880 |
| 9 | 3 | 2002 | 37/140 | 1481/5880 |
| 9 | 4 | 1001 | 153/490 | 3/10 |
| 9 | 5 | 364 | 95/294 | 467/1470 |
| 9 | 6 | 91 | 37/98 | 37/98 |
| 10 | 2 | 3432 | 3774/8575 | 14723/34300 |
| 10 | 3 | 3003 | 39/100 | 3711/9800 |
| 10 | 4 | 2002 | 94/245 | 2207/5880 |
| 10 | 5 | 1001 | 85/196 | 421/980 |
| 10 | 6 | 364 | 47/98 | 47/98 |
| 11 | 2 | 3003 | 53047/102900 | 52081/102900 |
| 11 | 3 | 3432 | 4398/8575 | 8633/17150 |
| 11 | 4 | 3003 | 603/1225 | 7123/14700 |
| 11 | 5 | 2002 | 43/84 | 499/980 |
| 11 | 6 | 1001 | 4/7 | 4/7 |
| 12 | 2 | 2002 | 7261/12348 | 7157/12348 |
| 12 | 3 | 3003 | 14894/25725 | 47059/82320 |
| 12 | 4 | 3432 | 726/1225 | 30161/51450 |
| 12 | 5 | 3003 | 883/1470 | 293/490 |
| 12 | 6 | 2002 | 32/49 | 32/49 |
| 13 | 2 | 1001 | 50119/77175 | 113231/176400 |
| 13 | 3 | 2002 | 11303/17640 | 130531/205800 |
| 13 | 4 | 3003 | 22231/34300 | 11019/17150 |
| 13 | 5 | 3432 | 6973/10290 | 6949/10290 |
| 13 | 6 | 3003 | 121/168 | 121/168 |

## Actual high-frequency coherent block

For additional actual clocks M+d_1,...,M+d_r, with all positive distinct and disjoint from base, partition x into M equal cells. A cell containing an interior base switch costs at most one entire cell (both normalized readouts lie in [0,1]); the number of switches is at most 665. In each other cell freeze all offsets at the left endpoint; y=Mx ranges once around the circle. Offset i varies monotonically by <=|d_i|/M, so the probability of a sector disagreement with the frozen offset is at most min(1,7|d_i|/M), by the seven one-sided boundary arcs. Use the union bound on the r disagreement events. Both actual readouts are bounded by the corresponding phase-independent envelope plus
    (665+7 sum_i |d_i|)/M.
Therefore M>6000+63 sum_i |d_i| clears both caps simultaneously for every listed base and every coherent block of size 2..6. This is uniform even when offsets grow, provided the displayed speed condition holds. It is not a proof for arbitrary large independent or incoherent speeds, nor for coherent blocks of seven or more.

## Exact replay

```js
console.log((function(){
const H=14;function gcd(a,b){return b?gcd(b,a%b):a}let L=1;for(let i=1;i<=H;i++)L=L*i/gcd(L,i);const D=7*L,pc=x=>{let n=0;while(x){x&=x-1;n++}return n};const rot=(x,j)=>((x<<j)|(x>>(7-j)))&127;const Gs=[[10,0,0,1,0,0,10],[20,0,0,1,0,0,0]],scale=[10,20];const W=Gs.map(g=>Array.from({length:14},(_,r)=>Array.from({length:128},(_,S)=>{let max=0;for(let A=1;A<128;A++)if(pc(A)<=r){let t=0;for(let j=0;j<7;j++)t+=g[pc(S&~rot(A,j))];max=Math.max(max,t)}return max})));
let rows=[];for(let [k,cn,cd] of [[8,2243,5880],[9,1979,4004],[10,55,91],[11,66,91],[12,6,7],[13,1,1]])for(let r=2;r<=k-1;r++){let max=[0,0],arg=[null,null],count=0;function rec(next,a){if(a.length===k-1-r){count++;let bp=new Set([0,D]);for(let e of a)for(let j=0;j<=7*e;j++)bp.add(j*L/e);let b=[...bp].sort((a,b)=>a-b),n=[0,0];for(let i=1;i<b.length;i++){let mask=1;for(let e of a)mask|=1<<(Math.floor(e*(b[i]+b[i-1])/(2*L))%7);let S=127^mask;for(let t=0;t<2;t++)n[t]+=(b[i]-b[i-1])*W[t][r][S]}for(let t=0;t<2;t++)if(n[t]>max[t]||!arg[t]){max[t]=n[t];arg[t]=a.slice()}return}for(let e=next;e<=H-(k-2-r-a.length);e++)rec(e+1,[...a,e])}rec(1,[]);rows.push({k,r,count,result:max.map((n,t)=>{let den=7*scale[t]*D,d=gcd(n,den);return {n:n/d,den:den/d,clear:n*cd<cn*den,arg:arg[t]}})})}return rows;
})());
```

Historical lenses: [cap-growth finite certificate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16967-L16975) is the actual clearance framework; [one-label owner obstruction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39717-L39725) warns that scalar ownership is lost, motivating the full mask; [Worpitzky hierarchy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68023-L68031) supplies a precedent for keeping higher-order motif counts. Atlas: coherence-vs-cost, hidden mixed direction, joint switch legality. Parmenides's joint primitive and Littlewood's minority cluster led to the rotation-table construction. The general LRC remains open.
