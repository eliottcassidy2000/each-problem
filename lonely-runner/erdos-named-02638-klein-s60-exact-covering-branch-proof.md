# Klein S60: exact solver-independent covering census, extended to V=60 at n=12

Transfer 356, index 2638. [Archive S60](https://github.com/eliottcassidy2000/math/commit/607126a8dcd9b0bb5b80ab4b11a147749caf2d67) reported a bounded-height MILP census and timeout instability. Here an independent exact integer branch certificate proves the optima (including primitivity), with no MILP tolerances.

## Finite exact results

For n−1 distinct positive speeds S⊂[1,V] with gcd(S)=1 and at least one multiple of every d=2,…,n, minimize M=max_t min_{s∈S}||st||. The following are exact:

    n=12 V=48: 1/11
    n=12 V=60: 1/11
    n=13 V=52: 1/12
    n=14 V=56: 1/13

Thus the 4n envelope is independently verified, and the n=12 envelope extends through 5n. Explicit attaining sets: even speeds 2,4,…,2(n−2) together with odd speed 11,13,13 respectively. They cover every required denominator and are primitive. Their M values follow directly from the upper bound 1/(n−1) for the even consecutive core, with time 1/(2(n−1)) attaining it (for n=13 the extra 13 has distance 11/24, safely above 1/12). For n=12,14 the odd speed is n−1 so its distance is 1/2. These are above the conjectured all-height covering-min construction n/(n²−n+1); the construction's upper speed n(n−1) is outside this bounded search.

## Reproducible decision certificate

A strict improvement below rational u/v is possible iff for every reduced fraction a/d with 2≤d≤2V and 0<a≤d/2, at least one selected speed obeys v·min((a s mod d),d−(a s mod d))<u d. This grid is complete: the lower envelope of runner distances is piecewise linear, with breakpoints either a single tent's extrema (denominator dividing 2s), zeros, or intersections of affine branches (denominator dividing a sum or difference of two speeds, bounded by 2V). A maximum occurs at such a breakpoint. Reflection reduces to half the circle; time 0 is automatically below the positive threshold.

Each such witness condition is a positive set-cover row. Add the literal divisor rows and, for every prime p≤V, the row {s:p does not divide s}, so satisfying all these last rows enforces gcd=1. Omit supersets of any retained row, because hitting the smaller row hits its superset. With all positive clauses, a solution of size at most n−1 can be padded to exactly n−1 without damaging requirements; adding distinct available speeds improves clearance, preserves covering, and gcd remains one.

Exact branch strategy: choose the currently shortest remaining row, branch over its available choices. After branching on one speed, prohibit that speed from all later siblings, so no subset can be skipped or multiply assigned among the siblings. A selected speed satisfies and removes its rows. Empty rows are impossible, singleton rows force their choices, and a greedy bank of pairwise disjoint currently available rows is a sound lower bound on the number of further selections. Every pruned node has one of these literal certificates. For the decision threshold 1/(n−1) the completed searches are

    n,V | distinct rows before containment | retained rows | visited nodes | result
    12,48 | 903 | 335 | 122838 | none
    12,60 | 1411 | 533 | 1098270 | none
    13,52 | 1064 | 394 | 265358 | none
    14,56 | 1229 | 456 | 428069 | none

1,914,535 nodes total, no aborted branch in these four searches (cap 10 million, all fully exhausted). A separate BigInt implementation reproduced the first, third, fourth node counts; the 32-bit implementation independently completed the second and rechecked the first.

Primitivity is not redundant. If that row bank is omitted, n=12,V=48 returns S={2,4,6,8,10,12,14,16,18,22,40}. It covers every d=2..12 but has gcd=2 and M=2/23 at t=8/23, below even 12/133. Verified across the full critical grid; mistakenly accepting this row would falsely refute the conjectured primitive optimum. Dividing by 2 no longer preserves divisor-complete covering.

## Literal integer replay (JS)

The function uses two 32-bit words for ≤64 speeds. Popcount's final exact integer multiplication is below 2^53. All residue products are tiny.

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function solve32(n,V,num,den,cap=5000000){if(V>64)throw Error();let full0=V>=32?0xffffffff>>>0:(2**V-1)>>>0,full1=V<=32?0:V===64?0xffffffff>>>0:(2**(V-32)-1)>>>0,dict=new Map();let add=(x,y)=>dict.set(`${x>>>0},${y>>>0}`,[x>>>0,y>>>0]);let p32=x=>{x>>>=0;x-=((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
function mask(pred){let x=0,y=0;for(let s=1;s<=V;s++)if(pred(s)){if(s<=32)x|=1<<(s-1);else y|=1<<(s-33)}return [x,y]}
for(let d=2;d<=2*V;d++)for(let a=1;2*a<=d;a++)if(gcd(a,d)===1)add(...mask(s=>{let z=a*s%d;return Math.min(z,d-z)*den<num*d}));for(let d=2;d<=n;d++)add(...mask(s=>s%d===0));for(let p=2;p<=V;p++){if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).some(i=>p%i===0))continue;add(...mask(s=>s%p!==0))}let all=[...dict.values()].sort((a,b)=>p32(a[0])+p32(a[1])-p32(b[0])-p32(b[1]));let rows=[];for(let [x,y] of all)if(!rows.some(([b,c])=>((x&b)>>>0)===b&&((y&c)>>>0)===c))rows.push([x,y]);let nodes=0,abort=false,maxDepth=0;
function rec(zs,x,y,k,chosen){nodes++;if(nodes>cap){abort=true;return null}if(zs.length===0)return chosen;if(k===0)return null;let min=V+1,rx=0,ry=0,fx=0,fy=0,ux=0,uy=0,lb=0;let rr=[];for(let [a,b] of zs){let c=(a&x)>>>0,d=(b&y)>>>0;if(!c&&!d)return null;let z=p32(c)+p32(d);if(z===1){fx|=c;fy|=d}rr.push([c,d]);if(z<min){min=z;rx=c;ry=d}if(!(c&ux)&&!(d&uy)){ux|=c;uy|=d;lb++}}if(lb>k)return null;if(fx||fy){let cnt=p32(fx)+p32(fy);if(cnt>k)return null;let added=[];for(let j=0;j<V;j++)if(j<32?(fx&(1<<j)):(fy&(1<<(j-32))))added.push(j+1);return rec(rr.filter(([a,b])=>!(a&fx)&&!(b&fy)),x&~fx,y&~fy,k-cnt,[...chosen,...added])}maxDepth=Math.max(maxDepth,chosen.length);
let choices=[];for(let j=0;j<V;j++){let a=j<32?1<<j:0,b=j>=32?1<<(j-32):0;if((rx&a)||(ry&b))choices.push([a,b,j+1,rr.filter(([c,d])=>!(a&c)&&!(b&d))])}choices.sort((a,b)=>a[3].length-b[3].length);for(let [a,b,j,next] of choices){x&=~a;y&=~b;let ans=rec(next,x,y,k-1,[...chosen,j]);if(ans)return ans;if(abort)return null}return null}
let ans=rec(rows,full0,full1,n-1,[]);return {n,V,threshold:[num,den],raw:dict.size,rows:rows.length,nodes,maxDepth,ans,abort}}
for(const [n,V] of [[12,48],[12,60],[13,52],[14,56]]) console.log(solve32(n,V,1,n-1,10000000))
```

Three source lenses: [S60 calibrated ILP](https://github.com/eliottcassidy2000/math/commit/607126a8dcd9b0bb5b80ab4b11a147749caf2d67); [KPS S21 one-dimensional Farey ladder](https://github.com/eliottcassidy2000/math/commit/bea3f01a30115c6fec581b03d20aa28364eb1154); [Klein S273 primitive spread correction](https://github.com/eliottcassidy2000/math/commit/487494b0c7aa943f755e9a253389607c542d67c4). Peer [Gauss's actual binding-phase three-gap counterexample](https://github.com/eliottcassidy2000/each-problem/commit/3ce2db010484bde25ef450d8fc92c7172e6000ed) cautions against replacing the physical constraint bank with a nominal AP shape. The next job is to go past this height fence via a mathematically bounded active residual or stronger disjoint-constraint certificates. Neither an unrestricted covering-min proof nor general LRC follows.
