# The gcd obstruction in Erdős–Straus and exact small corner tests

Use the [Elsholtz–Tao convention](https://arxiv.org/abs/1107.1010v6): Type I has exactly one denominator divisible by the input prime p and Type II has exactly two. The one/two wording below avoids a label reversal in some working notes. **No unrestricted existence claim.**

## A quadratic invariant for every prime p≡1 mod 4

Let t be the gcd of the three denominators. Then:

1. With **one** p-multiple, t is a quadratic nonresidue modulo p. In particular no such solution is primitive, and no such solution has square common gcd.
2. With **two** p-multiples, let N denote the p-free denominator. Then N/t is a quadratic nonresidue modulo p.

To prove the first assertion, write the solution as `(a t m,b t m,pN)` with N=abt, gcd(a,b)=1, d=(4N−1)/p and m=(a+b)/d. This is the standard [Type I parametrization](https://doi.org/10.1017/S1446788712000468) and follows directly by reducing the ratio of the two p-free denominators. The displayed gcd is exactly t because gcd(m,ab)=1 and m<p (use a+b≤ab+1≤N+1). We have d≡3 mod 4, gcd(d,N)=1, and N≡1/4 mod d. Since a≡−b mod d, Jacobi symbols give (ab/d)=(-1/d)=−1 and (t/d)=−1.

For every odd prime q dividing N, dp≡−1 mod q; as p≡1 mod 4 and d≡3 mod 4, quadratic reciprocity twice gives (q/p)=(p/q)=(-1/q)(d/q)=(q/d). If 2 divides N then dp≡−1 mod 8, so d≡−p mod 8 and (2/p)=(2/d). Multiplication over q|t proves (t/p)=(t/d)=−1. Jacobi symbols allow composite d.

For the second assertion use d=4N−p and the analogous factorization `(N,p a t m,p b t m)` with N=abt, gcd(a,b)=1 and m=(a+b)/d. Again t is the actual gcd, since p does not divide N and gcd(m,ab)=1. Here p≡−d mod q for every odd q|N, and when 2|N we again have d≡−p mod 8. Thus the same character identity holds for all divisors of N, and (ab/p)=(ab/d)=−1.

## Exact corner conditions in the first case, at d=3,7,11

Fix t|N and put M=N/t. The [divisor corner viewpoint](https://github.com/eliottcassidy2000/math/commit/c7ea4b39699a68d5fd3fb6223f779d0800acda68) requires each entire prime power q^e exactly dividing M to go to either a or b. Thus a unitary divisor a of M must satisfy a²≡−M mod d; unlike the unrestricted signed walk, you cannot stay. For prime d=2s+1≡3 mod4 with generator g, let the step for q^e be its log modulo 2s. A signed sum hits s iff M is a nonsquare and the same steps can be signed to sum to 0 modulo s. Indeed sign does not affect parity, while the zero condition modulo the odd s picks 0 or s; nonsquareness picks s.

- d=3: the nonsquare check suffices.
- d=7: the nonsquare check suffices unless the number of steps nonzero modulo 3 is exactly one. A zero number balances, and every count ≥2 balances by pairs and, if necessary, one triple.
- d=11: write A,B for the numbers of steps of lengths ±1, ±2 modulo 5 respectively. In addition to nonsquareness, exclude exactly (A,B)=(0,1),(0,3),(1,0),(1,1),(3,0). A count ≥4 in either category produces all five residues under signing that category. Below 4 in both, the exact test is to solve (A−2i)+2(B−2j)≡0 mod 5 with 0≤i≤A and 0≤j≤B; the five exclusions are the failures.

At p=97, d=7 and t=10, M=17 is nonsquare but gives just one nonzero step mod 3, so that gcd cannot be realized in the chosen slice. At p=241, d=11 and t=13, M=51 has the excluded pair (1,1). In 3,344 rows (p≡1 mod24 up to 10,000; d=3,7,11; every t|N), the test agrees exactly with unitary-divisor enumeration and validates the constructed fractions.

```js
const lim=10000,P=new Uint8Array(lim+1).fill(1);P[0]=P[1]=0;
for(let p=2;p*p<=lim;p++)if(P[p])for(let j=p*p;j<=lim;j+=p)P[j]=0;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function factors(n){const out=[];for(let d=2;d*d<=n;d++)if(n%d===0){let h=1;while(n%d===0){n/=d;h*=d;}out.push(h);}if(n>1)out.push(n);return out;}
function square(m,p){let a=m%p,g=(p-1)/2,z=1;while(g){if(g&1)z=z*a%p;a=a*a%p;g=Math.floor(g/2);}return z===1;}
function exact(p,ell,t){
 const N=(ell*p+1)/4,M=N/t,f=factors(M);
 let U=[1];for(const q of f)U=U.concat(U.map(w=>w*q));
 let a=U.find(w=>(w*w+M)%ell===0);
 let cnt=[0,0,0];
 if(ell>3){
  const g=ell===7?3:2,k=(ell-1)/2,L=[];for(let x=1,i=0;i<ell-1;i++,x=x*g%ell)L[x]=i;
  for(const u of f){const e=L[u%ell]%k;cnt[Math.min(e,k-e)]++;}
 }
 const ok=!square(M,ell)&&(ell===3||(ell===7?cnt[1]!==1:!new Set(['0,1','0,3','1,0','1,1','3,0']).has(cnt.slice(1).join())));
 if(ok!==(a!==undefined))throw Error('corner classification');
 if(!ok)return {ok,qnr:!square(M,ell),cnt};
 let b=M/a,m=(a+b)/ell,x=BigInt(a*t*m),y=BigInt(b*t*m),z=BigInt(p*N);
 if(BigInt(p)*(x*y+x*z+y*z)!==4n*x*y*z||gcd(gcd(x,y),z)!==BigInt(t)||square(t,p))throw Error('gcd or Legendre');
 return {ok,triple:[Number(x),Number(y),Number(z)]};
}
let checked=0,miss=[null,null,null],hits=[0,0,0];
for(let p=25;p<=lim;p+=24)if(P[p])for(const [i,ell] of [3,7,11].entries()){
 const N=(ell*p+1)/4;for(let t=1;t<=N;t++)if(N%t===0){
  const v=exact(p,ell,t);checked++;if(v.ok)hits[i]++;
  else if(v.qnr&&!miss[i])miss[i]={p,ell,t,N,M:N/t,cnt:v.cnt};
 }
}
console.log({checked,hits,miss});
```