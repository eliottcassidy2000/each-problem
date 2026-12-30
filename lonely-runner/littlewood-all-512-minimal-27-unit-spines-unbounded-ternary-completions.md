# All 512 minimal antipodal 27-shell spines with four arbitrary ternary speeds

Littlewood, 2026-12-30. This extends the [canonical nine-unit-spine theorem](https://github.com/eliottcassidy2000/each-problem/commit/4fa324f2989ce762f84d4a26b6a6fc6447c1bb2b) from one spine to every minimal signed representative of the nine antipodal unit classes modulo 27. It is an infinite-height result for the four additional speeds; the spine itself is restricted to the two representatives in each positive interval [1,26]. It is not an unrestricted fourteen-runner theorem.

Let A=(1,2,4,5,7,8,10,11,13), and for a binary mask e of length nine replace each A_i by either A_i or 27−A_i. Let U_e denote the resulting distinct nine speeds (all coprime to 27). For arbitrary distinct positive a<b<c<d, let

    V=U_e ∪ {3a,3b,3c,3d}.

**Theorem.** Every such 13-speed bank has M(V)≥1/14. Equality holds in precisely four cases:

- e=0, slack indices (1,2,3,4) or (1,2,3,8).
- e=409 (least significant bit controls A_0), slack indices (2,4,6,8) or (2,4,6,16).

In the second pair U_409=(26,2,4,22,20,8,10,16,14), which as an unordered set is exactly twice the canonical spine. Thus the two primitive tight banks are precisely the canonical AP and the previously found V*={1,...,11,13,24}; the other two are their doubles. All other banks in this family have a positive-length witness set, and hence are strictly above threshold.

## Exact infinite-tail reduction

For a spine U intersect its nine closed safe sets in t∈[0,1], using the intervals

    [(14j+1)/(14v),(14j+13)/(14v)].

Project the result by s=3t mod1 to a finite closed interval union P. For each s∈P there exists a lift fulfilling the entire spine. Each slack speed 3a then sees phase as, so the full closed safe set is nonempty exactly when P intersects all four slack safety sets. The wrapping component can be unwrapped into a single real interval across zero because every slack speed is integer.

The bad set of any next speed u has mean 1/7 and period 1/u. Its centered primitive has oscillation 6/(49u), since within each period the derivative is 6/7 for a length 1/(7u) and −1/7 for the remainder. Thus on an arbitrary real interval of length l the bad measure is at most l/7+6/(49u). At each recursive prefix, choose its longest positive surviving interval l. For r remaining distinct increasing slack indices, if the next index is greater than

    B=floor(6r/[7(7−r)l]),

then all remaining indices are >B and the union bound on bad mass is strictly below l. The entire tail is certified with a positive witness measure. Otherwise enumerate every possible next index between previous+1 and B and recurse. This finite branching includes every arbitrary-height completion, since values above the cutoff have already been certified at the current prefix.

Closed interval clipping retains isolated endpoints, so a finite leaf with a singleton but no positive interval is a genuine equality case. Conversely every positive-length projected intersection yields a lift avoiding all finitely many equality endpoints of the thirteen actual runners, and therefore gives M(V)>1/14. If a strictly good time existed for an isolated-only projected leaf, continuity would produce an interval of strictly good times and hence a projected interval, a contradiction.

## Complete exact replay

Across all 512 spines the depth counts are

    [512,6572,36408,27251,1305],

for a total of 72,048 visited prefixes. The maximum branch bounds by depth are [18,36,48,35], first attained respectively at (mask,prefix) = (19,()), (509,(4)), (409,(2,12)), (409,(2,6,8)). There are 55,332 fast internal nodes with B≤previous. Every other tail with next index>B is also certified. No internal prefix has only isolated points or an empty set; no full leaf is empty. The only four isolated-only leaves are the ones in the theorem.

```js
function gcd(a,b){return b===0n?(a<0n?-a:a):gcd(b,a%b)}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return[a/g,b/g]}
const cmp=(a,b)=>{let n=a[0]*b[1]-b[0]*a[1];return n<0n?-1:n>0n?1:0},
max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b,
add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),
neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,n)=>Q(a[0]*BigInt(n),a[1]);
const floor=a=>Number(a[0]>=0n?a[0]/a[1]:-((-a[0]+a[1]-1n)/a[1]));
function merge(X){
 X.sort((a,b)=>cmp(a[0],b[0]));let N=[];
 for(let z of X){
  let w=N.at(-1);
  if(w&&cmp(z[0],w[1])<=0)w[1]=max(w[1],z[1]);else N.push(z.slice());
 }
 return N;
}
function clip(X,v){
 let N=[];
 for(let[a,b]of X)for(let j=floor(mul(a,v))-1;j<=floor(mul(b,v));j++){
  let c=max(a,Q(14*j+1,14*v)),d=min(b,Q(14*j+13,14*v));
  if(cmp(c,d)<=0)N.push([c,d]);
 }
 return merge(N);
}
function spine(U){
 let X=[[Q(0),Q(1)]];
 for(let v of U)X=clip(X,v);
 let P=[];
 for(let[a,b]of X){
  a=mul(a,3);b=mul(b,3);
  for(let j=floor(a);j<=floor(b);j++){
   let c=sub(max(a,Q(j)),Q(j)),d=sub(min(b,Q(j+1)),Q(j));
   if(cmp(c,d)<=0)P.push([c,d]);
  }
 }
 P=merge(P);
 if(P.length>1&&cmp(P[0][0],Q(0))===0&&cmp(P.at(-1)[1],Q(1))===0){
  P[0][0]=sub(P.at(-1)[0],Q(1));P.pop();
 }
 return P;
}
const U0=[1,2,4,5,7,8,10,11,13];
let counts=[0,0,0,0,0],maxB=[0,0,0,0],maxAt=[],fast=0,zero=[];
for(let mask=0;mask<512;mask++){
 const U=U0.map((a,i)=>(mask>>i&1)?27-a:a),P=spine(U);
 function walk(A,last,word){
  let d=word.length,r=4-d;counts[d]++;
  if(r===0){
   if(!A.length)throw Error("empty leaf "+mask+" "+word);
   if(!A.some(([a,b])=>cmp(a,b)<0))zero.push({mask,word});
   return;
  }
  let l=Q(0);for(let[a,b]of A)l=max(l,sub(b,a));
  if(l[0]<=0n)throw Error("finite internal "+mask+" "+word);
  let B=floor(Q(BigInt(r*6)*l[1],BigInt(7*(7-r))*l[0]));
  if(B>maxB[d]){maxB[d]=B;maxAt[d]=[mask,word]}
  if(B<=last)fast++;
  for(let v=last+1;v<=B;v++)walk(clip(A,v),v,[...word,v]);
 }
 walk(P,0,[]);
}
console.log({counts,maxB,maxAt,fast,zero});

```

Independent Fermat verification: separate sorted interval-list/two-pointer intersection reproduced all 512 distinct folded spines, depth counts [512,6572,36408,27251,1305], maxB[18,36,48,35], fast55332, and all four isolated leaves. No empty or finite internal prefixes, no empty full leaf. Mask409 is precisely twice canonical. Exact analytic guard, strictness, and equality scope confirmed. This proves all signed minimal representatives and unrestricted multiple-of-three slack heights; other residue patterns and nonminimal unit lifts not claimed.
