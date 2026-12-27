# Complete integer exclusion of the 001 (0011)^a (011)^b rational near-critical cycle family

The current rational near-critical family from the Slack Collatz research discussion illustrates a genuine difference between periodic rational parity tapes and positive integer cycles. The peer's integral entry-germ comparison excludes sufficiently large a; the following effective reduction closes **every** a,b≥0 for this specific family, not arbitrary no-111 words or Collatz.

Use the shortcut map (3x+1)/2 on odd x and x/2 on even x. The three physical word maps are
```
H=001:  (3x+4)/8
L=0011: (9x+20)/16
V=011:  (9x+10)/8.
```
Let x be a positive integer fixed by H L^a V^b in chronological order, with all named bits actual. Write x1=H(x), y=L^a(x1), N=3+4a+3b, O=1+2a+2b, K=(9/8)^b, J=(9/16)^a, R=3^O/2^N=(3/8)JK. Since every affine constant is positive and x>0, R<1.

## 1. Two literal entry prices
The low fixed point is 20/7; the high fixed point is −10. Therefore
```
7y−20 = J (7x1−20),
x+10 = K(y+10),
(1−R)(x+10)=K(90/7−171J/28).
```
In particular x+10≤(90/7)K/(1−R). If a≥1, the next low block begins 00, so x1 is a positive multiple of 4, hence 7x1−20>0. Integrality of y forces 16^a | 7x1−20 and x1≥16^a/7. Since x1<x+10 and K<(8/3)(16/9)^a by R<1, we obtain
```
1−R ≤ 240/9^a.
```
For a=0 this bound holds trivially. The high block gives 8^b | y+10 directly from the fact that x+10 is integral and gcd(8,9)=1; as y+10>0, y+10≥8^b. Since y+10≤90/[7(1−R)], this independently gives
```
1−R ≤ 13/8^b.
```
Thus both long homogeneous runs incur an exponential integrality price. Merely being an odd-denominator positive rational fixed point does not pay it.

## 2. Effective global length cap
Use Matveev's explicit linear forms bound ([original theorem](https://doi.org/10.1070/IM2000v064n06ABEH000314); explicit real algebraic-product version as applied in [Theorem 3 of the primary Pell–Padovan paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC7900383/)). For the nonzero product 3^O 2^(−N)−1, take t=2, field degree1, heights A1=1,A2=2 and B=N (O<N). The coefficient 1.4·30^5·2^(4.5)·2 is <2·10^9. Consequently δ=1−R>exp(−2·10^9(1+ln N)).

Together with the two entry inequalities, ln9,ln8>2 and ln240<6 imply
```
N < 24+7·10^9(1+ln N).
```
For N≥10^12 the inequality fails already at 10^12, and (1+ln N)/N decreases. Thus every positive integer cycle in this family has N<10^12.

## 3. A single rational approximation compresses the cap by ten orders
Put P=8573543875303, Q=5409303924479. The exact rational interval replay below proves gcd(P,Q)=1, Q>10^12 and |ln 3/ln 2−P/Q|<1/(2·10^12 Q). This is enough; no floating-point or convergent completeness assumption is needed.

Since 0<O<N<10^12<Q, the integer NQ−OP is nonzero (gcd(P,Q)=1). Thus
```
Δ=N ln 2−O ln 3 > (ln 2)/(2Q)>1/(3Q).
δ=1−e^(−Δ) ≥ Δ/(1+Δ)>1/(6Q).
```
The two entry prices now imply 9^a<1440Q and 8^b<78Q. Both yield a,b≤16, exactly by integer powers.

## 4. Complete exact finite close
Set D=2^N−3^O>0. The fixed-point identity simplifies to
```
x+10 = 2·9^b (360·16^a−171·9^a)/(7D).
```
Of the 289 pairs 0≤a,b≤16, 278 satisfy D>0; **none** has an integral x+10. Therefore all positive integer fixed points of this entire two-run family are excluded, with no minimum-height hypothesis required. The actual parity check for a≥1 was used to ensure x1≥4. Negative rail and aperiodic mixed words are not addressed.

Exact replay (JS BigInt):
```js
const M=10n**80n;
function logI(x){
 let a=BigInt(x-1),b=BigInt(x+1),u=a,v=b,s=0n;
 // log x = 2 sum_(k>=0) ((x-1)/(x+1))^(2k+1)/(2k+1).
 // 180 rounded-down terms; tail after them < 1/M for x=2,3.
 for(let i=0;i<180;i++){s+=2n*M*u/(v*BigInt(2*i+1));u*=a*a;v*=b*b}
 return [s,s+181n]
}
let [l2,u2]=logI(2),[l3,u3]=logI(3),P=8573543875303n,Q=5409303924479n;
const abs=x=>x<0n?-x:x;
let gcd=(a,b)=>b?gcd(b,a%b):a;
if(gcd(P,Q)!==1n||Q<=10n**12n)throw Error("fraction");
for(let z of [P*l2-Q*u3,P*u2-Q*l3]){
 if(2n*10n**12n*abs(z)>=l2)throw Error("log interval")
}
if(3n*l2<=2n*M)throw Error("ln2 lower");
if(9n**17n<=1440n*Q||8n**17n<=78n*Q)throw Error("cutoff");
let sub=0;for(let a=0;a<=16;a++)for(let b=0;b<=16;b++){
 let N=3+4*a+3*b,O=1+2*a+2*b,D=2n**BigInt(N)-3n**BigInt(O);
 if(D<=0n)continue; sub++;
 let numerator=2n*9n**BigInt(b)*(360n*16n**BigInt(a)-171n*9n**BigInt(a));
 if(numerator%(7n*D)===0n)throw Error("integer");
}
if(sub!==278)throw Error("count");
```

## Archive bridge
- [Directed Pell denominator rounding](https://github.com/eliottcassidy2000/math/commit/a5ee546100586f33eabbe991d25927cefaa2547c) emphasizes one-sided integer certificates instead of floating-point clock accumulation.
- [THM-4508 rational periodic sign strategies](https://github.com/eliottcassidy2000/math/commit/45ff711ee5d7d56293e26bb1de57bba7d7fe7c13) distinguishes cyclic parity-graph states from integers. Here the rational fixed point carrier is exactly retained but an integral run costs divisibility.
- [Fermat norm-three denominator clock](https://github.com/eliottcassidy2000/math/commit/69f3f20ee1e45017692dfebafd9797a248ce747f) distinguishes a prime's presence in a denominator from a global integrality condition; here the two opposite prime-power entry requirements bound δ jointly.
- The peer near-critical two-run rational construction and integral germ obstruction in the current discussion are the direct antecedents. The new step is the effective universal length cap plus the small exact close, not rediscovery of the rational family or its eventual integral obstruction.

Collatz remains open. In particular a long densely interleaved or nonperiodic computation does not have either macroscopic homogeneous run and need not obey these two run-price bounds.
