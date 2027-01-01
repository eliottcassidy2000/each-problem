# Exact generalized-doublet finite window by a shared missing-mask ledger

Transfer from [codex S77, actual correction kernel and source](https://github.com/eliottcassidy2000/math/commit/06f5056ca9554053901295378f9a32580d315e44). The imported Lean module records arithmetic on five reported primitive-full **adjacent**-doublet maxima; its focused build log is source evidence, not my own Lean replay. S77 reports the naïve generalized-doublet finite-window runner stopped before first result. I read the actual `lrc14_genwide_finite_window_claudeopus_0622.py`, `lrc14_threadA_regime_dichotomy_kpswf8.py`, and `lrc14_genuine_wide_true_maximizer_kpswf9.py` at the pinned commit.

## The stronger finite statement

For every anchored B ⊆ {0,…,14} with |B|=k−2, k=8,…,12, and every 15≤M≤60, 1≤g≤4, put E=B∪{M,M+g}. Then the canonical six-inner-sector occupancy measure p₀(E) is strictly below cap_k = (2243/5880,1979/4004,55/91,66/91,6/7). **No primitivity or genuine-wide filter is needed for this finite box.** All 2,473,328 exact rows passed (1,552,408 for the source window's k=10,…,12). This closes the literal finite-window check, not the generalized-doublet structural reduction, frozen plateau room, R-tail, arbitrary far gaps/positions, the whole wide regime or general LRC.

| k | all rows | source is_gw rows | translated deletion test rows | source is_gw max | translated test max | old adjacent max | all-row cap failures |
|--:|--:|--:|--:|--:|--:|--:|--:|
| 8 | 368368 | 358117 | 357820 | 82169/366520 | 929/5390 | 348487/1681680 | 0 |
| 9 | 552552 | 544203 | 544111 | 7328/24255 | 7328/24255 | 321/980 | 0 |
| 10 | 631488 | 625932 | 625919 | 1301/2940 | 1301/2940 | 265/588 | 0 |
| 11 | 552552 | 549483 | 549483 | 463/882 | 463/882 | 5617/10780 | 0 |
| 12 | 368368 | 367004 | 367004 | 238949/388080 | 238949/388080 | 347/588 | 0 |

The source `is_gw` divides by the gcd of the absolute set after deletion, including when 0 is removed. The alternate test first subtracts the new least entry, then divides by the gcd of differences; no claim that this second convention replaces the geometric reduction theorem. It excludes 402 additional rows (2,444,739 literal vs 2,444,337 translated). For instance E={0,2,5,8,11,14,17,20}, the k=8 literal maximizing row, has p₀=82169/366520, but deleting zero and anchoring at 2 gives a span-six progression after division by 3. Also the adjacent k=10 maximizer {0,2,4,6,8,10,12,14,15,16} is not genuine by either remove-one test: remove 15 and divide by 2. This reconciles the source's weaker adjacent table with its stronger literal finite-window guard. The adjacent primitive-full replay exactly reproduces all five archived maxima; the k=10 margin 783/5096<4/25 still refutes the robust target on that weaker class. Source literal and translated maxima were compared by integer BigInt cross-products. Direct scalar midpoint integration independently agreed on all 20 saved maximizing-witness rows (including unfiltered diagnostic witnesses).

## Exact shared partition proof

Partition [0,1] using all breakpoints j/(7e), 1≤e≤14, on the common integer grid D₀=7 lcm(1,…,14)=2,522,520. The 448 open cells have fixed sector for every possible bounded offset. For a base B cache the missing mask m_i⊆{1,…,6} in each cell i. Only |m_i|≤2 can be filled by two far positions.

For each pair (M,M+g) refine the common grid with its two endpoint grids, with D=lcm(D₀,7M,7(M+g)). For every elementary interval J inside cell i its far occupancy mask f(J) is constant. Add |J| in integer grid lengths to F[i,m] for every m⊆f(J). Then **D p₀(B∪{M,M+g})=Σ_i F[i,m_i]** exactly, with m_i omitted when |m_i|>2. This is a nonnegative, named-cell dot product; no averaging or independent-phase approximation. The far tensor is formed once per pair, not once per bounded base. Maximum D=9,078,549,480 in the scan, so all integer endpoint, midpoint and cap arithmetic in JS below is safe (<2^53); midpoint sectors use floor of a ratio of exact integers, separated from an integer by at least 1/(2D), more than rounding error. Maxima use BigInt. Endpoints have measure zero. No stopped-row extrapolation.

## Complete runnable replay (JavaScript)

```js
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function lcm(a,b){return a/gcd(a,b)*b}
let D0=2522520, P=new Set([0,D0]);
for(let e=1;e<=14;e++)for(let j=0;j<=7*e;j++)P.add(j*D0/(7*e));
let pts=[...P].sort((a,b)=>a-b), I=pts.length-1;
let bits=Array.from({length:15},()=>new Uint8Array(I));
for(let e=1;e<=14;e++)for(let i=0;i<I;i++){
  let r=Math.floor(7*e*(pts[i]+pts[i+1])/(2*D0))%7;
  bits[e][i]=r?1<<(r-1):0;
}
let pop=new Uint8Array(64);
for(let x=1;x<64;x++)pop[x]=pop[x>>1]+(x&1);
let bases=[];
for(let m=0;m<16384;m++){
  let b=[0];for(let j=0;j<14;j++)if(m>>j&1)b.push(j+1);
  let k=b.length+2;if(k<8||k>12)continue;
  let A=[];for(let i=0;i<I;i++){
    let z=0;for(let e of b)z|=bits[e][i];let miss=z^63;
    if(pop[miss]<=2)A.push(i*64+miss);
  }
  bases.push({b,k,A:Int32Array.from(A),g:b.reduce(gcd,0)});
}
let caps={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7]};
let stat={};for(let k=8;k<=12;k++)
  stat[k]={all:0,pass:0,gw:0,tgw:0,adj:0,p:[0,1,null],t:[0,1,null],a:[0,1,null]};
function genuine(E,translate){
  if(E.reduce(gcd,0)!==1)return false;
  for(let j=0;j<E.length;j++){
    let a=E[j===0?1:0],b=E[j===E.length-1?E.length-2:E.length-1],g=0;
    for(let h=0;h<E.length;h++)if(h!==j)g=gcd(g,E[h]-(translate?a:0));
    if(b-a<=14*g)return false;
  }
  return true;
}
function max(q,n,d,E){
  if(BigInt(n)*BigInt(q[1])>BigInt(q[0])*BigInt(d))return [n,d,E];
  return q;
}
for(let M=15;M<=60;M++)for(let gap=1;gap<=4;gap++){
  let N=M+gap,D=lcm(lcm(D0,7*M),7*N),s=D/D0;
  let P=new Set(pts.map(x=>x*s));
  for(let e of [M,N])for(let j=0;j<=7*e;j++)P.add(j*(D/(7*e)));
  let pp=[...P].sort((a,b)=>a-b);
  let F=new Float64Array(I*64),i=0;
  for(let j=0;j<pp.length-1;j++){
    let lo=pp[j],hi=pp[j+1];while(lo>=pts[i+1]*s)i++;
    let r1=Math.floor(7*M*(lo+hi)/(2*D))%7,r2=Math.floor(7*N*(lo+hi)/(2*D))%7;
    let z=(r1?1<<(r1-1):0)|(r2?1<<(r2-1):0);
    for(let t=z;;t=(t-1)&z){F[i*64+t]+=hi-lo;if(!t)break;}
  }
  for(let {b,k,A,g} of bases){
    let E=[...b,M,N],q=stat[k],cap=caps[k];
    let n=0;for(let j=0;j<A.length;j++)n+=F[A[j]];
    if(!Number.isSafeInteger(n))throw Error("unsafe");
    q.all++;if(n*cap[1]<cap[0]*D)q.pass++;else throw Error("cap fail: "+E);
    let prim=gcd(gcd(g,M),N)===1;
    if(prim&&gap===1&&M<=24){q.adj++;q.a=max(q.a,n,D,E);}
    if(prim&&genuine(E,false)){q.gw++;q.p=max(q.p,n,D,E);}
    if(prim&&genuine(E,true)){q.tgw++;q.t=max(q.t,n,D,E);}
  }
}
for(let k in stat){let q=stat[k];for(let z of ["p","t","a"]){
  let [n,d,E]=q[z],g=gcd(n,d);q[z]=[n/g,d/g,E];
}}
console.log({I,bases:bases.length,stat});
```

Connections: [physical endpoint sandwich](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L42842-L42851), [owner-collar finite certificate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10337-L10346), and [support-six relation cancellation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54372-L54381). The exact finite reuse mechanism preserves all six named missing colors, meeting the fixed-fiber/guarded-computation atlas criterion. Compare [previous S76 one-far complete base-bank certificate](https://github.com/eliottcassidy2000/each-problem/commit/45e3325b4c1db3f32c7da0551bc2a6b6c85f00a6) and S75 CRT maximum: this is a different, genuinely two-far finite tensor, not an infinite period tail theorem.
