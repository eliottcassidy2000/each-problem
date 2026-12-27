# S277 transfer 489: least positive Burnside sector, not merely a uniform lower bound

Source: [S277 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session277_absolute_recovery_20261112/SYNTHESIS.md) and [absolute proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session277_absolute_recovery_20261112/absolute/PROOF.md). This is an independently derived sharpening, not a claim about exact Chan–Pak coverage. Atlas search terms: Burnside sector, precision debt, prime coprime partitions (no hits).

For an odd-part partition lambda of n, let r be its length, m_j multiplicities,
e=sum_i (lambda_i-1)/2+sum_{i<j} gcd(lambda_i,lambda_j), z=prod_j j^{m_j}m_j!, and T=2^e/z. Put L=log_2 n. Then as n tends to infinity,

    log_2 min_lambda T = n/2 - L^2/2 + L log_2 L + O(L).

In particular the archival quadratic correction is sharp to leading order, but misses a diverging L log L term. The proof uses the prime number theorem only for existence of a large prime choice bank in a dyadic interval, not a prime tuple conjecture.

Proof. The gcd excess E=sum_{i<j}(gcd(lambda_i,lambda_j)-1) is nonnegative, and e=(n+r^2-2r)/2+E. For j>=3, m_j! <=2^{(j-1)binom(m_j,2)} (e.g. multiply k<=2^(k-1)), so all factorial factors for repeated nonunit parts are absorbed by E. If u=m_1, s=r-u, then

    T >= 2^{(n+r^2-2r)/2}/[r^u (n/s)^s].

At s=0 interpret the latter product as 1. For r^2<=n/euler, the function s ln(n/s)+(r-s)ln r is increasing on [0,r] (derivative ln(n/s)-1-ln r). Hence T>=2^{(n+r^2-2r)/2}/(n/r)^r. The inherited universal crude lower bound log T >= n/2+r^2/2-r(1+L) already excludes r outside [L/2,2L] from reaching the announced asymptotic minimum, by an Omega(L^2) margin, for large n. Inside that band r^2<=n/euler and log2 r=log2 L+O(1), so completing the square gives the desired uniform lower bound n/2-(L-log2 L)^2/2-O(L). The smaller (log L)^2 term is O(L).

Upper: choose r of the same parity as n with |r-(L-log2 L)|<=2. In [n/(4r),n/(2r)] there are asymptotically Omega(n/(r log n)) primes, much more than r. Choose r-2 fixed distinct primes there, and one further varying prime p. Put a=n-sum(fixed primes), b=a-p. The remaining part b is odd because r matches n parity; b>n/2, larger than every chosen prime. Each fixed prime q vetoes at most three values of p in the interval through q|a-p, because q>=n/(4r). The self-divisibility p|a-p means p|a and vetoes at most O(1) choices: the product of three distinct primes in this interval exceeds n for sufficiently large n. The union of vetoes and already used primes has size O(r); a legal p exists. Thus the r distinct odd parts are pairwise coprime, E=0, and log2 z=r(L-log2 r)+O(r) (the large last part contributes an extra O(log r), included in O(r)). Substitute the chosen r to obtain the matching bound.

Finite sharpening: every sector exceeds 1/2 for every n>=1. The archived n>=64 estimate gives this for large n, exhaustive exact rational comparisons give it for n=1..63 (142300 completed partitions, no failures). Consequently a proper positive sector truncation NEVER rounds to A000568, not just for n>=64. The empty order has sole unit sector. Examples of minimal sectors (exact comparisons, not log comparisons):
- n=16: (7,9), 2^8/63.
- n=24: (11,13), 2^12/143.
- n=32: (15,17), 2^16/255.
- n=40: (7,9,11,13), 2^24/9009.
- n=48: (7,11,13,17), 2^28/17017.
- n=56: (11,13,15,17), 2^32/36465.
- n=64: (13,15,17,19), 2^36/62985.
Separate audit of seven orders: 28119 partitions.

Replay (JS, no dependencies):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function minimum(n) {
 let best=null,count=0;
 function rec(left,j,ps,e,z) {
  if(!left) {count++;if(!best||(1n<<BigInt(e))*best.z<(1n<<BigInt(best.e))*z) best={ps:[...ps],e,z};return;}
  for(let k=j;k<=left;k+=2) {
   const m=ps.filter(p=>p===k).length;
   const extra=(k-1)/2+ps.reduce((s,p)=>s+gcd(p,k),0);
   rec(left-k,k,[...ps,k],e+extra,z*BigInt(k*(m+1)));
  }
 }
 rec(n,1,[],0,1n);return {best,count};
}
let total=0;
for(let n=1;n<=63;n++){const {best,count}=minimum(n);total+=count;if((2n<<BigInt(best.e))<=best.z)throw Error(n);}
console.log(total);
```

Archive cross-lenses: [adaptive Gilbreath primorial](https://github.com/eliottcassidy2000/math/commit/5cf886041b1de27fe682641d671c6fada18f9073) uses named primes to encode a least modulus, here named primes instead avoid pairwise orbit debts; [empty sector QR/NQR split](https://github.com/eliottcassidy2000/math/commit/ccdb8729568e862dad7013b8ffc2a7774e560289) distinguishes actual sector mass from global symmetry; [precision gluing](https://github.com/eliottcassidy2000/math/commit/0576c19bf3b7dde59b5c2af46768a96be726da48) distinguishes coarse scalar accuracy from an exact low-bit correction. Peer [next-leading Burnside sectors](https://github.com/eliottcassidy2000/each-problem/commit/1caf42c341104997749dfbdf31a0240dbdd893a8) concerns the largest nonidentity relative contributions; our estimate concerns the smallest absolute contribution across every named partition. Both are necessary to choose an exact correction method; neither solves target support.
