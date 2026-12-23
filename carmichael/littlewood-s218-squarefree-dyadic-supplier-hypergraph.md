# S218: dyadic totient repair as a weighted prime-support hypergraph

Status: PROVED for every squarefree odd part, exact fibre generating function, complete finite-precision dynamic algorithm, and elementary exclusion of singleton fibres with v₃(target)<3. No claim to resolve general Carmichael or Sierpiński/Riesel.

Primary source [S218 dyadic repair for one odd prime](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/totient/DYADIC.md), [S218 Smith/repunit provenance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session218_smith_repunit_totient_20261107/README.md), [S14's Carmichael map](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_carmichael_chamber_20261107/CARMICHAEL_MAP.md). S218 handles single odd prime. This extends the same support bookkeeping to genuinely coupled prime sets.

## 1. Exact generating function with nilpotent prime marks

Let m be squarefree odd, P its prime set. Use a commuting variable x_p per p∈P with x_p²=0, and x_d=∏_{p|d}x_p for squarefree d|m, x_1=1. For each odd prime r with r−1=2^j d, d|m odd (j≥1), include factor

    1 + t^j x_d + [r∈P] t^j x_d x_r.

(The bracket term is exponent two of r; r∤d automatically.) Let the product over these primes be G(t,x), formal in t; at each finite degree only finitely many primes matter. Then

    Σ_{a≥0} # {n: φ(n)=2^a m} t^a
       = [x_m] ((2−t)/(1−t)) G(t,x).

Proof: for an odd prime dividing the input, φ(r^e)=r^(e−1)(r−1). Since the odd target is squarefree, e=1 or e=2 with r∈P, and all odd primes supplied by r−1 must lie in P. The three choices in the factor are no occurrence, e=1, or e=2. Nilpotence discards overlapped prime supplies, and extracting x_m forces every required odd prime exactly once. The 2-part of input has two choices at zero exponent of target (1,2), one choice at each positive exponent, giving 2+t+t²+... . This counts integer sources exactly, not just possible dyadic heights. No knowledge of complete Fermat-prime list is needed at finite truncation; Fermat primes give d=1 factors.

With degree cap a, enumerate candidates r=2^j d+1 for 1≤j≤a and d|m, using exact primality; run bitmask-polynomial DP of O(2^|P| a times number-of-candidates) coefficient additions (the finite prime tests are separate). The nilpotent prime-supply masks form a tensor-style constraint, but shared supplier r is used once, not independently in each factor.

## 2. A shortest weighted hypergraph partition computes first repair

For nonempty B⊆P, let b=∏B. Define w(B) as the minimum of:
- j≥1 with 2^j b+1 prime (if exists);
- j=v₂(r−1) when r is the largest prime of B and (r−1)/2^j=b/r.

The second possibility corresponds to input r², supplying r and the other primes of B. An undefined minimum is infinity. Then first repair height

    δ(m)= min over set partitions Π of P of Σ_{B∈Π} w(B),    δ(1)=0.

A finite degree cap handles infinity without assuming any prime-producing sequence. Empty supplier blocks are irrelevant for the minimum since their costs are positive. A supplier cannot be duplicated among disjoint nonempty blocks: for a given r its exponent-one block d and exponent-two block rd overlap whenever d>1; if d=1 only exponent-two supplies a nonempty block. Therefore any chosen finite weighted partition comes from distinct odd primes. Conversely every totient source produces exactly such a partition of nonempty supplier blocks, with possibly additional positive costs in empty blocks/2-part. This is the stated exact minimum. Once finite, δ is a true threshold, since increasing the input 2-power repairs every higher exponent.

Consequently δ(m_1 m_2)≤δ(m_1)+δ(m_2) for coprime squarefree odd m_i, when the right side is finite. Joint supplier edges can strictly beat independent repairs. In particular δ(3)=1, δ(7)=2, but δ(21)=1 because 43 prime and also 7² supplies 21. At a=1 the full fibre of 42 is {43,86,49,98}. δ(903)=1 via 43², even though 2·903+1=1807=13·139 is composite. Its fibre at target 1806 is exactly {1849,3698}. These are the same named primes 3,7,43 in Carmichael's forcing chain, now in a very concrete opposite-direction repair map. No inference about Fermat or Riesel infinitude follows.

For m>1, δ(m)=1 iff either 2m+1 is prime or m=r(r−1)/2 for an odd prime r with v₂(r−1)=1 (and m squarefree). This follows because every nonempty block costs at least one; a single cost-one block must supply all target primes. In the second case r is necessarily the largest prime of m.

## 3. Elementary singleton obstruction and the forced-prime spine

If φ(n) has a unique input, n has v₂(n)≥2: otherwise multiply/divide by 2 without changing phi. Force 3²|n: if 3 absent, replace a factor 2 of n by 3, preserving phi; if 3 occurs exactly once, remove it and multiply by 2. Now force 7²|n: if 7 absent, replace one factor each of 2,3 by 7 (phi ratio 6); if 7 occurs once, remove it and multiply by 2·3. Similarly force 43²|n by replacing one factor each of 2,3,7 by 43, or the reverse. These moves are valid because the known powers are at least squared and p−1 is the product of the retained primes, exactly once. The three forced odd squares supply φ factors 6,42,1806. Thus v₃(φ(n))≥3, v₇(φ(n))≥2, and v₄₃(φ(n))≥1. This is a direct elementary portion of the classical Carmichael-Klee mechanism already credited in S14, not new literature priority.

In particular **every nonempty fibre with squarefree odd part has at least two inputs** (indeed every target with v₃<3 does). This is a useful scoped Carmichael statement and simultaneously separates empty, singleton and multiple fibres. The hypergraph partition formula gives every finite squarefree-odd-part fibre; the above direct exclusion does not need finite checking. General Carmichael remains open.

## 4. Checks

656 exact whole-fibre-count comparisons for every squarefree odd m≤201 and a=0..7. One enumerates the nilpotent supplier factors; the independent inverse recurses on primes r with r−1 dividing the target and their allowed exponents, then handles the 2-part. Agreement exact. Examples of δ (searched through12): m=3,5,7,11,13,17,19,21,33,35,39,55,77,91,105,903 give 1,1,2,1,2,3,6,1,1,1,1,1,3,4,1,1 respectively. m=19 reproduces the old 38×32 repair via 2^6·19+1 prime. The m=903 fibre counts at a=1..6 are 2,5,11,17,32,46. These are complete finite coefficients, not estimates of eventual growth.

```js
function isprime(n){if(n<2)return false;if(n%2===0)return n===2;for(let p=3;p*p<=n;p+=2)if(n%p===0)return false;return true}
function sf(m){let p=[];for(let q=3;q*q<=m;q+=2)if(m%q===0){m/=q;if(m%q===0)return null;p.push(q)}if(m>1)p.push(m);return p}
function fibers(ps,a){let c=ps.length,M=1<<c,prod=Array(M).fill(1);for(let s=1;s<M;s++){let v=s&-s;prod[s]=prod[s^v]*ps[31-Math.clz32(v)]}let primes=new Set;for(let d of prod)for(let j=1;j<=a;j++){let p=2**j*d+1;if(isprime(p))primes.add(p)}let dp=Array.from({length:M},()=>Array(a+1).fill(0));dp[0][0]=1;for(let p of primes){let j=0,d=p-1;while(d%2===0){d/=2;j++}let s=prod.indexOf(d);let k=ps.indexOf(p),next=dp.map(x=>x.slice());for(let t=0;t<M;t++)if(!(s&t))for(let b=0;b+j<=a;b++){next[t|s][b+j]+=dp[t][b];if(k>=0&&!(t>>k&1)&&!(s>>k&1))next[t|s|1<<k][b+j]+=dp[t][b]}dp=next}let g=dp[M-1];return g.map((v,i)=>2*v+g.slice(0,i).reduce((x,y)=>x+y,0))}
function inverse(n){let ds=[];for(let d=1;d*d<=n;d++)if(n%d===0){ds.push(d);if(d*d!==n)ds.push(n/d)}let primes=ds.map(d=>d+1).filter(p=>p>2&&isprime(p)).sort((a,b)=>a-b);let count=0;function rec(i,r){if(i===primes.length){let x=r;while(x%2===0)x/=2;if(x===1)count+=(r===1?2:1);return}rec(i+1,r);let p=primes[i],f=p-1;while(r%f===0){rec(i+1,r/f);f*=p}}rec(0,n);return count}
let checks=0;for(let m=1;m<=201;m+=2){let ps=sf(m);if(!ps)continue;let a=7,g=fibers(ps,a);for(let j=0;j<=a;j++){let f=inverse(m*2**j);if(f!==g[j])throw Error([m,j,f,g[j]]);checks++;}}
let examples=[];for(let m of [3,5,7,11,13,17,19,21,33,35,39,55,77,91,105,903]){let ps=sf(m),g=fibers(ps,12);examples.push([m,g.findIndex(x=>x>0),g.slice(0,7)])}console.log({checks,examples})
```

Three archival themes meet: S14's rooted Carmichael chamber (empty versus singleton), S218's dyadic repair/Smith bases (prime multiplicities rather than digit coincidence), S214's directed-triangle bootstrap hypergraph (coupled named supports, not additive marginal charges). Shannon's S164 Zsigmondy decoding of prime-factor multisets is a useful comparison: here the support partitions are exact even when labels share one prime supplier; no inferred numerical equivalence. Future target: exploit fixed-base Smith constraints on these compatible prime-supplier partitions, instead of the almost-universal moving-base classification.
