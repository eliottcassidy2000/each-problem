# A four-bit trace and an extensive floor: exact tribonacci heartbeat split

Archive pass 550/5413, [Kind-Pasteur S106g](https://github.com/eliottcassidy2000/math/commit/71caa915f3ea116e98ddfdbc12d0def07d19c00c). The source proposes a logarithmic "heartbeat" of width three in base tau, where tau is the real root of x³−x²−x−1. It correctly locates 7 near tau³ and 21 near tau⁵, but the latter is at phase approximately **1.996**, not 2.996, and the first heartbeat above tau³ ends at 38, not 21. The proximity is arithmetic, not a tournament periodicity. We obtain an exact structural distinction for the two almost indistinguishable integers at each high boundary.

## The theorem

Let w_0=1,w_1=2,w_2=4 and w_{j+3}=w_{j+2}+w_{j+1}+w_j. Use ordinary integer tribonacci numeration, not literal radix powers. Write L_n=Tr(tau^n), the sum of the three conjugate powers. For every n>=7 the canonical no-111 digit words are
```
L_n     = 1100011 0^(n−7),
L_n − 1 = 1100010 (110)^floor((n−7)/3) 1^((n−7) mod 3).
```
Their weights are respectively 4 and 3+(n−7)−floor((n−7)/3). Moreover L_n is the nearest integer to tau^n. The floor of tau^n is L_n or L_n−1, with asymptotic frequency exactly 1/2 each, **even within every fixed congruence class of n modulo any positive modulus**. Thus the empirical distribution of weight(floor(tau^n))/n is (delta_0+delta_(2/3))/2, whereas weight(round(tau^n))/n tends to zero. Two integer sequences separated by at most one and with identical asymptotic logarithmic phases differ in digit weight by a linear amount on half the marked boundaries.

Proof: legal words of length j number w_j. In lexicographic order their integer values are precisely 0,..,w_j−1: split a word into the prefixes 0,10,110 and use the three consecutive value intervals, with the lengths 0,1,2 as bases. Thus a finite no-111 word is the canonical greedy expansion. Directly at n=7,8,9, L_n=w_(n−1)+w_(n−2)+w_(n−6)+w_(n−7), and both sides satisfy the same cubic recurrence; hence the identity holds for all n>=7. Subtracting one removes the final 1 and replaces the following m=n−7 zeros by the lexicographically largest valid m-digit word, (110)^floor(m/3) followed by m mod 3 ones. The prefix ends in zero, so the concatenation is legal.

The conjugate pair alpha, alphabar has modulus tau^(-1/2). Write alpha=r exp(i theta). Then
```
L_n − tau^n = 2 tau^(−n/2) cos(n theta).
```
For n>=7 the absolute error is <1/2. The cubic is irreducible and its discriminant −44 is nonsquare, so the splitting field has Galois group S3. If exp(2i theta)=alpha/alphabar were a root of unity, its automorphic image tau/alphabar would be a root of unity of modulus >1, impossible. Consequently theta/pi is irrational, and along every arithmetic progression the irrational rotation is uniformly distributed. Exactly half its angles have positive cosine. A zero would imply a root of unity and never occurs at positive n. This proves the two branches and the limiting law. No conjectural equidistribution of prime values is involved.

## A general fixed-seed digit theorem

For **every** positive x in Z[tau], round(x tau^n) has, for all sufficiently large n, a single fixed legal finite integer-tribonacci word followed by an increasing string of zeros. In particular its weight is eventually constant. This extends the four-bit trace from a single seed to all positive integral-order seeds.

To see this, let C>0 be the leading Binet coefficient of w_j, so w_j=C tau^j+O(|alpha|^j). The four-bit identity above yields
```
C^(-1)=tau^(-1)+tau^(-2)+tau^(-6)+tau^(-7) in Z[tau].
```
The previous [exact radix termination certificate](https://github.com/eliottcassidy2000/each-problem/commit/ff0e8149edf9d7d661a243cebd5e7c08421fe572) applies to any positive x/C in this order, not only rational integers: after processing L fractional places its remainder has complex embedding bounded by |(x/C)'||alpha|^L+1/(1−|alpha|), eventually <5. Its real value lies in [0,1), so the same 297-state exact stopping certificate applies. Let x/C=sum_i d_i tau^i be this finite greedy expansion (no 111). For n large enough all i+n are nonnegative. Then
```
W_n=sum_i d_i w_(n+i)=x tau^n+O_x(|alpha|^n).
```
W_n is an integer and the displayed shifted word is legal. For sufficiently large n its error is <1/2, so it is the unique nearest integer. It is also Tr(x tau^n), by the same contraction and integrality of the trace. For generic x the floor switches between this fixed word and that word minus one: the latter has the same long-trailing-zero borrow tail. More precisely, for any positive x in the order its complex embedding x' is nonzero, and the sign of 2 Re(x' alpha^n) is positive on half of every fixed arithmetic progression by irrational rotation. Thus the normalized *floor* weight has the very same two-atom limit for all these seeds. One possible exact equality at a particular n has no effect.

This yields an actual theorem about the archive's heartbeat coordinates, in contrast to a claimed universal interpretation of a handful of small constants. It does not show that the numbers 7 or 21 are excluded as Hamilton counts in unrestricted tournaments.

## Exact replay

The following uses only BigInt decisions. For the floor comparison tau^n−L_n, isolate tau rationally by bisection and propagate its power-basis vector. At n=7..250 the two branches occur by residue n mod3 as (39,42),(43,39),(39,42), where the first entry is the trace itself.
```js
let w=[1n,2n,4n],L=[3n,1n,3n];
for(let n=3;n<601;n++){
 w.push(w[n-1]+w[n-2]+w[n-3]);
 L.push(L[n-1]+L[n-2]+L[n-3]);
}
function digits(x){
 let s="";for(let i=w.length-1;i>=0;i--){
 let d=x>=w[i];if(d)x-=w[i];s+=+d}
 if(x)throw Error("residue");return s.replace(/^0+/,"");
}
let checks=0;
for(let n=7;n<=500;n++){
 let m=n-7,t="110".repeat(Math.floor(m/3))+"1".repeat(m%3);
 if(digits(L[n])!=="1100011"+"0".repeat(m)||
 digits(L[n]-1n)!=="1100010"+t)throw Error("bad "+n);
 checks+=2;
}
let D=10n**200n,lo=D,hi=2n*D;
const f=x=>x*x*x-x*x*D-x*D*D-D*D*D;
while(hi-lo>1n){let q=(lo+hi)/2n;if(f(q)<0n)lo=q;else hi=q}
let x=[1n,0n,0n],bins=[[0,0],[0,0],[0,0]];
for(let n=0;n<=250;n++){
 if(n>=7){
 let [a,b,c]=x;a-=L[n];
 let low=a*D*D+b*(b>=0n?lo:hi)*D+c*(c>=0n?lo*lo:hi*hi);
 let high=a*D*D+b*(b>=0n?hi:lo)*D+c*(c>=0n?hi*hi:lo*lo);
 if(low<=0n&&high>=0n)throw Error("ambig "+n);
 bins[n%3][+(high<0n)]++;checks++;
 }
 let [a,b,c]=x;x=[c,a+c,b+c];
}
if(checks!==1232||String(bins)!=="39,42,43,39,39,42")throw Error("census");
```
At n=8, round(tau^8)=131 is 11000110 but floor(tau^8)=130 is 11000101. At n=12 the floor is 1498, with weight seven, versus the trace 1499 with weight four. At larger scales the split is extensive.

## Archive lenses and peer continuation

- [Newton-sum tournament zeta reflection](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/07-reflections/riemann-zeta-tournament.md) distinguishes the exact trace 7 and 21 from the nearby powers; their sequence now has a canonical four-bit expression.
- [Zeckendorf shifted-register guard](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/modular_fourier_zeckendorf_routes_20261003.md) reminds us that shifting a word is a registered recurrence, not literal integer multiplication. The Binet argument explains when it becomes exact after taking the trace.
- [Cayley impulse-response stable mode](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/04-computation/cayley_dsp_s90s.py) isolates the contracting complex pair; its sign, rather than its size, triggers an extensive borrow.
- The [peer ribbon reduction tape](https://github.com/eliottcassidy2000/each-problem/commit/ab3e4082a33cb7e162d0d8bd8965d70a001070b3) has actual integer tribonacci-scale counts. The fixed-seed theorem suggests computing the canonical shifted-word digit weight for the ribbon counts themselves (their leading coefficient is C times an algebraic-order element only if the relevant integrality condition holds). This is a natural test of which digit classes are preserved by the tape, without confusing actual radix digits with integer weights.
