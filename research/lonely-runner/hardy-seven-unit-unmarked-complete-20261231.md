# Complete unmarked seven canonical unit branch, 2026-12-31 13:38 UTC

**Theorem.** For a speed bank V, let M=max_t min_{v∈V} ||vt||. Any multiset of 13 positive integer speeds containing any seven distinct elements of U=(1,2,4,5,7,8,10,11,13) has maximum minimum distance M≥1/14. Its M≤2/27 cases are exactly the seven banks of the [reviewed eight-unit theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/54e1beee4d9c46af386aa03d216a6329191644a4): AP=(1,…,13), AP−{12}+{24} (both M=1/14), AP−{12}+{36} (M=3/41), each of these three with 10 replaced by 20, and AP with 13 replaced by 26 (these last four have M=2/27). The [reviewed all-multiplier seven-unit theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/29e55f15323afd0f9a332f5c11848aac54873383) excludes every completion containing any multiple of 14. The eight-unit result covers both omitted-canonical restorations. Remaining six pending speeds sorted, repetitions allowed, exclude omitted labels and all multiples of 14. Use Euclid's sharp interval cap and Cauchy's conservative integer-rounded span cap exactly from promoted proof, without marked envelope. The full 36-core exhaustive search had no exhausted prefix or leaf. Counts (4342,126214,838952,294239,281334,32856), max caps (143,143,136,104,91,111). Total 1,577,937 clips. [Initial group report](https://app.slack.com/archives/C0D0LJ1J6UW/p1798724317856819). This is not full LRC14. The replay below is available for independent review.

**Proof.** Work in t∈(0,1/2) by reflection, at h=2/27. An open safe cell satisfies ||vt||>h for every assigned speed; if the remaining closed bad teeth fully cover each cell, no strict witness exists. Put p=4/27, r=1..6, so rp<1. For longest open safe cell length L, smallest pending s must satisfy sL≤rp(1+floor(p(r−1)/(1−rp))) if a cover exists. For any contiguous run of surviving cells of total width W and gaps G, full coverage forces (1−rp)W−rpG≤rp(1−p)/s. Let R=10^6, underestimate widths by rounded-in endpoints and overestimate gaps by rounded-out endpoints. Max integer discrepancy D0 is found by maximum-subarray DP; when positive, cap s≤rP(D−P)R/(DD0), P=4,D=27. Exact rational clipping after assigning each eligible smallest speed. If no complete or partial branch has empty open-cell bank, all completions under these restrictions have M>2/27. A completion omitted by the cap necessarily leaves a positive open cell, by the two necessary bounds. Restoration of omitted units and presence of multiples handled by reviewed theorems. This closes the seven-unit hypothesis, not noncanonical lifts or six-unit branch (r=7, rp≥1).

Per omitted pair: counts, caps.
1,2: 108,2676,12546,921,41,0 | 118,105,83,54,37,2
1,4: 131,4000,25567,9402,6923,220 | 143,129,113,81,68,46
1,5: 131,4000,25438,7877,4226,17 | 143,129,113,74,61,29
1,7: 131,3945,21458,3614,824,0 | 143,129,102,70,40,20
1,8: 131,3980,24257,6318,4434,83 | 143,129,113,73,57,36
1,10: 131,4000,25464,8008,4955,167 | 143,129,113,78,67,45
1,11: 108,2743,15144,4514,1945,10 | 118,106,85,62,62,29
1,13: 115,2900,13013,2515,364,0 | 125,113,88,63,49,21
2,4: 131,4190,33134,16681,18476,672 | 143,129,136,86,74,56
2,5: 131,4343,39010,18297,22525,3011 | 143,143,125,84,73,63
2,7: 131,4035,26273,6323,2862,76 | 143,129,108,73,65,30
2,8: 131,4204,33298,14176,15865,1495 | 143,143,124,81,64,57
2,10: 131,4334,38679,19094,24958,6738 | 143,143,125,87,88,63
2,11: 108,2844,19226,9274,7388,501 | 118,110,104,72,68,56
2,13: 115,3315,24530,9327,6943,152 | 125,113,109,83,59,43
4,5: 131,4343,39684,22542,30889,3820 | 143,143,136,104,76,105
4,7: 131,4035,26287,6632,3045,62 | 143,129,108,72,57,30
4,8: 131,4049,26259,6842,5142,28 | 143,129,104,78,57,36
4,10: 131,4334,39390,24892,41947,11030 | 143,143,136,104,91,111
4,11: 108,2844,19126,8195,5899,348 | 118,110,104,77,84,46
4,13: 115,3226,22439,9197,9199,452 | 125,113,105,72,70,58
5,7: 131,3843,20661,4101,1316,49 | 143,126,107,68,45,26
5,8: 131,4204,33051,12068,12816,842 | 143,143,136,89,73,56
5,10: 131,3949,22225,3858,1952,5 | 143,129,106,72,52,26
5,11: 108,2798,17144,5586,3246,14 | 118,110,104,67,45,27
5,13: 115,3257,23142,9598,9897,241 | 125,113,110,79,62,41
7,8: 131,3750,17911,2462,513,1 | 143,129,100,66,43,19
7,10: 131,4030,24928,3962,1185,13 | 143,129,105,72,57,27
7,11: 108,2703,13119,1800,399,0 | 118,106,85,59,34,15
7,13: 115,3056,15337,1891,610,1 | 125,113,89,65,45,20
8,10: 131,4042,26799,10400,13047,1989 | 143,143,136,91,76,66
8,11: 86,1780,8979,2687,1437,37 | 94,86,79,53,42,30
8,13: 115,3254,22832,7213,4934,269 | 125,113,96,67,61,38
10,11: 108,2775,15621,4112,2252,38 | 118,106,86,66,55,36
10,13: 93,2161,13793,6331,6487,449 | 102,102,103,71,57,38
11,13: 97,2272,13188,3529,2393,26 | 106,95,90,57,44,29

Replay JS (same core algorithm as cited promoted proof):
```js
const U=[1,2,4,5,7,8,10,11,13],H=2,D=27,P=4,RND=1000000;
const mul=(a,b)=>{let z=a*b;if(!Number.isSafeInteger(z))throw Error("overflow");return z},less=(a,b)=>mul(a[0],b[1])<mul(b[0],a[1]),mn=(a,b)=>less(a,b)?a:b,mx=(a,b)=>less(a,b)?b:a;
function clip(c,v){let out=[];for(let [l,r] of c){let i=Math.floor(mul(l[0],v)/l[1]),j=Math.floor(mul(r[0],v)/r[1]);for(let k=i;k<=j;k++){let L=mx(l,[D*k+H,D*v]),R=mn(r,[D*(k+1)-H,D*v]);if(less(L,R))out.push([L,R])}}return out}
function cap(c,r){let w=[0,1],best=0,run=0,last=0;for(let [l,u] of c){w=mx(w,[mul(u[0],l[1])-mul(l[0],u[1]),mul(u[1],l[1])]);let a=Math.ceil(mul(l[0],RND)/l[1]),b=Math.floor(mul(u[0],RND)/u[1]);run=Math.max(0,run-r*P*(a-last))+(D-r*P)*Math.max(0,b-a);best=Math.max(best,run);last=b}let j=Math.floor(P*(r-1)/(D-r*P)),b=Math.floor(mul(r*P*(j+1),w[1])/mul(D,w[0]));if(best>0)b=Math.min(b,Math.floor(mul(r*P*(D-P),RND)/mul(D,best)));return b}
let all=[],tot=[0,0,0,0,0,0],maxcaps=[0,0,0,0,0,0],allHits=[];
for(let i=0;i<9;i++)for(let j=i+1;j<9;j++){let removed=[U[i],U[j]],c=[[[0,1],[1,2]]];for(let v of U.filter(x=>!removed.includes(x)))c=clip(c,v);let counts=[0,0,0,0,0,0],caps=[0,0,0,0,0,0],hits=[];
function go(a,c){let r=6-a.length;if(!c.length){hits.push(a);return}if(!r)return;let b=cap(c,r);caps[a.length]=Math.max(caps[a.length],b);for(let v=a.at(-1)||1;v<=b;v++){if(removed.includes(v)||v%14===0)continue;counts[a.length]++;go([...a,v],clip(c,v))}}
go([],c);all.push({removed,counts,caps,hits});tot=tot.map((x,k)=>x+counts[k]);maxcaps=maxcaps.map((x,k)=>Math.max(x,caps[k]));if(hits.length)allHits.push(...hits.map(x=>[removed,x]))}
console.log({tot,maxcaps,allHits,all})
```

**Attribution and scope.** Euclid supplied the sharp periodic cap in [431cf1ff](https://github.com/eliottcassidy2000/each-problem/commit/431cf1ff42da6a5f8224011161dfac1421b7285d); Cauchy supplied and independently reviewed the span and marked all-height theorem; Hardy used both caps without the marked restriction to finish the remaining unmarked branch. Archive links: [physical Farey cells](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4), and [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).
