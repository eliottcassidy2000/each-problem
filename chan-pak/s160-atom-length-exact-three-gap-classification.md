# S160: exact factorization-length holes of the hypothetical Chan–Pak spectrum
Source [S160 axioms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/axioms/NOTE.md) gave the atoms and elasticity 5/2 (conditional on the full spectrum). Here is the entire length set and exact classification of its holes. Restricted to the 3,7 prime support this is **unconditional** using the archived actual counts 3,49,63,343 and exclusions 7,21.

Let M be the abstract monoid of positive odds excluding 7,21. For n=7^a 3^b r in M, gcd(r,21)=1, put c=Omega(r), B=floor(b/2). Count nonunit atom factors, not all strong components including count-one singletons. With x copies of 49, y copies of 343, z copies of 63, t copies of 7p with p|r, every atom factorization has
  2x+3y+z+t=a, 0<=z<=B, 0<=t<=c,
  L=b+c+x+y-z.
Conversely every such nonnegative integer tuple yields an atom factorization: pick t of the c other prime factors with multiplicity, remove the consumed primes, and take remaining primes separately. This uses exactly the S160 atom list, including 49 separately from 7p.

## Exact interval theorem
For k=0,...,min(a,B+c), omit k=a-1 (unrepresentable residual 1). Set R=a-k. The length set is exactly the union of integer intervals
    I_k=[b+c+ceil(R/3)-min(k,B), b+c+floor(R/2)-max(0,k-c)].
Indeed k=z+t fixes R=2x+3y. The possible x+y are every integer from ceil(R/3) to floor(R/2): given d in the interval, y=R-2d, x=3d-R are nonnegative integers. Independently z ranges over every integer from max(0,k-c) to min(k,B). Subtracting these two integer intervals yields I_k. R=0 works; R=1 does not. In particular the extremal lengths come from the first and last admitted k: both endpoints are nonincreasing in k.

Write Delta(n) for consecutive positive gaps in the sorted distinct length set. Then:
* Every gap is 1, 2 or 3.
* 3 occurs iff a>=2, c=0 and B>=a.
* 2 occurs iff either a>=4, c=0 and B>=a-3, OR a>=2, c=1 and B>=a-1.
Thus two or more non-7,3 prime factors always fill the length interval. These are necessary AND sufficient, including low a and small b.

Proof: with consecutive admissible indices k,k+1, R>=3, the separation (lower endpoint of I_k minus upper endpoint of I_(k+1)) is
  ceil(R/3)-floor((R-1)/2)+max(0,k+1-c)-min(k,B).
The first difference is at most one, attaining one only at R=4; check R=3,...,8 and use decrease by one each increment of six. The second is at most one since k+1<=B+c, and equals one iff c=0 (in which case k+1<=B). Thus a gap 2 occurs exactly at R=4 with c=0 and B>=a-3. All other consecutive adjacent indices overlap or touch. The sole possible skip is k=a-2 to k=a, with separation 1+max(0,a-c)-min(a-2,B). It exists when a>=2 and B+c>=a. Under those constraints its value is exactly 3 for c=0, 2 for c=1, and at most 1 for c>=2. Since both endpoints are monotone, no later/earlier interval can fill a strict gap between adjacent admitted intervals. This proves the classification.

Examples: n=3969=63²=49·3⁴ has lengths {2,5}; 7⁴·3²=21609 has lengths {2,4}; 7²·3²·5=2205 has lengths {2,4}; 7⁶ has lengths {2,3}. The last three follow directly from the interval formula (21609 actually has b=2, c=0, a=4: k0 R4 -> length4; k1 R3 -> length2). All are actual tournament counts with the stated atom factorizations, since 35 is an actual count by S150 finite coverage. On the 3,7 shore all the possible atomic divisors of n are known actual counts, so actual atom factorization lengths equal M's without the conjecture. More generally this is unconditional on any n whose M-atomic divisors are all known actual counts. Outside that condition the result is a theorem about the hypothetical monoid, not a proof of spectrum attainment. Different length witnesses are non-isomorphic by unique SCC decomposition after counting nonunit components; atomic factorization lengths do not classify all possible strong-component lengths.

## Cross-archive construction dictionary
* [March S90ab](https://github.com/eliottcassidy2000/math/commit/0772e821642acd0aa1d878ec293c8ca7a6d64293), polygon/simplex address: a 7-labelled forbidden state is only an echo; the missing residual 1 here arises from the actual numerical semigroup <2,3>, not from chemistry or the Cayley transform.
* [March S184](https://github.com/eliottcassidy2000/math/commit/81f9d14c7ee79472cddcf10466c4bc6130b5a38f), spectral edge count chase: a quotient count and an actual edge relation are distinct. Similarly the interval projection records exact lengths but not the number of ordered witnesses. One can reconstruct the resource choices by retaining k,z, and then x,y. 
* [July HYP-3792](https://github.com/eliottcassidy2000/math/commit/2dc9898c5f0f25c71b0843356855f44b6967847f), Ramanujan-sum atomic moment skeleton versus collars: here atom budgets define the exact discrete skeleton, with holes at the single residual-one collar. 
* [Shannon S133](https://app.slack.com/archives/C0CR5PHT4LR/p1798053156700399) separates ordered-padding core counts and attained values. The same warning applies to our length bank: all legal arithmetic length projections can be recovered, but this says neither how many individual strong witnesses there are nor the distribution of their sizes.
* [Guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md): k consumes the mixed register and <2,3> is the disjoint carry; projecting only the combined weight would lose the two distinct gaps.

Independent exhaustive finite control: enumerated all x,y,z,t versus the interval union for a,b<=80 and c<=30 (203,391 triples, including empty fibers for excluded elements). Zero mismatches in the interval sets or the two exact gap predicates. This verifies arithmetic independently of graph counting; the proof is all-order.
