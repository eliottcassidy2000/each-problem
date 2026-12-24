# S195: exact two-switch Haar repair and a balanced nonzero interaction counterexample

Source [S195 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70544), [HYP-3031](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-3031-lrc14-haar-tile-repair-ladder-synthesis.md). The source asks for two-coordinate actual packet grids on the two S190 mixed pairs.

## Literal product rule (all orders)

Fix threshold h=1/N and common core C. Two independent switches choose groups X0/X1 and Y0/Y1, ensuring each row C∪Xi∪Yj retains actual distinct speeds. Let c,x_i,y_j be their strict-safe indicator functions on the circle. The four full row indicators g_ij=c*x_i*y_j satisfy
g00*g11=g01*g10 and
z(t)=g00−g01−g10+g11=c(x0−x1)(y0−y1).
Thus mixed Haar support lies exactly where both physical group switches change safety on a common core-safe phase. z takes values −1,0,+1. A nonzero mixed support is not the same as an integrated nonzero scalar: equal positive and negative signed support can cancel exactly. Both diagonals can be simultaneously safe only where all four corners are safe.

## Exact archived pair grids

1. Common C=(1..7,9,11), X0={10,13}, X1={20,26}, Y0={8,12}, Y1={16,24}. Corners 00=AP, 01=S190 B,10=A,11=both swaps. Safe component counts (0,6,6,16). Full-circle masses 0,263/25872,59/6370,21533/840840. Both single repairs are disjoint, both occur inside the fully repaired corner. The signed mixed difference is nonnegative everywhere (a.e.), supported on two half-circle intervals (29/364,9/112), (85/224,139/364) and reflections. Exact positive new area 9/1456, no negative area. There is no common four-corner strict phase by AP pigeonhole. This is positive cross repair, not a marginal overlap; the 11 corner gains precisely the additional mixed area beyond the union of the single repairs.

2. Common C=(1..11), X0={36},X1={72}, Y0={13},Y1={26}. Corners 01,10 are S190 C,D. Counts (2,6,6,10); masses 1/1260,79/8190,283/64680,9593/630630. Shared four-corner area 1/1260, with half interval (29/70,209/504) from S190. Explicit t=17/41 certifies all four at once by pointwise rank-one identity. The mixed term is positive only on (41/504,83/1008) and reflection, area 1/504, zero negative. Again the 11 corner contains the union of single repairs, with positive extra area.

These are two exact pointwise monotone repair squares, verified by all endpoint cells. Monotonicity is a property of these specific actual groups, not a general theorem about independent speed replacements.

## Exact scalar-zero but nonzero mixed support in a genuine 13-speed grid

Set N14, L=lcm(14*14,14*28,14*1,14*3)=1176, slow-bank C={L,2L,...,11L}. X0={14},X1={28},Y0={1},Y1={3}. Each of the four rows has thirteen distinct positive integer speeds and is primitive (at least one of 1 or 3, 14/28 coprime to3). Ordered actual speed labels are retained.

For two speeds u,v with u/gcd(u,v) divisible by N, their strict safe indicators are exactly uncorrelated: conditional on the phase ut=x, the v phases across u inverse branches form a uniform grid of length u/gcd(u,v), a multiple of N. Except at finitely many endpoint phases, exactly fraction 2/N is dangerous. Hence every switch-pair combination in this grid has mean (6/7)^2.

All four small-speed indicators are constant on every open cell (j/L,(j+1)/L) because each endpoint is an integer multiple of 1/L. The C-indicator is exactly periodic under shift 1/L; thus integration of *any* function of the four small indicators against C factors by mean of C, not just 2-point covariances. The core mean equals AP11 mean at h=1/14, 10931/194040 (computed exactly below). Consequently all four full speed rows have identical measure 10931/264110. Both row and column sums agree and integrated mixed zeta=0, yet the signed interaction is not identically zero.

Explicit literal witnesses at t=4537/14112 and 505/14112: all C speeds strict; first small-switch word (x0,x1,y0,y1)=(1,0,1,0), second (1,0,0,1). Both are open-cell interiors, so positive and negative support have positive measure. Exact small-switch positive and negative measures both 3/196; after core multiplication both become 10931/12677280. Absolute mixed mass is 10931/6338640. The zero scalar is *pure cancellation*, not the orthogonal zero repair exit. This is a concrete higher-order interaction carried by a physical 13-speed grid.

An exact L1 signed support register, or the ordered four-cell phase mask, is a valid diagnostic: z(t)=0 a.e. iff positive and negative support both have zero measure. One scalar zeta cannot decide this, even with all marginals. The source's fixed-margin tile exchange analogy becomes an actual algebraic product identity, while the false inference from scalar zero is ruled out.

## Archive and peer bridges

* [S31 exact off-resonance rational cell mask](https://github.com/eliottcassidy2000/each-problem/commit/f08453a47508d0f7729eacf06b76365833df78ee) inspires the common endpoint period factorization. Here factorization is literal equal-cell averaging, no asymptotic independence.
* [S190 common-clock repair](https://github.com/eliottcassidy2000/each-problem/commit/573305ec071485cea721f0ae05bd7a61c855f77a) supplies the two exact diagonals; under product rank-one either disjoint or common to all four. [S191 weighted actual interval demands](https://github.com/eliottcassidy2000/each-problem/commit/45da1dcd14d8528ffa920255d137b3bb25b5a41a) motivates keeping both sign measures; cancellation must not be a cover certificate.
* [Fermat S6078 second-scale sign-fold](https://github.com/eliottcassidy2000/each-problem/commit/322d0cc687ab70a15def820f501eb94868267888) sees two scales from the SAME Gaussian, not independent. [KPS physical cube Cantor law](https://github.com/eliottcassidy2000/each-problem/commit/db88c164b5a68b4443beab7adca7ce058b5e472c) distinguishes representation from occupancy; the phase masks here distinguish an actual inhabited repair from its zero integral.

## Exact replay

```json
[
  {
    "rows": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        9,
        10,
        11,
        13,
        16,
        24
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        11,
        12,
        20,
        26
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        9,
        11,
        16,
        20,
        24,
        26
      ]
    ],
    "counts": [
      0,
      6,
      6,
      16
    ],
    "masses": [
      "0/1",
      "263/25872",
      "59/6370",
      "21533/840840"
    ],
    "pos": "9/1456",
    "neg": "0/1",
    "zeta": "9/1456",
    "all": "0/1",
    "hist": [
      "819307/840840",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "9/1456",
      "0/1",
      "263/25872",
      "0/1",
      "59/6370",
      "0/1",
      "0/1",
      "0/1"
    ],
    "segments": [
      {
        "l": "29/364",
        "h": "9/112",
        "z": 1
      },
      {
        "l": "85/224",
        "h": "139/364",
        "z": 1
      }
    ]
  },
  {
    "rows": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        13,
        36
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        26,
        36
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        13,
        72
      ],
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        26,
        72
      ]
    ],
    "counts": [
      2,
      6,
      6,
      10
    ],
    "masses": [
      "1/1260",
      "79/8190",
      "283/64680",
      "9593/630630"
    ],
    "pos": "1/504",
    "neg": "0/1",
    "zeta": "1/504",
    "all": "1/1260",
    "hist": [
      "621037/630630",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "0/1",
      "1/504",
      "0/1",
      "29/3276",
      "0/1",
      "139/38808",
      "0/1",
      "0/1",
      "1/1260"
    ],
    "segments": [
      {
        "l": "41/504",
        "h": "83/1008",
        "z": 1
      }
    ]
  }
]
```
Rational endpoint grid and pattern integration (all safe bounds comfortably below exact JS integer limits; BigInt sums):
```js
// S191 dynamic normalized multi-gap replay. CLI first and exclusive last indices, default 6 27.
const ROOTMENUS=[];
// S189 partitioned search, exact finite gap menus.
// Base S186: https://github.com/eliottcassidy2000/each-problem/commit/2ee7d35b3d7f780e42fd8464af4fdcf49283e99e
// Completed checks: k10 all 2084 inventories / 41988 nodes; k12 r<=5 all 4283 inventories / 247536 nodes; zero hits/unresolved. r6 separate.
// Optional CLI args: k minR maxR.
// Independent optimized S186 replay (10 and 11 defects).
// Primary proof: https://github.com/eliottcassidy2000/each-problem/commit/54510d6ab98229d8f5462b12313ce3780f4f7244
// Counts: [{"k":10,"nodes":282229,"bound":260,"hits":0,"unresolved":0,"maxSpeed":173},{"k":11,"nodes":861092,"bound":292,"hits":0,"unresolved":0,"maxSpeed":195}]

const N=14,gcd=(a,b)=>b?gcd(b,a%b):a,E=[];for(let b=1;b<14;b++)for(let d=b+1;d<14;d++)if(b+d>=14&&gcd(b,d)==1)E.push([b,d]);
const inc=Array.from({length:14},()=>[]);for(let j=0;j<E.length;j++){let[b,d]=E[j];inc[b].push([d,j]);inc[d].push([b,j]);}
const bad=(m,b,d)=>d*m[d]+b*m[b]<14*m[b]*m[d];
const compare=(x,y)=>{let n=x[0]*y[1]-y[0]*x[1];if(!Number.isSafeInteger(n))throw Error("unsafe");return n};
function subtract(G,z){let out=[];for(let [l,h] of G){let lo=Math.ceil((14*z*l[0]-l[1])/(14*l[1])),hi=Math.floor((14*z*h[0]+h[1])/(14*h[1]));let a=l;for(let k=lo;k<=hi;k++){let b=[14*k-1,14*z],c=[14*k+1,14*z];if(compare(b,h)>=0)break;if(compare(b,a)>0)out.push([a,b]);if(compare(c,a)>0)a=c;if(compare(a,h)>=0)break;}if(compare(a,h)<0)out.push([a,h]);}return out;}
function gap(G){let L=[0,1],X=[[],[]];for(let [l,h]of G){let x=[h[0]*l[1]-l[0]*h[1],h[1]*l[1]],g=gcd(...x);x=x.map(t=>t/g);if(compare(x,L)>0){L=x;X=[l,h];}}return [L,X];}

const gB=(a,b)=>b?gB(b,a%b):a<0n?-a:a;
function add(a,b){let n=a[0]*b[1]+b[0]*a[1],d=a[1]*b[1],g=gB(n,d);return[n/g,d/g]}
function len(l,h){let a=2n*(BigInt(h[0])*BigInt(l[1])-BigInt(l[0])*BigInt(h[1])),b=BigInt(h[1])*BigInt(l[1]),g=gB(a,b);return[a/g,b/g]}
function rat(a,b){let g=gcd(Math.abs(a),b);return[a/g,b/g]}
function grid(C,X,Y){let rows=[];for(let x of X)for(let y of Y)rows.push(C.concat(x,y).sort((a,b)=>a-b));let G=rows.map(W=>{let G=[[[0,1],[1,2]]];for(let w of W)G=subtract(G,w);return G});let ep=new Map([['0/1',[0,1]],['1/2',[1,2]]]);for(let l of G.flat(2)){let r=rat(...l);ep.set(r.join('/'),r)}let E=[...ep.values()].sort(compare),hist=Array.from({length:16},()=>[0n,1n]),segments=[],ptr=[0,0,0,0];let rec=[];for(let i=1;i<E.length;i++){let l=E[i-1],h=E[i],m=rat(l[0]*h[1]+h[0]*l[1],2*l[1]*h[1]);let mask=0;for(let j=0;j<4;j++){while(ptr[j]<G[j].length&&compare(G[j][ptr[j]][1],m)<=0)ptr[j]++;if(ptr[j]<G[j].length&&compare(G[j][ptr[j]][0],m)<0&&compare(m,G[j][ptr[j]][1])<0)mask|=1<<j;}let z=(mask&1?1:0)-(mask&2?1:0)-(mask&4?1:0)+(mask&8?1:0);if((!!(mask&1)&&!!(mask&8))!==(!!(mask&2)&&!!(mask&4)))throw Error('rank');hist[mask]=add(hist[mask],len(l,h));if(z)segments.push({l:l.join('/'),h:h.join('/'),z});}
let pos=[0n,1n],neg=[0n,1n],ms=rows.map((_,j)=>hist.reduce((a,b,i)=>i&(1<<j)?add(a,b):a,[0n,1n]));for(let i=0;i<16;i++){let z=(i&1?1:0)-(i&2?1:0)-(i&4?1:0)+(i&8?1:0);if(z>0)pos=add(pos,hist[i]);if(z<0)neg=add(neg,hist[i]);}let zeta=add(pos,[-neg[0],neg[1]]);return{rows,counts:G.map(g=>2*g.length),masses:ms.map(x=>x.join('/')),pos:pos.join('/'),neg:neg.join('/'),zeta:zeta.join('/'),all:hist[15].join('/'),hist:hist.map(x=>x.join('/')),segments};}
let c1=[1,2,3,4,5,6,7,9,11],r1=grid(c1,[[10,13],[20,26]],[[8,12],[16,24]]);
let c2=Array.from({length:11},(_,i)=>i+1),r2=grid(c2,[[36],[72]],[[13],[26]]);
[r1,r2]

```
Running the identical grid routine on empty C with small alternatives 14/28 and1/3 gives positive and negative measure 3/196 each, corner means 36/49, intersection 88/147. Running on C=AP11 and empty choices gives 10931/194040. Multiplication by L changes neither mean; the exact periodic grid argument transfers sign masses.

Next: S196. Neither unrestricted LRC14 nor absolute shtuka is proved.
