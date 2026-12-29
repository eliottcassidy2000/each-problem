# A 23rd physical dyadic-ratio Chan–Pak axis

Extend the [22-axis bank](https://github.com/eliottcassidy2000/each-problem/commit/b1a6dd029f09c1cfe29c3336a5dc9c211a1e1721) with the nine-site outgoing masks [2,168,427,369,487,385,423,9,131]. The exact distinct-order path census yields H=277 and A1=6094, so Q(2)=10·277+6094=8864=32·277. The prime 277 is absent from the previous factor register; trial division by primes through 16 proves primality. It adds an independent column with k=5. The exact doubling order 92 leaves the inherited cutoff 158 unchanged.

For scalar injectivity, stripping all 22 odd axes still leaves only the duplicate stripped value 1 at heights {1,2,3,4,5,6,9}. The new low-height bank has 434 tuples and the scalar products are all distinct. Above height 158 the same primitive-divisor argument applies to the enlarged set of allowed odd factors because the new half-order 46 is below 158. Inserting this seed gives a strong tournament spectrum with c(log X)^23+O((log X)^22) distinct values and explicit c=1/(23!·product log Q_i(2)) in the same family. This is a finite seed extension, not unbounded supply or a proof of Chan–Pak.

```js
const a=[2,168,427,369,487,385,423,9,131],n=a.length;
for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 if(i===j){if(a[i]>>i&1)throw Error("loop")}
 else if(((a[i]>>j&1)+(a[j]>>i&1))!==1)throw Error("arc");
}
let z=[0,0];function walk(last,r,b){if(!r){z[b]++;return}
 for(let m=r;m;m&=m-1){let t=m&-m,j=31-Math.clz32(t),d=b+(last>=0&&!(a[last]&t)?1:0);
 if(d<=1)walk(j,r^t,d)}}
walk(-1,(1<<n)-1,0);
if(z[0]!==277||z[1]!==6094)throw Error("seed");
const S=[3,5,7,11,13,17,19,31,47,67,73,89,113,229,269,293,311,313,317,337,211,277];
let order=1,x=2;while(x!==1){x=x*2%277;order++}if(order!==92)throw Error("order");
let bank=new Map;for(let m=1;m<=158;m++){let t=(1n<<BigInt(m))+1n;
 for(let p of S)while(t%BigInt(p)===0n)t/=BigInt(p);
 let l=bank.get(String(t))??[];l.push(m);bank.set(String(t),l)}
let coll=[...bank].filter(([_,l])=>l.length>1);
if(JSON.stringify(coll)!==JSON.stringify([["1",[1,2,3,4,5,6,9]]]))throw Error("strip");
const H=[1,3,15,13,317,361,297,231,365,269,311,337,357,335,339,313,341,267,293,2397,229,211,277],
 K=[1,2,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5];
let v=new Set,ms=new Set(coll[0][1]),count=0;
function f(i,k,p){if(i===H.length){if(ms.has(k)){count++;let t=String(p*((1n<<BigInt(k))+1n));if(v.has(t))throw Error("collision");v.add(t)}return}
 for(let j=0;k+j*K[i]<=9;j++,p*=BigInt(H[i]))f(i+1,k+j*K[i],p)}
f(0,0,1n);if(count!==434)throw Error("count");

``` 