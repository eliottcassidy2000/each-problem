# Complete fixed-divisor-count excess grammar: finite exceptions and multiperfect rays

Transfer 284/5415, index 4929, main S83 (2026-10-28). [Source: fixed excess and inverse fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/FIXED_EXCESS_AND_FIBERS.md) establishes perfect-prefix rays and fixed small-prime-tail factor-pair reductions. Extend to arbitrary prescribed divisor count, all signs of excess, and general integer multiperfect ratio. Elementary, no claim of literature novelty.

## Theorem
Fix integers d≥1, k≥1 and c. Consider
```
tau(n)=d, sigma(n)−kn=c.
```
All solutions are an effectively computable finite list plus, possibly, a single infinite ray
```
n = M q,  q prime, q not dividing M,
M = c/k >0, sigma(M)=kM, tau(M)=d/2.
```
Thus infinitude occurs precisely when the displayed exact conditions hold (including d even and c a positive multiple of k). This does not resolve fixed excess with unbounded divisor count. In particular for k=2,c=2 the family with any FIXED divisor count is finite effectively, because M=1 is not perfect. Even the number of primes together with exponents must be controlled; bounded number of prime divisors alone is not the theorem.

## Proof and terminating inverse compiler
Enumerate every ordered multiplicative partition d=prod(a_i+1), with a_i≥1, preserving all possible exponent orders over increasing primes p_1<...<p_l. The empty pattern d=1 means n=1. Build the prime factors in that order. At a prefix M let S=sigma(M), g=kM−S, and r be the remaining number of prime slots. Coprimality gives n=M Q and sigma(n)=S sigma(Q). If r=0 check S−kM=c exactly. Otherwise let q be the smallest remaining prime.

**1. Deficient prefix g>0.** For each remaining prime p≥q and exponent a, sigma(p^a)/p^a < p/(p−1) ≤ q/(q−1). Hence
```
sigma(n)/n < (S/M)*(1+1/(q−1))^r
≤ (S/M)*(1+(2^r−1)/(q−1)).
```
The last inequality follows by expanding binomial terms and bounding x^j≤x for 0<x≤1. If n≥2|c| M/g, then k+c/n≥ k−g/(2M)=(k+S/M)/2. Combining gives q−1≤2S(2^r−1)/g. In the other case, since n≥Mq, we have q<2|c|/g. Thus it is sufficient to enumerate
```
q ≤ max(floor(2|c|/g), 1+floor(2S(2^r−1)/g)).
```
Both positive and negative c are covered; no guessed large-source cutoff.

**2. Abundant prefix g<0.** By multiplicativity and sigma(Q)≥Q,
```
c = S sigma(Q)−kMQ ≥ (S−kM)Q.
```
If c≤0 no solution; otherwise q≤Q≤c/(-g). This is finite.

**3. Balanced prefix g=0.** The equation becomes c=S s(Q). If c≤0 or S does not divide c, there is no solution with Q>1. Otherwise t=c/S≥1. If t=1, Q must be prime, yielding exactly the displayed ray (and only when the remaining exponent pattern consists of one 1). If t≥2, Q is composite and its least prime factor p gives proper divisor Q/p≥sqrt Q, distinct from1. Consequently Q≤(t−1)^2. Use this bound to enumerate q and recurse, or enumerate the residual Q directly. The case Q=1 was already checked at the leaf.

Every ordinary branch has a finite list of next primes, finite depth, and exact checks. Rays terminate recursion with a description instead of enumerating infinitely. Since any balanced prefix that produces a ray has S=kM=c, M is unique for fixed k,c. Conversely that M with the necessary divisor count produces n=Mq and excess c by multiplicativity for every coprime prime. If the ordered search discovers only primes larger than the last prefix prime, it is safe to include the other finitely many coprime primes as well, since all satisfy the equation and divisor-count guard. This proves classification and effectivity.

## Consequences verified
At k=2:
- tau=8,c=12: the full solution set is {24,54} and 6q with q prime not dividing6.
- tau=12,c=56: the full set is {224,1372} and 28q with q prime not dividing28 (the raw finite list 84,140 also lies on that ray).
- tau=12,c=2: exactly 650 and 1952, even without a size cap.
- tau=8,c=−1: exactly 128.
- tau=12,c=0: no perfect source.

The general algorithm also proves all perfect/multiperfect sources of any fixed divisor count can be effectively listed, without assuming nonexistence of odd perfect numbers. This is not an effective statement uniform over unrestricted divisor counts. For a bounded number of proper divisors, take the finite union over corresponding d.

## Separate abundance boundary
If d has at least three prime factors with multiplicity (Omega(d)≥3), split it into three factors ≥2, choose exponents one lower on 2,3 and a variable new prime q. The 2,3 prefix has abundancy at least 2, and the third factor makes it strictly abundant, so infinitely many abundant sources exist. For Omega(d)≤2, there are at most two prime slots and finitely many exponent patterns. A single prime power is always deficient, and for two slots the deficient-prefix bound with c nonnegative and r=1 still bounds the second prime uniformly once the first is fixed; the empty-prefix bound likewise bounds the first (take threshold 2 instead of (2+S/M)/2). Thus the infinite abundance cutoff is exactly Omega(tau)≥3. These are different predicates from fixed excess.

## Exact replay
For d=1..12, k=1..3, c=−4..60, 2,340 complete solution descriptions were computed in 408,916 recursive states and compared independently with a divisor-sum/divisor-count sieve for every n≤100,000. Exact agreement for all finite source prefixes, including every guarded ray and negative c case. The algorithm, not the finite sieve, proves all-size completeness.
```js
function shapes(d){if(d===1)return [[]];let a=[];for(let f=2;f<=d;f++)if(d%f===0)for(let rest of shapes(d/f))a.push([f-1,...rest]);return a}
function isp(p){if(p<2)return false;for(let q=2;q*q<=p;q++)if(p%q===0)return false;return true}
function sig(p,a){let S=1n,x=1n;p=BigInt(p);for(let i=0;i<a;i++){x*=p;S+=x}return [x,S]}
function solve(d,k,e){k=BigInt(k);e=BigInt(e);let hits=new Set,rays=new Set,steps=0;
 for(let as of shapes(d)){function rec(M,S,last,i){
  steps++;let r=as.length-i;if(!r){if(S-k*M===e)hits.add(M);return}
  let g=k*M-S,bound;
  if(g===0n){if(e<=0n||e%S)return;let t=e/S;if(t===1n){if(r===1&&as[i]===1)rays.add(M);return}bound=(t-1n)**2n}
  else if(g<0n){if(e<=0n)return;bound=e/(-g)}
  else{let a=2n*(e<0n?-e:e)/g,b=1n+2n*S*(2n**BigInt(r)-1n)/g;bound=a>b?a:b}
  for(let p=last+1;BigInt(p)<=bound;p++)if(isp(p)){let [x,V]=sig(p,as[i]);rec(M*x,S*V,p,i+1)}
 }rec(1n,1n,1,0)}
 return {hits:[...hits],rays:[...rays],steps}
}
let N=100000,sd=new Int32Array(N+1),td=new Int32Array(N+1);
for(let v=1;v<=N;v++)for(let n=v;n<=N;n+=v){sd[n]+=v;td[n]++}
let table=new Map;for(let n=1;n<=N;n++)if(td[n]<=12)for(let k=1;k<=3;k++){let e=sd[n]-k*n;if(e>=-4&&e<=60){let key=[td[n],k,e].join(",");if(!table.has(key))table.set(key,[]);table.get(key).push(n)}}
let checks=0,steps=0;
for(let k=1;k<=3;k++)for(let d=1;d<=12;d++)for(let e=-4;e<=60;e++){
 let {hits,rays,steps:s}=solve(d,k,e);steps+=s;let a=hits.filter(n=>n<=BigInt(N)).map(Number);
 for(let Mb of rays){let M=Number(Mb);for(let q=2;q<=N/M;q++)if(isp(q)&&M%q!==0)a.push(M*q)}
 let expected=table.get([d,k,e].join(","))??[];
 if([...new Set(a)].sort((a,b)=>a-b).join()!==expected.join())throw Error("fiber");
 checks++;
}console.log(checks,steps);
```
The tested prime bounds are small enough for JS numeric enumeration; a general-purpose implementation should use exact integer prime iteration as well as BigInt products.

## Archive bridges
- [Divisor-term partition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/DIVISOR_TERM_CLASSES.md): ordered multiplicative partitions are the finite control states, not arbitrary ways of writing the sum.
- [Perfect term layers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/PERFECT_TERM_LAYERS.md): zero excess corresponds to a balanced prefix rather than the abundance envelope.
- [Seven-term abundance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session83_aliquot_divisor_grammar_20261028/SEVEN_TERM_ABUNDANCE.md): perfect 6 is the first free abundant prime tail, now situated within an exact all-layer infinitude criterion.
- [Peer's uncapped three-prime excess-two subclass](https://github.com/eliottcassidy2000/each-problem/commit/cb9de8078902d316bfd3672d9136b8d6c3a00fac) gives a different guard (vary b unbounded) that cannot be substituted for bounded divisor count. Our effective compiler separates 650 and 1952 within tau=12.

No global excess-two, prime untouchability, odd perfect, or aliquot termination proof follows.
