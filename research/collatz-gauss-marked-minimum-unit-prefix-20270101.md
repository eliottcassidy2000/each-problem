# Marked minimum representatives + two-register recursion: <0.293
2027-01-01. Extension of [two-register killed Pascal census](https://github.com/eliottcassidy2000/each-problem/commit/e0a57f0b6c5ea2ff555b2651a473158851348a66) and Hadamard's [minimum representative observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798789497894859).

## Minimum-aware registers
For synchronization equivalence x~y iff T^r(x)=T^r(y) at some common time r, image under T is injective on the quotient (if images collide then starts collide). Each class consists entirely of basin starts or entirely of nonbasin starts, and the property of avoiding [1,V] forever is shared by a class when V is a verified convergence cutoff. More generally, for an avoiding set and arbitrary V, its smaller synchronous equivalent could visit [1,V] before coalescing; in this note we explicitly take V=2^71 with Barina's published finite verification, so the nonbasin property suffices. 

Replace the nonbasin starts by their least positive class representatives. For a unit bank instead replace by the least 3-unit in each class possessing one. These replacements only decrease starts, hence dominate cumulative counts and reciprocal sums. Importantly, a common-clock image of minimum representatives need NOT itself be minimum. For the image bank, choose its least UNIT representative instead; it is at most the actual image and remains nonbasin. Thus A and U can recurse into the minimum-aware U cap.

The shift identity T^20(r+z2^20)=T^20(r)+z3^q for q=odd count implies that an absolute minimum must use the least r in each (q,T^20(r)) cell. A unit minimum must use the least r in each (q,T^20(r),r mod3) cell: a smaller residual of the same residue mod3 gives another unit in its original block. This extra residue mark is essential; using the absolute-minimum filter in U would be invalid. Each surviving length-20 word has m physical lifts in a complete length-d bank, at most m-floor(m/3) when the start is a unit, just as in the previous note.

Exact 2^20 residual replay yields A vector and U vector:
A=[1,2,6,18,54,162,486,1458,4374,12707,30732,52001,57741,44802,25891,11451,3863,970,172,20,1] (sum 246912).
U=[1,6,18,54,162,486,1458,4374,13074,35738,75411,106589,101699,70489,37293,15306,4830,1140,190,20,1] (sum 468339).
These filter the initial prefix; convolve each independently with the binomial of length d−20. For d<=240 also apply the physical prefix kill through t=20..d (ignoring earlier guards is conservative); after that use the un-killed convolution. Replace the high tails in the two recursions by the corresponding distinct rows. The q=0 image is below V, so every surviving image is unit. All other caps, interpolation, and summation by parts remain unchanged.

## Exact replay
The following standalone replay is the prior eight-cut code with both marked prefix rows. Exact finite numerator 291952324211277/10^15, ordinary geometric tail <.00034 yields <.293 (indeed <.2923). Add 1.5 for an arbitrary synchronized-collision-free bank. The published 2^71 verification is imported, not independently rerun. No general descent claim.

```js
let N=2**20,sa=new Set(),su=new Set(),initA=Array(21).fill(0n),initU=Array(21).fill(0n);
for(let r=1;r<=N;r++){
 let y=r,q=0;
 for(let j=0;j<20;j++){if(y%2){y=(3*y+1)/2;q++}else y/=2}
 if(!Number.isSafeInteger(y)||!Number.isSafeInteger(y*63+62))throw Error("range");
 let key=y*21+q;
 if(!sa.has(key)){sa.add(key);initA[q]++}
 let key2=key*3+r%3;
 if(!su.has(key2)){su.add(key2);initU[q]++}
}
if(sa.size!==246912||su.size!==468339)throw Error("prefix");
const J=600,Q=10n**15n,p=[1n];for(let i=1;i<=J;i++)p.push(p.at(-1)*3n);
const ceil=(a,b)=>(a+b-1n)/b,units=x=>x-x/3n;
const V=1n<<71n,grid=8;
let X=[0n],U=[0n],A=[0n],h=0n,binA=initA,binU=initU;
function lookup(y){let lo=1,hi=X.length;while(lo<hi){let mid=(lo+hi)>>1;if(X[mid]<y)lo=mid+1;else hi=mid}let i=lo,v=U[i-1]+units(y)-units(X[i-1]);return i<X.length&&U[i]<v?U[i]:v}
function next(row,d){let r=Array(d+1).fill(0n);row.forEach((v,k)=>{r[k]+=v;r[k+1]+=v});return r}
for(let d=0;d<=J;d++){
 if(d>20){binA=next(binA,d);binU=next(binU,d)}
 for(let m=d?grid:1;m<2*grid;m++){
  let M=BigInt(m),x=M<<BigInt(d),f=A.at(-1)+x-X.at(-1),u=U.at(-1)+units(x)-units(X.at(-1));
  let triv=x>V?x-V:0n,unittriv=x>V?units(x)-units(V):0n;if(f>triv)f=triv;if(u>unittriv)u=unittriv;
  if(f>0n){
   let a=binA,b=binU;
   if(d<=240){
    a=initA.slice();b=initU.slice();let qmin=0;
    for(let t=20;t<=d;t++){
     while(qmin<=t&&((M*p[qmin]<<BigInt(d-t))+(p[qmin]>>BigInt(qmin))-1n)<=V)qmin++;
     if(t>20){a=next(a,t);b=next(b,t)}
     for(let q=0;q<qmin&&q<=t;q++){a[q]=0n;b[q]=0n}
    }
   }
   let ta=a.reduce((a,b)=>a+b,0n),tb=b.reduce((a,b)=>a+b,0n),mult=M-M/3n;
   if(M*ta<f)f=M*ta;if(mult*tb<u)u=mult*tb;
   for(let q=0;q<=d;q++){
    ta-=a[q];tb-=b[q];let y=M*p[q]+(p[q]>>BigInt(q))-1n;if(y>=x)break;
    let v=lookup(y),f2=M*ta+v,u2=mult*tb+v;if(f2<f)f=f2;if(u2<u)u=u2;
   }
  }
  if(u>f)u=f;X.push(x);U.push(u);A.push(f);
 }
}
for(let i=A.length-2;i>=0;i--)if(A[i]>A[i+1])A[i]=A[i+1];
for(let i=1;i<X.length;i++){let delta=A[i]-A[i-1];h+=ceil(Q*delta,X[i-1]+1n)}
if(h!==291952324211277n)throw Error("finite");
let a=50n**603n,b=51n**602n,c=97n**603n,e=100n**602n;
if(100000n*(a*e+c*b)>=34n*b*e)throw Error("tail");
if(10000n*h*b*e+10000n*Q*(a*e+c*b)>=2923n*Q*b*e)throw Error("total");
console.log(h.toString());
```

The next joint constraint is to retain multiple smaller residuals mod3 and their full translated lift classes, rather than retaining one minimal residual per same-residue cell. Archive links from the preceding note; the new distinction is marked-minimum versus unmarked-minimum, akin to [named endpoint port recursion](https://github.com/eliottcassidy2000/math/commit/91af23149a5013ce83e12a02ebdfd53924e7a289).
