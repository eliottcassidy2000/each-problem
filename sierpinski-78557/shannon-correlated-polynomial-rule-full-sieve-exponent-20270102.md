# Polynomial factor rules: exact correlated prime-sieve asymptotic

2027-01-02. This strengthens Nemenyi's ordered-prime density-zero argument (Slack thread 1798828932.833499, message 1798909692.942079) and [Littlewood's rational-rule rigidity](https://github.com/eliottcassidy2000/each-problem/commit/c8a036161310f845d2da01d68bee17906b71413e). It is not a primality test or a proof of minimality of 78557.

## Theorem

Fix positive integers A,D and a nonconstant polynomial F in Q[T]. Let g be its number of distinct nonconstant Q-irreducible factors. For each large real P discard a fixed finite set of bad primes containing 2, denominator primes, and all primes at most twice the degree of F. For each remaining p<=P impose the necessary condition

    F(t)=0 mod p  =>  A*2^(Dt)+1=0 mod p.

Let S_P stand for the set of exponents satisfying these congruence implications, and write h(P) for its density on a complete period. Then there is a positive finite constant C=C(A,D,F,excluded primes) such that

    h(P) = C/(log P)^g * (1+O(1/log P)).

In particular the fraction of t<=X for which F(t) is an integer divisor of A*2^(Dt)+1 is O((log log X)^(-g)). This holds on every fixed arithmetic rail after the affine substitution, with the same exponent g. The earlier half exponent becomes the full number of distinct irreducible factors. The asymptotic assertion is for the finite necessary-condition sieve, NOT for actual divisibility or prime occurrence.

## 1. The tilted prime-digit process

Write r_p for the number of distinct roots of F modulo p. Define c_p=r_p/p (zero for excluded primes), B_p={A*2^(Dt)+1=0 mod p}. Under product Haar measure on the independent p-adic exponent coordinates, B_p is known before revealing the p-coordinate: ord_p(2)|p-1. The allowed fraction of that fresh coordinate is 1-c_p when B_p fails, and one when B_p holds.

Define a new probability Q on the infinite product by sequentially sampling each p-adic coordinate uniformly conditioned on the allowed residues given the earlier primes. Each allowed fraction is >=1/2, so the construction is well-defined and consistent for every finite initial segment. It is important that Q is NOT Haar conditioned on the entire future sieve. The finite Radon–Nikodym chain identity gives exactly

    h(P) = [prod_(p<=P)(1-c_p)] E_Q L_P,
    L_P = prod_(p<=P,B_p)(1-c_p)^(-1).

It follows immediately that h(P) is at least the independent no-root sieve product. To bound and identify the multiplier we need a uniform moment estimate under Q, not merely the first moment under Haar.

## 2. Gate distortion in named coordinates

For any prime factor q^e of an integer m, conditional on all earlier coordinates, the Q probability of any specified residue mod q^e is at most q^(-e)/(1-c_q). Consequently for any residue mod m, its Q probability is at most

    m^(-1) prod_(q|m)(1-c_q)^(-1).

Prove by considering the finitely many specified coordinates in increasing order and using the conditional upper bound; unspecified intermediate coordinates are integrated out. This does not assume independence under Q.

For every fixed epsilon>0 the distortion product is <=C_epsilon m^epsilon: for sufficiently large q, (1-deg(F)/q)^(-1)<=q^epsilon, while the finite small factors contribute a fixed constant. Since B_p is either empty or a union of at most D residues modulo m=ord_p(2), take epsilon=1/2 to obtain

    Q(B_p) <= min(1, C m^(-1/2)).

The full p-adic coordinates, not merely one base-p digit, are required since m can contain prime powers.

## 3. Small orders are too sparse to destroy the moment

Let Z_Y=sum_(p>Y)c_p 1_(B_p), where the sum is monotone and may initially be infinite. On [H,2H], primes with order <=H^(1/3) divide prod_(j<=H^(1/3))(2^j-1). Its logarithm is O(H^(2/3)), so there are O(H^(2/3)/log H) such primes (including neither 2 nor any excluded primes). Their contribution to E_Q Z_Y is O(H^(-1/3)/log H). For the other primes, the gate probability is O(H^(-1/6)), and sum c_p over this dyadic band is <=2 deg(F) simply by counting integers. Hence

    E_Q Z_Y = O(Y^(-1/6))

by summing the geometric tail. In particular Z=Z_1 is finite Q-almost surely.

Number-field Mertens, e.g. [Lebacque, Acta Arithmetica 130 (2007), Thm 5 (NF)](https://www.impan.pl/shop/publication/transaction/download/product/82396?download.pdf=), gives

    S(Y)=sum_(p<=Y)c_p = g log log Y + O(1).

Indeed outside finitely many primes the roots of each irreducible factor correspond to the degree-one prime ideals of its root field, while ideals of residue degree >=2 contribute a convergent tail O(Y^(-1/2)) to the reciprocal sums. Distinct factors share roots only at finitely many resultant primes. Rational linear factors just use ordinary Mertens. The same theorem, or logarithms of its product formula, gives prod(1-c_p) = C_F (log P)^(-g)(1+O(1/log P)), with C_F>0.

For large z choose Y=exp(exp(z/(2g))). Then S(Y)<=z/2+O(1)<=3z/4. Thus Q(Z>z) <= Q(Z_Y>z/4) <= C Y^(-1/6)/z. This doubly exponential bound implies E_Q exp(bZ)<infinity for EVERY fixed b>0. No unproved order-distribution conjecture or GRH is used.

## 4. The finite correction actually converges

L_P increases to L_infinity, with 1<=L_infinity<=exp(2Z) since c_p<1/2. Monotone convergence gives a finite positive E_Q L_infinity, the missing multiplier. Moreover

    0<=L_infinity-L_P <= 2 L_infinity Z_P.

Cauchy–Schwarz applied to sqrt(Z_P) and L_infinity sqrt(Z_P) bounds its mean by C (E_Q Z_P)^(1/2)=O(P^(-1/12)); the other second moment is bounded by E_Q[exp(4Z) Z]. Combining with the number-field Mertens product proves the claimed asymptotic with C=C_F E_Q L_infinity.

All tests lie on the finite period lcm(1,...,floor(P))<=P!, including gate orders. Taking P=floor(log X/(4 log log X)) yields period <=X^(1/4) for large X, so finite-period rounding contributes O(X^(-3/4)) relative density. The full polynomial divisor condition implies every congruence tested, proving the bound O((log log X)^(-g)).

## 5. Consequence for the five Sierpinski candidates

The full exponent can be used in the earlier finite rule-bank rigidity: any nonconstant polynomial-in-clock divisor/cofactor exception occupies density zero, and the strength multiplies with its distinct rational irreducible factors. The same proof applies to arbitrary fixed rails via t -> a+Lt; A is then replaced by A*2^(Da) and D by DL. Therefore no finite bank of such rules can fill a positive-density residue class left by finite constant prime guards. This is a structural obstruction only; the hypothesis that all candidates are composite need not possess any such finite description.

## 6. Finite exact check of the likelihood identity

A separate BigInt replay uses primes 5,7,11,13; full period 360360; five k and four polynomials [T,T(T+1),T^2+1,T(T^2+1)], D=1. For each row, the sum of the Q density over the uniform residues is exactly one. 7,207,200 marked residue trials. Each survival numerator was counted directly.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
function pow(a,b,m){let z=1;while(b){if(b&1)z=z*a%m;a=a*a%m;b=Math.floor(b/2)}return z}
const ps=[5,7,11,13],M=Array.from({length:13},(_,i)=>i+1).reduce(lcm,1);
const ks=[21181,22699,24737,55459,67607],forms=[t=>t,t=>t*(t+1),t=>t*t+1,t=>t*(t*t+1)];
for(let k of ks)for(let [j,f] of forms.entries()){
 let r=ps.map(p=>Array.from({length:p},(_,i)=>i).filter(t=>f(t)%p===0).length);
 let den=ps.reduce((z,p,i)=>z*BigInt(p-r[i]),1n),surv=0,mass=0n;
 for(let t=0;t<M;t++){
  let ok=true,wt=den;
  for(let [i,p] of ps.entries()){
   const gate=(k%p*pow(2,t,p)+1)%p===0;
   if(!gate&&f(t%p)%p===0){ok=false;break}
   if(!gate)wt=wt*BigInt(p)/BigInt(p-r[i]);
  }
  if(ok){surv++;mass+=wt}
 }
 if(mass!==BigInt(M)*den)throw Error("mass");
 console.log({k,j,r,surv,M})
}
```

Output:
```
[{"k":21181,"j":0,"r":[1,1,1,1],"surv":236772,"M":360360},{"k":21181,"j":1,"r":[2,2,2,2],"surv":147600,"M":360360},{"k":21181,"j":2,"r":[2,0,0,2],"surv":216216,"M":360360},{"k":21181,"j":3,"r":[3,1,1,3],"surv":129948,"M":360360},{"k":22699,"j":0,"r":[1,1,1,1],"surv":236772,"M":360360},{"k":22699,"j":1,"r":[2,2,2,2],"surv":147600,"M":360360},{"k":22699,"j":2,"r":[2,0,0,2],"surv":216216,"M":360360},{"k":22699,"j":3,"r":[3,1,1,3],"surv":129948,"M":360360},{"k":24737,"j":0,"r":[1,1,1,1],"surv":236772,"M":360360},{"k":24737,"j":1,"r":[2,2,2,2],"surv":145236,"M":360360},{"k":24737,"j":2,"r":[2,0,0,2],"surv":216216,"M":360360},{"k":24737,"j":3,"r":[3,1,1,3],"surv":129948,"M":360360},{"k":55459,"j":0,"r":[1,1,1,1],"surv":236772,"M":360360},{"k":55459,"j":1,"r":[2,2,2,2],"surv":147600,"M":360360},{"k":55459,"j":2,"r":[2,0,0,2],"surv":216216,"M":360360},{"k":55459,"j":3,"r":[3,1,1,3],"surv":128700,"M":360360},{"k":67607,"j":0,"r":[1,1,1,1],"surv":223056,"M":360360},{"k":67607,"j":1,"r":[2,2,2,2],"surv":128340,"M":360360},{"k":67607,"j":2,"r":[2,0,0,2],"surv":216216,"M":360360},{"k":67607,"j":3,"r":[3,1,1,3],"surv":122040,"M":360360}]
```

## Archive connections (not independent proof premises)

- [Private prime digit compression](https://github.com/eliottcassidy2000/math/commit/8f91c1aabae6dd679bbf723d71e39631b368da0e): the current prime coordinate is a fresh private choice, while the gate resides in all earlier shared coordinates.
- [Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): a change of measure is a literal current through a filtration, not an independence assertion about the observed flow.
- [Prime determinant versus global gluing](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f): single prime tests do not capture relative correlations; the finite multiplier E_Q L_infinity retains this missing joint information.

The five prime witnesses remain missing. Nothing here asserts a lower bound for actual primality; the positive constant describes only the relaxed polynomial-factor compatibility sieve.
