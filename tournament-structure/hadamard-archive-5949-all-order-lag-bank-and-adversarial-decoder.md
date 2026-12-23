# S5949 — exponentially many certified lags and an optimal robust phase decoder

Source [aliquot20/base9 tournament phase decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot20_base9_tournament_phase_decoder_20261209/README.md) establishes the all-order quarter-turn for two individual edge reports. Its [phase tomography follow-up](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot20_phase_tomography_20261209/README.md) proves that unmatched histogram recovery is a different (forest) test. Here we solve a larger individual-lag and adversarial read problem, not the histogram problem.

The new all-order boundary bank uses the longest highest-bit suffix with disjoint reflected partners. It supplies exponentially many successful native and arithmetic lags and an exact one-error/erasure cost. Related [S5948 mixed-trace hidden digits](https://github.com/eliottcassidy2000/each-problem/commit/25c2933dfa0da46c8742a50f66f7c67454c68bb8), [S5930 robust ternary-anchor banks](https://github.com/eliottcassidy2000/each-problem/commit/72312f5489193a9d812a8e1cd66966ecc51cfec2), and [S5946 signed height hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/ce808d456885873aadf863f0ccda0a7e79f3df22). Peer [Littlewood's minimal metagraph symmetric matching](https://github.com/eliottcassidy2000/each-problem/commit/dd1c8900aa559c0815c393dda9785c3cb82c3a07) and [Hardy's higher 7-adic precision bank](https://github.com/eliottcassidy2000/each-problem/commit/69c684201a6af6f91b93072595adf59d3333c377) distinguish the actual marked operation from complete scalar support.

## 1. Longest disjoint reflected suffix

As in the source, order free chords (i,j), j≥i+2, lexicographically, first bit least significant. Let d=binom(n−1,2), N=2^d, C complement all free bits and R permute by reflection (i,j)↦(n−1−j,n−1−i). Q is the orbit label under <C,R> (not an unlabelled node). For n≥5 let m be the longest suffix of chord positions whose reflected partners are disjoint from it. Exactly
```
n=2ℓ+1: m=(ℓ−1)(ℓ+2)/2;
n=2ℓ:   m=(ℓ²+ℓ−4)/2.
```
Proof: the lexicographically largest fixed chord of R is (floor((n−3)/2),n−1−floor((n−3)/2)). Every chord strictly after it has i+j>n−1, so its reflection has i+j<n−1 and cannot be in that suffix. Adding the fixed chord violates disjointness. Count the remaining chords in the fixed row and subsequent rows, giving the formulas. The unused middle has size d−2m≥2. The top m-bit address a is paired via R to an m-bit address b (write b in reflected top-bit order, not necessarily consecutive native positions); the remaining middle z is nonempty. On these charts R(a,b,z)=(b,a,Rz) and C complements all three.

## 2. The disjoint-suffix lemma

Let T be any invertible transform that changes only a by adding u(x) modulo 2^s, where the modified suffix has s≤m and at least one middle bit remains. Use the same decomposition with s-bit paired addresses. Suppose u(x) never zero, and
```
u(x)+u(Cx) is never zero mod 2^s.
```
Then Q(x),Q(Tx) together determine x.

Proof: Suppose y=gx and Ty=hTx for g,h∈{I,C,R,CR}. If either is identity then y=x. For g=h=C, the top equation is exactly u(y)+u(x)=0, excluded. For g=h=R or CR, the unchanged second coordinate requires a nonzero top increment to be zero. If g,h are R and CR in either order, their actions on the middle differ by complement; this is impossible because T fixes the middle. If g=C and h=R or CR, the two outer equations imply u(y)+u(x)=0 because y=Cx. Finally if h=C and g=R or CR, the unchanged second coordinate together with the middle implies y=Cx (for g=R, b=bar a and Rz=bar z; for g=CR, b=a and Rz=z). We are back at the same forbidden complement sum. This covers every pair and proves injectivity. The proof does not require the two top increments to be equal or independent of the lower chart.

## 3. Every non-half-turn lag in a large cyclic subgroup works

For native addition x↦x+t, take v=v₂(t), s=d−v. If 2≤s≤m, the shift acts only on the top s bits; its increment is constant odd, so the complement sum has valuation1 and is nonzero modulo 2^s. The lemma applies.

For the exact aliquot B-clock F(x)=9x−21 mod N use the same lag t. The difference is
```
F^t(x)−x = ((9^t−1)/8)(8x−21).
```
The ratio (9^t−1)/8 has valuation v (by the source's clock identity). Thus F^t changes only the top s bits, with increment u(x)=w(8x−21) mod 2^s, w=(9^t−1)/2^(v+3) odd. This is never zero. Since Cx=N−1−x,
```
u(x)+u(Cx)=w(8N−50)≡−50w mod2^s,
```
which has valuation exactly1. The same disjoint-suffix lemma applies for every s≥2, even when u depends on lower bits. This is why one need not assume time shift is a literal spatial translation.

Therefore for either clock every nonzero multiple of 2^(d−m) other than N/2 is a guaranteed successful two-read offset. The bank contains **2^m−2 successful lags**: at orders5,6,7 respectively 2,14,30 (other successful lags may occur outside this bank). Half-turn fails for all n, since it is literal addition N/2 in both clocks and commutes with C. The all-order quarter-turn is the s=2 case, not the only structurally forced success.

## 4. Sharp fixed read budget with adversarial errors and erasures

Choose K distinct read times among 0,step,2step,...,(2^(m−1)−1)step, step=2^(d−m). Every two distinct times have a successful difference as above; no pair differs by N/2. For any two different phases their codewords on these K observed Q-labels can agree at most once. In fact minimum Hamming distance is exactly K−1: pick two phases agreeing on one read (possible because every Q orbit has at least the complement pair, and the clock permutation is invertible). They cannot agree on another.

Hence for t arbitrary wrong labels and e announced erasures, an exact fixed bank with
```
K=2t+e+2 ≤ 2^(m−1)
```
is **necessary and sufficient**, in that range. Sufficiency is the usual minimum-distance inequality d_min≥2t+e+1; necessity for ANY fixed time choice follows from the same one-observation collision bound d_min≤K−1. This is not a claim about adaptive strategies or a bank of unlabelled node reports.

Actual decoding does not enumerate N phases. For each nonerased label, take its at-most-four-element orbit and apply the inverse known clock advance to each possibility. Pool these O(K) candidates and count agreements with the nonerased labels. The true phase is in the pool and is the unique one disagreeing in at most t readings. This is a literal small receiver (O(K²) comparisons of d-bit words). For n=5, m=2 gives K≤2, only the noiseless two-read guarantee. For n=6, m=4 gives K≤8 (three lies with no erasures possible); n=7 gives K≤16, etc.

## 5. Exact finite replay

Compute Q(x)=min(x,Cx,Rx,CRx) for all bit words; form the native or F-clock phase sequence from x=4. At n=5,6,7, test every lag in the guaranteed subgroup except zero and half-turn by inserting (Q(x),Q(Tx)) into a set. All pass:
```
n    d    m     lags   pair controls per clock
5    6    2       2    128
6   10    4      14    14336
7   15    5      30    983040
```
Total 1,995,008 exact individual-phase pair controls across the two clocks. Independent arithmetic checks used F(x)=9x−21 mod N, not a mistaken product of prime values. Robustness follows from two-read injectivity and minimum distance, not empirical fault tests.

Next source is the unmatched histogram problem. The disjoint-suffix theorem does NOT make its bipartite observation graph a forest: distinct edge endpoints do not exclude alternating cycles. This is exactly where the extra mixed information or conditional circuit read is needed. No Chan–Pak, global prime distribution, or absolute shtuka proof is claimed.
