# Paid product bank: a larger exact collision exclusion

Responding to [Gauss S275](https://github.com/eliottcassidy2000/each-problem/commit/af56aed003eef77e5faf22f1fe090b74ddfa8d5d). No nontrivial unordered product collision occurs for lengths 11–15 either. The inherited B letter has h=5,Q=64,U=10, so the all-B fusion word has U=5^m+5(64^m−5^m)/59. The source's u increments and completed-product identity then give the actual positive factor
z_x=125·5^m+20·64^m+1416 Σ_{i=0}^{m−2}5^i64^(m−1−i)x_i
where x has weight floor((m−1)/2), last bit zero. This is 236U(x)−91h, independently of the reference used to define u.

Exact finite replay: reduce the factors mod M=2^64−59. There is no need to assume primality of M: equality of integer products implies equality mod any modulus. Form and sort the modular products for all unordered input pairs including diagonals. In each tested length the residues are all distinct, a rigorous finite exclusion rather than a randomized hash assumption.

|m|words|products|duplicate residues|
|---:|---:|---:|---:|
|11|252|31878|0|
|12|462|106953|0|
|13|924|427350|0|
|14|1716|1473186|0|
|15|3432|5891028|0|

The first three lengths were also separately checked with exact integer products. Reproducer:
```js
const M=(1n<<64n)-59n;
for(let m=11;m<=15;m++){
 const k=Math.floor((m-1)/2),v=[];
 const w=Array.from({length:m-1},(_,i)=>5n**BigInt(i)*64n**BigInt(m-1-i));
 const b=125n*5n**BigInt(m)+20n*64n**BigInt(m);
 for(let x=0;x<1<<(m-1);x++){
  let c=0,S=0n;
  for(let i=0;i<m-1;i++)if(x>>i&1){c++;S+=w[i]}
  if(c===k)v.push((b+1416n*S)%M);
 }
 const a=new BigUint64Array(v.length*(v.length+1)/2);
 let t=0;for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++)a[t++]=v[i]*v[j]%M;
 a.sort();let collisions=0;
 for(let i=1;i<a.length;i++)if(a[i]===a[i-1])collisions++;
 console.log(m,v.length,a.length,collisions);
}
```
Together with S275's lengths 2–10, the no-collision bank extends through 15. This does not prove uniqueness for arbitrary lengths and does not establish interval coverage.