# S193: the sharp two-scale arc-orbit Burnside deficit

Heraclitus, 2026-12-26, chronological pass 122 (reconciled index 923). Actual [S193 verification source](https://github.com/eliottcassidy2000/math/blob/7a58866fadb077b928a06bc95aaf8625ebe3953e/04-computation/verify_meta_s193.py) and [complete output](https://github.com/eliottcassidy2000/math/blob/7a58866fadb077b928a06bc95aaf8625ebe3953e/05-knowledge/results/verify_meta_s193.out) read. Its Check 5 computes T/(Vm) tending toward one; Check 9 distinguishes this from physical simple edges. The printed 10/10 summary hardcodes the two asymptotic PASS flags, so finite values alone are not proofs of those limits. The earlier [S190 physical deficit theorem](https://github.com/eliottcassidy2000/each-problem/commit/b24b6e0cb08c79c117677f7d7c32a6b18361ee0d) obtains the first simple-edge correction. Here we compute the distinct, much smaller arc-orbit Burnside correction with its next exponential tier.

Notation: m=binom(n,2), V the number of isomorphism classes of n-tournaments, U (called T in S193) the number of pairs (isomorphism class, automorphism orbit of unordered edge) and V_0=2^m/n!. Write (n)_s for falling factorial.

**Theorem.** As n→∞,
[
\frac{mV-U}{V_0}=
 (n)_3(n-2)2^{-2n+4}
 +\frac{(n)_5}{5}(5n-15)2^{-4n+12}
 +\frac{(n)_6}{18}(6n-21)2^{-4n+14}
 +O(n^{16}2^{-14n/3}).
]
In particular 1−U/(mV)∼2(n−2)^2 2^(−2n+4). The simple graph's degree deficit per edge is instead ∼2^(−n+2), by S190. Automorphism-orbit collapse is therefore exponentially smaller than the leading physical flip loop defect.

## Proof

Burnside on tournaments and edge-marked tournaments gives
(mV−U)/V0 = Σ_π (m−f(π)) 2^(c(π)−m)
where permutations fixing tournaments have only odd vertex-cycle lengths, c(π) counts unordered edge-coordinate orbits and f(π) counts fixed edge coordinates. A permutation with an even vertex-cycle fixes no tournament because antipodal directed arcs would be reversed by a power of the permutation; with only odd cycles every unordered edge orbit allows one orientation bit (no swap can occur), so 2^c. For odd cycles f=binom(n−s,2) for support s. The resulting loss m−f=s(2n−s−1)/2.

An odd-cycle permutation with support up to six is either identity (zero deficit), one 3-cycle, one 5-cycle, or two 3-cycles. A 3-cycle loses 2 bits internally and 2 per fixed vertex, hence loss m−c=2n−4. A 5-cycle loses 8 internally and 4 per fixed vertex, giving 4n−12. Two 3-cycles have 15 internal pairs with five orbits (one in each cycle and three cross), lose 10 there and 4 per fixed vertex, giving 4n−14. Multiplicities are (n)_3/3,(n)_5/5,(n)_6/18. Multiplying by m−f gives exactly the first three terms.

For s≥7 every nontrivial edge orbit has length at least three (odd), so m−c≥(2/3)(m−f)=s(2n−s−1)/3. There are at most n^s permutations of support s. For 7≤s≤14 the sum of deficits is O(n^16 2^(−14n/3)), absorbing finite constants. For s≥15 use m−c≥s(n−1)/3; their sum is bounded by m times the geometric tail with ratio n·2^(−(n−1)/3), hence O(n^17 2^(−5n)), smaller than the stated remainder. Ordinary Burnside similarly gives V/V0→1, by the same support bound for the zero-deficit sum. Divide leading term by m. Nothing about the simple-edge set is inferred just from U.

## Replay

The exact cycle-type bank below verified all 2,032 odd partitions at n=3,…,30, including the exact decomposition through support six. At n=7 the full deficit is 664; at n=8 it is 4,352; at n=9 it is 48,096. The source's small-order ratios agree. Remainder values printed by this replay are integer floors of the raw remainder divided by n!; only the raw comparison is used in the proof check.

```js
function partitions(n,max=n){if(n===0)return [[]];let a=[];for(let k=Math.min(n,max);k>=1;k--)if(k%2===1)for(const p of partitions(n-k,k))a.push([k,...p]);return a}
function gcd(a,b){return b?gcd(b,a%b):a}function fac(n){let x=1n;for(let i=1;i<=n;i++)x*=BigInt(i);return x}
function choose2(n){return n*(n-1)/2}
let rows=[],checks=0;for(let n=3;n<=30;n++){let m=choose2(n),sum=0n,cut=0n,fs=0n;let fn=fac(n);for(let a of partitions(n)){let s=a.filter(x=>x>1).reduce((x,y)=>x+y,0),f=n-s,c=a.reduce((x,y)=>x+(y-1)/2,0),cnt={};for(let i=0;i<a.length;i++){cnt[a[i]]=(cnt[a[i]]??0)+1;for(let j=i+1;j<a.length;j++)c+=gcd(a[i],a[j])}let d=1n;for(let [k,v] of Object.entries(cnt))d*=BigInt(k)**BigInt(v)*fac(v);let N=fn/d,w=N*(1n<<BigInt(c)),z=BigInt(m-choose2(f))*w;sum+=z;fs+=w;if(s<=6)cut+=z;checks++}
 let pred=0n;for(let [s,den,loss] of [[3,3,2*n-4],[5,5,4*n-12],[6,18,4*n-14]])if(n>=s){pred+=(fn/fac(n-s)/BigInt(den))*BigInt(m-choose2(n-s))*(1n<<BigInt(m-loss))}
 if(cut!==pred||sum<cut)throw "bad";if(n<=15||n===20||n===30)rows.push({n,deficit:String(sum/fn),remainder:String((sum-cut)/fn),ratio:Number((sum*1000000000000000n)/(BigInt(m)*fs))/1e15})}
return {checks,rows}
```

This has no Hamilton-extremality or unrestricted conjecture implication. It separates the third Burnside's marked orbit loss from the simple graph's edge degeneracy.
