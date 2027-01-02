# Merging independent sibling period constraints with the geometric period sieve

**Conditional scope.** This is an exact finite arithmetic implication of the team's separate dyadic, ternary and 541-adic period-divisibility certificates, not an independent replay of their very large AP products, and not a proof of Sierpiński minimality. Assume that any finite prime-cover period M for k=24737 is divisible by E=2^12*3^6*541^3=472801963659264. This divisor is the combined reported conclusion in the research thread; the dyadic part uses the [fourth dyadic factor certificate](https://github.com/eliottcassidy2000/each-problem/commit/8e313276033a7da0f89a51b888e61427fea998a5) plus the subsequent sublinear progression products. The ternary and 541-parts are separate signed-sibling deductions.

I read and independently verified the small prime/order certificates in [Cauchy's geometric chirp period sieve](https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc). Start with the four fully factored witnesses U(7), U(31), U(23), U(43), where U(n)=24737*2^n+1. Every finite covering period must be a multiple of at least one doubling order at each witness: gcd(U(n),2^M-1)>1. Form the minimal divisibility antichain of the lcms of one order per witness and E. This shrinks the unrestricted 39 rays to just six:

```
17919667224649764864
56614725534451249152
207084896072939335680
654256265282234634240
297103442033419785768960
686682789865321226711040
```

Thus the combined premise alone eliminates all periods smaller than the first value, already greater than 10^18.

At bound 10^27, evaluate the geometric product of 1-(2^m)^j modulo the residual N=(U(103)/2118089) for every ray m, 1<=j<=floor(10^27/m). The six widths are 55,804,607;17,663,249;4,828,937;1,528,453;3,365;1,456. All six gcds are 1 in an independent literal BigInt replay: 79,830,067 visits. Therefore the only possible guard at U(103) is the certified prime 2118089, exact order 264761, which must divide M.

Intersect the ray antichain with 264761 and discard rays above the bound. The four remaining rays have j-range widths 210,66,18,5. The full geometric product gcd against U(127) is 1 on each, so all are excluded. This proves, from the stated independent divisor premise, that no finite covering period <=10^27 exists. It does not prove that arbitrary larger periods do not exist.

## Standalone exact replay (JavaScript)

```js
const k=24737n, bound=10n**27n;
const E=2n**12n*3n**6n*541n**3n; // independent divisor premise
function gcd(a,b){a=a<0n?-a:a;while(b)[a,b]=[b,a%b];return a}
function pow(a,e,n){let r=1n;while(e){if(e&1n)r=r*a%n;a=a*a%n;e>>=1n}return r}
function prime(p){for(let q=2n;q*q<=p;q++)if(p%q===0n)return false;return p>=2n}
function factors(n){let f=[];for(let p=2n;p*p<=n;p++)if(n%p===0n){f.push(p);while(n%p===0n)n/=p}if(n>1n)f.push(n);return f}
function checkOrder(p,d){
 if(!prime(p)||(p-1n)%d||pow(2n,d,p)!==1n||factors(d).some(q=>pow(2n,d/q,p)===1n))throw Error("order");
}
function U(n){return k*2n**BigInt(n)+1n}
function lcm(a,b){return a/gcd(a,b)*b}
function red(A){let out=[];for(let a of [...new Set(A)].sort((a,b)=>a<b?-1:a>b?1:0))if(a<=bound&&!out.some(b=>a%b===0n))out.push(a);return out}
let A=[E];
for(let [n,fs] of [
 [7,[[907,906],[3491,3490]]],
 [31,[[503,251],[12689,6344],[8323031,4161515]]],
 [23,[[13,12],[97,48],[599,299],[274723,274722]]],
 [43,[[17,8],[3167,1583],[824179,824178],[4903637,4903636]]]
]){
 let v=1n,ds=[];for(let [p0,d0] of fs){let p=BigInt(p0),d=BigInt(d0);checkOrder(p,d);v*=p;ds.push(d)}
 if(v!==U(n))throw Error("product");
 A=red(A.flatMap(m=>ds.map(d=>lcm(m,d))));
}
function block(m,N){
 let x=pow(2n,m,N),y=1n,z=1n,L=bound/m;
 for(let i=0n;i<L;i++){y=y*x%N;z=z*(1n-y)%N}
 return gcd(z,N);
}
if(A.length!==6)throw Error("rays");
const p=2118089n,d=264761n;checkOrder(p,d);
if(U(103)%p||U(103)/p%p===0n)throw Error("factor");
for(let m of A)if(block(m,U(103)/p)!==1n)throw Error("first residual hit");
A=red(A.map(m=>lcm(m,d)));
if(A.length!==4)throw Error("remaining rays");
for(let m of A)if(block(m,U(127))!==1n)throw Error("second hit");
console.log("PASS: conditional exclusion of all finite covering periods <=10^27");
```

The central improvement is combining independent necessary period divisibilities before enumerating rays, rather than merely growing either computational bound in isolation. The same method applies to other multipliers whenever their forced axes are established. All finite-cover claims remain distinct from prime witnesses.
