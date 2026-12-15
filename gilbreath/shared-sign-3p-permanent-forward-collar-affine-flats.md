# The permanent shared-sign forward collar on the 3p wheel

The [three-step obstruction](https://github.com/eliottcassidy2000/each-problem/blob/746ebce92ab66321f0165c52c7968d53b80ee1d0/gilbreath/mod-three-prime-shared-sign-three-step-obstruction.md) has a finite affine closure. For every prime **p>13,999**, the normalized permanent forbidden set at the mod-3 core boundaries is a union of **three affine planes, nine lines, and 66 points** in F_p³. It contains exactly 3p²+6p+27 states. At the simultaneous phase zero the number of forbidden core starts on the actual 3p wheel is **2(3p+3)**. This first threshold comes from fraction-free arithmetic. Checking its finite exceptional list below sharpens it: the **count formula holds for every prime p>617**, the phase-zero count holds for every p>113, and **three macro-pruning rounds are exact for every p>61**. Some small primes genuinely differ.

## The affine recurrence, keeping the shared signs

At a phase c≡0 mod 3 start in one of the two mod-3 core states (gap,label)=(0,s), s=±1. Take c also as a coordinate mod p. Write (G,Y)=s(g,y) for the normalized prime coordinates. The first two signs on a full clean block are s,s; the third is s·e with e=±1. The mod-3 core bit flips after the block. Hence its two prime transitions in normalized coordinates are
```
T_e(c,G,Y)=(c+3, −G−(2+e)c−3(1+e), −Y−3G−(5+e)c−7−3e).
```
Before testing the next boundary, the required normalized labels are Y, Y+G+c+1, and Y+2G+3c+4. Define F₀ by the union of their three zero planes. Recursively put
```
F_(j+1) = F_j ∪ (T_+⁻¹ F_j ∩ T_-⁻¹ F_j).
```
The complement of the limit is exactly the permanently viable region: outside it, at least one successor remains outside at each block. Inside it, the first stage of exclusion is a finite losing certificate. At stabilization after three applications of this recurrence, testing four complete physical blocks already distinguishes finite death from permanent forward survival. A state in F_j cannot survive j+1 complete blocks, because a full block must satisfy all three labels defining F₀ and land in a state capable of the remaining blocks.

## Certificate over the rationals and specialization

Represent each flat by its affine equations, rows of length four. An inverse image substitutes T_e into each row; an intersection concatenates rows. Primitive fraction-free elimination detects empty intersections and compares row spaces to discard contained flats. The exact normalized families after F₀ have sizes by codimension:
```
                  planes     lines     points
F₀                   3          0         0
F₁                   3          9         0
F₂                   3          9        65
F₃                   3          9        66
F₄                   3          9        66   identical to F₃
```
The calculation tracks the nonzero pivots, canceled row gcds, and nonzero containment witnesses, including comparisons among distinct intersection points used for counting. Reducing mod any prime outside the tracked divisors therefore preserves the actual row operations, every emptiness or containment decision, and the cardinality formulas. The verifier factors those exceptional integers exactly and obtains 358 possible exceptional primes, all at most 13,999. No sample of large primes is needed for the claim.

Order the surviving forbidden flats by increasing codimension. The three planes together count 3p²−3p+1. Each new line contributes p minus its distinct intersection points with preceding flats, and each remaining point contributes one. The compiler gives coefficients (constant,linear,quadratic)=(27,6,3). Intersecting with c=0 gives forbidden slice polynomial 3p+3, so the viable slice has **p²−3p−3** normalized states. There are two possible mod-3 core signs for each normalized state. Therefore at simultaneous phase zero the actual number of viable starts is **2(p²−3p−3)**; equivalently 2(3p+3) core starts are *forbidden* at that phase. Across all core phases the actual viable count is 2(p³−3p²−6p−27).

The shape counts are for a permanent **forward** collar. They neither describe recurrent components nor prove that two individually viable joint endpoints can be joined. All statements concern the residue-wheel model, not actual consecutive prime gaps.

## Exact symbolic replay

```js
function exact(){
 const bad=new Set();let max=0n;
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
 function mark(x){x=abs(x);if(x>max)max=x;if(x>1n)bad.add(x);}
 function norm(row){let d=row.reduce(gcd,0n);if(!d)return row;mark(d);if(row.find(x=>x)<0n)d=-d;return row.map(x=>x/d);}
 function canon(A){
   A=A.map(x=>norm(x.slice()));let i=0;
   for(let j=0;j<4;j++){const k=A.findIndex((r,k)=>k>=i&&r[j]);if(k<0)continue;
    if(j===3){mark(A[k][3]);return null;}
    [A[k],A[i]]=[A[i],A[k]];const p=A[i][j];mark(p);
    for(let h=0;h<A.length;h++)if(h!==i&&A[h][j]){const q=A[h][j];A[h]=norm(A[h].map((x,k)=>p*x-q*A[i][k]));}
    i++;
   }
   return A.slice(0,i);
 }
 const key=A=>A.map(x=>x.join(",")).join(";");
 function contained(A,B){
  if(A.length<B.length)return false;
  for(let b of B){let r=b.slice();for(let a of A){let i=a.findIndex(x=>x);if(!r[i])continue;mark(a[i]);r=norm(r.map((x,j)=>a[i]*x-r[i]*a[j]));}
   if(r.some(Boolean)){mark(r.find(x=>x));return false;}
  }return true;
 }
 const pre=(A,s)=>A.map(([a,b,d,e])=>[a-(2n+s)*b-(5n+s)*d,-b-3n*d,-d,e+3n*a-3n*(1n+s)*b-(7n+3n*s)*d]);
 let F=[[[0n,0n,1n,0n]],[[1n,1n,1n,1n]],[[3n,2n,1n,4n]]].map(canon),seq=[];
 for(let t=0;t<20;t++){
 const [U,V]=[1n,-1n].map(s=>F.map(x=>pre(x,s)));
 const add=new Map(F.map(a=>[key(a),a]));
 for(const a of U)for(const b of V){const x=canon(a.concat(b));if(x)add.set(key(x),x);}
 const all=[...add.values()].sort((a,b)=>a.length-b.length),newF=[];
 for(const x of all)if(!newF.some(y=>contained(x,y)))newF.push(x);
 const n=newF.map(a=>a.length).reduce((m,r)=>{m[r]=(m[r]??0)+1;return m},{});seq.push(n);
 const done=newF.length===F.length&&F.every(x=>newF.some(y=>key(x)===key(y)));
 F=newF;if(done){
   function coeff(f){
    const poly=[0,0,0,0];
    for(let j=0;j<f.length;j++){
     const x=f[j],seen=new Map();poly[3-x.length]++;
     for(let i=0;i<j;i++){const z=canon(x.concat(f[i]));if(z)seen.set(key(z),z);}
     const X=[...seen.values()]; for(let j=0;j<X.length;j++)for(let i=0;i<j;i++)contained(X[i],X[j]);
     if(x.length>=2){if(X.some(z=>z.length!==3))throw Error("flat order");poly[0]-=X.length;}
     else{
       const Y=X.filter(z=>z.length===2);
       if(Y.length!==X.length||Y.length>2)throw Error("plane order");
       poly[1]-=Y.length;
       if(Y.length===2&&canon(Y.flat()))poly[0]++;
     }
    }
    return poly;
   }
   function minimal(x){
    x.sort((a,b)=>a.length-b.length);const y=[];
    for(const a of x)if(!y.some(b=>contained(a,b)))y.push(a);return y;
   }
   const poly=coeff(F);
   const slice=minimal(F.map(z=>canon(z.concat([[1n,0n,0n,0n]]))).filter(Boolean));
   const sp=[0,0,0,0];
   for(let j=0;j<slice.length;j++){const x=slice[j];sp[3-x.length]++;
   const pts=new Map();for(let i=0;i<j;i++){const q=canon(x.concat(slice[i]));if(q)pts.set(key(q),q);}
   if([...pts.values()].some(t=>t.length!==3))throw Error("slice");
   const xs=[...pts.values()];for(let j=0;j<xs.length;j++)for(let i=0;i<j;i++)contained(xs[i],xs[j]);
   sp[0]-=pts.size;}
   const primes=new Set();for(let x of bad){for(let p=2n;p*p<=x;p++)if(x%p===0n){primes.add(Number(p));while(x%p===0n)x/=p;}
   if(x>1n)primes.add(Number(x));}
   const P=[...primes].sort((a,b)=>a-b);
   return {seq,poly,sp,P,F:F.map(x=>x.map(a=>a.map(String))),bad:[...bad].map(String),max:String(max)};}
 }
 throw Error("no closure");
}
const q=exact();
if(String(q.poly)!=="27,6,3,0"||String(q.sp)!=="3,3,0,0"||q.P.length!==358||q.P.at(-1)!==13999||
  JSON.stringify(q.seq)!=='[{"1":3,"2":9},{"1":3,"2":9,"3":65},{"1":3,"2":9,"3":66},{"1":3,"2":9,"3":66}]')throw Error("certificate");
```

## Independent direct replay at smaller primes

For example p=17 loses another 114,43,10,4,2 normalized states in successive macro prunings beyond F₀; at simultaneous phase zero it has 234 normalized survivors, or 468 after restoring the core sign. At p=23 the closure needs seven nonempty rounds. These are not inferred from the rational stabilization.

```js
function audit(p){
 const n=p*p*p,mod=x=>(x%p+p)%p,key=(c,g,y)=>mod(c)*p*p+mod(g)*p+mod(y);
 const init=new Uint8Array(n),A=new Int32Array(n),B=new Int32Array(n);
 for(let j=0;j<n;j++){const c=Math.floor(j/(p*p)),g=Math.floor(j/p)%p,y=j%p;init[j]=+(y!==0&&mod(y+g+c+1)!==0&&mod(y+2*g+3*c+4)!==0);
 const G=-g-2*c-3,T=-y-3*g-5*c-7;A[j]=key(c+3,G-c-3,T-c-3);B[j]=key(c+3,G+c+3,T+c+3);}
 let v=init,h=[];for(;;){const w=new Uint8Array(n);let loss=0;for(let j=0;j<n;j++){w[j]=v[j]&&(v[A[j]]||v[B[j]]);loss+=v[j]-w[j];}if(!loss)break;h.push(loss);v=w;}
 let tab=[];for(let c=0;c<p;c++)tab.push(p*p-v.subarray(c*p*p,(c+1)*p*p).reduce((x,y)=>x+y,0));
 return [p,h,p*p*p-v.reduce((a,b)=>a+b,0),(p*p-tab[0]),Object.entries(tab.reduce((m,x)=>{m[x]=(m[x]??0)+1;return m},{}))];
}
const a=audit(17),b=audit(23);
if(String(a.slice(0,4))!=="17,114,43,10,4,2,990,234"||b[1].length!==7)throw Error("finite check");
```

## Exhaust the finite exceptional list using flats, not p³ states

For each candidate exceptional prime, re-run the same affine logic over F_p. This avoids building the state graph even at 13,999. Compute the cardinality by adding flat contributions and recursively subtracting unions of their intersections with earlier flats. The total formula and the phase-zero formula can have different exceptions. Among p≥11, the largest prime with any change in cardinality or pruning depth is 617; there the excluded count is 3p²+6p+28 instead of 3p²+6p+27. The largest exception to the phase-zero count is 113. The pruning-depth exceptions are precisely (p,rounds)
```
(11,5), (13,5), (17,5), (19,5), (23,7), (29,4), (31,4), (41,4), (43,4), (61,5).
```
This counts nonempty affine-family pruning rounds. The three-round classification is a sufficient uniform stopping bound; sufficiently large primes also have a strict third-round addition because a new flat cannot be covered by fewer than p non-containing flats. Small-prime round counts can also be checked by the direct replay above.

```js
function modExact(p){
 const m=x=>(x%p+p)%p,inv=Array(p).fill(0);inv[1]=1;for(let x=2;x<p;x++)inv[x]=m(-Math.floor(p/x)*inv[p%x]);
 const key=A=>A.map(r=>r.join(",")).join(";");
 function canon(A){A=A.map(r=>r.map(m));let j=0;for(let c=0;c<4;c++){
 const k=A.findIndex((r,i)=>i>=j&&r[c]);if(k<0)continue;if(c===3)return null;
 [A[k],A[j]]=[A[j],A[k]];const f=inv[A[j][c]];A[j]=A[j].map(x=>m(x*f));
 for(let i=0;i<A.length;i++)if(i!==j&&A[i][c]){const a=A[i][c];A[i]=A[i].map((x,k)=>m(x-a*A[j][k]));}j++;
 }return A.slice(0,j);}
 function sub(A,B){
  if(A.length<B.length)return false;
  for(const b of B){let r=b.slice();for(const a of A){const i=a.findIndex(Boolean),f=r[i];if(f)r=r.map((x,k)=>m(x-f*a[k]));}if(r.some(Boolean))return false;}
  return true;
 }
 function min(A){const a=[...new Map(A.map(x=>[key(x),x])).values()].sort((a,b)=>a.length-b.length),out=[];
  for(const b of a)if(!out.some(x=>sub(b,x)))out.push(b);return out;}
 const pre=(A,s)=>A.map(([a,b,d,e])=>[a-(2+s)*b-(5+s)*d,-b-3*d,-d,e+3*a-3*(1+s)*b-(7+3*s)*d]);
 let F=[[[0,0,1,0]],[[1,1,1,1]],[[3,2,1,4]]].map(canon),n=0;
 for(;n<50;n++){
 const [U,V]=[1,-1].map(s=>F.map(x=>pre(x,s))),next=F.slice();
 for(const a of U)for(const b of V){const x=canon(a.concat(b));if(x)next.push(x);}
 const G=min(next),K=new Set(G.map(key));
 if(G.length===F.length&&F.every(x=>K.has(key(x))))break;F=G;
 }
 if(n===50)throw Error("no closure "+p);
 function tally(f){let total=0;
  for(let i=0;i<f.length;i++){
   const a=f[i];total+=p**(3-a.length)-tally(min(f.slice(0,i).map(b=>canon(a.concat(b))).filter(Boolean)));
  }return total;
 }
 const global=tally(F),phase0=p*p-tally(min(F.map(a=>canon(a.concat([[1,0,0,0]]))).filter(Boolean)));
 return [p,n,global,phase0,F.length];
}
const ex=q.P.filter(p=>p>=11).map(modExact)
 .filter(([p,n,g,v])=>n!==3||g!==3*p*p+6*p+27||v!==p*p-3*p-3);
const depth=ex.filter(x=>x[1]!==3).map(x=>x.slice(0,2));
const slice=ex.filter(([p,n,g,v])=>v!==p*p-3*p-3).map(x=>x[0]);
if(ex.length!==48||ex.at(-1)[0]!==617||slice.at(-1)!==113||
  String(depth)!=="11,5,13,5,17,5,19,5,23,7,29,4,31,4,41,4,43,4,61,5")throw Error("exceptions");
```
