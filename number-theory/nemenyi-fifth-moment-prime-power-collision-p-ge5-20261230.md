# Fifth-exponent moment tariff: exact 54p+60 for every prime p>=5

2026-12-30. Extends the [quartic all-prime tariff](https://github.com/eliottcassidy2000/each-problem/commit/4e9d200d098eb085c2c8335cbea8eeafefbafd6b) and [uniform marked carry compiler](https://github.com/eliottcassidy2000/each-problem/commit/c6646c54c95d65edfb8580fcb175333b522c6807). The mark includes the nonunit count, exponent mass, and exponent moments of degrees 2,3,4,5. A collision also requires equal evaluation of the nonunit sum at p (hence identical number of ones can be padded to the target p^e).

**Theorem:** for every prime p>=5 the first nontrivial collision is at e=54p+60, unique up to exchange. At p=2,3 the same construction gives e<=168,222 respectively; those two lower bounds are NOT proved here.

## 1. Signed polynomial reduction and upper witness

Cancel common exponent parts. The difference polynomial D has integer coefficients, no constant, root p and multiplicity >=6 at 1 (count and moments through degree five). Divide by X-p: A(0)=0, (X-1)^6 divides A. Write A=P-Q in disjoint nonnegative coefficient form. The positive and negative partitions have common mass m and count k and equal moments through degree five. Conversely such a nonzero A gives D=(X-p)A and a collision of exponent mass E=||D||_w/2 with ||D||_w=sum j|D_j|; equal count and equal evaluation are inherited. Padding ones is possible since the product of at least two integer factors >=2 is at least their sum. Common-parts cancellation cannot occur at a minimum because removing common factors strictly reduces exponent mass and leaves both equalities.

The unique candidate at minimum quotient mass 54 is P={1,4,6,12,14,17}, Q={2,2,9,9,16,16}. Each has count 6, mass54 and matching higher moments. No two consecutive nonzero coefficients of A have the same sign. Hence no weighted coefficient cancellation in D; ||A||_w=108 and ||A||_1=12, so E=(108p+108+12)/2=54p+60 for all p>=2.

## 2. A sharpened search fence

For a nonnegative coefficient sequence n_j define overflow Omega_p(n)=sum_(j>=1) j max(n_(j-1)-p n_j,0), n_0=0. Disjoint P,Q imply no cross-cancellation in (X-p)P-(X-p)Q: adjacent opposite signs reinforce, while same-index overlap is absent. Weighted signed sum of (X-p)P equals (1-p)m+k. Thus exactly

    E=(p-1)m-k+Omega_p(P)+Omega_p(Q).

Descartes' rule with root 1 multiplicity >=6 forces >=6 sign changes of A and >=7 alternating sign runs. Each such run has a final exponent j, contributing >=j+1 to one of the two overflows. Distinct positive final exponents give combined overflow >=2+3+...+8=35. Each side has >=3 contiguous nonzero support runs; the side avoiding exponent 1 has support at three separated positions at least 2,4,6. All its other parts are >=2, so m-2k>=6. Consequently

    E >= (p-3/2)m+38.

For a competitor to the seed: m<=floor((54p+22)/(p-3/2)). This is <=64 for p>=11, 72 for p=7 and 83 for p=5, and gives pending caps 122 for p3, 260 for p2. A minimal quotient must have a part 1 in one side: otherwise divide A and D by X, preserving all constraints and strictly reducing E. This also certifies uniqueness, since a shifted competitor has strictly larger price than its normalized predecessor.

## 3. Certified finite banks

First enumerate through mass64, retaining only partitions with <=floor((m-6)/2) parts and at least 3 support runs; group by (count, sum squares, cubes, fourths, fifths), compare disjoint supports. The only unordered matching pairs are:
- m54: the seed.
- m60: the seed shifted up one exponent.
The latter has price 60p+66, strictly larger. In particular the minimum quotient mass really is 54 under the required marks, independent of p. Census: 11,633,938 leaf partitions within the count-pruned search, 10,128,026 eligible after run screen.

For p=7 use masses65..72; for p=5 use masses65..83. A candidate pair has each side overflow <=(54p+60)-(p-1)m+k-12, since the other side with >=3 runs contributes at least 2+4+6=12. For increasing support recursion a pending last run contributes at least previous exponent+1 and the final possible count is bounded by current count+floor(remaining/minimum next exponent); both are safe prune tests. Store only the side without part1; enumerate the side with part1 and compare moment equality, disjointness and combined exact overflow. This loses no normalized optimizer.

- p7: 3,635,694 reached leaves, 1,858,823 admitted sides, zero matching affordable pairs.
- p5: 20,318,892 reached leaves, 12,998,381 admitted sides, zero matching affordable pairs.

Therefore every prime p>=5 has unique seed minimum. The two small-prime banks remain open; a time-bounded attempted companion search was stopped without a conclusion.

## Reproducible integer census

```js
function low(){
const out=[];let total=0,eligible=0;for(let m=1;m<=64;m++){
 let map=new Map(),arr=[],pairs=[];const pw=Array.from({length:m+1},(_,j)=>[j*j,j**3,j**4,j**5]);
 function rec(rem,min,rs,s2,s3,s4,s5){if(rem===0){total++;if(rs<3||arr.length<3||arr.length>Math.floor((m-6)/2))return;eligible++;let key=arr.length+","+s2+","+s3+","+s4+","+s5,cur=String.fromCharCode(...arr),v=map.get(key);if(v!==undefined){for(let other of typeof v==="string"?[v]:v){let set=new Set(arr);if([...other].every(ch=>!set.has(ch.charCodeAt(0))))pairs.push([Array.from(other,ch=>ch.charCodeAt(0)),arr.slice()]);}if(typeof v==="string")map.set(key,[v,cur]);else v.push(cur)}else map.set(key,cur);return}if(arr.length>=Math.floor((m-6)/2))return;for(let j=min;j<=rem;j++){let prev=arr.length?arr[arr.length-1]:-2;arr.push(j);let p=pw[j];rec(rem-j,j,rs+ +(j>prev+1),s2+p[0],s3+p[1],s4+p[2],s5+p[3]);arr.pop()}}
 rec(m,1,0,0,0,0,0);if(pairs.length)out.push({m,pairs});}
return{total,eligible,out}
}
function bank(p,lo,hi){const E=54*p+60;let checked=0,eligible=0,found=[];for(let m=lo;m<=hi;m++){let bank=new Map(),a=[],pow=Array.from({length:m+1},(_,j)=>[j*j,j**3,j**4,j**5]),kcap=Math.floor((m-6)/2);
function go(rem,min,rs,s2,s3,s4,s5,prev,count,omega,withOne){let kmax=Math.min(kcap,a.length+Math.floor(rem/min));if(omega+(prev?prev+1:0)>E-(p-1)*m+kmax-12)return;if(rem===0){checked++;let O=omega+(prev+1)*count,k=a.length;if(rs<3||k<3||O>E-(p-1)*m+k-12)return;eligible++;let key=k+","+s2+","+s3+","+s4+","+s5;if(!withOne){let str=String.fromCharCode(...a);let v=bank.get(key);if(!v)bank.set(key,[[str,O]]);else v.push([str,O]);}else{let v=bank.get(key);if(v){let set=new Set(a);for(let [ss,O2] of v)if((p-1)*m-k+O+O2<=E&&Array.from(ss,ch=>ch.charCodeAt(0)).every(x=>!set.has(x)))found.push({m,a:a.slice(),b:Array.from(ss,ch=>ch.charCodeAt(0)),price:(p-1)*m-k+O+O2});}}return;}
for(let j=min;j<=rem;j++){for(let n=1;n<=Math.min(kcap-a.length,Math.floor(rem/j));n++){let r=rem-j*n;if(r&&r<j+1)continue;let q=pow[j],op=omega+(prev?(j===prev+1?j*Math.max(count-p*n,0):(prev+1)*count):0);if(op>E-(p-1)*m+kmax-12)continue;for(let i=0;i<n;i++)a.push(j);go(r,j+1,rs+ +(j>prev+1||!prev),s2+n*q[0],s3+n*q[1],s4+n*q[2],s5+n*q[3],j,n,op,withOne);a.length-=n;}}}
go(m,2,0,0,0,0,0,0,0,0,false);for(let n=1;n<=kcap;n++){a=Array(n).fill(1);go(m-n,2,1,n,n,n,n,1,n,0,true)}if(m%2===0)console.log({p,m,keys:bank.size,checked,eligible,found:found.length});}
return {p,lo,hi,checked,eligible,found}}
console.log(low());
console.log(bank(7,65,72),bank(5,65,83));
```

The numeric keys use sums of integer powers <=83^5 (<2^53), so the literal JavaScript arithmetic represents all moment comparisons exactly. The decimal-prime loop uses no floating approximations apart from an exact half-integer analytical cap (which can equivalently be computed by integer division).

## Archive connections

[Sixth-moment Prouhet mark counts](https://github.com/eliottcassidy2000/math/commit/0a2f988a9d14c30efa32aab4d2d8cd00d9d78c46) separate sufficient binomial seeds from sharp finite minima; [replica fourth-moment partition law](https://github.com/eliottcassidy2000/math/commit/8ed8fd92c046ee7d7d35eb40f1fb6b7081695a9a) motivates retaining all marked powers; [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) distinguish root multiplicity from weighted physical cost. Cauchy's [mixed p²qr arity walls](https://github.com/eliottcassidy2000/each-problem/commit/23bf4d8d5b4d0321fd83ab27d91f883accaa515e) similarly show why extra count marks prune genuine collisions. This is a finite structured product-sum arithmetic result and not an algorithm for arbitrary cubic rational solubility.
