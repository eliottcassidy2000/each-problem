# Transfer 2230: exact distinct-unit Schur-sum conductor and complete valuation histogram

Pinned [THM-521 seam-arity law](https://github.com/eliottcassidy2000/math/blob/08e63acfb924cd1c955d0fab49e817feac332b03/01-canon/theorems/THM-521-seam-arity-law.md) read. The elementary source distinction (all k units sum out of level iff p=2 and k even; diagonal k·a escapes iff p|k) is correct. Replace the yes/no seam by the literal full distribution, including sampling without replacement where the arity controls the exact recovered precision. This concerns modular additive constraints, not an ordinal or prime-existence proof.

## 1. Distinct unit residues: exact conductor

Let p prime, h≥1, m=φ(p^h). For 0≤k≤m let A_k(s) count k-element subsets of U=(Z/p^hZ)^× whose sum is s mod p^h. In particular the residues are distinct (unordered), so independence is not assumed. Put R_0=binom(m,k), and for d=1,..,h define
R_d=[z^k] (Σ_{j=0}^{p−1} (−z)^{j p^(d−1)})^{p^(h−d)}.
Then the entire exact integer histogram is
A_k(s)=p^(−h) Σ_{d=0}^h R_d c_(p^d)(s),
where c_q is the Ramanujan sum and c_1=1. Its *least positive additive period* is exactly
p^min(h,1+v_p(k)),
taking v_p(0)=∞. Thus it is uniform among lifts of each residue mod this sharp precision, but not at a smaller precision. For p∤k only mod p affects the residue histogram, no matter how large h; more p-adic divisibility of the arity preserves exactly the additional address digits.

Proof. For an additive character of conductor p^d, summing that character over all k-subsets is the k-th elementary symmetric function of the character values on U. Reduction of U to units modulo p^d is surjective with each fiber size p^(h−d). All primitive p^d roots are traversed once per fiber and
∏_{u∈(Z/p^dZ)^×}(1+z ζ^u) = [1−(−z)^(p^d)]/[1−(−z)^(p^(d−1))] = Σ_{j=0}^{p−1}(−z)^{j p^(d−1)}.
The trivial character gives binomial(m,k). Fourier inversion grouped by conductor gives the Ramanujan formula. In the displayed power, every monomial of degree k has the same sign (−1)^k. The bounded digits j=0..p−1 fill every integer from 0 through (p−1)p^(h−d), so R_d≠0 precisely when p^(d−1)|k (with 0≤k≤m). No cancellation can hide a conductor. The greatest surviving conductor is p^D with D=min(h,1+v_p k), and every character at that conductor is nonzero. Translation by p^D fixes the entire histogram; translation by a smaller positive integer cannot preserve its Fourier coefficient at a primitive p^D character. The same constant-bin formula covers k=0 (delta at zero) and k=m (one full subset).

The histogram at any fixed precision for a composite modulus N is similarly explicit:
Fourier coefficient at conductor d|N is [z^k] (∏_{u∈U_d}(1+z ζ_d^u))^(φ(N)/φ(d)); for d>1 this inner product is Φ_d(−z) and for d=1 it is 1+z. Group by Ramanujan sums and invert modulo N. Unlike the prime-power case, for composite conductors polynomial coefficient cancellations can matter; the sharp period theorem here is prime-power only.

Independent exact DP replay of all k=0..φ(p^h) across p^h=2,4,8,16,32,3,9,27,5,25,7,49 gave 141 complete histograms with zero period errors; both derivations used no floating arithmetic. Reproducible period check:

```js
for(let [p,h] of [[2,1],[2,2],[2,3],[2,4],[2,5],[3,1],[3,2],[3,3],[5,1],[5,2],[7,1],[7,2]]){
 let N=p**h,U=Array.from({length:N},(_,i)=>i).filter(x=>x%p),m=U.length,A=Array.from({length:m+1},()=>Array(N).fill(0n));A[0][0]=1n;
 let j=0;for(let u of U){j++;for(let k=j;k>=1;k--)for(let s=0;s<N;s++)A[k][(s+u)%N]+=A[k-1][s]}
 for(let k=0;k<=m;k++){let v=k,b=0;if(!v)b=h;else while(v%p===0){b++;v/=p}let predict=p**Math.min(h,b+1),actual=1;
 while(actual<N&&!A[k].every((x,i)=>x===A[k][(i+actual)%N]))actual*=p;if(actual!==predict)throw Error([p,h,k,actual,predict]);}
}
```

## 2. With replacement: literal Hensel-layer mass

If instead a_1,..,a_k are independent uniform p-adic units, the pushforward sum has, for every j≥1,
P(v_p(Σa_i)≥j)=[1+(−1)^k/(p−1)^(k−1)]/p^j.
Modulo p the count of zero sums is ((p−1)^k+(p−1)(−1)^k)/p by the additive character sum Σ_{x≠0}χ(x)=−1. Once the first residue digits give zero, the remaining summed digits are uniform (fix all but one unit and vary its higher digits), giving p^{−(j−1)} for the further j−1 zeros. The same statement for finite prime powers holds to j≤h. Thus the mass at exact layer j≥1 is the tail difference, and the layer0 mass is 1 minus j=1 tail. At p=2 odd k gives no exit from unit level, even k gives tail 2^(1−j), so its seam is not merely a congruence existence rule but exact geometric higher-valuation mass. At odd p, even arity is not a prohibition, and exact positive mass is retained. All-integer full Schur laws of the source remain valid if summands are required distinct but their *residues* may repeat: take the original residue witness and disjoint positive lifts. This differs from the sampled-without-replacement residue law above.

Three archive lenses: [Lucas/Mersenne separate clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) preserve separate conductor factors; [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) keeps the actual lifted coordinate; [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) isolates valuation loss rather than a residue coincidence. Independently audited exact coefficient argument and exact 141-histogram replay. Previous transfer establishes all finite-height strong-witness cutoffs without invariance; this distribution law is complementary, not a new proof of the external ordinal classification or the linear R(n,2) bound.

## 3. Strict valuation strata in the distinct-residue model

Write R_d=(−1)^k B_d for d≥1, and B_(h+1)=0. For 0<k<m, B_d strictly decreases through its nonzero conductor range. Indeed each bounded-digit tuple counted by B_(d+1) gives a tuple for B_d by repeating every digit p times. When B_(d+1)>0 and 0<k<m, a nonconstant-within-block tuple exists outside this image: from a repeated tuple shift one unit from a positive entry to an entry below p−1 (in a partially filled block or between all-zero and all-full blocks). This keeps the bounded sum and breaks repetition. When B_(d+1)=0 and B_d>0 strictness is automatic.

For t=v_p(s) capped at h, Ramanujan values give f_t=A_k(s)=p^(−h)[R_0+Σ_{d≤t}φ(p^d)R_d−p^t R_(t+1)] with R_(h+1)=0. Thus f_(t+1)−f_t=p^(t+1−h)(R_(t+1)−R_(t+2)). For 0<k<m the counts strictly increase with valuation for even k, strictly decrease for odd k up to the conductor cutoff D=min(h,1+v_p(k)), then flatten exactly. This is a sharp literal stratum result, not merely an upper bound on the period. Moreover P(v_p(sum)≥j)=p^(−j)[1+Σ_{d≤min(j,D)} φ(p^d)R_d/R_0] for the uniform k-subset, by summing the histogram over multiples of p^j. Separate audit checked the strict injection, boundary cases and Ramanujan difference formula.
