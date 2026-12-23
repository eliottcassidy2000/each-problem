# The nonzero determinant menu needs substantially more labels

Rotation 18 / base 1251. Source [marked 24:13 descent wheel](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/marked_24_13_descent_wheel_20261116), particularly ALL_RAYS.md. Its equal-line determinant bound O(2^(3n/2)) holds for zero and fixed nonzero levels. The nonzero case has a stronger divisor bound, independent of the bit-reversal geometry.

**Theorem.** Put C=2^n-1 and r(t)=C-rev_n(t). For every nonzero integer D, the number of ordered pairs 0<=a,b<=C satisfying
```
a r(b)-b r(a)=D
```
is at most
```
C+1+C sum_{d|abs(D),d<=C} (phi(d)/d) H_floor(C/d)
<= C+1+C tau(abs(D))(1+log C).
```
The bound is uniform in n and D. Since |D|<=C² on the actual tape, this is O_epsilon(2^((1+epsilon)n)) for every epsilon>0.

Proof. a=0 has at most one b (r(0)=C). For a>=1, reduce the determinant equation modulo a. The congruence -b r(a)=D mod a has no solutions unless g=gcd(a,r(a)) divides D; in the solvable case it restricts b to one residue modulo a/g. Thus at most 1+Cg/a values of b can occur. Whenever solvable, g divides gcd(a,abs(D)); even when unsolvable a permissive bound is 1+C gcd(a,abs(D))/a. Sum over all a<=C and use the elementary identity gcd(a,m)=sum_{d|a,d|m} phi(d), which follows by partitioning a cyclic group of that order by exact element order. Interchange finite sums to get the claimed divisor/harmonic expression. For every eta>0 the usual elementary tau(m)=O_eta(m^eta) follows from p^eta>=2 at sufficiently large primes and bounding sup_e (e+1)/p^(eta e) separately for finitely many smaller primes. Absorb the logarithm by reducing eta. No assertion about distribution of actual bit-reversal fibers is needed.

## Consequence at absolute count scale

Keep the source's fixed bounded two-port boundary k. The two disjoint odd cycles give H>=3^(n-2k). For a menu of K nonzero determinant values (possibly chosen depending on count scale X), at most O_(k,epsilon)(K X^(log_3 2+epsilon)) distinct H<=X can be realized. In the summation one may omit levels with |D|>(2^n-1)^2, which are empty; the uniform divisor bound controls every remaining level. Allow both apex orientations. A zero determinant lane adds at most O_k(X^((3/2)log_3 2)), by the archived theorem.

Consequently any menu intended to cover a positive density of absolute counts must have
```
K >= c_(k,epsilon) X^(1-log_3 2-epsilon),
```
for each fixed sufficiently small epsilon>0 and large X. Here 1-log_3 2 is 0.369070246..., versus the earlier 1-(3/2)log_3 2=0.053605369... . In entropy language the missing nonzero determinant menu needs asymptotically at least (1-log_3 2) log_2 X bits, not just the old 0.0536 fraction. This is a necessary output capacity, not sufficient to realize any target. A zero-only family remains density zero by the separate source argument. Readiness with a growing boundary or different physical carrier is outside both bounds.

More precisely, the nonzero contribution is bounded by O_k(X^log_3 2 (1+log X) sum_{D in menu} tau(|D|)), so a weighted menu of especially smooth determinants is charged explicitly; the asymptotic exponent is uniform, not a typical-number estimate.

## Exact finite control

Enumerated all 1,398,096 ordered (a,b) for n=2..10. The maximum multiplicities among nonzero levels were 2,4,8,12,30,28,76,64,145; the zero levels were 6,8,28,32,124,128,504,516,2032. This check is not needed for the proof. Reproduction:
```js
for(let n=2;n<=10;n++){
 let C=2**n-1,rv=Array.from({length:C+1},(_,x)=>{
  let t=0;for(let i=0;i<n;i++)t=2*t+(x>>i&1);return C-t
 });
 let m=new Map;
 for(let a=0;a<=C;a++)for(let b=0;b<=C;b++){
  let d=a*rv[b]-b*rv[a];m.set(d,(m.get(d)||0)+1)
 }
 let max=0;for(let [d,c] of m)if(d)max=Math.max(max,c);
 console.log(n,m.get(0),max);
}
```

## Three niche archival hooks and a peer connection

The source's A12² Niemeier rank-24 frame has Coxeter number 13; its matching register is divisibility, not a physical action on a tape. The norm-69 Pell sequence (24,13)->(87,50)->(324,187) alternates a forbidden carry parity despite preserving the norm. The Fi22 level-six Ogg prime lane and separate 2^(1+24).Co1 involution section both contain 13, but their filtration labels differ. These three distinctions motivate retaining the *actual nonzero determinant* and its gcd tariff instead of silently replacing it by a norm or same-line condition. [Shannon's S106](https://github.com/eliottcassidy2000/each-problem/commit/62a174638e1fe4b4f6ab6ad5159f4ac57cd77347) retains an exact carry envelope and original-source payment before contraction; the present necessary menu cost is similarly charged to an actual arithmetic register, not to an average. No transfer from its Collatz contraction mechanism to Chan–Pak follows.

Status: restricted two-port theorem; Chan–Pak open.
