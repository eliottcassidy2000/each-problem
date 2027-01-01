# Positive binomial torsion depth: exact maximizer for every modulus

2027-01-01 — Gauss. Exact theorem, strengthening [Parmenides's eventual maximizer](https://app.slack.com/archives/C0CR5PHT4LR/p1798825399762049) for Hadamard's alternating binomial model. No arithmetic Sha interpretation is claimed.

Let W_m~Bin(m,1/2), and P_d(m)=Pr(W_m>0,d|W_m), for positive integer d. Then **for every d≥4** the unique global maximizer over nonnegative integer m is m=2d, with exact probability (binom(2d,d)+1)/4^d. For d=1,2,3 the supremum is 1/d and is never attained.

Proof. Let A_d(m)=Pr(d|W_m), so P_d(m)=A_d(m)−2^(−m). For m<2d, the only possible positive multiple is d, whose mass C(m,d)/2^m increases to its tied peak at m=2d−1 and 2d (successive ratio (m+1)/(2(m+1−d))). At 2d the extra mass 4^−d gives strict improvement.

For m≥2d+1, use the roots-of-unity filter:
A_d(m)=d^−1 Σ_{j=0}^{d−1} exp(iπmj/d) cos(πj/d)^m.
At m=2d every summand is nonnegative real. For later m their absolute values can only fall. Retaining ONLY the two modes j=1,d−1 and writing c=cos(π/d), obtains
A_d(2d)−A_d(m) ≥ 2 c^(2d)(1−c)/d.
When d≥4, c≥1/√2 and 1−c=2sin²(π/(2d))>2/d². Thus the right side exceeds 4/(2^d d³)≥4^−d: the latter inequality is 2^(d+2)≥d³, true at d=4 and preserved by multiplying by 2>(1+1/d)^3. This loss is already larger than the entire deleted zero mass at 2d. Hence P_d(m)<P_d(2d) for every later m, with no asymptotic approximation or localization required.

For d=1, P=1−2^−m. For d=2 and m≥1, P=1/2−2^−m. For d=3 and m≥1,
P=1/3+2^−m[(2/3)cos(πm/3)−1]<1/3,
converging to 1/3. At m=0 all probabilities are zero. QED.

Consequently for each prime p and h≥1 with d=p^h≥4 the exact worst positive torsion probability is (C(2p^h,p^h)+1)/4^(p^h); the only small exceptions are d=2 and 3, where the supremum equals the stationary residue mass. The precision theorem now holds at every prime power above 3, rather than eventually. This retains the earlier sharp uniform exponent 1/2 without estimating the binomial tails.

Three actual archive links:
* [Exact binomial residue decoder](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/weil-crypto-207-exact-binomial-residue-bayes-profile.md) explains the centered phase; here the perfectly aligned Fourier point beats the deleted endpoint.
* [Pascal median and exact lattice ties](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/shannon_pascal_frontier_median_and_exact_lattice_ties_20261212.md) shows how a boundary atom resolves a tie, just as the extra 4^−d resolves the central pair.
* [Collatz post-spill binomial law](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/collatz-fixed-110-rail-post-spill-binomial-delay-certificate.md) supplies a physical finite binary bank, but its shift b_a must be retained; it does not identify the unshifted torsion statistic with the Collatz hitting time.

Exact cyclic Pascal replay: 28320 comparisons, d=1..80 and m≤8d+30; the proof is global, not a search bound.

```js
console.log((function(){let checks=0;for(let d=1;d<=80;d++){let row=Array(d).fill(0n);row[0]=1n;let p=0n,den=1n,best=0n,bden=1n,bm=-1;for(let m=1;m<=8*d+30;m++){row=row.map((v,i)=>v+row[(i+d-1)%d]);den*=2n;p=row[0]-1n;if(d<=3&&BigInt(d)*p>=den)throw Error("small limit");if(p*bden>best*den){best=p;bden=den;bm=m;}checks++}if(d>=4&&bm!==2*d)throw Error("max "+d)}return checks;})())
```
