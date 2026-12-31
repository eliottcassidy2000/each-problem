# Transfer 1901 — S587 exact prime-power set-cover law for denominator shields

Actual source [S587 fold-divisibility sieve](https://github.com/eliottcassidy2000/math/blob/fcbff32ff8107621d28e730eb8b00b5ba4529c74/05-knowledge/hypotheses/HYP-2122-lrc-fold-divisibility-sieve.md). It identifies a speed divisible by pair sum D as a shield of every D-clock. The following sharpens the combinatorial cost of shielding an entire denominator bank while preserving a marked n-clock.

Suppose n≥3, and let B be a finite set of positive demanded divisors D with n∤D (otherwise shielding D while forbidding speeds divisible by n is impossible). A shield bank W must cover every D∈B by some w with D|w, while n∤w for all w. For each prime power p^e||n, define missing-power set

F(D)={p|n: ν_p(D)<ν_p(n)}.

Each F(D) is nonempty. Then the exact minimal number of shields is the minimum cardinality of a hitting set H of primes meeting every F(D).

**Proof.** Every admissible w lacks at least one required prime power p^e. Choose one such p per w. If D|w then D also lacks that power, so the chosen primes cover every demanded F(D). Conversely let L=lcm(B), H a hitting set. For each p∈H choose shield w_p=L/p^max(0,ν_p(L)−ν_p(n)+1). It lacks p^e and contains every D whose F(D) contains p. The bank covers all demands. Duplicate or redundant shields can be removed and the lower bound forces equality at optimum. This is an exact finite set-cover reduction on the primes of n, not a bound on actual runner height or a complete LRC proof.

In particular for B={2,…,n−1} the answer is exactly ω(n). If n is prime, one shield lcm(B) suffices and some shield is necessary. If composite, the demands n/p for distinct primes p|n have F(n/p)={p}, forcing every prime in the hitting set. Thus two maximal proper divisor clocks cannot share a shield unless it is divisible by n; this is the private-owner constraint on the actual integer multiple. The converse proves ω(n) shields suffice. At n14 one can shield every smaller denominator with just TWO arbitrary large speeds and keep the 14-grid unshielded; merely counting the number of low shields cannot certify a tight row.

**Exact height refinement for two-shield n14.** The only maximal under divisibility demands are 7,8,9,10,11,12,13. A shield A covering 7 must be odd; a shield B covering 8 must have no factor 7. All even demands then force 120|B. Each of 9,11,13 can be assigned to either A or B, so the minimum height of a two-shield cover is the least max of the eight pairs of lcms below:
```
(A,B) = (7,51480),(63,17160),(77,4680),(693,1560),
        (91,3960),(819,1320),(1001,360),(9009,120).
```
Hence the unique assignment attaining the optimal largest shield 1001 has pair (1001,360) at the minimal lcm representatives. Other witnesses at the same height may use multiples of 360; no uniqueness of actual bank beyond the optimal assignment is claimed. Both speeds avoid divisibility by 14. This is a precise small-prime/physical height tradeoff, not proof of a low LRC margin.

Independent finite hitting-set replay n=3…150:
```js
function primes(n){let p=[];for(let d=2;d<=n;d++)if(n%d===0){p.push(d);while(n%d===0)n/=d}return p}
function val(n,p){let e=0;while(n%p===0){n/=p;e++}return e}
for(let n=3;n<=150;n++){
 let ps=primes(n),sets=Array.from({length:n-2},(_,i)=>i+2).map(d=>ps.reduce((m,p,j)=>m|((val(d,p)<val(n,p)?1:0)<<j),0));
 let min=Infinity;for(let m=0;m<2**ps.length;m++)if(sets.every(x=>x&m)){let bits=m.toString(2).replaceAll("0","").length;min=Math.min(min,bits)}
 if(min!==ps.length)throw Error([n,min])
}
```

Archive lenses: [maximal-divisor cover arithmetic](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) keeps prime-factor return clocks separate; [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) distinguishes divisibility from a shared witness; [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separates abstract cover cardinality from physical speed height. Erdős's [prescribed-denominator blocker construction](https://github.com/eliottcassidy2000/each-problem/commit/a95248b37492d1af9672bf7642ef04fa9b9c6ecf) uses the same maximal-prime-power obstruction, with additional safe-phase residue choices. This theorem gives the exact bare divisibility cost prior to that phase-constrained optimization. No unrestricted LRC result.
