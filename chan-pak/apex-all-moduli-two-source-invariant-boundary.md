# Positive absolute capacity in every residue of the compressed single-apex bank

The [all-modulus strong apex construction](https://github.com/eliottcassidy2000/each-problem/commit/268b03eeed883748cdea779c7987af88f0e8a688) and the [two-source invariant-boundary observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798380402731319) give every residue, but do not by themselves distinguish the absolute counts of many choices in the same residue. A long common transitive tail gives an elementary exact separation certificate. For every fixed modulus L≥2 and every class a mod L, the number of distinct realized integers c=(H−1)/2≤X with c≡a is at least X^(1/(2J))/(log X)^O(1), for J specified below. All boards are strong single-apex boards. This exponent is not optimized.

## Compressed blocks and the residue read

Write L=2^s M with odd M. Let p be ord_M(2) (p=1 for M=1) and D=p ceil((s+1)/p). Use J=D+s+3 sites per block, choosing one of source pairs {0,1} and {0,1+D}. Put q such equal blocks on the chain, then add any common zero tail. At total chain length K the exact odd-cycle count is
```
c(S)=sum_(i in S) 2^(K−i−2) − sum_(i<j in S) w(j−i),
w(1)=1, w(d)=2^(d−2) for d≥2.
```
The last site is a sink. Every odd cycle contains the apex, so H=1+2c. Strong connectivity follows from the first source and last sink, which give a spanning directed cycle.

Modulo M the moving source remains in the same phase, so all linear terms and cross-block products are invariant. Only the within-pair weight changes, from 1 to 2^(D−1)≡1/2 mod M. Modulo 2^s, all cross-block pair weights and all source linear terms vanish, since the smallest cross-block distance is J−(1+D)=s+2 and the last source has at least s+1 trailing sites. The new within-pair term also vanishes since D≥s+1, while the old is 1. Thus every configuration with j moved sources lies in the class c_base+δj, with δ≡1 mod 2^s and δ≡1/2 mod M. In particular q=L−1 already gives representatives at chain length (L−1)J, without any extra tail. With four blocks I independently checked every pattern for L=2,...,300.

## Separate actual counts without losing the residue

Now append T=qJ+2 ceil(log₂(2q))+2 trailing zero sites. Write
```
c(S)=2^(T−1) A(S)−B(S),   A(S)=sum_(i in S)2^(qJ−1−i).
```
The q block choices are distinct binary words and hence have distinct integer A(S). With 2q sources, the nonnegative interaction B(S) is less than (2q)^2 2^(qJ), which in turn is strictly less than 2^(T−1). Thus the order and distinctions in A(S) survive the subtraction: every one of the 2^q choices gives a different absolute c. The common added tail changes only the baseline residue; the unit δ and all comparisons of residues remain as before.

For any prescribed a mod L choose j within distance L of q/2 in the adequate weight class. For fixed L (or uniformly with q large compared with L²), binom(q,j) is bounded below by a constant times 2^q/sqrt(q). All these choices have the same prescribed residue and produce distinct c≤2^K, where K=2qJ+O(log q). Choosing q=floor((log₂ X−C log₂ log₂ X)/(2J)) gives the claimed polynomial lower bound in every fixed residue class. This uses a length cost and is a sparse absolute capacity theorem, not a dense additive menu or exact Chan–Pak universality.
