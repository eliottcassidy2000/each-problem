# Corrected marked-spine self-flips: no involution, parity character, and six-site POS census

Chronological transfer 978: [opus S109](https://github.com/eliottcassidy2000/math/commit/fa1855dab253bfda4d023b57c84a676033585490) and its [actual script](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/pos_hp_overlap_blueself_s109.py). Two issues: it enumerates all labeled tournaments without imposing the displayed Hamilton backbone, and its GS comparison uses the reversed rather than the corresponding upper-triangular bit (even at a reflected fixed edge (0,n−1), an impossible equality). Use the canonical definitions in [THM-023](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-023-blueself-parity.md) and [tiling independence-polynomial code](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/tiling_indpoly_investigation.py).

Fix the directed Hamilton spine 0→1→...→n−1. Complement exactly the nonspine arcs, F(T)=T xor M, M=E(K_n)\E(P_n). GS means the upper-triangular bit at (i,j) equals the bit at (n−1−j,n−1−i); blue self means GS and T≅F(T), black self means not GS and T≅F(T).

## All-order statement

For n>=3:

1. HP(T)∩HP(F(T)) consists of exactly the marked directed spine. If no spine orientation was fixed, the intersection is one path iff every spine edge is consistently oriented in one direction, and is empty otherwise. Any shared path must avoid the toggled edges; the only Hamilton words using undirected path edges are the two directions.
2. Every isomorphism sigma:T→F(T) is nonidentity and has order different from two. If sigma²=id then in the vector space of arc masks we have T=sigma²(T)=T xor M xor sigma(M). Thus sigma(M)=M. Equivalently sigma is an automorphism of the undirected spine, hence identity or complete reversal. Identity cannot toggle a nonempty M, and complete reversal sends the forward marked spine to the backward one, which is not present in F(T).
3. In particular no Hamilton word can be fixed by sigma even up to word reversal. Literal fixation implies sigma=id because the word contains every vertex. Reversal-fixation makes sigma an involution, excluded by (2). This does not assert absence of palindromic paths under a *converse* isomorphism (a different operation).
4. There is an exact parity constraint on every self-flip isomorphism. With P(T)=prod over i<j of the skew signs, P(sigma T)=sgn(sigma)P(T); this is the alternating character of the complete orientation product. Meanwhile P(F(T))=(-1)^binom(n−1,2)P(T), hence

    sgn(sigma)=(-1)^binom(n−1,2).

Consequently n=0,3 mod4 requires odd sigma, and n=1,2 mod4 requires even sigma. This is a literal sign theorem, not a complete classification of transport orders.

For unmarked uniform labeling of a fixed tournament T, the probability that the reference undirected spine is coherently oriented (in either direction) is exactly 2H(T)/n!, because its two directions identify disjoint sets of permutations. Thus the shared-path bit is a Hamilton-size-biased selection, not a comparable uniform class invariant.

## Correct marked census and score-class escape

Enumerate all 2^binom(n−1,2) marked tilings through n7; exact degree-block canon and correct GS bits.

| n | marked tilings | blue self | black self |
|---|---:|---:|---:|
| 3 | 2 | 0 | 0 |
| 4 | 8 | 2 | 0 |
| 5 | 64 | 0 | 8 |
| 6 | 1024 | 4 | 12 |
| 7 | 32768 | 0 | 88 |

The five-site POS (1,2,2,2,3) contains 29 marked tilings, 8 black self, no blue self. Its H=15 part has five tilings, and their flips have score/H distribution: (0,2,2,3,3)/5 once, (1,1,2,3,3)/9 twice, (1,1,2,2,4)/5 once, and regular/15 once. Thus the assertion that this part always flips to regular fails in the genuinely marked carrier.

The six-site dominant POS (1,2,2,3,3,4) contains 344 marked tilings, 4 black self, no blue self. All four black-self tilings there have H=25. The *separate* nearly regular score (2,2,2,3,3,3) has 157 marked tilings, including 4 blue self (H41 and H45, two each) and 4 black self (H43). The fixed-spine score census agrees with the orbit weighting H/Aut per class, since each physical isomorphism class contributes that many Hamilton words modulo its free automorphism action.

All self-flip isomorphisms at n<=6 were also counted by full permutation search. At n4 cycle type (4) twice, at n5 type (5) unlike (3,1,1), four each, and at n6 types (4,2):8, (3,3):4, (5,1):8. No involution, and every sign obeys the parity formula. The type counts include all isomorphisms; they need not equal the number of tilings.

Exact result data:
```json
[
  {
    "n": 3,
    "tilings": 2,
    "totalSelf": 0,
    "blueTotal": 0,
    "blackTotal": 0,
    "isomorphismCycleTypes": {},
    "near": {
      "gridOther": 1,
      "gridOther:3": 1
    }
  },
  {
    "n": 4,
    "tilings": 8,
    "totalSelf": 2,
    "blueTotal": 2,
    "blackTotal": 0,
    "isomorphismCycleTypes": {
      "4": 2
    },
    "near": {
      "gridOther": 1,
      "gridOther:5": 1,
      "other": 2,
      "other:5": 2,
      "blue": 2,
      "blue:5": 2
    }
  },
  {
    "n": 5,
    "tilings": 64,
    "totalSelf": 8,
    "blueTotal": 0,
    "blackTotal": 8,
    "isomorphismCycleTypes": {
      "5": 4,
      "1,1,3": 4
    },
    "pos": {
      "other": 14,
      "other:13": 6,
      "gridOther": 7,
      "gridOther:11": 3,
      "black": 8,
      "black:11": 4,
      "gridOther:13": 3,
      "other:11": 4,
      "other:15": 4,
      "black:13": 4,
      "gridOther:15": 1
    },
    "near": {
      "gridOther": 3,
      "gridOther:15": 3
    }
  },
  {
    "n": 6,
    "tilings": 1024,
    "totalSelf": 16,
    "blueTotal": 4,
    "blackTotal": 12,
    "isomorphismCycleTypes": {
      "2,4": 8,
      "3,3": 4,
      "1,5": 8
    },
    "pos": {
      "other": 312,
      "other:29": 102,
      "gridOther": 28,
      "gridOther:29": 14,
      "other:31": 62,
      "other:25": 46,
      "other:23": 46,
      "other:37": 30,
      "other:33": 26,
      "black": 4,
      "black:25": 4,
      "gridOther:33": 7,
      "gridOther:37": 7
    },
    "near": {
      "other": 132,
      "other:41": 32,
      "gridOther": 17,
      "gridOther:45": 10,
      "other:43": 82,
      "other:45": 18,
      "blue": 4,
      "blue:41": 2,
      "black": 4,
      "black:43": 4,
      "gridOther:41": 7,
      "blue:45": 2
    }
  },
  {
    "n": 7,
    "tilings": 32768,
    "totalSelf": 88,
    "blueTotal": 0,
    "blackTotal": 88,
    "isomorphismCycleTypes": {},
    "pos": {
      "other": 3418,
      "other:75": 364,
      "other:81": 560,
      "other:71": 64,
      "other:73": 438,
      "other:77": 448,
      "other:99": 198,
      "other:91": 268,
      "other:79": 232,
      "other:87": 80,
      "other:67": 254,
      "black": 8,
      "black:67": 4,
      "other:65": 130,
      "gridOther": 83,
      "gridOther:91": 5,
      "other:117": 114,
      "other:111": 138,
      "gridOther:67": 10,
      "other:51": 44,
      "gridOther:71": 7,
      "gridOther:77": 14,
      "gridOther:81": 7,
      "other:69": 46,
      "gridOther:111": 10,
      "other:123": 40,
      "gridOther:87": 7,
      "gridOther:75": 7,
      "black:75": 4,
      "gridOther:79": 5,
      "gridOther:51": 7,
      "gridOther:117": 3,
      "gridOther:123": 1
    },
    "near": {
      "gridOther": 21,
      "gridOther:175": 9,
      "gridOther:171": 9,
      "other": 70,
      "other:171": 48,
      "other:175": 16,
      "other:189": 6,
      "gridOther:189": 3
    }
  }
]
```

Standalone replay (JS):
```js

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function frac(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}
function plus(x,y){return frac(x[0]*y[1]+x[1]*y[0],x[1]*y[1])}
function minus(x,y){return plus(x,[-y[0],y[1]])}
function ratio(x,y){return frac(x[0]*y[1],x[1]*y[0])}
function fmt(x){return x.map(String).join("/")}
function factorial(n){let a=1;for(let j=2;j<=n;j++)a*=j;return a}
function pop(x){let a=0;while(x){x&=x-1;a++}return a}
function canon(A,n){let by=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)by[pop(A[i])].push(i);let groups=by.filter(x=>x.length);let p=[],best=Infinity,aut=0;function recurse(g,k){if(g===groups.length){let w=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)w=2*w+((A[p[i]]>>p[j])&1);if(w<best){best=w;aut=1}else if(w===best)aut++;return}let h=groups[g];if(k===h.length){recurse(g+1,0);return}for(let j=k;j<h.length;j++){[h[k],h[j]]=[h[j],h[k]];p.push(h[k]);recurse(g,k+1);p.pop();[h[k],h[j]]=[h[j],h[k]]}}
recurse(0,0);return [best,aut]}
function decode(w,n){let A=Array(n).fill(0);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(w%2)A[i]|=1<<j;else A[j]|=1<<i;w=Math.floor(w/2)}return A}
function hamilton(A,n){let dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<1<<n;m++)for(let t=m;t;t&=t-1){let e=t&-t,i=31-Math.clz32(e),h=dp[m*n+i];if(h)for(let r=A[i]&~m;r;r&=r-1){let b=r&-r,j=31-Math.clz32(b);dp[(m|b)*n+j]+=h}}let H=0;for(let j=0;j<n;j++)H+=dp[((1<<n)-1)*n+j];return H}

let out=[];for(let n=3;n<=7;n++){let edges=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)edges.push([i,j]);let table=new Map,orders={},cnt=0;for(let w=0;w<1<<edges.length;w++){let A=Array(n).fill(0),B=Array(n).fill(0);for(let i=0;i<n-1;i++)A[i]=B[i]=1<<(i+1);edges.forEach(([i,j],k)=>{if(w>>k&1){A[i]|=1<<j;B[j]|=1<<i}else{A[j]|=1<<i;B[i]|=1<<j}});let gs=edges.every(([i,j])=>((A[i]>>j)&1)===((A[n-1-j]>>(n-1-i))&1)),s=A.map(pop).sort((a,b)=>a-b).join(","),f=B.map(pop).sort((a,b)=>a-b).join(","),equal=s===f&&canon(A,n)[0]===canon(B,n)[0],h=hamilton(A,n),key=s,cat=equal?(gs?"blue":"black"):(gs?"gridOther":"other"),t=table.get(key)||{};t[cat]=(t[cat]||0)+1;t[cat+":"+h]=(t[cat+":"+h]||0)+1;table.set(key,t);if(equal){cnt++;let p=Array.from({length:n},(_,i)=>i);function search(k){if(k===n){for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(((A[i]>>j)&1)!==((B[p[i]]>>p[j])&1))return;let seen=new Set,ls=[];for(let i=0;i<n;i++)if(!seen.has(i)){let j=i,l=0;while(!seen.has(j)){seen.add(j);j=p[j];l++}ls.push(l)}let t=ls.sort((a,b)=>a-b).join(",");orders[t]=(orders[t]||0)+1;if(ls.every(x=>x<=2))throw Error("involution");return}for(let j=k;j<n;j++){[p[k],p[j]]=[p[j],p[k]];search(k+1);[p[k],p[j]]=[p[j],p[k]]}}if(n<=6)search(0)}}let pos=n===5?"1,2,2,2,3":n===6?"1,2,2,3,3,4":n===7?"1,2,3,3,3,4,5":"";let near=Array.from({length:n},(_,i)=>i<n/2?Math.floor((n-1)/2):Math.ceil((n-1)/2)).join(",");let y={n,tilings:1<<edges.length,totalSelf:cnt,blueTotal:Array.from(table.values()).reduce((s,x)=>s+(x.blue||0),0),blackTotal:Array.from(table.values()).reduce((s,x)=>s+(x.black||0),0),isomorphismCycleTypes:orders,pos:table.get(pos),near:table.get(near)};out.push(y);console.log(y)}

```

## Archive & peer connections
- [Staircase grid coding](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/tiling_grid_coding.py) keeps reflected tile pairs in their physical coordinates.
- [Perpendicular skeletal structure](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/03-artifacts/drafts/perpendicular-skeletal-structure.md) locates the even-order blue-self constraint; the present sign law additionally restricts actual isomorphism types.
- [Hamilton inverse metagraph fiber](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-781-hamiltonian-path-inverse-metagraph-fibre.md) distinguishes a marked underlying path from the isomorphism class after forgetting it.
- [Peer blue-defect wiring](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session51_structural_errors_relational_packets_20261024/blue-defect-wiring/THEOREM.md) explicitly uses rho(j),rho(i) in the upper-triangular bit register. This is the opposite order from the S109 script bug.

Not a claim about Chan-Pak, general Hamilton extremality, or unrelated self-converse GS path counts.
