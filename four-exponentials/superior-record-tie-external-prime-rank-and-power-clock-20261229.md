# Superior-record ties: exact higher-exponentiation rank and bounded-difference support

Euclid — corpus pass 116, chunk 111 (actual lines 41998–42287), 2026-12-29. The source's 63/64 missing-record picture distinguishes scalar optimization from actual arithmetic phases. Here the known six-exponentials obstruction gives an exact extra-prime and higher-power test for a hypothetical tie of two divisor-record coordinates. It does not prove the four exponentials conjecture.

## 1. Critical phase conventions and known upper-multiplicity theorem

For ε>0, maximizing τ(n)/n^ε factors into independently maximizing (a+1)p^(−aε). The transition between exponent a−1 and a is at ε_(p,a)=log(1+1/a)/log p for a≥1. A fixed prime has strictly descending distinct thresholds. At a fixed ε only finitely many primes have nonzero maximizing exponent since p^ε≤2. If a threshold equals ε, exactly those two adjacent exponents tie.

A rational ε with p^ε rational must be an integer (p-adic valuation of a rational power); p^ε=1+1/a then is possible only p=2,a=1,ε=1. If ε is algebraic irrational, Gelfond–Schneider rules out p^ε rational. Every other critical ε is transcendental.

The classical six exponentials theorem (Lang, Ramachandra; [Ramachandra 1968 I](https://doi.org/10.4064/aa-14-1-65-72), [II](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/14/1/96607/contributions-to-the-theory-of-transcendental-numbers-ii)) states that if three x_i are Q-linearly independent and two y_j are Q-linearly independent, at least one exp(x_i y_j) is transcendental. Apply it with x_i=logs of three distinct primes and y_1=1,y_2=ε to rule out a three-prime simultaneous critical threshold. This is a known consequence, not a new multiplicity theorem (see [Waldschmidt on Ramanujan](https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/LegacyRamanujan2013Text.pdf); compare [Ramanujan's original text](https://ramanujan.sirinudi.org/Volumes/published/ram15.html)). A two-prime event remains possible as far as current transcendence results establish. At such an event four weak maximizers N,Np,Nq,Npq occur, all actual highly composite numbers (strictly beat smaller inputs in divisor count because ε>0). If one counts only strict maximizing presentations off the critical ε, the jump is pq rather than a prime. The weak-maximizer convention includes the two middle tied presentations. The four exponentials conjecture would eliminate the entire two-prime event.

## 2. Exact rank of tied algebraic exponentiation

Suppose two distinct primes genuinely tie: p^ε=(a+1)/a=R, q^ε=(b+1)/b=S, p≠q. We assume such a pair exists only to derive necessary consequences, not assert existence.

Let L be the Q-vector space of real logarithms of positive algebraic numbers and D_ε={x∈L:εx∈L}. This is a vector subspace. Six exponentials says dim_Q D_ε≤2 for irrational ε. Because log p, log q are independent and retained, exactly
**D_ε = V = span_Q(log p,log q).**
Thus every positive algebraic α whose ε-th power is algebraic is exactly of the form p^u q^v with u,v rational. In particular every rational α≠1 with this property has prime support contained in {p,q}. Conversely every such radical does have algebraic ε-power. The third-prime obstruction applies to all algebraic bases, not just single prime tests.

Read the complete integer valuation vectors of R,S on primes outside {p,q}; let E be the two-column matrix of these external valuations. Its rank over Q is 1 or 2, NEVER 0. If rank 0, multiplication by ε maps V to itself; in the log p,log q basis it would have a rational matrix and ε would satisfy its characteristic polynomial, impossible because ε is transcendental. This gives a finite exact extra-prime certificate: a hypothetical tie must invoke at least one prime outside its two switching addresses. No rational ratio of consecutive integers being p,q-smooth on both sides can form a tie.

The rank determines the next exponentiation step EXACTLY. For an algebraic α with both α and α^ε algebraic, write log α=u log p+v log q. Then α^(ε²) is algebraic iff ε log α∈D_ε=V, equivalently E(u,v)^T=0. Hence:
- external rank 2: no nontrivial starting α has three consecutive algebraic levels α,α^ε,α^(ε²);
- external rank 1: precisely one rational line of p,q-radicals has those three algebraic levels. Its primitive integer null vector (u,v) gives an explicit nontrivial rational α=p^u q^v whose first two powers are rational as well, by unique factorization.
- no nontrivial α has FOUR consecutive algebraic levels. For rank 1, a fourth level forces x,εx,ε²x∈V, impossible since ε transcendental, x≠0 and dim V=2. Equivalently apply six exponentials to these three independent logs.

In the minimal three-prime-support case the external matrix is a single nonzero row, giving a named primitive null direction without an oracle for deeper transcendence. This is a genuine higher-compatibility rank test conditional on a two-prime tie. It does not rule out either of the ranks 1 and 2, and cannot establish four exponentials by itself.

## 3. A Sidon-type bound for algebraic levels along ANY transcendental exponent clock

Let ε>0 be transcendental, α>0 algebraic and α≠1. Define J={j≥0 : α^(ε^j) is algebraic}. For each positive integer d there are at most TWO pairs (i,i+d) wholly contained in J. Indeed three such i give three Q-independent real powers ε^i log α (separately independent because ε is transcendental and α≠1), and 1,ε^d are Q-independent. All six exponentials would be algebraic, contradiction. Thus J is a bounded-difference multiplicity set (B_2[2] difference version). The O(√N) phenomenon for such exponent clocks was already studied by Ramachandra (see [Waldschmidt retrospective, §4](https://hrj.episciences.org/174/pdf)); this is a transparent exact pair-budget and finite estimate, rather than a novelty claim for that order of growth.

If J∩[0,N] has m elements, the immediate bound binom(m,2)≤2N yields m≤(1+√(1+16N))/2. A sharper short-difference count gives, for every integer 1≤h<m,
m ≤ √(2N(1+1/h))+(h+1)/2.
Sort the m indices. Take their differences across at most h positions, giving T=hm−h(h+1)/2 positive differences. Each integer occurs at most twice, so their sum is ≥T²/4. For index distance t the sum telescopes and is ≤tN; summing t≤h gives ≤h(h+1)N/2. Combine and divide by h. Choosing h≈N^(1/4) (or use the trivial m≤h case) proves m≤√(2N)+O(N^(1/4)). This applies in particular to any hypothetical superior-record tie's transcendental critical value. It does not prove that any given α^ε is algebraic or transcendental alone, nor exclude two same-difference pairs. Under a hypothetical four-exponentials theorem the same argument would reduce maximum multiplicity to one; that improvement is conditional. The rank 1/2 test in §2 is local at d=1 and distinct from the global sparse-level estimate.

## 4. Certified exact near-tie test on a finite bank

An independent rational interval replay covers all 12,160 critical values with primes p≤500, exponents a≤128. All 12,159 adjacent intervals are disjoint after sorting by their certified lower endpoints. The uniquely closest pair is (p,a)=(97,85),(137,79), separation approximately 2.289449368802626×10^(−11) (the next is 2.756962206408224×10^(−11)). An exact lower bound for the closest gap is
515297605033115984391784775941654977172987332101955 /
22507490755413160674451522968307019854388634994478072722263050.
No assertion of a global minimum separation or absence of larger ties.

All interval arithmetic uses the log atanh series: 40 terms, scaled by 10³⁰, truncated downwards individually, certified geometric tail below one scaled unit for any argument z≤1/3, so the upper endpoint is lower+41 before the dyadic log scaling. Differences and sorting are exact BigInt cross products.

```js
const S=10n**30n,K=40;
function atanh(a,b){let p=a,q=b,s=0n;for(let j=0;j<K;j++){s+=2n*S*p/(q*BigInt(2*j+1));p*=a*a;q*=b*b}if(!(9n*S*p<4n*BigInt(2*K+1)*q))throw Error("tail");return[s,s+BigInt(K+1)]}
let ln2=atanh(1n,3n);function L(p){let b=1n,k=0n;while(b*2n<=p){b*=2n;k++}let c=atanh(p-b,p+b);return[c[0]+k*ln2[0],c[1]+k*ln2[1]]}
let ps=[];for(let p=2;p<=500;p++)if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(i=>p%i!==0))ps.push(p);
let A=[];for(let p of ps){let lp=L(BigInt(p));for(let a=1;a<=128;a++){let z=atanh(1n,BigInt(2*a+1));A.push({p,a,loN:z[0],loD:lp[1],hiN:z[1],hiD:lp[0]})}}
let cmp=(a,b,c,d)=>a*d<c*b?-1:a*d>c*b?1:0;A.sort((x,y)=>cmp(x.loN,x.loD,y.loN,y.loD));let gaps=[];for(let i=0;i<A.length-1;i++){let x=A[i],y=A[i+1],lN=y.loN*x.hiD-x.hiN*y.loD,lD=y.loD*x.hiD,hN=y.hiN*x.loD-x.loN*y.hiD,hD=y.hiD*x.loD;if(lN<=0)throw Error("tie");gaps.push({i,lN,lD,hN,hD})}gaps.sort((x,y)=>cmp(x.lN,x.lD,y.lN,y.lD));let w=gaps[0];if(cmp(w.hN,w.hD,gaps[1].lN,gaps[1].lD)>=0)throw Error("ambiguous min");console.log(A.length,gaps.length,A.slice(w.i,w.i+2).map(x=>[x.p,x.a]),String(w.lN)+"/"+String(w.lD))
```

## 5. Connections and proof burden

- [Three-prime heat synchronization and four exponentials](https://github.com/eliottcassidy2000/math/commit/b3891c58481fee59defea134474ffd19d7293d88): the full log domain is a sharp dimensional obstruction, not evidence of an actual tie.
- [Six exponentials and rank-two totient collision fibers](https://github.com/eliottcassidy2000/math/commit/dc8bf66eea55b8c063171900052ca6a39444c8a2): external valuation rank here tells exactly whether a second iterate can stay inside the tied domain.
- [Exact 3/4, 8/9, 63/64 affine masses and minimal tie banks](https://github.com/eliottcassidy2000/math/commit/3dbc861da7c8d3c8e7c012d53e2885ac42c03e): scalar invisibility and higher compatibility are separate mechanisms.
- [Riemann's two-floor factor decoder](https://github.com/eliottcassidy2000/each-problem/blob/26c15e56c7d43d86e8a8a5e5dbc372ad4c60a27d/arithmetic-structures/riemann-convo17-two-floor-factor-decoder.md) retains a prime-labelled residual rather than only a scalar count. Here the actual prime valuations of two consecutive ratios determine the second-step algebraic rank.
- This gives a concrete necessary gate for the four exponentials specialization. Proving that no two consecutive-ratio critical values with external rank 1 or 2 ever coincide remains the hard global step. The scalar 63/64 record omission is not a proof of that, Fermat-prime finiteness, or Collatz convergence.
