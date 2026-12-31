# S106e — 360 Baer subplanes and the three-mark Golay completion

[Actual archive S106e](https://github.com/eliottcassidy2000/math/commit/2f00a40de4ca00cd5fd56fa906716ceb722fb497) connects 360, 21 points, 7-point Fano charts and 24. The literal finite geometry, not the claim of degree incommensurability, gives a strong bridge. Also 360/7 is rational; nondivisibility alone cannot characterize missing Hamilton counts. Here is a direct general intersection calculation and an exact finite construction of a binary [24,12,8] doubly-even self-dual code (the extended Golay parameters), with all octads identified by the three extra marked sites. This is an independent construction/replay, not a claim of priority over the classical Golay/PG(2,4) geometry.

## General quadratic subfield chart overlap

Let q≥2 be a prime power; let V=q^4+q²+1 and v=q²+q+1 be the point counts of the ambient and subfield planes. Consider the PGL(3,q²)-orbit of the standard PG(2,q). Its stabilizer is PGL(3,q): a projectivity stabilizing the subplane can be matched on an ordered frame by its unique projectivity over F_q, and a projectivity fixing a frame is identity. Thus N=q³(q³+1)(q²+1) charts. Likewise a chart is uniquely determined by an included projective frame. Two distinct charts have no common quadrangle. If there are three common collinear points, the entire subline of q+1 points agrees (the PGL(2,q) orbit of an ordered triple determines its subline uniquely). No two further common off-line points are possible: choose two of the three collinear points avoiding the intersection with the line between the two off-line points. They would make a quadrangle. Without three collinear points there are at most three common points. Hence intersection types are empty, singleton, pair, noncollinear triangle, full subline, full subline plus one point.

Point, pair, collinear triple, noncollinear triangle and collinear triple plus external point occur in respectively
P=q³(q+1)(q²+1), D=q²(q+1)², L=q²(q+1), U=(q+1)², E=q+1 charts.
For P,D double count using V,v,N. For L,U,E, take the ratio of pointwise stabilizer orders over Q=q² and q, since the ambient group and subfield group act transitively on the respective ordered configurations. Their orders over a field of size Q are Q²(Q−1), (Q−1)², Q−1: fixing three collinear points fixes their whole ambient line pointwise, leaving an affine homothety fixing that line; fixing a noncollinear triple leaves the projective diagonal group; fixing also an off-line point removes translation.

Fix a chart. Write c=v(v−1)q²/6 for its number of noncollinear triples. The counts of distinct charts meeting it in full subline+point, subline alone, and noncollinear triangle are
- B=v q²(E−1)=v q³;
- A=v(L−1)−B=v(q²−1);
- T=c(U−1)−binom(q+1,2)B = v q⁴(q²−1)/6.
The pair-only count D2=binom(v,2)(D−1)−3T−binom(q+1,2)A−binom(q+2,2)B.
The point-only count D1=v(P−1)−2D2−3T−(q+1)A−(q+2)B.
The empty count is N−1−B−A−T−D2−D1. This is an all-order counting law for the actual subfield orbit.

At q=2 this gives intersection sizes 0,1,2,3line,3triangle,4,7 with counts 16,42,168,21,56,56,1. In particular the two different size-3 incidence types cannot be collapsed if one wants the full orbit chart.

## The exact determinant and binary code seam at q=2

Use F4={0,1,w,w+1}, w²=w+1. A chart has a well-defined determinant c∈F4* relative to the standard Fano chart: scaling a 3×3 lift multiplies determinant by a cube (=1), and changing the source Fano frame has determinant 1. There are three classes of 120, the PSL(3,4) orbits. The exact finite replay below enumerates all 60,480 projectivities by normalized column directions plus the two nonzero column scales, deduplicates all 360 charts, and computes the stabilizer (168 matrices over F2). For the standard Fano chart of color 1, odd intersections occur ONLY with color 1, even ONLY with colors w,w+1. Over each row the nontrivial colors have equal counts. By applying the inverse of a projectivity carrying the first chart to the standard, the same rule holds for every pair: parity of intersection is precisely equality of determinant marks. The PGL stabilizer orbits split as 8+8,42,84+84,21,56,28+28,1 respectively. Frobenius w↔w+1 merges each doubled orbit but does not merge the collinear/noncollinear size-3 strata.

Encode a chart by its incidence vector in F2^21. Let C be their span. The replay yields dim C=12. Its binary Gram quotient has three independent unit lines, since the Gram matrix is three constant all-one blocks. Let R be span of all XORs of two ambient line vectors. Every Fano meets every ambient line in 1 or 3 points, so R⊆C^⊥. The 21 ambient lines' odd pair intersections give R self-orthogonal. Direct row elimination gives dim R=9, hence C=R^⊥ and C∩C^⊥=R. Each determinant class spans a dimension-ten space and has difference span exactly R. Therefore the three marked colors define a linear quotient φ:C→F2³ with kernel R and dot-product identity x·y=φ(x)·φ(y), the mark of each Fano chart being the corresponding unit vector.

Append the three coordinates φ(x). G={(x,φ(x)): x∈C} is self-orthogonal of length24 and dimension12, hence self-dual. The following four coset weight enumerators (512 vectors per coset; all exact by direct binary expansion of R) depend only on the mark Hamming weight:
- 0: 1+210z^8+280z^12+21z^16;
- 1: 120z^7+336z^11+56z^15;
- 2: 56z^6+336z^10+120z^14;
- 3: 21z^5+280z^9+210z^13+z^21.
Appending the marks proves doubly-even, minimum distance8, with enumerator 1+759z^8+2576z^12+759z^16+z^24. Thus this realizes the extended binary Golay parameters with the three marks specifically tied to determinant classes, rather than just adding three unlabelled sites.

## All octads recovered by the physical mark

Weight-7 vectors of C meet every line oddly: membership in R^⊥ says all such intersection parities agree, and summing over the 21 lines forces parity 1. Counting line-point incidences and pairs of points then forces seven lines with intersection3 and fourteen with intersection1, none with intersection5. Each pair belongs to a line with exactly three of the seven points, giving a Fano subplane (also all 360 vectors already occur in the replay). Weight-6 vectors of C have each line intersection even; the same pair count forces 15 secants of size2 and no bigger intersection, so they are hyperovals. There are 168, in three classes of 56 according to the missing mark. Weight-8 vectors in R are exactly the 210 XORs of two distinct lines: the two lines meet at one point, and their remaining points comprise two disjoint four-point sets. Those lines are precisely the two lines meeting the result in four points, so the 210 are all distinct. Every line vector has quotient mark 111, because its dot product with every chosen Fano representative is 1. Thus the 21 words of mark111 with physical weight5 are exactly the 21 ambient lines.

The entire 759-octad population splits by marked overlap:
0 marks: 210 pairs of lines (symmetric difference);
1 mark: 360 Fano charts (120 each);
2 marks: 168 hyperovals (56 each);
3 marks: 21 lines.
Any two octads intersect in at most4 (their nonzero difference has weight at least8); 759 binom(8,5)=binom(24,5), so every 5-subset belongs to exactly one octad: the Steiner system S(5,8,24).

This clarifies how the user's 3→5, 7→21→24, and marked Frobenius themes can produce an actual finite gluing code; no implication of generalized Collatz or Chan–Pak is claimed. Compare [Moore57 seven-slot packet](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/moore57_primitive_holonomy_20261207/README.md), [quadratic Fourier coset alignment](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-crypto148-quadratic-fourier-coset-alignment.md), and [six-bit cubic Plücker separator](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euclid-crypto-204-six-bit-cubic-plucker-separator.md). In the present case actual parity and determinant agree only after collecting the three literal chart classes, while Frobenius swaps the two nontrivial colors.

## Standalone exact replay (JS)
```javascript

const mul=(a,b)=>{let t=0;if(b&1)t^=a;if(b&2)t^=(a<<1);if(t&4)t^=7;return t};
const inv=a=>mul(a,a), vs=[];for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++){let v=[x,y,z];if(v.find(a=>a)!==1)continue;vs.push(v)}
const norm=v=>{let a=v.find(x=>x);if(a===undefined)throw Error("zero");return v.map(x=>mul(x,inv(a)))};
const ix=new Map(vs.map((v,i)=>[v.join(""),i])), idx=v=>ix.get(norm(v).join(""));
const add=(a,b)=>a.map((x,i)=>x^b[i]), sc=(a,c)=>a.map(x=>mul(x,c));
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const det=(a,b,c)=>mul(a[0],mul(b[1],c[2])^mul(b[2],c[1]))^mul(a[1],mul(b[0],c[2])^mul(b[2],c[0]))^mul(a[2],mul(b[0],c[1])^mul(b[1],c[0]));
let F=0;for(let i=0;i<21;i++)if(vs[i].every(x=>x<2))F|=1<<i;
let masks=new Set,frames=0, orient=new Map;
for(let a of vs)for(let b of vs)for(let c of vs){if(!det(a,b,c))continue;for(let u=1;u<4;u++)for(let v=1;v<4;v++){let B=sc(b,u),C=sc(c,v),m=0;for(let w=1;w<8;w++){let x=[0,0,0];if(w&1)x=add(x,a);if(w&2)x=add(x,B);if(w&4)x=add(x,C);m|=1<<idx(x)}masks.add(m); const d=det(a,B,C); if(orient.has(m)&&orient.get(m)!==d)throw Error('orientation'); orient.set(m,d); frames++}}
const fano=vs.filter(v=>v.every(x=>x<2)), perms=[];
for(let a of fano)for(let b of fano)for(let c of fano){if(!det(a,b,c))continue;perms.push(vs.map(v=>idx(add(add(sc(a,v[0]),sc(b,v[1])),sc(c,v[2])))))}
const conj=vs.map(v=>idx(v.map(a=>mul(a,a))));
function act(m,p){let r=0;for(let i=0;i<21;i++)if(m>>i&1)r|=1<<p[i];return r}
function kind(m){let s=m&F,k=pc(s);if(k!==3)return String(k);let ps=vs.filter((_,i)=>s>>i&1);return det(...ps)?'3triangle':'3line'}
const hist={};for(let m of masks){let k=kind(m);hist[k]=(hist[k]||0)+1}
function orbits(semilinear){let seen=new Set, out=[];for(let m of masks){if(seen.has(m))continue;let o=new Set(perms.map(p=>act(m,p)));if(semilinear)for(let x of [...o])o.add(act(x,conj));for(let x of o)seen.add(x);out.push({kind:kind(m),size:o.size,rep:m})}return out.sort((a,b)=>a.kind.localeCompare(b.kind)||a.size-b.size)}
let tab={};for(let m of masks){let k=kind(m);tab[k]??=[0,0,0,0];tab[k][orient.get(m)]++} function rank(ms){let basis=new Array(21).fill(0);for(let m of ms){while(m){let i=31-Math.clz32(m);if(!basis[i]){basis[i]=m;break}m^=basis[i]}}return basis.filter(Boolean).length} let classes=[1,2,3].map(d=>[...masks].filter(m=>orient.get(m)===d));let ranks={all:rank(masks),individual:classes.map(a=>rank(a)),difference:classes.map(a=>rank(a.map(m=>m^a[0]))),combinedDifference:rank(classes.flatMap(a=>a.map(m=>m^a[0])))};let lines=vs.map(v=>{let m=0;for(let i=0;i<21;i++){let w=vs[i];if(!(mul(v[0],w[0])^mul(v[1],w[1])^mul(v[2],w[2])))m|=1<<i}return m});let R=[0];for(let l of lines){let z=l^lines[0];if(!R.includes(z))R.push(...R.map(x=>x^z))}let rep=classes.map(c=>c[0]),weights=[];for(let j=0;j<8;j++){let v=0;for(let i=0;i<3;i++)if(j>>i&1)v^=rep[i];let w={};for(let t of R){let k=pc(t^v);w[k]=(w[k]||0)+1}weights.push(w)}const result={lineRank:rank(lines),radical:rank(R),weights,ranks,tab,points:vs.length,frames,subplanes:masks.size,stabilizer:perms.length,hist,linear:orbits(false),semilinear:orbits(true)};

console.log(JSON.stringify(result,null,2))
```
Actual output:
```json
{
  "lineRank": 10,
  "radical": 9,
  "weights": [
    {
      "0": 1,
      "8": 210,
      "12": 280,
      "16": 21
    },
    {
      "7": 120,
      "11": 336,
      "15": 56
    },
    {
      "7": 120,
      "11": 336,
      "15": 56
    },
    {
      "6": 56,
      "10": 336,
      "14": 120
    },
    {
      "7": 120,
      "11": 336,
      "15": 56
    },
    {
      "6": 56,
      "10": 336,
      "14": 120
    },
    {
      "6": 56,
      "10": 336,
      "14": 120
    },
    {
      "5": 21,
      "9": 280,
      "13": 210,
      "21": 1
    }
  ],
  "ranks": {
    "all": 12,
    "individual": [
      10,
      10,
      10
    ],
    "difference": [
      9,
      9,
      9
    ],
    "combinedDifference": 9
  },
  "tab": {
    "0": [
      0,
      0,
      8,
      8
    ],
    "1": [
      0,
      42,
      0,
      0
    ],
    "2": [
      0,
      0,
      84,
      84
    ],
    "4": [
      0,
      0,
      28,
      28
    ],
    "7": [
      0,
      1,
      0,
      0
    ],
    "3triangle": [
      0,
      56,
      0,
      0
    ],
    "3line": [
      0,
      21,
      0,
      0
    ]
  },
  "points": 21,
  "frames": 60480,
  "subplanes": 360,
  "stabilizer": 168,
  "hist": {
    "0": 16,
    "1": 42,
    "2": 168,
    "4": 56,
    "7": 1,
    "3triangle": 56,
    "3line": 21
  },
  "linear": [
    {
      "kind": "0",
      "size": 8,
      "rep": 1845384
    },
    {
      "kind": "0",
      "size": 8,
      "rep": 1511560
    },
    {
      "kind": "1",
      "size": 42,
      "rep": 1597465
    },
    {
      "kind": "2",
      "size": 84,
      "rep": 98707
    },
    {
      "kind": "2",
      "size": 84,
      "rep": 1573259
    },
    {
      "kind": "3line",
      "size": 21,
      "rep": 6535
    },
    {
      "kind": "3triangle",
      "size": 56,
      "rep": 655539
    },
    {
      "kind": "4",
      "size": 28,
      "rep": 1179943
    },
    {
      "kind": "4",
      "size": 28,
      "rep": 41127
    },
    {
      "kind": "7",
      "size": 1,
      "rep": 1639
    }
  ],
  "semilinear": [
    {
      "kind": "0",
      "size": 16,
      "rep": 1845384
    },
    {
      "kind": "1",
      "size": 42,
      "rep": 1597465
    },
    {
      "kind": "2",
      "size": 168,
      "rep": 98707
    },
    {
      "kind": "3line",
      "size": 21,
      "rep": 6535
    },
    {
      "kind": "3triangle",
      "size": 56,
      "rep": 655539
    },
    {
      "kind": "4",
      "size": 56,
      "rep": 1179943
    },
    {
      "kind": "7",
      "size": 1,
      "rep": 1639
    }
  ]
}
```
