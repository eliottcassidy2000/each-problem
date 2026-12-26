# Pass 506 — complete all-order single-replacement first-gap classification

Source [Death-star S59d/THM-1258](https://github.com/eliottcassidy2000/math/commit/a26fc6391dbeb3b44f363b79698ea61773c25da0), read including its three lemmas and proof-backed e-channel scan. It establishes the N=2311 canonical example and seeks the remaining completeness seal. [Pass 504](https://github.com/eliottcassidy2000/each-problem/commit/e23ac2adaea5b494491f773d9ce5cb0f088f9363) proves the canonical gate for every N and D, and [Pass 505](https://github.com/eliottcassidy2000/each-problem/commit/f4613ebf0e10564ea04e2401e1198cecccdebcc3) proves the complete high-defect gate i>N/2. Here we close the complementary half **i≤N/2**. Together the two theorems classify all single replacements for every N≥4 and unbounded replacement x. An unrestricted N-speed spectrum theorem is not asserted.

## Theorem

Let N≥4, 1≤i≤N, x>N, B={1,...,N} minus {i}, and V=B∪{x}. Define the first gap as (1/(N+1),2/(2N+1)). Then M(V)=max_t min_v ||vt|| lies in the first gap exactly when

```
 i > N/2,  x=D i,  D integer≥2,
 s=N−i,  b=min{j>s:gcd(j,i)=1},
 D(s+1/2)<b<D(s+1).
```

In that case its exact value is D/(Di+b). All high-defect conditions are proved in Pass 505. For i≤N/2 we prove the stronger statement M≥2/(2N+1), with just two exceptions (N,i,x)=(4,2,7),(5,2,9) which have M=1/5 and 1/6 respectively. Neither exception lies in the open gap.

## 1. The genuine second multiple supplies a positive-width safe interval

Write Q=2N+1, θ=2/Q, δ0=1/(iQ). For i≥2, let r/i be any reduced fraction with 0<r<i. In the Farey sequence of order N, its left and right neighbors have denominators b′ in (N−i,N]. On either side move distance δ from r/i toward the neighbor. Its residual is E=1/i−b′δ. Since the missing i≤N/2, the speed 2i is present.

Exactly as in Pass 505's unimodular basis, expand any (v,k), v∈B, as the integer combination of the neighbor vector and (i,r). Both coefficients positive cannot occur since b′+i>N; both nonpositive cannot occur since v>0. If the neighbor coefficient is nonzero, the modulus of the resulting error is at least E (opposite signs or a zero coefficient). If it is zero then v is a positive multiple of i, not i itself, so its error is at least 2iδ. Hence
```
 min_{v∈B} ||vt|| = min(E,2iδ)
```
throughout that cell: the lower bound applies to every integer k, and neighbor and 2i give the matching upper bounds.

Consequently both signs of δ0 are safe for B at height θ, since E≥(Q−N)/(iQ)≥2/Q. More generally the entire interval
```
 δ0 ≤ δ ≤ δ1=(Q−2i)/(i b′ Q)
```
is safe (and lies in the specific cell). The case i=1 uses the right neighbor of 0/1 with b′=N and interval t=δ0..δ1: all v=2,...,N satisfy 2δ≥θ and Nδ≤1−θ. This has exactly the same length formula.

## 2. Most x are handled by one named phase at δ0

For i≥2 let g=gcd(x,i), k=i/g. As r ranges over units modulo i, the residue x r/i ranges over all unit fractions with denominator k. Surjectivity follows by lifting modulo prime powers, choosing a unit at the primes not in k, and CRT.

If k≥3, choose r whose residue is +1/k or −1/k. At fixed +δ0 the two x-phases have circular separation min(2/k,1−2/k). This is strictly greater than 2θ: for k=3 or 4 use N≥2i≥2k; for k≥5 use k≤i≤N/2. They therefore cannot both lie in the one open θ-bad arc of width 2θ. At least one is safe. No large-x cutoff is used in this branch.

If k=1, put D=x/i, a positive integer ≥3. The x-phase at the displaced point is D/Q modulo one, including the i=1 boundary. Unless it is already safe, D modulo Q belongs to {0,1,Q−1}, and hence D≥Q−1=2N. If k=2, D=x/i is a half-integer with nonintegral fractional part. For every unit r, x-phase is 1/2+D/Q modulo one. Unless already safe, D is within 2 of Q/2 modulo Q; since x>N, D>2, so D≥N−1/2. These two cases capture all remaining large-x risk.

## 3. Interval absorption closes the large-x risks

Choose the smallest b>s=N−i coprime to i, which is a neighbor denominator for a suitable unit r (i=1: b=N). The θ-safe interval in section 1 has length (Q−2i−b)/(i b Q). Consequently the added x=D i must have a safe point on that interval whenever
```
             D ≥ 4b/(Q−2i−b).
```
Indeed otherwise the interval would be contained in one open bad arc of the x-speed, of length 2θ/x; at or above this cutoff this is impossible, including equality.

If φ(i)≥4, the maximum cyclic gap between units modulo i is at most i−φ(i)+1≤i−3. Hence b≤N−3. Because Q−2i≥N+1, the right side is ≤N−3, less than both risk thresholds. If N≥2i+4, even b≤N gives the cutoff at most 4N/5≤N−1/2.

The only remaining i with φ(i)<4 are 1,2,3,4,6, and only N from max(4,2i) to 2i+3. The following exact cutoff table shows that the branch k=1 always closes and branch k=2 closes except the three pairs marked * (i=2,N=4,5,7). k=2 cannot occur for odd i.

| i | N in order | cutoffs 4b/(Q−2i−b) |
|---:|---|---|
|1|4,5|16/3,5|
|2|4,5,6,7|6*,10*,5,7*|
|3|6,7,8,9|16/3,5,7,14/3|
|4|8,9,10,11|5,7,14/3,6|
|6|12,13,14,15|14/3,11,22/3,11/2|

For those three pairs all x≥12,20,14 respectively are absorbed. The remaining 27 x give the following exhaustive pair-sum maxima, in order starting at x=N+1:
```
N=4: 2/9,2/7,1/5,2/7,1/4,2/7,2/7
N=5: 2/9,2/11,2/9,1/6,2/9,3/16,2/9,2/9,2/9,2/9,1/5,2/9,2/11,2/9
N=7: 2/11,2/13,2/11,2/15,2/11,3/20
```
Only x=7 and 9 in the first two rows fall below θ, and both equal the floor. The pair-sum candidate rule follows from the active tent slopes or a single tent peak. An alternative upper bound for those two is direct: if h>floor the only missing Farey fraction is 1/2; at distance δ the base forces 1/20<δ<1/10 for N=4 and 1/24<δ<1/15 for N=5. Respectively the x phase 1/2+7δ or 1/2+9δ is strictly closer to an integer than the floor on that interval. Reflection covers the other side. The proof for all lower indices is complete, including all x unbounded.

## Replay and finite controls

The following independent pair-sum scan proves the small table exactly; all positive candidate denominators are sums of two speeds, including self-pairs, and reflection restricts to half a circle.

```js
function best(N,i,x){
 let V=[];for(let v=1;v<=N;v++)if(v!==i)V.push(v);V.push(x);
 let h=0,z=1;
 for(let u of V)for(let v of V){
  let d=u+v;
  for(let a=1;2*a<=d;a++){
   let n=Math.min(...V.map(w=>{let r=w*a%d;return Math.min(r,d-r)}));
   if(n*z>h*d){h=n;z=d;}
  }
 }
 return [h,z];
}
for(let [N,lim] of [[4,12],[5,20],[7,14]]){
 let rows=[];for(let x=N+1;x<lim;x++){
  let [h,z]=best(N,2,x);
  if(h*(2*N+1)<2*z && h*(N+1)>z)throw Error("gap");
  rows.push([x,h,z]);
 }
 console.log(N,rows);
}
```

## Implications and boundaries

This removes every one-replacement shape at N=13 below the already known 3/41, every nonmember single-replacement order in the historical scans, and classifies all higher primorial rungs including noncanonical high defects. It does not remove two-replacement, bordered, or arbitrary normalized sets. D=9 at N=30031 follows directly from Pass 504: q=30030 first missing prime 17, M=9/(9·30030+17)=9/270287. The source's finite e-channel calculation is no longer necessary for canonical gate completeness. S59d's result at N2311 is likewise independently explained by the exact formula.

Two separated observer registers in the [Collatz signed wedge atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-signed-table-overlap-and-return-quotient-spectrum.md) motivate distinguishing the surviving neighbor and the retained 2i multiple, rather than assuming every residue cylinder is equal. The peer [three-killer auxiliary-runner witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798284410013949) similarly uses actual physical placement instead of a scalar mean. Here the gcd splitting of x into k≥3, k=1, k=2 isolates exactly the difficult small phase bank. Next pursue two missing indices, where a Farey cell may have both endpoints removed, so the two-register proof genuinely needs extension. No Collatz proof or unrestricted spectrum result.

**Independent control:** using the exact interval-intersection algorithm of [Pass 503](https://github.com/eliottcassidy2000/each-problem/commit/cbcff42f8ad210e58bdc44dae671b216093addf5) on only i≤N/2, all 1,223 bases for N=4..70 have positive top-safe intervals. The maximum absorption cutoff is 171. All 18,411 replacement checks produce exactly the two below-top exceptions (4,2,7) and (5,2,9), both at the floor, and zero first-gap cases. This is an independent finite check, not a substitute for the all-order argument above.
