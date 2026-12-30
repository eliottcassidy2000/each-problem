# A000568: the fourth normalized binary digit, and the actual small-order factorization

The fourth low digit extends the [existing odd and even mod-eight Burnside formulas](https://github.com/eliottcassidy2000/each-problem/commit/3336794675d5568f352ea87ee3503fafd507115f) and [Gauss's exact valuation floor](https://github.com/eliottcassidy2000/each-problem/commit/f4c9bc4404769b6e09c13576405b1021331696bd). It isolates the first additional arithmetic classes rather than restating the floor. All formulas are actual rational Burnside terms in the 2-local ring.

Let A(n) count unlabeled tournaments and U_n=A(n)/2^floor(n/2). Write e(λ)=(n−r)/2+Σ_{i<j} gcd(c_i,c_j) for a partition λ into r odd cycle lengths. Its term is 2^e(λ)/(Π c_i^{m_i}m_i!). The already proved floor makes U_n integral for n≥3.

## Odd n≥5

Define T(n) as the number of unordered triples of distinct pairwise coprime positive odd parts summing to n, and η_n=(-1)^((n−3)/2). Then

    U_n ≡ n^(−1)+2(n−2)^(−1)+4η_n T(n)+8·[n≥7 AND 3∤n] (mod16).

Odd inverses are taken modulo16. Proof: for r≥5 the normalized excess valuation is at least (r−1)^2/2−(r−1)≥4. For r=1 the term is 1/n. For r=3 distinct parts, the only contributions below 2^4 have pairwise gcds 1: their excess is 2, and each residual inverse product mod4 equals η_n because three odd parts summing to n have #parts ≡3 mod4 of parity (n−3)/2. For repeated part c and distinct d, the excess is c+2gcd(c,d)−2. The case c=1 yields 2/(n−2); the ONLY other case of excess <4 is c=3 and gcd(3,d)=1, which yields 8/(9d)≡8 mod16. All-three-equal partitions with n≥5 have excess 3c−2≥7. This proves the formula, including n=7's newly visible (3,3,1) stratum.

## Even n≥8

Let C16(n)=Σ_{a<b odd,a+b=n,gcd(a,b)=1}(ab)^−1 modulo16. Let ε(v)=+1 for v≡2 mod4 and −1 for v≡0 mod4 (even v). Then

    U_n ≡ C16(n)
          +4·[3|n] ε(n/3) φ(n/3)/2
          +8 φ(n−2)/2
          +8·[n=10]                 (mod16).

Proof: r≥6 gives excess ≥7. For r=2 distinct parts the excess is gcd−1, so only gcd1 and gcd3 contribute, the latter gives exactly the written mod4 coprime-pair sum at n/3 since 3²=9≡1 mod4. The equal-parts case has excess c−2; among n≥8 only c=5,n=10 contributes mod16. For r=4, the excess is Σ gcd−2−Σv₂(m_c!). All distinct gives ≥4; multiplicities 2+2 gives ≥4 because the lengths are distinct positive odd and Σ gcd≥1+3+4=8; all equal gives ≥13 here. The only surviving configurations are (1,1,1,n−3) and (1,1,a,b) with a,b>1 distinct coprime odd parts summing to n−2. Each has excess3 and odd residual denominator, so each contributes 8. Their combined count is φ(n−2)/2, because the omitted pair {1,n−3} is restored by the first configuration. This gives a genuine aliquot/divisor-function correction at the fourth digit. C16 is a finite coprime split sum; it can be computed by counts of reduced residues mod16, not by class enumeration. No formula for all higher even valuations is asserted.

## Exact validation and the small factors

Independent BigInt Burnside evaluation: all n=5,…,60 except the separate small even exception n=6, **101,972 odd-partition terms**. Every modular formula agreed. At n=5,7,9 the normalized residues mod16 are 3,9,3; at n=8,10,12 they are 14,14,10. The exact small A(n) values 4,12,56,456 at n4,…,7 have 2-adic factors 4,4,8,8 by the older valuations. The odd units 1,3,7,57 are not mysteriously all Moore degrees: the 57 is the exact normalized Burnside sum at n7; the new mod16 theorem predicts its residue 9 and locates the contribution of partition (3,3,1), not the existence of a degree-57 Moore graph.

The independent aliquot observations are also exact: σ(4p)=7(p+1) and s(4p)=3p+7 for odd prime p; thus 12 and 20 lie in one divisor-board shape with s(12)=16 and s(20)=22. For 56=2³·7 and 456=2³·3·19, multiplicativity gives s(56)=64 and s(456)=744. These are honest independent arithmetic reads of the factors, not a functional equation for A(n). The first four counts and the seven-site atlas's 20 unoriented fixed-graph shapes arise in distinct combinatorial objects.

## Reproducible exact small-digit check

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const phi=n=>{let t=0;for(let a=1;a<n;a++)if(gcd(a,n)===1)t++;return t};
function inv(a){for(let i=1;i<16;i+=2)if(a*i%16===1)return i;throw Error("unit")}
function odd(n){let T=0;for(let a=1;a<n;a+=2)for(let b=a+2;b<n;b+=2){
 let c=n-a-b;if(c>b&&gcd(a,b)===1&&gcd(a,c)===1&&gcd(b,c)===1)T++}
 return ((inv(n%16)+2*inv((n-2)%16)+4*((n-3)%4===0?1:-1)*T+8*(n>=7&&n%3!==0?1:0))%16+16)%16}
function even(n){let s=0;for(let a=1;2*a<n;a+=2){let b=n-a;if(gcd(a,b)===1)s+=inv((a*b)%16)}
 if(n%3===0)s+=4*((n/3)%4===2?1:-1)*phi(n/3)/2;
 s+=8*phi(n-2)/2+8*(n===10?1:0);return (s%16+16)%16}
function exact(n){let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);let sum=0n,parts=0;
 function p(a,left,lo){if(!left){parts++;let e=(n-a.length)/2,z=1n,g={};
 for(let i=0;i<a.length;i++){z*=BigInt(a[i]);g[a[i]]=(g[a[i]]??0)+1;for(let j=0;j<i;j++)e+=gcd(a[i],a[j])}
 for(let m of Object.values(g))for(let j=2;j<=m;j++)z*=BigInt(j);
 if(f%z)throw Error("z");sum+=(f/z)<<BigInt(e);return}
 for(let l=lo;l<=left;l+=2)p([...a,l],left-l,l)}p([],n,1);if(sum%f)throw Error("sum");return[sum/f,parts]}
let checks=0;for(let n=5;n<=60;n++)if(n!==6){let [t,c]=exact(n),u=t/(1n<<BigInt(Math.floor(n/2)));
 if(u%16n!==BigInt(n%2?odd(n):even(n)))throw Error(n);checks+=c}
console.log(checks)
```

Scope: exact low-bit arithmetic for A000568; neither flip-face geometry nor an integer count realization conjecture follows. The all-defect [weighted polynomial](https://github.com/eliottcassidy2000/each-problem/commit/cdd468d6105982534055e32bbebb0c4f74c380a1) treats fixed support for large n, whereas the present register treats low 2-adic valuation from few cycles. They are opposite ends of the same Burnside sum.
