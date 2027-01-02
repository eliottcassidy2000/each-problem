# 21181: certify the signed 196-row without fully factoring p-1

2027-01-02. Independent integer certificate, using the signed-exponent cover idea and the two-factor quadratic test. Extends the earlier exact signed order at h=28. 78557 minimality still open.

Let P=21181+2^196=100433627766186892221372630771322662657637687111424552227517. It is prime, not just probable prime.

Factor only this part of P-1:

    F = 2^2 * 7 * 19 * 2777 * 4774723 * 13173022969
      = 92922555005190649980668.
    R=(P-1)/F=1080831535040945376877626566405157137.

All six distinct factors of F are prime by trial division; gcd(F,R)=1. The unknown R need not be factored. Direct modular powering gives 2^(P-1)=1 mod P, and for every q|F, gcd(P,2^((P-1)/q)-1)=1. Therefore the multiplicative order of 2 modulo EVERY prime divisor p of P has the full q-adic exponent in P-1 for each q|F. In particular p=1 mod F. Meanwhile F^2<P<F^3, and therefore a composite P would have exactly two prime factors with multiplicity. Write them 1+Fa,1+Fb, a,b>=1. Then R=a+b+Fab. Since P<F^3, ab<F and a+b<=ab+1<=F; hence S=a+b is the representative of R mod F in 1,...,F and T=ab=(R-S)/F.

The actual values are

    S = 2698735824995172170605
    T = 11631530525399
    D = S^2-4T = 7283175053112372552709474156140141103964429
    floor(sqrt(D)) = 2698735824995172170604.

D lies strictly between successive squares, contradicting integer a,b. This proves primality, and F divides ord_P(2). This is the elementary quadratic finishing step for a partial order certificate; no external primality claim or probable-prime stop is used. It is also an explicit use of the cube-root rather than square-root factored threshold when the quadratic test succeeds.

Consequently ANY finite prime cover of the positive exponent sequence 21181*2^n+1 must contain this exact 60-digit prime, and its period must be divisible by F. Indeed a finite periodic covering extends to all integer exponents, and at n=-196 its possible covering divisors are precisely the prime divisors of 21181+2^196, namely P. For comparison the earlier signed prime at h=28 is P0=268456637, and ord_{P0}(2)=268456636=4*7*9587737. Jointly the period is divisible by lcm(F,ord_{P0}(2))=890917018757801586873699868316. Its quotient by gcd with 120 is 222729254689450396718424967079. The six forced residual prime axes already include 7,19,2777,4774723,9587737,13173022969, without knowing the factorization of R. This is an additional constraint for the coprime-block menu bank, not a bound on the possible total number of axes.

## Exact standalone replay

```js
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a<0n?-a:a};
const pow=(a,b,n)=>{let x=1n;for(a%=n;b;b>>=1n,a=a*a%n)if(b&1n)x=x*a%n;return x};
function trial(n){if(n<2n)return false;for(let i=2n;i*i<=n;i++)if(n%i===0n)return false;return true}
function check(b){if(!b)throw Error("certificate failure")}
const P=(1n<<196n)+21181n,f=[2n,2n,7n,19n,2777n,4774723n,13173022969n],F=f.reduce((a,b)=>a*b,1n);
check((P-1n)%F===0n);const R=(P-1n)/F;
check(F===92922555005190649980668n && gcd(F,R)===1n && F*F<P && P<F**3n);
check(pow(2n,P-1n,P)===1n);
for(let q of new Set(f)){check(trial(q));check(gcd(P,pow(2n,(P-1n)/q,P)-1n)===1n)}
let S=R%F;if(!S)S=F;let T=(R-S)/F,D=S*S-4n*T,z=2698735824995172170604n;
check(S===2698735824995172170605n&&T===11631530525399n&&z*z<D&&D<(z+1n)**2n);
const P0=(1n<<28n)+21181n,O=P0-1n;check(trial(P0)&&O===4n*7n*9587737n&&trial(9587737n));
check(pow(2n,O,P0)===1n);
for(let q of [2n,7n,9587737n])check(pow(2n,O/q,P0)!==1n);
check(F*O/gcd(F,O)===890917018757801586873699868316n);
```

The 60-digit prime here is a negative-exponent term. It is NOT a prime of the desired positive sequence. Nonexistence of finite prime covers, even if proved eventually, would not by itself prove 21181 is not Sierpinski. We have only strengthened a necessary condition for a finite covering proof. The arithmetic connects the signed order bank to the marked determinant and exact quadratic support tests rather than to primality heuristics.
