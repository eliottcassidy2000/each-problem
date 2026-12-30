# First good-prime obstructions for the nine-tick tangent clock on all four mass-six Hasse torsors

Hardy's [nine-tick rank-zero compiler](https://github.com/eliottcassidy2000/each-problem/commit/5f237824235130b76054f628ccb31ceb0caf282a) requires a rational point on a smooth rank-zero plane cubic to satisfy at least one of three equalizers: T³=T⁹, id=T⁹, or T=T⁵, where T(P) is the third tangent intersection, including flexes. This follows because for a geometric flex origin, T(P)=-2P, and the equalizers annihilate [3P-H] by 168,171,10 respectively; Mazur's torsion orders are covered by those three integers.

For the four genuinely everywhere-locally-soluble curves of the [mass-six no-infinity proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/dbe0e8abeab525018a3bcbd80d6b564657745807), the clock itself has a local obstruction, despite the underlying curve having none. The minimum good primes p≥5 at which each equalizer has no F_p points are:

| Jacobian label | T³=T⁹ | id=T⁹ | T=T⁵ | first common prime |
|---|---:|---:|---:|---:|
| 42067.c1 | 89 | 89 | 11 | 89 |
| 209024.h1 | 73 | 137 | 5 | 137 |
| 270512.w1 | 31 | 31 | 7 | 31 |
| 402294.e1 | 13 | 47 | 5 | 47 |

The common obstruction primes have respectively 108,135,27,54 rational reduction points, none a flex and none satisfying any of the three equalizers. Thus one can reject every one of the twelve affine charts with a single finite geometric-clock test at a prime, conditional only on the separately proved rank-zero statement, without any direct Sha or global Hasse reasoning. This does not make the original cubic locally insoluble: each displayed reduction has many points.

## Exact finite field proof

At a good reduction point P select a second projective vector Q on the tangent using Q=grad(F)(P)×e_i for a coordinate basis vector, choosing one not proportional to P. Then F(P+tQ)=c₂t²+c₃t³; c₃=F(Q), c₂=F(P+Q)-F(Q). The third point is c₃P−c₂Q. These coefficients cannot both vanish, since a smooth plane cubic contains no line. The rule is homogeneous and is defined at every good-reduction point. Enumerate the projective representatives [x:y:1],[x:1:0],[1:0:0] and compute nine iterates by literal reduction. At each prime with p∤Δ verify all three cardinalities. Every point over Q induces a primitive projective point over F_p, and this tangent rule commutes with reduction. The exact count therefore proves the assertion for the indicated rank-zero curves; no uniform prime cutoff for arbitrary curves is asserted.

## Replay

```js
const forms=[{"k":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,0,2,-1],[2,1,0,-1],[3,0,0,1]]","delta":-42067},{"k":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-1],[1,1,1,-1],[3,0,0,-2]]","delta":-402294},{"k":"[[0,0,3,1],[0,1,2,-1],[0,3,0,1],[2,0,1,-1],[3,0,0,-2]]","delta":-209024},{"k":"[[0,0,3,1],[0,1,2,-1],[0,3,0,-2],[2,0,1,-1],[3,0,0,-1]]","delta":-270512}];
const result=(function(forms){function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function test(M,p){const mod=x=>(x%p+p)%p;const F=(v)=>mod(M.reduce((s,[a,b,c,d])=>s+d*v[0]**a*v[1]**b*v[2]**c,0));const grad=P=>[0,1,2].map(i=>mod(M.reduce((s,[a,b,c,d])=>{let e=[a,b,c],n=e[i]--;return n?s+d*n*e.reduce((x,k,j)=>x*P[j]**k,1):s},0)));
function inv(a){let b=1,e=p-2;while(e){if(e&1)b=b*a%p;a=a*a%p;e>>=1}return b}
function norm(v){v=v.map(mod);let a=v.find(x=>x);if(!a)throw Error("zero");return v.map(x=>mod(x*inv(a)))}
function cross(a,b){return [mod(a[1]*b[2]-a[2]*b[1]),mod(a[2]*b[0]-a[0]*b[2]),mod(a[0]*b[1]-a[1]*b[0])]}
let pts=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if(!F([x,y,1]))pts.push(norm([x,y,1]));for(let x=0;x<p;x++)if(!F([x,1,0]))pts.push(norm([x,1,0]));if(!F([1,0,0]))pts.push([1,0,0]);
const key=v=>v.join(",");let ids=new Map(pts.map((x,i)=>[key(x),i]));let T=pts.map(P=>{let A=grad(P);let Q=[[1,0,0],[0,1,0],[0,0,1]].map(e=>cross(A,e)).find(v=>cross(P,v).some(x=>x));if(!Q)throw Error("singular");let f=F(Q),c=mod(F(P.map((x,i)=>mod(x+Q[i])))-f);let R=norm(P.map((x,i)=>f*x-c*Q[i]));let j=ids.get(key(R));if(j===undefined)throw Error("tangent");return j});let count=[0,0,0],flex=0;for(let i=0;i<T.length;i++){let a=[i];for(let j=1;j<=9;j++)a.push(T[a[j-1]]);if(a[0]===a[1])flex++;if(a[3]===a[9])count[0]++;if(a[0]===a[9])count[1]++;if(a[1]===a[5])count[2]++}return {p,n:pts.length,count,flex}}
let output=[];for(let {k,delta}of forms){let M=JSON.parse(k),hits=[null,null,null],both=null;for(let p=5;p<=700&&!hits.every(Boolean);p++){if(!prime(p)||delta%p===0)continue;let r=test(M,p);for(let i=0;i<3;i++)if(!r.count[i]&&!hits[i])hits[i]=r;if(!r.count.some(x=>x)&&!both)both=r;}output.push({k,delta,hits,both})}return output;})(forms);
const expected=[[89,89,11,89],[13,47,5,47],[73,137,5,137],[31,31,7,31]];
for(let i=0;i<4;i++){let x=result[i],a=[...x.hits.map(r=>r.p),x.both.p];if(a.join(',')!==expected[i].join(','))throw Error("clock");}
console.log(result);
```
