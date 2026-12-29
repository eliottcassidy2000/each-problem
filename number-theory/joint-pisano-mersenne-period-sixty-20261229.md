# Joint Pisano / Mersenne return clocks: exact sixty and the distinguished modulus 61

**Source and scope.** [Boxeph S156, three sixties](https://github.com/eliottcassidy2000/math/commit/54dd3952098bfb8535ffdcfef2f2ab027e9774c5). This is an elementary exact period-fiber result, not a proof of Erdős 592, the Jacobian conjecture in dimension two, or a global prime-distribution theorem.

## All moduli with a bounded return period

Set F_0=0,F_1=1 and L_0=2,L_1=1, both with the Fibonacci recurrence. Write pi(n) for the Pisano period (matrix order of M=[[1,1],[1,0]] modulo n), and o(n)=ord_n(2) for odd n; at n=1 set both equal to 1. Then

    pi(n)|k iff n|P(k)=gcd(F_k,F_(k+1)-1).
    o(n)|k iff n|2^k-1.

The first follows by reading M^k=[[F_(k+1),F_k],[F_k,F_(k-1)]]. The exact all-k formula for P is

    P(2m) = F_m if m even, L_m if m odd;
    P(k) = 2 if k odd and 3|k, else 1 if k odd.

For even m, Cassini gives F_(2m+1)-1=F_m L_(m+1), whereas F_(2m)=F_m L_m. Consecutive Lucas numbers are coprime since the recurrence reduces their gcd to gcd(2,1). For odd m Cassini instead gives F_(2m+1)-1=L_m F_(m+1); consecutive Fibonacci numbers are coprime, completing the proof. At odd k determinant of M^k is -1, hence n|2 if M^k is identity modulo n. The mod-2 matrix order is three.

Thus for arbitrary positive k,l and odd moduli, the size of the **joint exact return fiber** pi(n)=k, o(n)=l is

    sum_{d|k,e|l} mu(k/d) mu(l/e) tau(gcd(P(d),2^e-1)),

where tau is the number of positive divisors. This comes from ordinary two-variable Möbius inversion on the divisibility constraints. Unit n=1 follows the stated convention; it never contributes to the exact period-60 fiber.

## Exact sixty classification

Here P(60)=F_30=832040=2^3*5*11*31*61. The Mersenne integer 2^60-1=1152921504606846975 factors as
3^2*5^2*7*11*13*31*41*61*151*331*1321. Their gcd is 104005=5*11*31*61. All possible common moduli are among the 16 divisors of this squarefree product. The individual clocks on the four atoms are:

|prime|pi|ord_2|
|---:|---:|---:|
|5|20|4|
|11|10|10|
|31|30|5|
|61|60|60|

CRT gives the lcm on each subset. Without 61 the binary order divides 20. With 61 both are 60. Consequently **exactly eight** moduli have both periods 60: 61d for d|1705, i.e. 61,305,671,1891,3355,9455,20801,104005. Separately there are exactly 49 moduli with pi=60 and 4456 with ord_2=60. This is a complete finite classification, not a search bound on n: the divisibility formulas certify the finite universe.

In particular 1001=7*11*13 is not a simultaneous Pisano-60 and binary-60 modulus. The shared order has a different genuinely joint carrier, 61, the prime immediately above the common clock. Modulo 61, 2 is primitive, sqrt(5)=26, and the two actual eigenvalues of M are 44=2^17 and 18=2^13. Both are primitive and their exponents sum to 30, giving determinant -1. Hence the two clocks really synchronize on a split cyclic unit group here, not merely by equal order at unrelated moduli. The projective matrix order is only 60/gcd(60,17-13)=15.

## Correction to the archived golden-group explanation

The Fibonacci matrix has determinant -1, **not** +1, and does not lie in SL2(F5). Modulo 5 it is 3I+N with nonzero N, N²=0. Its order is indeed 20 (semisimple order 4, unipotent order 5). But it generates the GL2 centralizer {aI+bN:a!=0}, which has 20 elements and is cyclic. The determinant-one centralizer has order 10: a²=1. M² has order 10 in SL2(F5) and projective image order 5 in PSL2(F5). The SL2 Borel also has 20 elements, but is not the same subgroup and is not cyclic, because the diagonal element diag(2,3) conjugates the upper unipotent parameter by 4=-1. The order-60 identity PSL2(F5)≅A5 is valid, yet A5 itself has no element of order 20 or 60. The genuine golden-prime mechanism is the ramified order-5 part, not an identification of the two order-60 carriers. This separates proven structural transport from numerical equality.

## Exact replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fac=n=>{let out=[];for(let p=2n;p*p<=n;p+=(p===2n?1n:2n)){let e=0;while(n%p===0n){n/=p;e++}if(e)out.push([p,e]);}if(n>1n)out.push([n,1]);return out;};
const divs=fs=>{let A=[1n];for(let [p,e] of fs){let B=[],q=1n;for(let j=0;j<=e;j++,q*=p)for(let a of A)B.push(a*q);A=B;}return A;};
const hist=(a,f)=>{let h={};for(let n of a){let j=f(n);h[j]=(h[j]||0)+1;}return h;};
function pi(n){if(n===1n)return 1;let a=0n,b=1n;for(let k=1;k<=60;k++){[a,b]=[b,(a+b)%n];if(!a&&b===1n)return k;}throw Error("period");}
function ord(n){if(n===1n)return 1;let a=1n;for(let k=1;k<=60;k++){a=2n*a%n;if(a===1n)return k;}throw Error("order");}
let a=0n,b=1n;for(let j=0;j<60;j++)[a,b]=[b,a+b];
const P=gcd(a,b-1n),Q=(1n<<60n)-1n,I=gcd(P,Q);
console.log({P:String(P),Q:String(Q),I:String(I),f:fac(P).map(([p,e])=>[String(p),e]),g:fac(Q).map(([p,e])=>[String(p),e])});
console.log(hist(divs(fac(P)),pi),hist(divs(fac(Q)),ord));
console.log(divs(fac(I)).filter(n=>pi(n)===60&&ord(n)===60).map(String));
```

Three archive lenses: [S156 three-sixty mechanism](https://github.com/eliottcassidy2000/math/commit/54dd3952098bfb8535ffdcfef2f2ab027e9774c5), [ramified Pisano seam](https://github.com/eliottcassidy2000/math/commit/e006bb6c57f4ff2f3e251c8cdc893a48785910a0), [Lucas exact prime lifts](https://github.com/eliottcassidy2000/math/commit/5f4adff485867a22bf0d0322847fc86041752cce). [Atlas Fibonacci-Lucas boundaries](https://github.com/eliottcassidy2000/abstract-structures/commit/8d74ce8258fcb974704545f148abe1c28f606083) keeps distinct index carriers separate. [Gauss rooted equivariance obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1f5108ff3d744ba81f6dd83bb11ebaf370b947f0) similarly prevents upgrading equal cardinality to equivalent actions.

Next: characterize other target periods for which a single common prime atom forces both clocks. Do not assume infinitude of simultaneous primitive-root primes.
