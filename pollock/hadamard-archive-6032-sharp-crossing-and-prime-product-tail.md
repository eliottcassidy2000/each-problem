# S6032 — sharpen the seven-term quaternion tail by exact crossing and prime product

Source [seven-octahedral two-sided bounds](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_seven_two_sided_bounds_20261209/README.md), its [exact comparison replay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_seven_two_sided_bounds_20261209/check.js), and adjacent [two-bound nets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_two_bound_nets_20261204/README.md). We keep the inherited quaternion graph, Euler sums, positivity and scale selectors; we tighten two positive constants and retest their final inequalities with exact directed arithmetic. No claim to fill the seven-term gap.

## Exact crossing tariff

For 0<r<1 and A,B>0, let the real crossing be j0 where A r^j0=B r^(-j0); write δ=j0-floor(j0). Direct summation on the two integer sides gives

    sum_(j in Z) min(A r^j,B r^(-j))
      =sqrt(AB)(r^δ+r^(1−δ))/(1−r)
      <=sqrt(AB)(1+r)/(1−r).

The last bound is sharp at integer crossings by convexity. The source first summed over d<f and then applied a coarser crossing bound 8 times the geometric mean. The earlier pointwise collision ceiling is K_j(d)=min(X_j,Y_j/d²), X_j=X0 5^(-j), Y_j=Y0 5^j. Use Tonelli for the finite positive terms, extending j to all integers, and apply the exact crossing *before* summing d. With beta=3/16, r=5^(-beta),

    sum_j sum_(1<=d<f) K_j(d)^beta
      <= (1+r)/(1−r) (X0Y0)^(beta/2) sum_(d<f) d^(−beta)
      <= (1+r)/((1−r)(1−beta)) (X0Y0)^(beta/2) f^(1−beta).

The previous constant inside exp(2901) already includes 1/sqrt(1−2beta); hence the replacement for exterior 8 is (1+r)/(1−r)*sqrt(1−2beta)/(1−beta) < 13/2. This last comparison is certified by r<73951/100000 and integer powers/squares (below). All divisor factors, exponents, and the retained M^(−beta tau) remain as before.

## Keep the actual prime product

[Brady Lemma 10](https://arxiv.org/html/1509.04316v2) gives C=(12 eps/pi) P(eps) where

    P(eps)=product_(odd primes p) min(1,p^(2eps)(1−1/p)).

Instead of 1/9, enclose −log P from above by summing max(0, log(p/(p−1))−2eps log p) with separate directed bounds. For eps=e/10^7, 10<=e<=45, primes beyond 100,000 contribute zero: the first term is positive decreasing in p and the second increasing, and the inequality already holds at 100,000 for the smallest e. 9591 odd primes in the sieve suffice. For example the resulting upper bounds at e=16,26,29 are 2.122281, 2.074561, 2.063551, respectively, versus log9≈2.197225. Use pi<22/7 as before and retain the exact log(1/C) ceiling in both normalized factors b and a_i.

Use 64 positive Taylor terms instead of eight to bound exp of each negative log term from above by the reciprocal of a truncated *positive* exponential. This is an exact refinement, not floating-point minimization.

## Verified thresholds

Keep the first two forms at the same eps=18/10^7, as required by the mixed-selector proof. For the individual prime-scale forms both candidate squareclasses use their own stated common eps. Exact integer search within e=10..45 gives the following sufficient log-norm cutoffs and outward-rounded criterion ceilings:

| form | e | log M | upper criterion (millionths) | sufficient strict log N cutoff |
|---|---:|---:|---:|---:|
|29,33,49|18|623955|999692|935953|
|33,37,41|18|593065|999935|889618|
|19,23,31|31|348385|999943|522598|
|19,23,27|30|352125|997356|528208|

The conversion uses the ceiling of (3/2)log M+20. Thus the source's unconditional all-residue cutoff improves 936770→935953, easier residues 890420→889618, and its Dirichlet-GRH cutoff 528320→528208 (difficult residues 522770→522598). These are sufficient, not globally optimized over every possible eps. The inequalities decrease above each selected norm threshold by the same derivative guards as the source. The first two rows are unconditional; the last two retain the source's Dirichlet-GRH prime-in-window premise.

The improvement from the crossing alone is visible on the moving-prime rows (old 8 factor, directed threshold search, 64 terms: norm cutoffs 348442 and 352182; new 6.5: 348418 and 352158 at inherited e=26). The finite prefix and inherited graph constants are unchanged; this is not a rerun of the computational prefix.

## Self-contained replay of the new comparison

This reads numerical graph masses q,W,gamma from the archived verified table, not a new graph enumeration. Its logarithm enclosure and monotonic derivative conditions are the same as the source check.js.

```js
const S=10n**16n,D=2n**49n,E=10n**7n;
function ceil(a,b){return a>=0n?(a+b-1n)/b:a/b}
function floor(a,b){return -ceil(-a,b)}
const hi=(a,b)=>ceil(a*S,b),lo=(a,b)=>floor(a*S,b);
function close(a,b){const x=lo(a-b,a+b),y=hi(a-b,a+b);let l=x,h=y,L=0n,H=0n;
 for(let i=1n;i<=39n;i+=2n){L+=2n*l/i;H+=ceil(2n*h,i);l=l*x*x/(S*S);h=ceil(h*y*y,S*S)}
 if(!(18n*S<8n*41n*3n**41n))throw "tail";return [L,H+1n]
}
const [l2,h2]=close(2n,1n);
function log(a,b=1n){if(a<b){const [l,h]=log(b,a);return [-h,-l]}let j=0n;while(a>=2n*b){b*=2n;j++}const [l,h]=close(a,b);return [l+j*l2,h+j*h2]}
const H=(a,b)=>log(a,b)[1],L=(a,b)=>log(a,b)[0];
let a=73951n,b=100000n;
if(!(a**16n*125n>b**16n && (a+b)**2n*5n*256n*4n<(b-a)**2n*8n*169n*169n))throw "crossing";
if(!(H(100000n,99999n)<floor(20n*L(100000n),E)))throw "prime tail";
let prime=new Uint8Array(100001).fill(1);prime[0]=prime[1]=0;
for(let i=2;i*i<=100000;i++)if(prime[i])for(let j=i*i;j<=100000;j+=i)prime[j]=0;
let bank=[];for(let p=3;p<=100000;p+=2)if(prime[p])bank.push([H(BigInt(p),BigInt(p-1)),L(BigInt(p))]);
function product(e){let s=0n;for(let [h,l] of bank){let v=h-floor(2n*e*l,E);if(v>0n)s+=v}return s}
let cases=[
 ["29,33,49",562275976961159n,241342687714256864256n,7443n,623955n,18n],
 ["33,37,41",562242945414665n,227914892973020779776n,7808n,593065n,18n],
 ["19,23,31",561305660849314n,38592739836160053600n,18174n,348385n,31n],
 ["19,23,27",561471198144853n,44738015310835044384n,16342n,352125n,30n]];
for(let [name,q,W,g,h,e] of cases){
 let t=24000n,C=H(22n*E,84n*e)+product(e);
 if(!(H(q,D)+ceil(g*H(5n),E)<0n))throw "rate";
 let r=hi((E-g)*(t+2n)-E*t+e*(2n*t),E*(2n*t)),eta=lo(E*2000000n-t*e*2000000n-t*E,t*E*2000000n),psi=lo((17n*5000n-293n*256n)*E-e*5000n*256n,256n*5000n*E)+lo(3n,16n*t);
 if(!(r<0n&&eta*(h+12510n)>10n*S&&psi*(h+12n)>6n*S&&h>3n*t))throw "monotonic";
 let B=H(W,D)+C+ceil(99n*g*H(5n),E)+r*h,A=H(96n)+C;
 let terms=[H(2n)+B,
 B+A+hi(6873n,100n)-L(40320n)+H(836n*61n*79n,100000n*100n*1000n)+10n*H(h+12510n)-eta*h,
 B+A+hi(7118n,100n)-2n*L(24n)+H(63n,1000n)+2n*H(6084n,10000n)+9n*H(h+12510n)-eta*h,
 B+A+2901n*S+H(13n,2n)+6n*H(h+12n)-psi*h];
 let s=0n;for(let x of terms){if(x>=0n)throw "sign";let term=S,sum=S;for(let j=1n;j<=64n;j++){term=floor(term*(-x),j*S);sum+=term}s+=ceil(S*S,sum)}
 if(!(s<S))throw "criterion";
 console.log(name,String(h),String(ceil(3n*h,2n)+20n),String(ceil(s*1000000n,S)))
}
```

## Comparison routes

S6031 lowered the eight-term cutoff by keeping an existing Fourier constant and pricing the actual physical window. Here the sharper coefficient comes from summing the literal d-dependent crossing *before* coarsening: the same order-of-aggregation discipline as S6027's named loop holonomy versus its outer quotient and S6029's exact phase perturbation. Kaczynski's S306 clocked cutoff Hankel observer finds a determinant-one named split, and Klein S333 primitive oscillation prices the true finite clumping rather than a sampled worst case. These are independent structures; the present positive-tail certificate is entirely an improvement within the inherited quaternion proof.
