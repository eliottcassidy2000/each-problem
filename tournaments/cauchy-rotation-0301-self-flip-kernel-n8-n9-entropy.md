# S7: exact self-flip census at n=8 and 9, and a quadratic entropy fence

Pinned historical source [opus Mar6 S7](https://github.com/eliottcassidy2000/math/commit/4309986ad80b5899ad16e5d6516eeb70f3f075ec), SC+SF kernel to n7. Fix the directed Hamilton backbone P=0→1→...→n-1. A tiling chooses the other pair orientations. Flip F reverses all NONbackbone arcs, not the backbone. SF means some backbone choice has T isomorphic to F(T); SC means T isomorphic to its full converse. Reversing only the backbone is equivalent to F followed by converse, NOT equivalent to F on non-SC classes. This distinction matters in the census.

## Immediate all-order score and entropy constraints

Let start/finish scores be d_s,d_e. Flip changes their scores to n-d_s,n-2-d_e; all others become n-1-d_v. Sum of squared scores of T's converse equals that of T (sum d=n(n-1)/2). The endpoint corrections change the squared sum by exactly 2(d_e-d_s+1). Thus SF implies d_s=d_e+1, irrespective of SC. At this equality the two altered endpoint scores merely exchange the converse scores, so SF implies symmetric score multiset. In particular no odd regular tournament nor any vertex-transitive tournament is SF. This obstruction depends on scores, not an unproved claim that any large automorphism group forbids SF.

Write E=binom(n,2). A permutation sigma witnessing SF can fix at most two vertices: any pair of fixed vertices must be a backbone edge, and a path has no triangle. Its action on unordered pairs has at most binom(2,2)+floor(n/2) fixed pairs (two fixed endpoints or an exchanged pair). All other pair orbits have size at least2, so the number O of orbits is at most E/2+n/4+1/2. On each pair orbit the flip-isomorphism equations determine every orientation from one binary choice; a forced backbone bit or inconsistent return reduces choices further. This proves that the number of SF boards with the fixed backbone is <= n! 2^(E/2+n/4+1/2). Every SF isomorphism class occurs on such a board, and A000568(n)>=2^E/n!. Thus the SF class fraction, and a fortiori SC+SF fraction, satisfies
SF(n)/A000568(n) <= (n!)² 2^(-E/2+n/4+1/2) = 2^(-n²/4+O(n log n)).
The same exponential rate upper bound holds for uniformly labelled random tournaments by union over n! possible backbones, and for the fraction of fixed-backbone tilings by dividing by 2^(E-n+1). No lower exponent is claimed.

For SC+SF, one can equivalently use a path-only reversal witness sigma. In that formulation every fixed vertex is interior with both neighbors in the same sigma cycle: a pair orbit from a fixed vertex returns without endpoint exchange, so it must contain an even number of path edges. The neighbor cycle cannot have size2, since the two neighbors would form a nonbackbone exchanged pair (inconsistent return). If r vertices belong to cycles of length>=3 and f are fixed, the resulting path incidences give f<=r. This is a separate necessary structural condition; the algorithm below uses direct nonbackbone flip.

## Exact enumeration without the 2^28 or 2^36 board loops

For each permutation sigma, assign the full lexicographic unordered pair bits b_e=1 for low-to-high. With e={i,j}, i<j, flip flag c_e=1[j!=i+1], let e'=sigma(e). The equation sigma(F(T))=T reads
b_(e') = b_e XOR c_e XOR 1[sigma(i)>sigma(j)].
Follow each pair orbit once. A nonzero accumulated XOR makes it impossible; backbone bits must be one. If a pair orbit is unpinned, enumerate its two choices, otherwise its unique forced choice. Union all resulting full masks. For every surviving board, canonicalize only by permutations fixing degree order (degree ties arbitrary), test SC by canonical comparison to the converse, and compute Hamilton count by endpoint subset DP. This enumerates every SF class, not merely GS witnesses or near-regular boards.

|n|eligible witness permutations|witness-board pairs|distinct SF tilings|SF classes|SC+SF classes|SC+SF tilings|
|---:|---:|---:|---:|---:|---:|---:|
|3|0|0|0|0|0|0|
|4|2|2|2|1|1|2|
|5|8|8|8|2|2|8|
|6|14|20|16|8|2|4|
|7|44|88|88|30|8|36|
|8|116|416|412|165|5|20|
|9|1168|3408|3408|1484|58|276|

n8 SC+SF H values are exactly 621,637,641,653,657. The known explicit n8 H=661 tournament, pair mask190737045 in [S274](https://github.com/eliottcassidy2000/each-problem/commit/ad4c24a16cff6e14224dc84f18240317dd9165b4), beats EVERY kernel class, not just the smaller blueself subclass. Hence S7's even-H-maximizer-in-kernel conjecture is false already at n8, independently of the global maximum. The larger kernel includes H641 absent from the earlier blueself census. At n9 there are 58 kernel classes, H range1035..3105; [S276](https://github.com/eliottcassidy2000/each-problem/commit/23a4fd0d67e9a3fecfe115bbc5631e2d8798fb52) constructs regular SC H3357 outside the kernel. Exact n9 multiset:
1035, 1065, 1107, 1151, 1729, 2045, 2101, 2271, 2309, 2319, 2333, 2447, 2467, 2547, 2569, 2577, 2593, 2595, 2625, 2629, 2715, 2725, 2731, 2749, 2765, 2793, 2807, 2807, 2821, 2831, 2847, 2853, 2853, 2855, 2879, 2991, 2995, 2995, 3005, 3007, 3007, 3019, 3023, 3027, 3029, 3031, 3031, 3043, 3047, 3049, 3051, 3051, 3051, 3059, 3075, 3081, 3083, 3105.

## Replay (JavaScript; exact integer masks through n=9)

```js
function census(n){
 let E=n*(n-1)/2,pairs=[],pi=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){pi[i][j]=pi[j][i]=pairs.length;pairs.push([i,j])}
 const perm=Array(n).fill(0),pow=pairs.map((_,i)=>2**i),boards=new Set;
 let taken=0,elig=0,assignments=0,maxO=0;
 function walk(k){if(k<n){for(let i=0;i<n;i++)if(!(taken>>i&1)){perm[k]=i;taken|=1<<i;walk(k+1);taken^=1<<i}return;}
 let seen=Array(E).fill(false),free=[],base=0,ok=true,O=0;
 for(let e=0;e<E&&ok;e++){if(seen[e])continue;let x=e,sg=0,forced=null,m0=0,m1=0;O++;
 do{seen[x]=true;let [a,b]=pairs[x],flag=Number(b===a+1);
 if(sg)m0+=pow[x];else m1+=pow[x];
 if(flag){let f=1^sg;if(forced!==null&&forced!==f){ok=false;break}forced=f}
 sg^=(1^flag)^Number(perm[a]>perm[b]);x=pi[perm[a]][perm[b]];}while(x!==e);
 if(sg)ok=false;if(forced===null)free.push([m0,m1]);else base+=forced?m1:m0}
 if(ok){elig++;maxO=Math.max(maxO,O);function emit(i,b){if(i===free.length){boards.add(b);assignments++;return}emit(i+1,b+free[i][0]);emit(i+1,b+free[i][1]);}emit(0,base)}
 }
 walk(0);
 function A(b,i,j){if(i===j)return 0;let x=Math.floor(b/pow[pi[i][j]])%2;return i<j?x:1-x}
 function canon(b){let d=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>A(b,i,j)).reduce((a,b)=>a+b,0));let p=Array.from({length:n},(_,i)=>i).sort((a,b)=>d[a]-d[b]),best=Infinity;
 function rec(i){if(i===n){let v=0;for(let a=0;a<n;a++)for(let c=a+1;c<n;c++)v=2*v+A(b,p[a],p[c]);best=Math.min(best,v);return}
 for(let j=i;j<n&&d[p[j]]===d[p[i]];j++){[p[i],p[j]]=[p[j],p[i]];rec(i+1);[p[i],p[j]]=[p[j],p[i]]}}
 rec(0);return best}
 let classes=new Map; for(let b of boards){let c=canon(b);if(!classes.has(c)){let sc=canon(2**E-1-b)===c;classes.set(c,{b,sc,count:0});}classes.get(c).count++}
 function H(b){let dp=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A(b,i,j))dp[s|1<<j][j]+=dp[s][i];return dp[(1<<n)-1].reduce((a,b)=>a+b,0)}
 let kern=[...classes.values()].filter(x=>x.sc).map(x=>({...x,H:H(x.b)}));return {n,elig,maxO,assignments,boards:boards.size,classes:classes.size,kernel:kern.length,kernelBoards:kern.reduce((s,x)=>s+x.count,0),hist:kern.map(x=>x.H).sort((a,b)=>a-b),kern}
}
for(let n=3;n<=9;n++){const {kern,...r}=census(n);console.log(r);}
```

The n3..7 SF class and kernel counts independently reproduce S7. The orbit method reduces n9 from 2^28 nonbackbone bits to 3,408 actual SF masks. Every kernel representative is retained by degree-restricted canonicalization and the same code. Roots S7 self-flip, S274 blueself centralizer, S297 zigzag construction, S294 endpoint score flux. Peer S21 independent signed orbit/primitive rows and S6148 triangle code constraints echo the difference between satisfying an orbit equation and actually realizing an admissible named board. No Chan–Pak proof is implied.
