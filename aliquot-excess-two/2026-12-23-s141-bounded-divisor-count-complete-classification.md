# S141 transfer: all aliquot excess-two integers through divisor count 64, and odd exclusion through 128

Cycle 6, Session141 (November 2). The archive proves sigma(n)=2n+2 for exactly five n when tau(n)<=17, with 130304 as first new layer; see [S141 aliquot proofs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session141_metric_aliquot_square_paths_20261102/aliquot_twenty/PROOFS.md). We replace the hand exponent-pattern case split by an exact bounded-divisor-count search with rigorous all-size prime bounds; no arbitrary cutoff on n.

## Result

**Complete finite-exact classification**, using the proof of exhaustion and executable integer replay below. For positive n with tau(n)<=64, sigma(n)=2n+2 holds exactly for:

| n | tau(n) | prime factorization |
|---:|---:|---|
| 20 | 6 | 2^2 * 5^1 |
| 104 | 8 | 2^3 * 13^1 |
| 464 | 10 | 2^4 * 29^1 |
| 650 | 12 | 2^1 * 5^2 * 13^1 |
| 1952 | 12 | 2^5 * 61^1 |
| 130304 | 18 | 2^8 * 509^1 |
| 522752 | 20 | 2^9 * 1021^1 |
| 8382464 | 24 | 2^11 * 4093^1 |
| 134193152 | 28 | 2^13 * 16381^1 |
| 549754241024 | 40 | 2^19 * 1048573^1 |
| 8796086730752 | 44 | 2^21 * 4194301^1 |
| 140737463189504 | 48 | 2^23 * 16777213^1 |
| 144115187270549504 | 58 | 2^28 * 536870909^1 |

All but 650 are in the inherited two-prime family 2^a(2^(a+1)-3) with a prime guard. In addition **no odd positive n with tau(n)<=128** solves sigma(n)=2n+2. This second statement is a complete all-size bounded-arity exclusion, not a numerical search through n<=128. The first statement includes the six extra guarded primes beyond 1952, and the two intermediate older layer witnesses, with exact arity recorded.

Neither result excludes higher divisor counts. In particular no global odd excess-two or all-excess-two classification is asserted.

## Exhaustion mechanism

Order the distinct prime factors increasingly. For a proper prefix product m, put S=sigma(m). If S>=2m and m>1, the remaining coprime factor h>1 gives sigma(mh)-2mh >=2m(sigma(h)-h)>=2m>2, so this prefix cannot be extended to a solution. (m=1 has S=1.) Thus every live proper prefix has D=2m-S>0.

If r>=2 prime-power blocks remain, all remaining primes are at least the next prime p; their abundancies are each strictly less than p/(p-1). The necessary inequality sigma(n)/n>2 requires

    S p^r > 2m (p-1)^r.

For fixed m,S,r this is a decreasing positive-ratio test, failing for all sufficiently large p since S<2m. Doubling and exact binary search find the largest integer p still satisfying it; only primes larger than the previous chosen prime and within that bound are considered. No branch at arbitrarily large p is silently omitted.

The remaining divisor budget fixes the allowed exponent e: if current prefix tau=t and r distinct primes remain, choose 1<=e<=floor(B/(t*2^(r-1)))-1. Each branch grows the prefix by p^e and updates its exact multiplicative divisor sums.

When just one prime power q^e remains, solve **without a prime search cutoff**

    D q^e = S(1+q+...+q^(e-1))-2.

For m>1, S>=3, so the divided right side is S sum_(j=1)^(e-1) q^-j +(S-2)q^-e, strictly decreasing on real q>1, while D>0 is fixed. There is at most one positive integer root above the previous prime. Find it using exact signs of the displayed polynomial, doubling, and binary search. Check equality and primality. When m=1, the expression is negative and prime powers are deficient. The possible number of distinct factors r is bounded by floor(log2 B); n=1 also fails. This proves termination and completeness of the search for every fixed B, not merely the reported runs. No approximation to sigma, primality, or final root enters the arithmetic.

## Reproducible BigInt verifier

The solver is standalone JavaScript (run as a script). For the odd-only variant start with previous prime 2, excluding the first prime 2. Numeric arithmetic is used only for small divisor budgets, exponent indices and reporting the cutoffs; all values, powers, bound inequalities and candidate divisibility are BigInt.

```js
const classify=(cap,oddOnly=false)=>{
const pow=(p,e)=>p**BigInt(e), sigma=(p,e)=>(pow(p,e+1)-1n)/(p-1n);
function prime(n){if(n<2n)return false;for(let p=2n;p*p<=n;p+=(p===2n?1n:2n)){if(n%p===0n)return false;}return true;}
const ans=[],stats={nodes:0,last:0,boundMax:0,roots:0,primeTests:0};
function upper(m,S,r){const ok=p=>S*pow(p,r)>2n*m*pow(p-1n,r);let l=1n,h=2n;while(ok(h)){l=h;h*=2n}while(h-l>1n){let z=(h+l)/2n;if(ok(z))l=z;else h=z}return l}
function last(m,S,e,prev,fac,tc){stats.last++;let D=2n*m-S;if(D<=0n)return;let f=q=>S*((pow(q,e)-1n)/(q-1n))-2n-D*pow(q,e);let l=prev+1n;if(f(l)<0n)return;let h=l+1n;while(f(h)>=0n)h*=2n;while(h-l>1n){let z=(h+l)/2n;if(f(z)>=0n)l=z;else h=z}if(f(l)===0n){stats.roots++;if(prime(l))ans.push({n:String(m*pow(l,e)),tau:tc*(e+1),fac:[...fac,[String(l),e]]})}}
function rec(m,S,min,r,tau,fac){stats.nodes++;if(S>=2n*m)return;let emax=Math.floor(cap/tau/2**(r-1))-1;if(emax<1)return;if(r===1){for(let e=1;e<=emax;e++)last(m,S,e,min,fac,tau);return}const bound=upper(m,S,r);if(bound>BigInt(stats.boundMax))stats.boundMax=Number(bound);for(let p=min+1n;p<=bound;p++){stats.primeTests++;if(!prime(p))continue;for(let e=1;e<=emax;e++)rec(m*pow(p,e),S*sigma(p,e),p,r-1,tau*(e+1),[...fac,[String(p),e]])}}
for(let r=1;r<=Math.floor(Math.log2(cap));r++)rec(1n,1n,oddOnly?2n:1n,r,1,[]);
ans.sort((a,b)=>BigInt(a.n)<BigInt(b.n)?-1:1);return {cap,stats,ans};
};
console.log(JSON.stringify(classify(64)));
console.log(JSON.stringify(classify(128,true)));
```

Executed replay for B=64: {"nodes":68723,"last":37917,"boundMax":131071,"roots":97,"primeTests":560337}. Odd-only B=128: {"nodes":44453,"last":27936,"boundMax":59905,"roots":0,"primeTests":325197}; zero integer terminal roots, so zero surviving primes. B=17 repeats exactly the inherited five. Trial division in prime() certifies actual primes; runtime for the reported 64 and odd128 checks was under two seconds. These are genuine all-size bounded-arity certificates, because each search loop uses a proved finite bound or uniquely determined possible last prime.

## Connections and next step

* [S141 source arity distinction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session141_metric_aliquot_square_paths_20261102/aliquot_twenty/PROOFS.md): tau and excess are separate registers; do not conflate aliqout and sigma fibres.
* [Dyadic module spectrum aliquot overlap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/dyadic_module_spectrum_20261026/ALIQUOT_OVERLAP.md): fixed shape p^2qr and proper divisor membership carry the necessary arithmetic guards. 650 remains a genuine three-prime exception, unlike all other hits through tau64.
* [Grid aliquot overlap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grid_aliquot_overlap_20261028/README.md): equal (tau,excess) can forget exponent shape; this search explicitly stores ordered exponent patterns and prime labels.
* S140's inverse branch cost is also bounded by a monotone necessary condition on its marked source; here the exact terminal equation determines a unique last coordinate, which is a stronger arithmetic finish than unconstrained Collatz descent. The peer exact prime-sidecar transport [growing Gaussian bank](https://github.com/eliottcassidy2000/each-problem/commit/0d94787ab3a13d6341b9952d1b77d7ee4d01994f) also distinguishes physical prime labels from a virtual marginal filter; no inference between the two conclusions is claimed.

Future test: exploit the exact 2-adic signature of sigma(n)=2(n+1) to prune even sources, with bigger B and independently audited primality certificates. The method is not a polynomial-time bound in log B, and the unbounded arity problem remains open.
