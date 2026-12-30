# The 43-character on the septic line carrier, and a complete small native box exclusion

This improves [the norm and 129-power gate](cyclic-septic-trace-quintic-line-carrier-norm-129-gate.md) by separating its only nontrivial prime-power obstruction and checking a substantially larger actual parameter bank. Scope is the marked quintic line carrier, not rational solubility.

## 1. The only extra character has order 43

With the notation of that proof, let C=64−32σ+16σ²−8σ³+4σ⁴−2σ⁵+σ⁶, B=a^C (multiplicative group-algebra notation). All seven integer coefficients are 1 mod 3. Thus if N(a)=1 then B is automatically a cube, literally B=(a^((C−N)/3))³ with N=1+σ+...+σ⁶. It follows that B has a 129th root in E iff it has a 43rd root. Indeed if B=s³=t^43, use Bézout 3u+43v=1 to combine roots: (t^u s^v)^129=B^(3u+43v)=B. For example u=−14,v=1 gives 3u+43v=1. Thus the exact test after norm-one is a single 43-power character.

In the F43-vector space E*/E*^43 (multiplicative group written additively), σ^7=1 and X⁷−1 splits into seven distinct roots. The element −2 has order7 modulo43. The quotient therefore decomposes into eigenspaces, and (2+σ) kills only its −2 eigenspace. The class of C(a) is zero iff the projection of a to this eigenspace is zero: at σ=−2 the coefficient evaluation C(−2)=7·64=448≡18≠0, whereas at all six other roots C vanishes by (2+σ)C=129≡0. This directly explains why the norm condition, which deals with the trivial eigenspace, cannot itself settle the 43-character.

## 2. Explicit conductor-29 finite bank

Use E and η_i from the previous proof. For R=1,2,3, enumerate α=Σ c_i η_i with c_i∈{−R,...,R}, excluding constant coefficient vectors (which are rational). The periods are linearly independent over Q: any relation gives a degree≤28 polynomial in ζ with zero constant coefficient, a scalar multiple of Φ29 only if zero. Since Ση_i=−1, a coefficient vector is rational exactly if constant. These are 2184, 78120, 823536 nonconstant vectors; all are primitive. The two unoriented line families j=2,3 represent j=5,4 respectively (the conjugate line sets are identical). No primitive parameters in this bank pass the tangent line carrier. Exact counts:

| R | Norm equality j=2 | Norm equality j=3 | 43-character exclusion at single prime 22447 | Survivors |
|---:|---:|---:|---:|---:|
| 1 | 0 | 238 | 238 | 0 |
| 2 | 0 | 1120 | 1120 | 0 |
| 3 | 0 | 3010 | 3010 | 0 |

At each passing norm card all seven conjugates are distinct mod22447; hence all relevant divisions are legitimate at that place. No other prime or global root search is needed. Certifying nonpower by exponent (p−1)/129 as in the previous proof is equivalent to the 43-power test on norm-passing cards with automatic cube. This exact finite census does not imply a uniform exclusion for unbounded coefficients or produce a global rational-point obstruction.

## 3. Replay (JavaScript exact integer arithmetic)

The only large-number arithmetic in this program is the cyclotomic convolution. Its coefficient magnitudes after seven multiplications are at most (28·2R)^7 ≤168^7<2^53, and accumulated absolute values satisfy the same bound; the final difference can be bounded by 2·168^7<2^53. Thus Number operations are exact integers. The modular arithmetic below also stays below 2^53 (p²<2^30).

~~~js
let H=[1,12,17,28],S=[];
for(let i=0,g=1;i<7;i++,g=2*g%29)S.push(H.map(h=>g*h%29));
function conv(a,b){
 let c=Array(29).fill(0);
 for(let i=0;i<29;i++)if(a[i])for(let j=0;j<29;j++)c[(i+j)%29]+=a[i]*b[j];
 return c
}
function getP(v,h){
 let c=Array(29).fill(0);c[0]=1;
 for(let i=0;i<7;i++){
  let a=Array(29).fill(0);
  for(let j=0;j<7;j++){let d=v[j]-v[(j-h+7)%7];for(let x of S[(i+j)%7])a[x]=d}
  c=conv(c,a);
 }
 return c[0]-c[1]
}
const p=22447,z=2821,mod=a=>(a%p+p)%p;
function pow(a,e){
 if(e<0){a=pow(a,p-2);e=-e}
 let v=1;while(e){if(e&1)v=v*a%p;a=a*a%p;e=Math.floor(e/2)}return v
}
const eta=S.map(C=>C.reduce((s,h)=>(s+pow(z,h))%p,0));
const assert=x=>{if(!x)throw Error("failed")};
let results=[];
for(let R of [1,2,3]){
 let norms=[0,0],fail=0;
 for(let m=0;m<(2*R+1)**7;m++){
  let v=[],q=m;
  for(let i=0;i<7;i++){v.push(q%(2*R+1)-R);q=Math.floor(q/(2*R+1))}
  if(v.every(a=>a===v[0]))continue;
  let x=eta.map((_,i)=>mod(v.reduce((s,a,k)=>s+a*eta[(i+k)%7],0)));
  let Ps=[0,...[1,2,3].map(h=>x.reduce((s,a,i)=>mod(s*(a-x[(i+h)%7])),1))];
  for(let j of [2,3]){
   // First a necessary modular norm screen, then the exact integral norm.
   if(j===2?Ps[1]!==Ps[3]:mod(Ps[2]+Ps[3])!==0)continue;
   let P=[0,getP(v,1),getP(v,2),getP(v,3)];
   if(j===2?P[1]!==P[3]:P[2]!==-P[3])continue;
   norms[j-2]++;
   assert(new Set(x).size===7);
   let A=x.map((_,i)=>mod(mod((x[(i+1)%7]-x[(i+1+j)%7])*(x[i]-x[(i+1-j+7)%7]))*
    pow(mod((x[(i+1)%7]-x[(i+1-j+7)%7])*(x[i]-x[(i+1+j)%7])),p-2)));
   let B=[64,-32,16,-8,4,-2,1].reduce((v,e,i)=>v*pow(A[i],e)%p,1);
   assert(A.reduce((s,a)=>s*a%p,1)===1);
   assert(pow(B,(p-1)/43)!==1);fail++;
  }
 }
 results.push([R,...norms,fail]);
}
assert(JSON.stringify(results)==='[[1,0,238,238],[2,0,1120,1120],[3,0,3010,3010]]');
~~~

The finite absence of a carrier parameter for a smooth rationally soluble cubic is a warning about the strength of a chosen interpolation recipe. The ambient rational point remains the explicit period difference already exhibited.
