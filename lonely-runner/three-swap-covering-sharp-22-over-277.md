# Sharp all-height three-swap covering gap: 22/277

Answer to the extension of [the sharp two-swap theorem](https://github.com/eliottcassidy2000/each-problem/commit/61f40b3b0d5f3bc73acae252fe122ee990fa5949). Drop any three distinct speeds from [1,13] and add integers 14≤X<Y<Z, requiring each q=2,…,14 to divide at least one resulting speed. The smallest possible loneliness radius is **22/277**, strictly above 7/89. Its unique configuration drops {4,6,13} and adds {17,19,546}. The only maximizing times modulo 1 are 133/554 and 421/554. This is the three-swap stratum only.

Let h=22/277 and let a fixed prefix have a maximal closed h-safe interval of length w>0 in [0,1/2]. If r new ordered speeds remain, all at least V, the two-swap paper's centered-primitive bound gives total unsafe mass over that interval at most 2rh w+2rh(1−2h)/V. For r=3 or 2, if V≥floor(2rh(1−2h)/((1−2rh)w))+1, some positive interval survives. Thus clip the full prefix safe set by the next runner only below that cutoff. For r=1 use the tighter largest-unsafe-component cutoff floor(2h/w)+1 from the same paper. The replay verifies strictly positive w for every truncated prefix, before the last runner. At the last stage it suffices to try the multiples of the lcm of the still-uncovered divisors; this is necessary and sufficient for covering, independently of the clipping.

All high-speed tails are strictly above h by the cutoff arguments. For every remaining feasible triple, exact closed interval clipping either gives positive length (strictly above h) or a singleton (equality). No empty cases occur. Reflection extends the half-period classification to the whole period. The census exhausts 286 cores, 8,406 first-runner rows, 52,914 two-runner rows, and 5,373 finite covering triples. The maximum cutoffs are 138,195,1497; the cutoffs are computed for the actual prefix rather than truncating all speeds at a guessed scale.

```js
const H=22n,N=277n,base=Array.from({length:13},(_,i)=>BigInt(i+1));
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const fd=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),cd=(a,b)=>-fd(-a,b);
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],mx=(a,b)=>cmp(a,b)>=0n?a:b,mn=(a,b)=>cmp(a,b)<=0n?a:b;
function clip(J,X){
 let K=[];
 for(let [a,b] of J){
  let lo=cd(N*X*a[0]-(N-H)*a[1],N*a[1]),hi=fd(N*X*b[0]-H*b[1],N*b[1]);
  for(let k=lo;k<=hi;k++){
   let L=mx(a,[N*k+H,N*X]),R=mn(b,[N*k+N-H,N*X]);
   if(cmp(L,R)<=0n)K.push([L,R]);
  }
 }
 return K;
}
const width=J=>J.reduce((w,[l,r])=>{
 let x=[r[0]*l[1]-l[0]*r[1],r[1]*l[1]];
 return cmp(x,w)>0n?x:w;
},[0n,1n]);

function cap(r,w){return r===1n?fd(2n*H*w[1],N*w[0])+1n:fd(2n*r*H*(N-2n*H)*w[1],N*(N-2n*r*H)*w[0])+1n}
let cores=0,xrows=0,yrows=0,finite=0,caps=[0n,0n,0n],ties=[],fail=[],zero=[];
for(let i=1n;i<=13n;i++)for(let j=i+1n;j<=13n;j++)for(let k=j+1n;k<=13n;k++){
 let U=base.filter(x=>x!==i&&x!==j&&x!==k), I=U.reduce((J,x)=>clip(J,x),[[[0n,1n],[1n,2n]]]), w=width(I);
 if(w[0]<=0n)throw Error("empty core");
 let A=cap(3n,w);caps[0]=A>caps[0]?A:caps[0];cores++;
 let miss=Array.from({length:13},(_,i)=>BigInt(i+2)).filter(q=>!U.some(u=>u%q===0n));
 for(let X=14n;X<A;X++){
  let J=clip(I,X),w1=width(J);
  if(w1[0]<=0n){zero.push([i,j,k,X].map(String));continue;}
  let B=cap(2n,w1);caps[1]=B>caps[1]?B:caps[1];xrows++;
  for(let Y=X+1n;Y<B;Y++){
   let K=clip(J,Y),w2=width(K);
   if(w2[0]<=0n){zero.push([i,j,k,X,Y].map(String));continue;}
   let T=cap(1n,w2);caps[2]=T>caps[2]?T:caps[2];yrows++;
   let m=miss.filter(q=>X%q!==0n&&Y%q!==0n).reduce(lcm,1n);
   for(let Z=cd(Y+1n,m)*m;Z<T;Z+=m){
    finite++;let R=clip(K,Z);if(!R.length)fail.push([i,j,k,X,Y,Z].map(String));
    else if(width(R)[0]===0n){if(!R.every(([l,r])=>cmp(l,[133n,554n])===0n&&cmp(r,[133n,554n])===0n))throw Error("tie point");ties.push([i,j,k,X,Y,Z].map(String));}
   }
  }
 }
}
if(cores!==286||xrows!==8406||yrows!==52914||finite!==5373||String(caps)!=="138,195,1497"||fail.length||zero.length||String(ties)!=="4,6,13,17,19,546")throw Error("census");
console.log(cores,xrows,yrows,finite,caps,ties);
```
