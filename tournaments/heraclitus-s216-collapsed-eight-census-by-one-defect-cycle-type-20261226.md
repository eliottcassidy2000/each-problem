# S216: independent 232 collapsed edges at eight, with prime and connectivity spectrum

The [archived S216 source](https://github.com/eliottcassidy2000/math/commit/5bf6e3ee847efff0c85519306b5fdf8a4fe94839) generated 6880 classes via gentourng, then looked up all 28 flips per class, finding E=91161, merged E=45550 and 232 collapsed edges. Its six finite entries alone are not an asymptotic convergence proof; see [the separate S212 asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/1cc3bbe5627d4d25c1cfabc7a70d9593f923e387).

Here the new transfer counts the *collapsed edges only* without whole-class generation. From [S215](https://github.com/eliottcassidy2000/each-problem/commit/85842f26504da7502ae42a9518c45fcd63905460), one representative permutation for each partition suffices: traverse its unordered-pair orbits with the signed anti target. Exactly one inconsistent orbit must occur; on it choose the unique defect location, on every orbit choose one free orientation bit, then propagate. Consistency of all other transitions is automatic. All near-anti words occur, by conjugating the actual permutation to the representative. Test self-converse via exact bijection search and dedup all remaining boards; divide by two because converse pairs non-SC classes freely. This covers all possible single-arc converse edges.

At even order 8 only four permutation types can have one inconsistent orbit. The finite exact census gives:

|cycle type|number of pair orbits|SC marked fixtures|nonSC marked fixtures|nonSC classes|
|---|---:|---:|---:|---:|
|8|4|32|32|2|
|6+1+1|6|32|32|4|
|4+2+2|10|2048|0|0|
|2+2+2+1+1|16|10880|54656|464|

Both classes of type8 and all four of type6+1+1 also appear in type2+2+2+1+1, and the two exceptional type sets are disjoint. This gives exactly **232** collapsed edges, independently matching S216. Every collapsed edge at orders 6 and 8 admits an *involutory anti map with two fixed vertices and its defect at their pair*, despite the existence of other defect witnesses. Do not extrapolate this classification without proof to larger even orders.

New detailed physical census: out of the 232 edges, 174 have prime endpoints, 227 strong endpoints. Exact vertex connectivity spectrum (both endpoints equal by converse) is {0:5,1:65,2:134,3:28}. At order6 the 5 collapsed edges include 2 prime and all 5 strong; connectivity {1:4,2:1}. Thus at order8 28 collapsed edges already attain maximal possible connectivity floor((8−1)/2)=3. A prime or high-connectivity restriction does not erase the phenomenon. This contrasts with the [odd-order first occurrence and strong family](https://github.com/eliottcassidy2000/each-problem/commit/85842f26504da7502ae42a9518c45fcd63905460).

Replay uses sorted degree/neighborhood scores as only a necessary hash; each actual isomorphism check is a complete backtracking bijection. Prime test closes modules starting with any pair; SCC/reachability tests enumerate all vertex-deletions until the first failure. 
```js
function* parts(n,m=n){if(!n){yield [];return}for(let a=Math.min(n,m);a>=1;a--)for(let b of parts(n-a,a))yield[a,...b]}
function sig(A){let d=A.map(r=>r.reduce((a,b)=>a+b,0));return A.map((r,i)=>[d[i],...r.flatMap((v,j)=>v?[d[j]]:[]).sort((a,b)=>a-b)].join(',')).sort()}
function iso(A,B){let n=A.length,d=A.map(r=>r.reduce((a,b)=>a+b)),e=B.map(r=>r.reduce((a,b)=>a+b)),a=A.map((r,i)=>[d[i],...r.flatMap((v,j)=>v?[d[j]]:[]).sort((a,b)=>a-b)].join(',')),b=B.map((r,i)=>[e[i],...r.flatMap((v,j)=>v?[e[j]]:[]).sort((a,b)=>a-b)].join(',')),C=a.map(x=>b.flatMap((y,j)=>x===y?[j]:[])),ord=[...Array(n).keys()].sort((i,j)=>C[i].length-C[j].length),P=Array(n).fill(-1),U=Array(n).fill(false);function go(k){if(k===n)return true;let i=ord[k];for(let j of C[i])if(!U[j]&&ord.slice(0,k).every(u=>A[i][u]===B[j][P[u]])){P[i]=j;U[j]=true;if(go(k+1))return true;P[i]=-1;U[j]=false}return false}return go(0)}
function rev(A){return A.map((_,i)=>A.map(r=>r[i]))}
function strong(A){function bfs(t){let Q=[0],S=new Set(Q);for(let i=0;i<Q.length;i++)for(let j=0;j<A.length;j++)if(!S.has(j)&&(t?A[j][Q[i]]:A[Q[i]][j])){S.add(j);Q.push(j)}return S.size===A.length}return bfs(0)&&bfs(1)}
function prime(A){let n=A.length;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let S=new Set([i,j]);while(S.size<n){let u=A.findIndex((row,k)=>!S.has(k)&&[...S].some(v=>row[v]!==row[i]));if(u<0)return false;S.add(u)}}return true}
function census(n){let joint=new Map(),stats=[];
for(let type of parts(n)){let p=[],s=0;for(let c of type){for(let i=0;i<c;i++)p[s+i]=s+(i+1)%c;s+=c}let E=[],id=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){id[i][j]=id[j][i]=E.length;E.push([i,j])}let O=[],seen=new Set();for(let e=0;e<E.length;e++)if(!seen.has(e)){let j=e,o=[],par=0;do{seen.add(j);let[a,b]=E[j],f=+(p[a]<p[b]);o.push([j,f]);par^=f;j=id[p[a]][p[b]]}while(j!==e);O.push({o,par})}let bad=O.filter(x=>x.par);if(bad.length!==1)continue;
let local=new Set(),sc=0,non=0;for(let defect=0;defect<bad[0].o.length;defect++)for(let m=0;m<2**O.length;m++){let bits=[];O.forEach(({o,par},i)=>{let b=m>>i&1;for(let t=0;t<o.length;t++){let[e,f]=o[t];bits[e]=b;b^=f^(par&&t===defect?1:0)}});let A=Array.from({length:n},()=>Array(n).fill(0));E.forEach(([i,j],e)=>{A[i][j]=bits[e];A[j][i]=1-bits[e]});let key=sig(A).join('|'),B=rev(A);if(key===sig(B).join('|')&&iso(A,B)){sc++;continue}non++;let list=joint.get(key)||[],item=list.find(x=>iso(A,x.A));if(!item){item={A,types:new Set()};list.push(item);joint.set(key,list)}item.types.add(type.join('+'));local.add(item)}stats.push({type,orbits:O.length,sc,non,classes:local.size,prime:[...local].filter(x=>prime(x.A)).length,strong:[...local].filter(x=>strong(x.A)).length})}
let all=[...joint.values()].flat(),overlap={},connectivity={};function kap(A){let n=A.length;for(let k=0;k<n-1;k++){for(let mask=0;mask<(1<<n);mask++){let count=0;for(let t=mask;t;t&=t-1)count++;if(count!==k)continue;let B=A.filter((_,i)=>!(mask>>i&1)).map(r=>r.filter((_,i)=>!(mask>>i&1)));if(!strong(B))return k}}return n-1}for(let x of all){let k=kap(x.A);connectivity[k]=(connectivity[k]||0)+0.5}for(let v of all){let k=[...v.types].sort().join('|');overlap[k]=(overlap[k]||0)+1}
return {n,stats,total:all.length/2,prime:all.filter(x=>prime(x.A)).length/2,strong:all.filter(x=>strong(x.A)).length/2,overlap,connectivity}}
for(let n of [4,6,8])console.log(census(n));
```
Output:
```
[
  {
    "n": 4,
    "stats": [
      {
        "type": [
          4
        ],
        "orbits": 2,
        "sc": 8,
        "non": 0,
        "classes": 0,
        "prime": 0,
        "strong": 0
      },
      {
        "type": [
          2,
          1,
          1
        ],
        "orbits": 4,
        "sc": 16,
        "non": 0,
        "classes": 0,
        "prime": 0,
        "strong": 0
      }
    ],
    "total": 0,
    "prime": 0,
    "strong": 0,
    "overlap": {},
    "connectivity": {}
  },
  {
    "n": 6,
    "stats": [
      {
        "type": [
          4,
          2
        ],
        "orbits": 5,
        "sc": 64,
        "non": 0,
        "classes": 0,
        "prime": 0,
        "strong": 0
      },
      {
        "type": [
          2,
          2,
          1,
          1
        ],
        "orbits": 9,
        "sc": 224,
        "non": 288,
        "classes": 10,
        "prime": 4,
        "strong": 10
      }
    ],
    "total": 5,
    "prime": 2,
    "strong": 5,
    "overlap": {
      "2+2+1+1": 10
    },
    "connectivity": {
      "1": 4,
      "2": 1
    }
  },
  {
    "n": 8,
    "stats": [
      {
        "type": [
          8
        ],
        "orbits": 4,
        "sc": 32,
        "non": 32,
        "classes": 2,
        "prime": 2,
        "strong": 2
      },
      {
        "type": [
          6,
          1,
          1
        ],
        "orbits": 6,
        "sc": 32,
        "non": 32,
        "classes": 4,
        "prime": 2,
        "strong": 4
      },
      {
        "type": [
          4,
          2,
          2
        ],
        "orbits": 10,
        "sc": 2048,
        "non": 0,
        "classes": 0,
        "prime": 0,
        "strong": 0
      },
      {
        "type": [
          2,
          2,
          2,
          1,
          1
        ],
        "orbits": 16,
        "sc": 10880,
        "non": 54656,
        "classes": 464,
        "prime": 348,
        "strong": 454
      }
    ],
    "total": 232,
    "prime": 174,
    "strong": 227,
    "overlap": {
      "2+2+2+1+1|8": 2,
      "2+2+2+1+1|6+1+1": 4,
      "2+2+2+1+1": 458
    },
    "connectivity": {
      "0": 5,
      "1": 65,
      "2": 134,
      "3": 28
    }
  }
]
```

Three archive mechanisms: [THM-4818 genuine anti-cycle types](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-4818-anti-automorphism-cycles-are-2-mod-4-order-11-prime-types-by-symmetry-order-12-ledger-dipole-census-condensation-criterion-and-p7-class-distance-six.md) separates true anti-involution from the exceptional orbit; [cycle-cut near-purity obstruction](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/paired_black_leaf_reduction_20261020/CYCLE_CUT_NEAR_PURITY_OBSTRUCTION.md) retains actual cut labels; [odd coprime fixed-orbit descent](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/session90_even_graphs_odd_descent_20261029/oddness/FIXED_ORBIT_DESCENT.md) explains why marked actions should not be equated with unmarked counts. The peer Paley-macro neutral-collapsed bank gives large order high connectivity; the finite data here show exact maximum is possible at eight, without claiming an all-order maximum.
