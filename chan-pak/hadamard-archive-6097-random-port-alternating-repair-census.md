# Exact random-port alternating repair census

2026-12-24, transfer 6097. [Source alternating contact seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hamilton_contact_exact_alternating_repair_budget_20261210/README.md). The source fixes independent port columns U and counts symmetric K. Here the port space itself varies over all t-planes. This is the algebraic contact model, not a guarantee of physical Hamilton repairs.

Let M be symmetric on F₂^n, R its radical of dimension r, q=n-r, and W=ker U^T of dimension w=n-t. Let s=dim(W cap R), k=dim rad(M|W), h=w-s and b=k-s. An alternating output requires W contained in the diagonal-character hyperplane. Write S(q,h,b) for the number of h-planes in a nonsingular alternating q-space with radical dimension b (zero for invalid arguments, including odd q or odd h-b).
 
For valid dimensions,
[
S(q,h,b)=\left(\prod_{i=0}^{b-1}\frac{2^{q-i}-2^i}{2^b-2^i}\right)
\frac{|Sp_{q-2b}(2)|}{|Sp_{h-b}(2)|\,|Sp_{q-h-b}(2)|}.
]
 
Define F(q,h,b) as follows:
* M alternating: F=S(q,h,b).
* M nonalternating, q odd: F=S(q-1,h,b).
* M nonalternating, q even: F=2^h S(q-2,h,b)+S(q-2,h-1,b-1).

Then the number of t-dimensional port spaces with visible diagonal and the indicated (s,k) is exactly
[
{r\brack s}_2\,2^{(r-s)h}F(q,h,k-s).
]
For each such space apply the source's K census with m=t-k+s. Multiplication gives a complete joint count of port spaces and alternating contact outputs by output nullity. Invalid dimensions (including negative b, h or s) contribute zero. If ordered U matrices are desired multiply by |GL_t(2)|.

## Proof

Choose W cap R, an s-plane in R. Its image H in V/R is an h-plane. For each fixed image, lifts with the prescribed intersection are graphs of arbitrary maps H→R/(W cap R), hence 2^((r-s)h) choices. The radical dimension on W is s plus the radical dimension on H. Alternating visibility is equivalent to H lying in the kernel of the diagonal character of the nonsingular quotient.

In an alternating nonsingular q-space, first choose the b-dimensional isotropic radical B. Sequential independent pairwise orthogonal vectors give the product in S. In B^perp/B choose a nonsingular (h-b)-plane; symplectic transitivity and the orthogonal complement identify its stabilizer as Sp_(h-b)×Sp_(q-h-b). This proves S.

For the nonalternating quotient let a be the unique vector representing the nonzero diagonal character B(x,x)=B(a,x). Its self-pairing equals q mod 2: split off norm-one lines until the remaining summand is alternating; the representing vector is the sum of the orthogonal norm-one basis vectors. Thus if q is odd, a^perp is nonsingular alternating of dimension q-1. If q is even it is alternating with radical <a>, and its symplectic quotient has dimension q-2. An h-plane not containing a is a graph of a map to <a>, giving factor 2^h and unchanged radical b; a plane containing a is the full inverse image of an (h-1)-plane of radical b-1. This gives the two terms.

### Simplified success probability, even n
For nonsingular alternating repair the source requires precisely s=0 and diagonal visibility. Equivalently the port space P=im U restricts surjectively onto R* and contains diag(M). Thus for a uniform t-plane P its success probability is
* alternating M: 2^{r(n-t)} [n-r choose t-r]_2 / [n choose t]_2;
* nonalternating M: 2^{r(n-t)} [n-r-1 choose t-r-1]_2 / [n choose t]_2.

Indeed P cap R^ann is a (t-r)-plane, forced to contain the nonzero diagonal only in the second case. Each such plane has 2^{r(n-t)} graph lifts. This exposes the diagonal's exact price, rather than a rank-only estimate.

## Exact replay
The following checks the joint count by enumeration for every alternating or diagonal nonalternating quotient through n=7, all radical dimensions, all w,s,k. There are 1151 comparisons, in integer arithmetic. Every symmetric form has the relevant quotient type: orthogonal decomposition into norm-one lines and alternating summands gives the same alternating hyperplane argument even without a chosen canonical diagonal form.

```js
function gb(n,k){if(k<0||k>n)return 0n;let a=1n,b=1n;for(let j=0;j<k;j++){a*=2n**BigInt(n-j)-1n;b*=2n**BigInt(k-j)-1n}return a/b}
function sp(n){if(n<0||n%2)return 0n;let r=n/2,a=2n**BigInt(r*r);for(let j=1;j<=r;j++)a*=2n**BigInt(2*j)-1n;return a}
function sym(q,w,k){if(k<0||k>w||2*k>q||w+k>q||(w-k)%2)return 0n;let a=1n,b=1n;for(let j=0;j<k;j++){a*=2n**BigInt(q-j)-2n**BigInt(j);b*=2n**BigInt(k)-2n**BigInt(j)}let v=q-2*k,u=w-k;return a/b*(sp(v)/(sp(u)*sp(v-u)))}
function altH(q,w,k,non){if(!non)return sym(q,w,k);if(q%2)return sym(q-1,w,k);return sym(q-2,w,k)*2n**BigInt(w)+sym(q-2,w-1,k-1)}
function parity(x){x^=x>>4;x^=x>>2;x^=x>>1;return x&1}
let count=0;
for(let n=1;n<=7;n++){
 let levels=[[[0]]];for(let w=1;w<=n;w++){let next=new Map;for(let a of levels[w-1]){let s=new Set(a);for(let u=1;u<1<<n;u++)if(!s.has(u)){let b=a.concat(a.map(x=>x^u)).sort((a,b)=>a-b);next.set(b.join(","),b)}}levels.push([...next.values()])}
 for(let q=0;q<=n;q++)for(let non of [false,true]){
 if(non?q===0:q%2)continue;let r=n-q,mask=(1<<q)-1;
 let pairing=(x,y)=>{if(non)return parity(x&y&mask);let a=x&mask,z=((a&0x55)<<1)|((a&0xaa)>>1);return parity(z&y)};
 for(let w=0;w<=n;w++){
 let hist={};for(let W of levels[w]){if(non&&W.some(x=>parity(x&mask)))continue;let s=Math.log2(W.filter(x=>!(x&mask)).length);let k=Math.log2(W.filter(x=>W.every(y=>!pairing(x,y))).length)-s;let key=s+","+k;hist[key]=(hist[key]||0n)+1n}
 for(let s=0;s<=Math.min(w,r);s++)for(let k=0;k<=w-s;k++){let h=w-s;if(h>q)continue;let got=hist[s+","+k]||0n,exp=gb(r,s)*2n**BigInt((r-s)*h)*altH(q,h,k,non);if(got!==exp)throw Error([n,q,w,non,s,k,String(got),String(exp)]);count++}
 }
 }
}
if(count!==1151)throw Error(count)
```

Archive lenses: [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The [peer DRT Smith duality](https://github.com/eliottcassidy2000/each-problem/commit/bc3d7d2364b698b60a36c71c3a1978d06aaa32d8) likewise retains named radical correction directions instead of inferring the integral structure from the rank. Neither result identifies the number of Hamilton paths.
