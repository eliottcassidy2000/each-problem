# 67607: unconditional 2.665×10^56 finite-period bound and independent published-anchor dividend

The [two giant annihilator support proof](https://github.com/eliottcassidy2000/each-problem/commit/a0a20653f4a8b41c3eb3414e3e1efd6ab784e7d6) showed a 15-prime obstruction without giant primality. Merge it with [the certified signed -109 order menu](https://github.com/eliottcassidy2000/each-problem/commit/676939065dcd0bcd1aa4ddcf218b39af775b1b5a) to obtain a weighted bound at arbitrary finite period, independently of giant carrier primality.

Put P=2^16389+67607, Q=2^46549+67607, D=260458456868505849. As in the linked modular proof, each guard of P forces the factors 1913,3472967,13067773, plus an additional outsider. The -69 menu forces 3, hence D divides M. Merge the seven complete menus using D as initial ray. Independently recomputed: there are 48 minimum divisibility rays, min m=127577967959816199605499894720. If W is their lcm, every m has gcd(m,P-1)=2D; gcd(W,P-1)=2D, gcd(W,Q-1)=54, gcd(P-1,Q-1)=6. Unlike merely checking the six rays below an older cutoff, the signatures hold for all 48.

The full small-prime strips through one million on P-1 and Q-1 give respectively
- P-1: 2,3,1913, each once;
- Q-1: 2,3^3,3187,655507.

The prior exact gcd tests therefore force an extra prime above 10^6 from P-1 outside W, the named 3187 and 655507 plus a separate prime above 10^6 from Q-1 outside W, and these outside-W supports cannot overlap one another. Note P's three named factors are already accounted in m via D, so do NOT multiply them again.

## The final union escape

Take N=67607+2^189. Strip all small primes <=10^6 from B=(P-1)(Q-1)W; the exact residual U has 63111 bits. Saturate all 78498 small primes to their full required powers using x←x^(q^floor(log_q(N-1))) mod N. Then repeat x←x^U mod N nine times. The resulting exact gcd(N,x-1)=1 and x mod1000000007=919258689. Every possible guard of N forces another prime >10^6 outside the entire support of W,P-1,Q-1. This avoids inferring distinct outsiders from two separate screens with overlapping carriers.

It follows unconditionally, with **no primality claim for P or Q**, that
```
M >= min(m) * 3187 * 655507 * 1000001^3
  = 266524035645935898346211092756589123400367651394406828480
```
This exceeds 2.665×10^56. Since the large primes are not literally 1000001 (composite), the inequality with that integer is strict even after this conservative replacement.

The [four-trillion quotient certificate](https://github.com/eliottcassidy2000/each-problem/commit/029c4da2a98bc271726c02ed3f0cb3dcb46a03f7) gives a separate refinement using the published 2008 primality of P: all 48 rays have the requisite signature, so the relative order of every m modulo P exceeds 4×10^12. It divides P-1 and the extra Q factors and final union escape are coprime to it. Replace just the P residual million tariff by the larger relative order:
```
M > min(m) * 4000000000000 * 3187 * 655507 * 1000001^2
  = 1066095076488667104717739653286703206898263707313920000000000000
```
Greater than 1.066×10^63, conditional on the published P primality certificate (not independently replaying ECPP here). The unconditional bound above does not use that primality or the four-trillion test.

Neither excludes all finite periods or supplies a positive prime witness.

## Exact replay

The complete factor/order data and giant Fermat/gcd checks are in the pinned proofs above. The following JS independently merges the exact menus and checks the weighted union escape; all integer operations exact.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function lc(a,b){return a/gcd(a,b)*b}
function pow(a,e,m){let r=1n;for(a%=m;e;e>>=1n,a=a*a%m)if(e&1n)r=r*a%m;return r}
function reduce(A){let v=[...new Set(A)].sort((a,b)=>a<b?-1:a>b?1:0),out=[];for(let x of v)if(!out.some(y=>x%y===0n))out.push(x);return out}
const K=67607n,P=(1n<<16389n)+K,Q=(1n<<46549n)+K,D=260458456868505849n;
const rows=[[99008n,381872n],[76n,30n],[10n,3688n,9543046482n],[9n,1323n,3303n,231184438203n],[5n,2216758404n],[1236172n,148881879674925025538453708887927844868n],[508n,330041n,643920691865323241781652n]];
let A=[D];for(let row of rows)A=reduce(A.flatMap(m=>row.map(d=>lc(m,d))));
let W=A.reduce(lc,1n),min=127577967959816199605499894720n;
if(A.length!==48||A[0]!==min||A.some(m=>gcd(m,P-1n)!==2n*D)||gcd(W,P-1n)!==2n*D||gcd(W,Q-1n)!==54n||gcd(P-1n,Q-1n)!==6n)throw Error("signature");
const N=K+(1n<<189n),cap=1000000;
let B=(P-1n)*(Q-1n)*W, BP=P-1n,BQ=Q-1n,smallP=[],smallQ=[],sv=new Uint8Array(cap+1),count=0,x=2n;
for(let p=2;p<=cap;p++)if(!sv[p]){
 if(p*p<=cap)for(let j=p*p;j<=cap;j+=p)sv[j]=1;
 let q=BigInt(p),ap=0,aq=0;count++;
 while(B%q===0n)B/=q;
 while(BP%q===0n){BP/=q;ap++}while(BQ%q===0n){BQ/=q;aq++}
 if(ap)smallP.push(q+":"+ap);if(aq)smallQ.push(q+":"+aq);
 let z=q;while(z*q<N)z*=q;x=pow(x,z,N);
}
if(smallP.join(",")!=="2:1,3:1,1913:1"||smallQ.join(",")!=="2:1,3:3,3187:1,655507:1"||count!==78498||B.toString(2).length!==63111||gcd(x-1n,N)!==1n)throw Error("sieve");
let a=0,z=1n;while(z<N){z*=1000001n;if(z<N)a++}
for(let i=0;i<a;i++)x=pow(x,B,N);
if(a!==9||gcd(x-1n,N)!==1n||x%1000000007n!==919258689n)throw Error("escape");
const weight=3187n*655507n;
if(min*weight*1000001n**3n!==266524035645935898346211092756589123400367651394406828480n||min*4000000000000n*weight*1000001n**2n!==1066095076488667104717739653286703206898263707313920000000000000n)throw Error("product");
console.log('PASS weighted support and both period bounds');```
