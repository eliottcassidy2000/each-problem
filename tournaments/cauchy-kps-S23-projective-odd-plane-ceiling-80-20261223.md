# KPS Nov11 S23 — PG(4,2) odd-plane ceiling 80

Source: [THM-5133](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5133-flip-and-spin-kernel-signature-sign-tournaments-of-twisted-algebras-and-the-pg32-extremal-theorems.md), [session letter](https://github.com/eliottcassidy2000/math/commit/8e1b11b615a3ac111ac1baacaa5a26060b27139d). The source had 71 <= maximum <= 82 (without any cyclic-line requirement). We improve the unrestricted upper bound to 80 by a finite combinatorial exclusion; 71 versus 72–80 stays unresolved.

## Dualize the local certificate

For a sign tournament on the 31 nonzero vectors of F2^5, take the annihilator of every odd 3-space in the dual 5-space. These are selected projective lines, i.e. unordered triples {p,q,p+q}. A primal 4-space corresponds to a dual point p. The number of selected lines incident with p is therefore at most eight by THM-5133(F2). At equality there are exactly the following 135 allowable local line patterns (directions in F2^5/<p>, a 4-space).

A: the eight directions with f=1 for some nonzero linear form f.
B: the seven nonzero directions with f=0 plus one of the eight with f=1.

This is precisely the dual of the source's 15 complementary-point and 120 selected-plane-plus-pencil extremizers. It holds irrespective of cyclicity of the original tournament's projective lines. The relaxation is deliberately weaker: not every locally admissible hypergraph has a realizable sign assignment.

## Deficit parity immediately reduces 82 and 81 to four cases

Write d(p) for selected line degree, e(p)=8-d(p). Then sum e=248-3s for s selected lines. Each binary projective line has its three vectors summing to zero; hence XOR of p with e(p) odd is zero. For s=82, sum e=2, so two distinct odd-deficit points are impossible. Only one point of degree6 can remain.

For s=81, sum e=5. Partitions (5), (4,1), (3,2), (2,2,1) have exactly one odd point, impossible. Remaining partitions:
- (3,1,1): the three odd points form a line. Normalize to 1,2,3 with degree5 at 1, degree7 at 2,3.
- (2,1,1,1): odd points form a line, and the even-deficit point is outside it. Normalize to 1,2,3 degree7 and 4 degree6.
- (1,1,1,1,1): five distinct nonzero points sum to zero. No proper nonempty subset sums to zero (a triple would leave a zero-sum pair, and a four-set leaves a zero point), so they form a rank-four circuit. Normalize to 1,2,4,8,15 degree7.
All other points have degree8. These are exhaustive up to linear coordinate changes.

## Finite exclusion

For each pattern, assign the 135 local masks at every full point and a prescribed degree at exceptional points. Each local mask selects actual named projective lines, so neighbouring rows must agree on the shared line. Propagate a line value whenever every remaining local mask agrees; reject a mask domain if it becomes empty. At exceptional points enforce the exact residual degree, forcing all still-unassigned incident lines if the capacity is exhausted. Branch at the smallest non-singleton full-point domain, trying every possible mask. If only lines with no full point remain, test both bits directly. A full assignment is a witness; null excludes the relaxation. No heuristic or floating point is used.

Symmetry reduction: every listed exceptional set lies in the complement F2^4 of the chosen full point 16. Enumerate all GL4 transformations preserving the exceptional degree labels, extend each fixing 16, then compute their exact orbits on its 135 local masks. It suffices to solve one mask per orbit, since the degree constraints and physical line labels are equivariant. The accompanying replay is self-contained JavaScript with BigInt local domains, independent of the original arc-sign equations. No timeout cutoff in the final replay.

## Consequence in arbitrary dimension

Restrict any sign tournament on F2^n nonzero points to every 5-space. Each contains 155 projective planes and at most 80 odd ones. Every 3-space occurs in the same number of 5-spaces. Thus for n>=5 the fraction of odd planes is at most 80/155 = 16/31, improving the preceding 82/155 global fraction. For n=6 this bounds the number by 720 among 1395 planes. In the all-lines-cyclic subfamily each nonodd plane contributes exactly six even zero-sum 4-sets (THM-5133(E,F)), so the new bound at n=5 gives at least 450 even 4-sets, against 504 in the explicit 71-plane certificate. This is a strict improvement, not an exact extremizer.

## Structural links
The Fano all-lines-cyclic code and the three-to-five Moore/Platonic transition are represented here by actual quotient line patterns, not by a numerical coincidence. The old S250 source-normalized chart theorem supplies a useful analogue: preserve the marked point before taking a quotient; local symmetry alone cannot reconstruct the whole object. S248 coded mean-observer and S249 signed tree grammar supply the distinction between exact local constraints and a globally glued configuration. Peer Gauss's integer continuation lattice [S191](https://github.com/eliottcassidy2000/each-problem/commit/d5ba40257742915ec0e0f90927a414c086db7b7d) shows a related necessity of a joint consistency test rather than separately pricing the marginals. The projective deficit XOR is the exact finite-field obstruction; no Chan–Pak or Fermat cutoff is claimed.

## Exact replay receipt

35 complete orbit representatives, 138,481 recursive nodes, no witnesses. Stabilizer sizes: 1344, 192, 48, 120. Orbit counts: 5, 9, 15, 6. Per-case output:
```json
[
  {
    "spec": [
      [
        1,
        6
      ]
    ],
    "sym": 1344,
    "ids": [
      0,
      1,
      2,
      9,
      12
    ],
    "out": [
      {
        "k": 0,
        "nodes": 3372,
        "witness": null
      },
      {
        "k": 1,
        "nodes": 3257,
        "witness": null
      },
      {
        "k": 2,
        "nodes": 3679,
        "witness": null
      },
      {
        "k": 9,
        "nodes": 3764,
        "witness": null
      },
      {
        "k": 12,
        "nodes": 3061,
        "witness": null
      }
    ]
  },
  {
    "spec": [
      [
        1,
        5
      ],
      [
        2,
        7
      ],
      [
        3,
        7
      ]
    ],
    "sym": 192,
    "ids": [
      0,
      1,
      2,
      3,
      9,
      10,
      12,
      27,
      32
    ],
    "out": [
      {
        "k": 0,
        "nodes": 3689,
        "witness": null
      },
      {
        "k": 1,
        "nodes": 3629,
        "witness": null
      },
      {
        "k": 2,
        "nodes": 3615,
        "witness": null
      },
      {
        "k": 3,
        "nodes": 3659,
        "witness": null
      },
      {
        "k": 9,
        "nodes": 3410,
        "witness": null
      },
      {
        "k": 10,
        "nodes": 3664,
        "witness": null
      },
      {
        "k": 12,
        "nodes": 3653,
        "witness": null
      },
      {
        "k": 27,
        "nodes": 4417,
        "witness": null
      },
      {
        "k": 32,
        "nodes": 2374,
        "witness": null
      }
    ]
  },
  {
    "spec": [
      [
        1,
        7
      ],
      [
        2,
        7
      ],
      [
        3,
        7
      ],
      [
        4,
        6
      ]
    ],
    "sym": 48,
    "ids": [
      0,
      2,
      4,
      5,
      27,
      28,
      29,
      32,
      36,
      38,
      39,
      40,
      41,
      63,
      64
    ],
    "out": [
      {
        "k": 0,
        "nodes": 4798,
        "witness": null
      },
      {
        "k": 2,
        "nodes": 3816,
        "witness": null
      },
      {
        "k": 4,
        "nodes": 4039,
        "witness": null
      },
      {
        "k": 5,
        "nodes": 3863,
        "witness": null
      },
      {
        "k": 27,
        "nodes": 4414,
        "witness": null
      },
      {
        "k": 28,
        "nodes": 3092,
        "witness": null
      },
      {
        "k": 29,
        "nodes": 3589,
        "witness": null
      },
      {
        "k": 32,
        "nodes": 2760,
        "witness": null
      },
      {
        "k": 36,
        "nodes": 3522,
        "witness": null
      },
      {
        "k": 38,
        "nodes": 4280,
        "witness": null
      },
      {
        "k": 39,
        "nodes": 4303,
        "witness": null
      },
      {
        "k": 40,
        "nodes": 4629,
        "witness": null
      },
      {
        "k": 41,
        "nodes": 4635,
        "witness": null
      },
      {
        "k": 63,
        "nodes": 4392,
        "witness": null
      },
      {
        "k": 64,
        "nodes": 4179,
        "witness": null
      }
    ]
  },
  {
    "spec": [
      [
        1,
        7
      ],
      [
        2,
        7
      ],
      [
        4,
        7
      ],
      [
        8,
        7
      ],
      [
        15,
        7
      ]
    ],
    "sym": 120,
    "ids": [
      18,
      20,
      22,
      54,
      55,
      59
    ],
    "out": [
      {
        "k": 18,
        "nodes": 4572,
        "witness": null
      },
      {
        "k": 20,
        "nodes": 4665,
        "witness": null
      },
      {
        "k": 22,
        "nodes": 4531,
        "witness": null
      },
      {
        "k": 54,
        "nodes": 3708,
        "witness": null
      },
      {
        "k": 55,
        "nodes": 5579,
        "witness": null
      },
      {
        "k": 59,
        "nodes": 5872,
        "witness": null
      }
    ]
  }
]
```

Reproduce with the following standard JavaScript (wrap in an IIFE, printing its return value, e.g. Node.js):
```js
console.log(JSON.stringify((()=>{
const lines=[];
for(let p=1;p<32;p++)for(let q=p+1;q<32;q++)if(q<(p^q))lines.push([p,q,p^q]);
const incident=Array.from({length:32},(_,p)=>lines.flatMap((L,i)=>L.includes(p)?[i]:[]));
function parity(x){let p=0;while(x){p^=1;x&=x-1}return p}
const masks=[];
for(let p=1;p<32;p++){masks[p]=[];for(let f=1;f<32;f++)if(!parity(f&p)){const A=incident[p].reduce((x,l,k)=>x|(parity(f&lines[l].find(q=>q!==p))<<k),0);masks[p].push(A);for(let j=0;j<15;j++)if(A>>j&1)masks[p].push((32767^A)|(1<<j));}}
const bits=Array.from({length:32},(_,p)=>incident[p]?.map((_,j)=>masks[p]?.reduce((z,m,k)=>z|((m>>j&1)?1n<<BigInt(k):0n),0n)));
const ALL=(1n<<135n)-1n, loc=lines.map((L,l)=>L.map(p=>[p,incident[p].indexOf(l)]));
function pc(x){let n=0;while(x){x&=x-1n;n++}return n}
function solve(spec,ref,reps){
 const full=Array(32).fill(8);for(const [p,d]of spec)full[p]=d;const special=spec.map(x=>x[0]);let nodes=0;
 function prop(dom,arr,queue){
  function set(l,v){if(arr[l]!==-1)return arr[l]===v;arr[l]=v;for(const [q,k]of loc[l])if(full[q]===8){const d=dom[q]&(v?bits[q][k]:~bits[q][k]);if(!d)return false;if(d!==dom[q]){dom[q]=d;queue.push(q)}}return true}
  for(let at=0;at<queue.length;at++){
   const p=queue[at];for(let j=0;j<15;j++){let l=incident[p][j],one=dom[p]&bits[p][j],zero=dom[p]&~bits[p][j];if(one&&zero)continue;if(!set(l,one?1:0))return false}
   for(const p of special){let yes=0,no=0;for(const l of incident[p]){yes+=arr[l]===1;no+=arr[l]===0}if(yes>full[p]||no>15-full[p])return false;if(yes===full[p]||no===15-full[p]){const v=yes===full[p]?0:1;for(const l of incident[p])if(arr[l]===-1&&!set(l,v))return false}}
  }return true
 }
 function dfs(dom,arr){
  nodes++;let p=0,sz=136;for(let q=1;q<32;q++)if(full[q]===8){const n=pc(dom[q]);if(n>1&&n<sz){p=q;sz=n}}
  if(!p){let l=arr.findIndex(v=>v===-1);if(l===-1)return special.every(p=>incident[p].filter(l=>arr[l]===1).length===full[p])?arr:null;for(let v=0;v<2;v++){let a=arr.slice();a[l]=v;let y=dfs(dom,a);if(y)return y}return null}
  let opts=dom[p];while(opts){let x=opts&-opts;opts^=x;let D=dom.slice(),A=arr.slice();D[p]=x;if(prop(D,A,[p])){let y=dfs(D,A);if(y)return y}}return null
 }
 return reps.map(k=>{nodes=0;let d=Array(32).fill(ALL),a=Array(lines.length).fill(-1);d[ref]=1n<<BigInt(k);const y=prop(d,a,[ref])?dfs(d,a):null;return {k,nodes,witness:y}})
}
// In all cases use ref=16; enumerate a complete set of local orbits from GL4 on the complement.
function reps(spec){const full=Array(16).fill(8);for(const [p,d]of spec)full[p]=d;const special=spec.map(x=>x[0]), uf=Array.from({length:135},(_,i)=>i);
 function find(x){while(x!==uf[x])x=uf[x];return x}function union(a,b){a=find(a);b=find(b);uf[b]=a}
 const dir=incident[16].map(l=>lines[l].find(p=>p<16)),mm=new Map(masks[16].map((x,i)=>[x,i]));let sym=0;
 for(let a=1;a<16;a++)for(let b=1;b<16;b++)if(b!==a)for(let c=1;c<16;c++)if(![a,b,a^b].includes(c))for(let d=1;d<16;d++)if(![a,b,c,a^b,a^c,b^c,a^b^c].includes(d)){
  const g=Array.from({length:16},(_,x)=>((x&1)?a:0)^((x&2)?b:0)^((x&4)?c:0)^((x&8)?d:0));
  if(!special.every(p=>full[g[p]]===full[p]))continue;sym++;
  const perm=dir.map(q=>dir.indexOf(g[q]));for(let k=0;k<135;k++){const x=masks[16][k];let y=0;for(let j=0;j<15;j++)if(x>>j&1)y|=1<<perm[j];union(k,mm.get(y))}
 }return {sym,ids:[...new Set(uf.map((_,k)=>find(k)))]}
}
const specs=[[[1,6]],[[1,5],[2,7],[3,7]],[[1,7],[2,7],[3,7],[4,6]],[[1,7],[2,7],[4,7],[8,7],[15,7]]];
const result=[];
for(const spec of specs){const {sym,ids}=reps(spec),out=solve(spec,16,ids);result.push({spec,sym,ids,out});if(out.some(x=>x.witness))throw Error(JSON.stringify(out));}
return result;
})(),null,2));
```
