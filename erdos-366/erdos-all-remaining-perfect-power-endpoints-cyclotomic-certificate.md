# #366: all remaining perfect-power endpoints, via the cyclotomic factor split

This completes the perfect-power part of the precise [Predecessors200](https://github.com/NathanNam/erdos366-chebotarev/blob/c2b43a89125f0e896b9c0b48f57ceadfcb0c27ce/lean/src/FinishDirect.lean#L11) finite premise. The [pure cube](https://github.com/eliottcassidy2000/each-problem/commit/70afa829f0542470e1060aa8201667f351940a08) and [noncube squares](https://github.com/eliottcassidy2000/each-problem/commit/ec4b19f8a7ecf799f1eb967878f85efd9f6c052f) branches were separately independently checked. Here all other perfect-power cube-full endpoints are checked without duplicating them. 15,522 additional exact candidates, zero hits; not a full independent finite replay.

## Canonical enumeration and smaller polynomial factor

In A=x³y⁴z⁵, yz squarefree, prime exponent E>=3 has the unique canonical decomposition: E≡0 mod3 contributes solely to x, E≡1 contributes once to y and E≡2 contributes once to z. Its weight exponent in x^6 y^11 z^16 is exactly 2E+3(E mod3). Consequently for a factored endpoint A the original bound can be evaluated exactly without enumerating x,y,z.

The endpoint satisfies A²y³z⁶<=2^200, so A<=2^100. If A is a perfect power but neither square nor cube, the least prime dividing the gcd of its prime exponents is ell>=5. Write A=R^ell. Then R<=2^(100/ell)<=2^20. Enumerate prime ell in [5,100], R>=2 to the exact integer-root cutoff, factor R using a smallest-prime-factor sieve, skip squares/cubes and demand ell is the least prime factor of the exponent gcd of A. Evaluate the exact product of weight prime powers. This enumerates each endpoint once.

If A-1 is powerful, factor A-1=(R-1) Phi_ell(R). Their gcd divides ell. Precisely, when R=1 mod ell the cyclotomic factor has ell-valuation exactly one by the binomial expansion (ell odd prime). Otherwise ell does not divide it by Fermat's little theorem. Every other prime dividing that factor has exact order ell for R modulo the prime, so is 1 mod ell. Thus R-1 must be powerful apart from a possible single ell factor, and Q=Phi_ell(R)/ell^[R=1 mod ell] must be powerful.

Trial only primes p<=2^20 with p=1 mod ell. Reject valuation one and strip every other power. A residual after stripping has at most four prime factors counting multiplicity, since Q<2^100<(2^20+1)^5. It is powerful iff square or cube (including 1).

## Exact result

| ell | eligible R | surviving R-1 filter | residual power tests |
|---:|---:|---:|---:|
|5|11349|211|35|
|7|3817|136|22|
|11|156|20|4|
|13|110|18|7|
|17|25|7|3|
|19|22|7|3|
|23|10|3|1|
|29|5|2|0|
|31|5|2|1|
|37|4|2|0|
|41|2|1|0|
|43|2|1|0|
|47|2|1|0|
|53|2|1|0|
|59|2|1|0|
|61|2|1|1|
|67|1|1|1|
|71|1|1|0|
|73|1|1|0|
|79|1|1|0|
|83|1|1|0|
|89|1|1|1|
|97|1|1|0|
|Total|15522|421|79|

No surviving Q passed the residual square/cube test. Together with the earlier rows, all perfect-power endpoints are now independently verified: 10,824,472,911 of the source's 21,526,908,667 inputs. The remaining 10,702,435,756 are endpoints that are NOT proper perfect powers; none is covered by this check. The source's four external full scans remain separate evidence, not a new kernel replay.

## Exact reproducible JavaScript

Factor sieve and small integer indexing are exact Numbers; the monomial weight, endpoint, cyclotomic factor, and root comparisons are BigInt. The floating initializer is corrected by exact integer inequalities.

```js
const B=1<<20,lim=2n**200n;
const spf=new Uint32Array(B+1),ps=[];
for(let p=2;p<=B;p++){
 if(spf[p])continue;spf[p]=p;ps.push(p);
 if(p*p<=B)for(let x=p*p;x<=B;x+=p)if(!spf[x])spf[x]=p;
}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function fac(x){
 let a=[];while(x>1){
  let p=spf[x],e=0;while(x%p===0){x/=p;e++}a.push([p,e]);
 }return a;
}
function root(n,e){
 let x=BigInt(Math.floor(Number(n)**(1/e)));
 while(x**BigInt(e)>n)x--;
 while((x+1n)**BigInt(e)<=n)x++;
 return x;
}
let total=0,after=0,end=0,hit=[],rows=[];
for(const ell of ps.filter(p=>p>=5&&p<=100)){
 let nr=Number(root(2n**100n,ell)),cnt=0,left=0,last=0;
 const P=ps.filter(p=>p%ell===1).map(BigInt);
 for(let R=2;R<=nr;R++){
  let F=fac(R),g=F.reduce((a,[p,e])=>gcd(a,e),0);
  if(g%2===0||g%3===0)continue;
  let G=g*ell;if(ps.find(p=>G%p===0)!==ell)continue;
  let w=1n;
  for(const [p,e] of F){
   let E=e*ell;
   w*=BigInt(p)**BigInt(2*E+(E%3)*3);
   if(w>lim)break;
  }
  if(w>lim)continue;
  cnt++;total++;
  if(fac(R-1).some(([p,e])=>e===1&&p!==ell))continue;
  left++;after++;
  let Q=(BigInt(R)**BigInt(ell)-1n)/BigInt(R-1);
  if(R%ell===1)Q/=BigInt(ell);
  let bad=false;
  for(const p of P){
   if(Q%p)continue;
   Q/=p;if(Q%p){bad=true;break}
   while(Q%p===0n)Q/=p;
  }
  if(bad)continue;
  last++;end++;
  if(root(Q,2)**2n===Q||root(Q,3)**3n===Q)
   hit.push({ell,R,Q:String(Q)});
 }
 rows.push({ell,nr,cnt,left,last});
}
console.log({total,after,end,rows,hit});
if(total!==15522||after!==421||end!==79||hit.length)throw Error("certificate");
```

## Transfer and limit

Archive lenses: [exact signed-return power chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [primitive ratio necessity](https://github.com/eliottcassidy2000/math/commit/3b99c9b7b035eb3e504d85c860bd09127450eb78), and [Smith residue-tree carry](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005). The coprime-factor split here resembles the recent class-field prime-order marks in the Sierpiński proof lane: the shared prime is the only place where a valuation-one factor need not disqualify the endpoint. The perfect-power restriction is now genuinely exhausted, so a further split requires a different idea, not another cyclotomic endpoint factorization.
