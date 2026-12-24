# S198 — indispensable physical Farey arcs and complete deletion barcode

Source [S198 path-lift audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_arc_boundary_path_lift_codex_s198.out). The source's two closed controls AP and GW exhibit a 58-edge GF(2) winding cycle; deleting any owner kills H1. The following turns that into exact physical-arc deletion dynamics, not just owner deletion.

## All N: unique indispensable winding bank for AP(N−1)

Let threshold 1/N, AP speeds 1,...,N−1, N>=4. Each physical danger arc has center k/w, radius 1/(Nw). Every center reduces to a fraction a/b with b<N. The unique largest physical arc at each such center is owned by speed b. Every other arc at that center is contained in it. Set F=sum_{b=1}^{N−1}phi(b), including phi(1)=1 for the center 0.

Adjacent circular Farey centers of order N−1, denominators b,d, have gap 1/(bd) and b+d>=N. Hence the largest arcs at all F centers cover the circle. No arc centered elsewhere reaches a different Farey center, because its reduced denominator there is <N. Only adjacent centers' largest arcs can intersect: if nonadjacent arcs intersect, at least one must contain an intermediate center, impossible.

At a center of denominator b, write d_L,d_R for neighboring denominators. The nearest other arc with same center has radius R2=1/(2Nb) if 2b<N, otherwise zero. On the two sides the nearest neighboring arc boundary is at distance (N−b)/(Nb d_L) or (N−b)/(Nb d_R) from the center. Both are <=1/(Nb) (Farey cover) and strictly greater than R2: when 2b<N, use d<=N−1 and 2(N−b)>N−1. Therefore the longest arc has positive private open length
P(a/b)=(N−b)/(Nb) (1/d_L+1/d_R) − 2R2.
Every one of these F arcs is indispensable in ANY subcover; all shorter arcs are collectively dispensable. The entire family of subcovers is exactly the Boolean upward filter of the unique F-arc core.

Consequently the unique shortest nonzero winding cycle in the marked closed-arc nerve is the adjacent Farey cycle, length F (up to orientation and starting point; over GF(2) just one). A nonwinding supporting subfamily cannot carry the ambient H1 generator because its union misses some circle point. Every winding cycle needs every indispensable physical arc, so its length >=F. The F-core overlaps only at adjacent centers, hence its cyclic representative is unique over both Z and GF(2). This is stronger than merely saying that deleting an entire owner kills H1.

If each physical arc is retained independently with probability p, the exact probability that H1 survives is p^F. The fraction of single-arc erasures killing H1 is F/[N(N−1)/2] ->6/pi². With p=1−c/N², survival tends exp(−3c/pi²). These are interval-subcover models, not randomly deleting a physical runner's trajectory.

## Total private phase measure: exact totient law

Summing P above over adjacent Farey pairs gives
U_N=2−(2/N)sum_{b<N}phi(b)/b − (1/N)sum_{2b<N}phi(b)/b.
Indeed each adjacent pair contributes (2N−b−d)/(Nbd); the sum of Farey gap sizes 1/(bd) is 1 and every denominator occurs twice. The smaller-center subtraction is 2R2. From phi(n)/n=sum_{d|n}mu(d)/d and absolutely convergent sum mu(d)/d², sum_{b<=X}phi(b)/b=(6/pi²)X+O(log X). Thus U_N -> 2−15/pi² ≈.48018. Distinguish private phase mass from indispensable arc fraction 6/pi²≈.60793.

N14 AP: F58 of91 physical arcs, private measure18572/35035. GW(12→24): 58 indispensable out of103 physical arcs, private measure17921/35035. Exact sweep independently verifies that all 58 indispensable arcs together cover both rows. Owner counts AP are phi(b) individually; GW's four denominator12 fraction arcs are assigned to speed24. Minimum private length in both is1/588 (arc w13,k2 or11). Thus all possible physical subcovers of these two rows are respectively 2^33 and 2^45, not arbitrary shortest representatives. This GW assertion is exact finite computation at N14; the all-order theorem above concerns the literal AP.

## Exact deletion barcode after arbitrary subset of longest arcs is removed (all N)

Retain every shorter/nonessential arc. Label circular Farey vertices i with denominator b_i and deletion flag D_i. Effective remaining radius is R_i=1/(N b_i) if D_i=0; if D_i=1 it is 1/(2N b_i) for 2b_i<N (small center) and zero otherwise.

For each adjacent pair i,i+1 the uncovered gap length is
L_i=max(0,1/(b_i b_{i+1})−R_i−R_{i+1}).
It is strictly positive iff at least one endpoint longest arc was deleted: the smaller-alternative bound above, or positive gap when a center loses all arcs, ensures this. The entire strict-safe component length multiset is recovered by **joining adjacent positive gap lengths across exactly the deleted large centers** (R_i=0). Retained/small-deleted centers separate gaps; this is an actual length decoder, not just a count-preserving quotient. There is always a retained smaller arc at center0, so no all-circle gap or wrap ambiguity after cutting there.

Let D=#deleted, S=#deleted small centers, E_D=#adjacent deleted pairs in the circular order. Then K=D+S−E_D is the exact number of new open safe components: there are 2D−E_D active gaps, and each deleted large center merges two active gaps. This proves a complete cyclic deletion generating polynomial
sum_{D} x^{|D|} y^{K(D)} = tr(product_i T_i), with T_i(a,b)=x^a y^{(1+1[2b_i<N])a−ab}, a,b in {0,1}.
Weights price the actual Farey order, not just number of arcs.

Independent Bernoulli deletion rate delta: E K = (F+s)delta−F delta², where s=sum_{2b<N}phi(b). Exact variance by 1-dependent edge sum is
(F+3s)delta(1−delta)+F delta²(1−delta²)+2F delta³(1−delta)−4(F+s)delta²(1−delta).
This model counts and reconstructs real safe gap lengths on the individual arc carrier. It does not give general LRC for subsets of integer speeds, because we deleted physical arcs, not whole speeds.

## Replay and controls

AP formula checked over every N4..35. N14 private arc audit and GW exact essential-bank coverage, plus 2,200 deterministic random deletion subsets N4..25 comparing entire predicted component lengths to an independent arc endpoint sweep. The optional one-swap zero-defect control scanned N4..100 and found 23 such r→kr rows (20 k2,3 k3) with all mandatory arcs essential; no all-order one-swap claim.

```json
{
  "APcontrols": [
    {
      "N": 4,
      "essential": 4,
      "mass": "2/3",
      "arcs": 6
    },
    {
      "N": 5,
      "essential": 6,
      "mass": "19/30",
      "arcs": 10
    },
    {
      "N": 6,
      "essential": 10,
      "mass": "107/180",
      "arcs": 15
    },
    {
      "N": 7,
      "essential": 12,
      "mass": "127/210",
      "arcs": 21
    },
    {
      "N": 8,
      "essential": 18,
      "mass": "949/1680",
      "arcs": 28
    },
    {
      "N": 9,
      "essential": 22,
      "mass": "527/945",
      "arcs": 36
    },
    {
      "N": 10,
      "essential": 28,
      "mass": "199/350",
      "arcs": 45
    },
    {
      "N": 11,
      "essential": 32,
      "mass": "213/385",
      "arcs": 55
    },
    {
      "N": 12,
      "essential": 42,
      "mass": "2413/4620",
      "arcs": 66
    },
    {
      "N": 13,
      "essential": 46,
      "mass": "2798/5005",
      "arcs": 78
    },
    {
      "N": 14,
      "essential": 58,
      "mass": "18572/35035",
      "arcs": 91
    },
    {
      "N": 15,
      "essential": 64,
      "mass": "12858/25025",
      "arcs": 105
    },
    {
      "N": 16,
      "essential": 72,
      "mass": "16217/30030",
      "arcs": 120
    },
    {
      "N": 17,
      "essential": 80,
      "mass": "274487/510510",
      "arcs": 136
    },
    {
      "N": 18,
      "essential": 96,
      "mass": "4726339/9189180",
      "arcs": 153
    },
    {
      "N": 19,
      "essential": 102,
      "mass": "1688893/3233230",
      "arcs": 171
    },
    {
      "N": 20,
      "essential": 120,
      "mass": "32429307/64664600",
      "arcs": 190
    },
    {
      "N": 21,
      "essential": 128,
      "mass": "35015891/67897830",
      "arcs": 210
    },
    {
      "N": 22,
      "essential": 140,
      "mass": "37787231/71131060",
      "arcs": 231
    },
    {
      "N": 23,
      "essential": 150,
      "mass": "38375091/74364290",
      "arcs": 253
    },
    {
      "N": 24,
      "essential": 172,
      "mass": "889093553/1784742960",
      "arcs": 276
    },
    {
      "N": 25,
      "essential": 180,
      "mass": "963457843/1859107250",
      "arcs": 300
    },
    {
      "N": 26,
      "essential": 200,
      "mass": "993203559/1933471540",
      "arcs": 325
    },
    {
      "N": 27,
      "essential": 212,
      "mass": "1004644219/2007835830",
      "arcs": 351
    },
    {
      "N": 28,
      "essential": 230,
      "mass": "3162661237/6246600360",
      "arcs": 378
    },
    {
      "N": 29,
      "essential": 242,
      "mass": "3322013287/6469693230",
      "arcs": 406
    },
    {
      "N": 30,
      "essential": 270,
      "mass": "96784571063/194090796900",
      "arcs": 435
    },
    {
      "N": 31,
      "essential": 278,
      "mass": "34274317137/66853496710",
      "arcs": 465
    },
    {
      "N": 32,
      "essential": 308,
      "mass": "1066816960067/2139311894720",
      "arcs": 496
    },
    {
      "N": 33,
      "essential": 324,
      "mass": "550121854211/1103082695715",
      "arcs": 528
    },
    {
      "N": 34,
      "essential": 344,
      "mass": "1729374240563/3409528332210",
      "arcs": 561
    },
    {
      "N": 35,
      "essential": 360,
      "mass": "1741171916453/3509808577275",
      "arcs": 595
    }
  ],
  "GW": {
    "count": 58,
    "private": "17921/35035",
    "essentialArcs": [
      {
        "w": 1,
        "k": 0,
        "center": "0/1",
        "private": "5/84"
      },
      {
        "w": 2,
        "k": 1,
        "center": "1/2",
        "private": "11/364"
      },
      {
        "w": 3,
        "k": 1,
        "center": "1/3",
        "private": "11/546"
      },
      {
        "w": 3,
        "k": 2,
        "center": "2/3",
        "private": "11/546"
      },
      {
        "w": 4,
        "k": 1,
        "center": "1/4",
        "private": "97/8008"
      },
      {
        "w": 4,
        "k": 3,
        "center": "3/4",
        "private": "97/8008"
      },
      {
        "w": 5,
        "k": 1,
        "center": "1/5",
        "private": "139/18480"
      },
      {
        "w": 5,
        "k": 2,
        "center": "2/5",
        "private": "29/3120"
      },
      {
        "w": 5,
        "k": 3,
        "center": "3/5",
        "private": "29/3120"
      },
      {
        "w": 5,
        "k": 4,
        "center": "4/5",
        "private": "139/18480"
      },
      {
        "w": 6,
        "k": 1,
        "center": "1/6",
        "private": "241/24024"
      },
      {
        "w": 6,
        "k": 5,
        "center": "5/6",
        "private": "241/24024"
      },
      {
        "w": 7,
        "k": 1,
        "center": "1/7",
        "private": "3/208"
      },
      {
        "w": 7,
        "k": 2,
        "center": "2/7",
        "private": "5/528"
      },
      {
        "w": 7,
        "k": 3,
        "center": "3/7",
        "private": "17/1008"
      },
      {
        "w": 7,
        "k": 4,
        "center": "4/7",
        "private": "17/1008"
      },
      {
        "w": 7,
        "k": 5,
        "center": "5/7",
        "private": "5/528"
      },
      {
        "w": 7,
        "k": 6,
        "center": "6/7",
        "private": "3/208"
      },
      {
        "w": 8,
        "k": 1,
        "center": "1/8",
        "private": "3/392"
      },
      {
        "w": 8,
        "k": 3,
        "center": "3/8",
        "private": "73/24024"
      },
      {
        "w": 8,
        "k": 5,
        "center": "5/8",
        "private": "73/24024"
      },
      {
        "w": 8,
        "k": 7,
        "center": "7/8",
        "private": "3/392"
      },
      {
        "w": 9,
        "k": 1,
        "center": "1/9",
        "private": "1/112"
      },
      {
        "w": 9,
        "k": 2,
        "center": "2/9",
        "private": "1/91"
      },
      {
        "w": 9,
        "k": 4,
        "center": "4/9",
        "private": "5/539"
      },
      {
        "w": 9,
        "k": 5,
        "center": "5/9",
        "private": "5/539"
      },
      {
        "w": 9,
        "k": 7,
        "center": "7/9",
        "private": "1/91"
      },
      {
        "w": 9,
        "k": 8,
        "center": "8/9",
        "private": "1/112"
      },
      {
        "w": 10,
        "k": 1,
        "center": "1/10",
        "private": "4/693"
      },
      {
        "w": 10,
        "k": 3,
        "center": "3/10",
        "private": "4/637"
      },
      {
        "w": 10,
        "k": 7,
        "center": "7/10",
        "private": "4/637"
      },
      {
        "w": 10,
        "k": 9,
        "center": "9/10",
        "private": "4/693"
      },
      {
        "w": 11,
        "k": 1,
        "center": "1/11",
        "private": "11/1680"
      },
      {
        "w": 11,
        "k": 2,
        "center": "2/11",
        "private": "1/140"
      },
      {
        "w": 11,
        "k": 3,
        "center": "3/11",
        "private": "3/392"
      },
      {
        "w": 11,
        "k": 4,
        "center": "4/11",
        "private": "1/112"
      },
      {
        "w": 11,
        "k": 5,
        "center": "5/11",
        "private": "1/336"
      },
      {
        "w": 11,
        "k": 6,
        "center": "6/11",
        "private": "1/336"
      },
      {
        "w": 11,
        "k": 7,
        "center": "7/11",
        "private": "1/112"
      },
      {
        "w": 11,
        "k": 8,
        "center": "8/11",
        "private": "3/392"
      },
      {
        "w": 11,
        "k": 9,
        "center": "9/11",
        "private": "1/140"
      },
      {
        "w": 11,
        "k": 10,
        "center": "10/11",
        "private": "11/1680"
      },
      {
        "w": 13,
        "k": 1,
        "center": "1/13",
        "private": "1/112"
      },
      {
        "w": 13,
        "k": 2,
        "center": "2/13",
        "private": "1/588"
      },
      {
        "w": 13,
        "k": 3,
        "center": "3/13",
        "private": "1/504"
      },
      {
        "w": 13,
        "k": 4,
        "center": "4/13",
        "private": "1/420"
      },
      {
        "w": 13,
        "k": 5,
        "center": "5/13",
        "private": "1/560"
      },
      {
        "w": 13,
        "k": 6,
        "center": "6/13",
        "private": "1/336"
      },
      {
        "w": 13,
        "k": 7,
        "center": "7/13",
        "private": "1/336"
      },
      {
        "w": 13,
        "k": 8,
        "center": "8/13",
        "private": "1/560"
      },
      {
        "w": 13,
        "k": 9,
        "center": "9/13",
        "private": "1/420"
      },
      {
        "w": 13,
        "k": 10,
        "center": "10/13",
        "private": "1/504"
      },
      {
        "w": 13,
        "k": 11,
        "center": "11/13",
        "private": "1/588"
      },
      {
        "w": 13,
        "k": 12,
        "center": "12/13",
        "private": "1/112"
      },
      {
        "w": 24,
        "k": 2,
        "center": "1/12",
        "private": "2/1001"
      },
      {
        "w": 24,
        "k": 10,
        "center": "5/12",
        "private": "1/245"
      },
      {
        "w": 24,
        "k": 14,
        "center": "7/12",
        "private": "1/245"
      },
      {
        "w": 24,
        "k": 22,
        "center": "11/12",
        "private": "2/1001"
      }
    ]
  },
  "deletion": {
    "tests": 2200,
    "example": {
      "N": 14,
      "D": [
        1,
        1,
        1,
        1,
        0,
        0,
        0,
        0,
        1,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        0,
        0,
        1,
        1,
        0,
        1,
        0,
        0,
        1,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        1,
        0,
        0,
        1,
        1,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        0,
        0
      ],
      "count": 18,
      "barcode": [
        "1/140",
        "1/208",
        "1/220",
        "1/28",
        "1/280",
        "1/364",
        "1/420",
        "11/728",
        "11/728",
        "13/784",
        "2/35",
        "2/91",
        "23/1001",
        "3/112",
        "3/392",
        "5/1848",
        "5/539",
        "9/1001"
      ]
    }
  },
  "oneSwap": {
    "count": 23,
    "hist": {
      "2": 20,
      "3": 3
    },
    "fail": [],
    "failCount": 0,
    "cases": [
      {
        "N": 8,
        "r": 6,
        "k": 2,
        "ess": 18
      },
      {
        "N": 14,
        "r": 12,
        "k": 2,
        "ess": 58
      },
      {
        "N": 20,
        "r": 18,
        "k": 2,
        "ess": 120
      },
      {
        "N": 26,
        "r": 24,
        "k": 2,
        "ess": 200
      }
    ]
  }
}
```
Independent private arc audit:
```js

function gcd(a,b){return b?gcd(b,a%b):a}
function rat(a,b){let g=gcd(Math.abs(a),b);return[a/g,b/g]}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
const G=(a,b)=>b?G(b,a%b):a<0n?-a:a;function add(a,b){let n=a[0]*b[1]+b[0]*a[1],d=a[1]*b[1],g=G(n,d);return[n/g,d/g]}
function sub(l,h){let n=BigInt(h[0])*BigInt(l[1])-BigInt(l[0])*BigInt(h[1]),d=BigInt(h[1])*BigInt(l[1]),g=G(n,d);return[n/g,d/g]}
function audit(N,W){let arcs=[],E=new Map([["0/1",[0,1]],["1/1",[1,1]]]);for(let w of W)for(let k=0;k<w;k++){arcs.push({w,k,center:rat(k,w).join("/")});for(let s of [-1,1]){let b=N*w,a=(N*k+s+b)%b,t=rat(a,b);E.set(t.join("/"),t)}}let X=[...E.values()].sort(cmp);let pri=Array.from({length:arcs.length},()=>[0n,1n]),depth={},cells=[];for(let i=1;i<X.length;i++){let l=X[i-1],h=X[i],t=rat(l[0]+h[0],l[1]+h[1]),[a,b]=t;let act=[];for(let j=0;j<arcs.length;j++){let {w,k}=arcs[j],x=w*a-k*b;x=(x%(w*b)+w*b)%(w*b);if(N*Math.min(x,w*b-x)<b)act.push(j)}depth[act.length]=(depth[act.length]||0)+1;if(act.length===1)pri[act[0]]=add(pri[act[0]],sub(l,h));cells.push({l:l.join('/'),h:h.join('/'),active:act})}
let essential=arcs.map((x,i)=>({ ...x,private:pri[i].join("/")})).filter(x=>x.private!=="0/1"),counts={};for(let x of essential)counts[x.w]=(counts[x.w]||0)+1;let centers=new Set;for(let x of essential)centers.add(x.center);
return{N,W,arcs:arcs.length,essential:essential.length,centers:centers.size,counts,depth,essentialArcs:essential,allArcs:arcs,cells}}
let ap=Array.from({length:13},(_,i)=>i+1),gw=ap.filter(w=>w!==12).concat(24);[audit(14,ap),audit(14,gw)]

```
Deletion barcode controls:
```js

function gcd(a,b){return b?gcd(b,a%b):a}
function R(a,b=1){let g=gcd(Math.abs(a),b);return[a/g,b/g]}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
const gB=(a,b)=>b?gB(b,a%b):a<0n?-a:a;
function B(a,b=1n){let g=gB(a,b);return[a/g,b/g]}
function plus(a,b){return B(a[0]*b[1]+a[1]*b[0],a[1]*b[1])}
function minus(a,b){return plus(a,[-b[0],b[1]])}
function toB(a){return a.map(BigInt)}
function controls(N,D){let C=[];for(let b=1;b<N;b++)for(let a=0;a<b;a++)if(gcd(a,b)===1)C.push([a,b]);C.sort(cmp);let keys=new Set(C.map((t,i)=>D[i]?t.join('/'):null));let E=[],active=0;for(let w=1;w<N;w++)for(let k=0;k<w;k++){if(gcd(k,w)===1&&keys.has([k,w].join('/')))continue;if(!k)active++;let den=N*w;E.push([R((N*k-1+den)%den,den),1],[R((N*k+1)%den,den),-1])}E.sort((a,b)=>cmp(a[0],b[0]));let prev=[0,1],out=[],start=null;for(let i=0;i<E.length;){let t=E[i][0];if(cmp(prev,t)<0){if(!active&&start===null)start=prev;if(active&&start!==null){out.push(minus(toB(prev),toB(start)));start=null}}while(i<E.length&&cmp(t,E[i][0])===0)active+=E[i++][1];prev=t}if(start!==null){if(!active)throw Error("origin should stay");out.push(minus(toB(prev),toB(start)))}let radii=C.map(([a,b],i)=>D[i]?(2*b<N?B(1n,BigInt(2*N*b)):B(0n)):B(1n,BigInt(N*b)));let lengths=C.map(([a,b],i)=>{let j=(i+1)%C.length,d=C[j][1],x=minus(minus(B(1n,BigInt(b*d)),radii[i]),radii[j]);return x[0]>0n?x:B(0n)});let predicted=[],cur=B(0n);for(let i=0;i<C.length;i++){cur=plus(cur,lengths[i]);let j=(i+1)%C.length;if(radii[j][0]>0n){if(cur[0]>0n)predicted.push(cur);cur=B(0n)}}let obs=out.map(x=>x.join('/')).sort(),pred=predicted.map(x=>x.join('/')).sort();if(obs.join(';')!==pred.join(';'))throw Error('barcode mismatch '+N+' '+obs+' '+pred);let k=D.reduce((a,b,i)=>a+b*(1+(2*C[i][1]<N?1:0))-b*D[(i+1)%C.length],0);if(out.length!==k)throw Error('count mismatch');return {count:k,barcode:obs}}
let seed=729,tests=0,example=null;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed}for(let N=4;N<=25;N++){let s=0;for(let b=1;b<N;b++)for(let a=0;a<b;a++)if(gcd(a,b)===1)s++;for(let j=0;j<100;j++){let D=Array.from({length:s},()=>((rand()>>>24)%3===0?1:0));let x=controls(N,D);tests++;if(N===14&&j===0)example={N,D,count:x.count,barcode:x.barcode}}}
({tests,example})

```

## Historical and peer bridges

* [S175 exact mandatory Farey center cover](https://github.com/eliottcassidy2000/each-problem/commit/14b839bbefdacdd6347b44597cb06d9f28a73323) gives the geometry; here private ownership makes the entire subcover family a Boolean filter, not just a minimal size.
* [S44 shifted totient law](https://github.com/eliottcassidy2000/math/commit/f5d90f542ff92d78219f5fd23d8503fa7fb64d37) and [S194 signed pinch topology](https://github.com/eliottcassidy2000/each-problem/commit/33c463b8fdda99ba3e8cb1b3c2dd934bbaf3cea0) separate density and topology. The new private mass identifies the exact harmonic-totient budget.
* [S189 two-scale barcodes](https://github.com/eliottcassidy2000/each-problem/commit/b37dc9e6a12de1a8e37a29f9e8172c3636655891): actual lengths are recovered by named seam gluing, not count-only topology.
* Peer [Shannon twin-port merge](https://github.com/eliottcassidy2000/each-problem/commit/2745677977487bfd39ef8333688e1804f2987606) keeps circuit counts but loses lengths; here each deleted large center is a merge and the supplied two named remaining radii determine lengths. [Lagrange's marked path-length receiver](https://github.com/eliottcassidy2000/math/commit/12568bb7c713bfa06d8aafc83d7a4c8490e9c8d9) is the complementary directed-cut version. [Gauss all-scale three-hole classification](https://github.com/eliottcassidy2000/each-problem/commit/7b87b8cf48c526373efc87d7cbed6b19b8a00ee9) independently addresses actual speed substitutions rather than individual arc deletion.

No global LRC solution. Next S199.
