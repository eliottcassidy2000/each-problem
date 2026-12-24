# Transfer 5395–5397: Logarithmically many adaptive reads for circuit lengths

[Manifest entries 5395–5397](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L5397-L5399).
- [S332's two odd-coordinate origins](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/ODD_COORDINATE_PREDECESSORS.md) distinguish a clean conjugacy of an arithmetic map from preservation of native tournament multiplication.
- [S333's smooth-antichain marked compiler](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/ABSOLUTE_MARKED_TARGETS.md) gives a short exact marked representation without justifying deletion of its marks.
- [S334's two-hub target trap](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/target/LOCAL_RESIDUE_TRAP.md) has a global escape despite every tested one-letter edit failing. It is a reminder to change the permissible operation, not to extrapolate local stagnation.

The [abstract-structures atlas](https://github.com/eliottcassidy2000/abstract-structures#readme) distinguishes an observer from a native operation. In the arbitrary exterior-wiring model of [Lagrange's length signature](https://github.com/eliottcassidy2000/math/commit/12568bb7c713bfa06d8aafc83d7a4c8490e9c8d9), here is the next step after [parallel star probes](https://github.com/eliottcassidy2000/each-problem/commit/36d7f36ee540d8eaf1a57fb0fe746be0c75a045b): change the *reference exterior permutation itself* between rounds. The result is a zero-error randomized decoder, logarithmic in expected reads for every resolved starting state. It uses adaptive marked exterior wiring, not a fixed physical tournament.

## Bisection without knowing the order

Start with the identity exterior read, using binary-separated exterior lengths to recover each cycle's label set and its internal length, plus the detached lengths. Maintain the actual current exterior permutation pi and the sets of cycles of sigma*pi; sigma is the unknown interior permutation. At each round, in every nonsingleton cycle choose any fixed anchor and choose its partner independently uniformly from the other labels in that cycle. Simultaneously right-multiply pi by the disjoint transpositions on these pairs. Right multiplication swaps successors. Within a directed cycle any such swap splits it into two; it never merges previously separated cycles. Query the new exterior permutation and retain each resulting label set.

The algorithm stops at singleton cycles: then sigma*pi=id, so sigma=pi^(-1), and the singleton at output j reveals the internal length L_(pi(j)) after subtracting its exterior mark. Detached lengths were already recovered at the first query. There is no inference from a guessed order and no probability of a wrong answer.

For later reads with maximum current cycle size m, only use binary positions *within* each old group. Number the old groups g≥1, and give their exits locally distinct weights 1,2,4,...,2^(|g|−1) in units of M, where M exceeds total internal length. Add 2^m g units to each of the two chosen outlets (to the only one if the old group is a singleton). Each child contains exactly one chosen outlet, so the quotient by M is 2^m g plus its exact local subset mask; its remainder is the length sum. Thus marks can shrink exponentially with the largest *current* group, not with n in every round. They may still be exponential in n on early queries.

## Quantitative read bound

For a fixed cyclic orientation and a uniform partner the two split sizes are d and m−d, with d uniform on {1,...,m−1}. For integer s≥2 use the potential Phi_s=sum_(current cycles C) binom(|C|,s). A size-m cycle contributes after one split in expectation

    2 binom(m,s+1)/(m−1) ≤ [2/(s+1)] binom(m,s).

The equality is the binomial summation over all d. If m<s, its contribution stays zero. Therefore after t simultaneous rounds the probability that any cycle has size at least s is at most binom(n,s)(2/(s+1))^t. In particular s=3 gives a failure bound binom(n,3)2^(−t), with at most one more round to finish once all remaining cycles have size at most two. Expected reads are at most 3 log_2 n+O(1), including the initial read. The bound is uniform in the unknown original permutation and path lengths. The deterministic worst bound remains n reads. A single original n-cycle needs at least ceil(log_2 n) splitting rounds in this protocol even with known order if the lengths are arbitrary: descendants at most double, and its successive observed internal sums form nested partitions (the parent input set is pi_old(parent), split into pi_new of its two children). Old sums cannot add rank beyond the current partition.

One can slightly improve the leading upper constant by taking p>2 nonintegral and potential f(m)=Gamma(m+1)/Gamma(m+1−p) for m≥ceil(p), zero below. For m≥ceil(p), telescoping the difference of the corresponding falling factorial of degree p+1 gives sum_(d=ceil(p))^(m−1) f(d) ≤ ((m−p)/(p+1)) f(m). The same conditional contraction gives expected reads ≤[p/log((p+1)/2)] log n+O_p(1); the remaining small cycles take a bounded number of deterministic rounds. The explicit choice p=10/3 gives a constant below 4.312 for natural log. This is an upper bound on read count, not a claim of optimality or of polynomial physical marking cost.

## Replay

```js
console.log((function(N){
let count=0,reads=0,peak=0,seed=3043;
function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m;}
for(let n=1;n<=N;n++){
const I=Array.from({length:n},(_,i)=>i),L=I.map(i=>1+(37*i*i+23*i+13*n)%73),M=20+L.reduce((a,b)=>a+b,0);
function read(s,p,mark){
 const seen=new Set(),out=[2,7];
 for(const i of I)if(!seen.has(i)){let j=i,q=0,h=0;do{seen.add(j);q+=mark[j];h+=L[p[j]];j=s[p[j]]}while(j!==i);out.push(M*q+h)}
 return out.reverse().map(x=>[Math.floor(x/M),x%M]);
}
function run(s){
 count++;let iterations=1,p=I.slice(),base=read(s,p,I.map(i=>2**i));
 let F=base.filter(([q])=>!q).map(z=>z[1]).sort();if(F.join()!=="2,7")throw Error("detached");
 let groups=base.filter(([q])=>q).map(([q,h])=>({V:I.filter(i=>q>>i&1),h}));
 while(groups.length<n){
 let R=2**Math.max(...groups.map(g=>g.V.length)),mark=I.map(()=>0),p2=p.slice();
 for(let g=0;g<groups.length;g++){let V=groups[g].V, a=V[0],b=V.length>1?V[1+rnd(V.length-1)]:a;
 [p2[a],p2[b]]=[p2[b],p2[a]];
 for(let j=0;j<V.length;j++)mark[V[j]]=2**j+(V[j]===a||V[j]===b?R*(g+1):0);
 }
 let res=read(s,p2,mark);
 groups=res.filter(([q])=>q).map(([q,h])=>{const V=groups[Math.floor(q/R)-1].V,mask=q%R;return {V:V.filter((_,i)=>mask>>i&1),h}});
 p=p2;iterations++;
 }
 for(const g of groups){const j=g.V[0],i=p[j];if(g.h!==L[i]||s[i]!==j)throw Error("bad decoder")}
 reads+=iterations;peak=Math.max(peak,iterations);
}
function gen(a,U){if(!U.length)run(a);else for(const x of U)gen(a.concat(x),U.filter(y=>y!==x));}gen([],I);
}
return {count,reads,peak};
})(7));
```

The deterministic seeded replay verifies all 5,913 permutations through seven ports with unequal integer path lengths and detached lengths 2 and 7. It makes 23,251 reads, versus 26,969 for the previously published parallel-star replay through the same port order (the decoders use different length fixtures, but their read counts do not depend on those lengths). The analytic probability estimate uses the stated genuinely uniform partners, not the seeded replay as a source of randomness.
