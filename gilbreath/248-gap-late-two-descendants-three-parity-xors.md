# Two locally separated descendants of the 248 gap need just three parity XORs

[15-million frontier](https://github.com/eliottcassidy2000/each-problem/commit/bef19b06b037dcb8557b59915c38b56eb475a64d) · [staggered guard](https://github.com/eliottcassidy2000/math/blob/da58da3083c887ec1db6e246787c15f4b3e8a617/research/gilbreath_two_sided_cap_guard_exact_plateau_budget_20261215.md) · [right-edge toll certificate](https://github.com/eliottcassidy2000/math/blob/8151e229e7d52193552ae16f4793c787d150ef9d/research/gilbreath-248-gap-boundary-toll.md). This is a later local certificate, not a verification of the input magnitude envelope.

Index by the end rank of the cone relative to prime 191,913,031. At depth 229 the descendants at +32 and +48 end at primes 191,913,563 and 191,913,871, with heights 6 and 8. Their forward cap-four cooling takes six and four more folds, respectively. Supply just caps 6/8 at each mark and cap four on their respective local collars; heights are nonnegative even and otherwise independent. Certify every descendant output at these local cooling depths with no globally supplied parity. A parity bit is the raw height divided by two modulo two.

| Mark | Required outputs by ending-rank offset | Minimum named parity coordinates | Minimum arbitrary parity XORs |
|---|---|---|---|
| +32 | +32 through +38 at depth 235 | 2, e.g. 26 and 34 | 1, XOR at 26 and 34 |
| +48 | +48 through +52 at depth 233 | 4, e.g. 45, 47, 49, 51 | 2, XORs at 47 and 51, and at 45 and 49 |

Numeric offsets in the table are seed offsets at depth 229. All six coordinate readings refer to individual parities, not integer heights. The three XORs are also optimal **jointly**, even on an adaptive accepting path.

## Exact transcript tests

For each target apex, enumerate the capped even heights in its seed window then keep, for every assignment that overheats that apex, the subset on which parity differs from the reference. The subset forgets actual magnitudes but not an unsafe parity witness, including when the other caps are arbitrary. To certify with a parity bank, every such subset must have odd intersection with at least one query. To certify by individual bits, hit every subset.

For the left mark the complete three bad subsets are {26,27}, {34}, {34,38}. One XOR tests all; for coordinates the first two subsets are disjoint and the two displayed reads suffice.

For the right mark there are twelve:
```
44 47 48      44 47      47      46 47     45 47      45 46
48 49 50      49 50      49 50 52      49 50 51 52      49 52      51 52
```
In particular {45,46}, {45,47}, and {46,47} sum to zero over F₂ and are all unsafe. A single linear query cannot be odd on all three. The displayed two XORs cover the complete list. For coordinates the four disjoint subsets {47}, {45,46}, {49,50}, {51,52} give the sharp lower bound.

The seed regions [26,38] and [44,52] are disjoint, and actual magnitudes compatible with any parity vector exist independently in both. Hence the projection of a joint accepting kernel into each region is an individually safe kernel: otherwise extend an overheating assignment in that region by any allowed assignment of the other projected parities. A joint kernel has dimension at most the sum of the projected dimensions. Thus mixing the two sets of reads costs at least the sum of their required ranks. This does not rely on the two hot positions having independent **prime** ancestry.

## Replay

```js
function region(){
 const A=191886000,B=191936000,K=191913031,c=new Uint8Array(B-A+1),s=new Uint8Array(Math.floor(Math.sqrt(B))+1);
 for(let p=2;p<s.length;p++)if(!s[p]){for(let j=p*p;j<s.length;j+=p)s[j]=1;for(let j=Math.ceil(A/p)*p;j<=B;j+=p)c[j-A]=1;}
 const P=[];for(let v=A;v<=B;v++)if(!c[v-A])P.push(v);
 const k=P.indexOf(K),R=[P,P.slice(1).map((v,i)=>v-P[i])];if(R[1][k-1]!==248)throw Error("gap");
 for(let d=2;d<=260;d++)R[d]=R[d-1].slice(1).map((v,i)=>Math.abs(v-R[d-1][i]));
 const val=(d,j)=> R[d][k+j-d];
 return {P,k,R,val};
}
function phaseCert(val,mid,T){
 const left=mid-T,n=2*T+1,A=Array.from({length:n},(_,i)=>val(229,left+i)),e=new Map;
 const pop=m=>{let n=0;for(;m;m&=m-1)n++;return n;};
 let edges=new Set,checks=0;
 function apex(a){a=a.slice();while(a.length>1)a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));return a[0];}
 for(let j=mid;j<=mid+T;j++){
   let S=A.slice(j-T-left,j-left+1),O=[];
   function rec(i,b){if(i===S.length){checks++;const H=apex(O);if(H>4){edges.add(b);if(!e.has(b))e.set(b,[j,O.slice(),H]);}return;}for(let z=0;z<=Math.max(S[i],4);z+=2){O[i]=z;rec(i+1,b|((z%4!==S[i]%4)?1<<(i+j-T-left):0));}}
   rec(0,0);
 }
 const M=[];for(const u of [...edges].sort((a,b)=>pop(a)-pop(b)))if(!M.some(v=>(u&v)===v))M.push(u);
 const to=m=>A.flatMap((v,i)=>m&(1<<i)?[[i+left,v%4]]:[]);
 const opt=[];let best=Infinity;for(let i=0;i<1<<n;i++){const p=pop(i);if(p>best||M.some(x=>!(x&i)))continue;if(p<best){best=p;opt.length=0;}opt.push(to(i));}
 return {edges:[...edges],mid,T,A,checks,clauses:M.map(to),proof:M.map(x=>e.get(x)),best,opt};
}
const {val}=region();
console.log(phaseCert(val,32,6),phaseCert(val,48,4));
```
