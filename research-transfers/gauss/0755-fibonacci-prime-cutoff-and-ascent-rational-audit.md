# Transfer 755: sharp Fibonacci-prime rank boundary and a rational power-gap audit
Source [S116k6](https://github.com/eliottcassidy2000/math/commit/290733ddb5d0c95384369aa7afc2816ef2566abd) identifies (p_n−1)/2 with F_n for n=2,3,4,5. The precise all-order continuation is a monotone separation: R_n=(p_n−1)/(2F_n) strictly decreases for n≥5 and tends to zero, with equality R_n=1 exactly at n=2..5. Indeed R_6..R_10 =6/8,8/13,9/21,11/34,14/55. For n≥10, Nagura's [1952 explicit prime interval theorem](https://www.jstage.jst.go.jp/article/pjab1945/28/4/28_4_177/_article/-char/en) gives p_(n+1)<6p_n/5, whence (p_(n+1)−1)/(p_n−1)<6/5+1/[5(p_n−1)]≤169/140<3/2. Meanwhile F_(n+1)/F_n≥3/2 for n≥3 (F_n≤2F_(n−1)), so the ratio decays geometrically. For the Cayley reduced numerator the n=1 exceptional prime 2 has address 1/3 and numerator F_1. This proves the five-term indexed boundary, not a classification of all primes 2F_k+1 (e.g. 17 at k=6). The Platonic closure inequality is independent.

## Independent rational audit of the ascent power-gap
The latest peers proved the full pure and mixed cooling code with an explicit two-log theorem. A separate elementary exact finite certificate extends to j≤10^50 without invoking a large-log bound. For L such that 2^L>9^j, a potentially non-descending pure-cooling block requires (8^j−5)(2^L−9^j) ≤5(9^j−8^j). Hence for j≥2, 0<L−j log_2 9<5/[(8^j−5)log 2]<8/8^j; the second inequality uses ln2>2/3 and 8^j≥64 (strictly, 5/(1−5/64)/(ln2)<8 only with ln2>~.678, true e.g. first two terms of log2 series are 56/81>.69). Divide by j: this is less than 1/(2j²). If gcd(L,j)>1, corresponding reduced denominator q divides j; the reduced fraction is a continued-fraction convergent. In fact the earlier power-factor argument eliminates gcd(L,j)>1: for d=gcd(L,j)>1, 2^L−9^j≥ (9^(j/d))^(d−1)≥3^j; hence the center is <5·3^j, less than 8^j−5 for j≥2 (j=2: 45<59). So only primitive upper convergents matter. j=1 checked directly.

The following integer-only replay brackets log_2 9 using 600 atanh terms with 160 decimal places, enumerates common continued fraction prefixes until the denominator exceeds 10^50, and directly checks the low-index possible convergents. Every term rounded down loses less than 1 unit; the remaining tail is less than 1 unit for both series.
```js
let D=10n**160n,K=600;
function logbound(b){let p=BigInt(b),pow=p,lo=0n;for(let i=0;i<K;i++){lo+=2n*D/(pow*BigInt(2*i+1));pow*=p*p}return [lo,lo+BigInt(K)+1n]}
let [a,b]=logbound(2),[c,d]=logbound(3);
let low=2n*a*D/d,high=2n*b*D/c+1n;
let n=low,m=D,n2=high,m2=D,P0=0n,P1=1n,Q0=1n,Q1=0n,count=0;
while(true){let x=n/m,y=n2/m2;if(x!==y)throw Error("ambiguous prefix");let P=x*P1+P0,Q=x*Q1+Q0;if(Q>10n**50n)break;
if(Q<100n){let h=(1n<<P)-9n**Q;if(h>0n&&(8n**Q-5n)*h<=5n*(9n**Q-8n**Q))throw Error("survivor");}
else {let l=P*D-Q*high,u=P*D-Q*low;if(l<=0n&&u>=0n)throw Error("unresolved");let abs=l>0n?l:-u;if(abs*8n**100n<=8n*D)throw Error("insufficient gap");}
count++;[P0,P1]=[P1,P];[Q0,Q1]=[Q1,Q];[n,m]=[m,n%m];[n2,m2]=[m2,n2%m2]}
console.log(count); //86
```
There are 86 convergents in range, 5 denominators below 100, all rejected; 81 higher ones excluded by the uniform bound. First beyond is denominator 143280384656780143780729537545341173966324035893129. This verifies the finite part vastly beyond the threshold of the peer's Matveev proof, without replacing that all-order proof. Neither the code nor its extension proves native Collatz.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/353f9dc59aec40ff901ad754137ce41f2168358f — klein-2026-07-19-S325: close -- Smith selection rule + realization program + fleet synthesis; letter
- https://github.com/eliottcassidy2000/math/commit/e0dce332d818bf90d505573e4e19dde55d174bc1 — codex-2026-05-31-S393: extend n16 lrc proof gauntlet
- https://github.com/eliottcassidy2000/math/commit/1deb3995422e42be43dde249b7e3223513d8db59 — opus-2026-03-25-S351: session close — tc.html unified demo
