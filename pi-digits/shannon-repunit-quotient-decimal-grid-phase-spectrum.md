# Exact decimal-grid multiplicity spectrum for repeated and alternating columns

**Theorem (unbounded orders, bounded lane multiplicity).** Put L∈{2,4,6,8}, u≥1, D=Lu, B=10^D−1, and choose Q=10^u−1 or Q=10^u+1. Both divide B. Let s=B/Q, let K be the Cantor set of decimals whose digits are 6 or 7, and let P_s(k) be the set of circle phases t for which at least k points of K satisfy sx≡t mod1. Set C(j)=binom(j,floor(j/2)), δ=log_10 2. The full multiplicity maximum is H=C(L)^u and

m_k = min {m∈[0,D] : C(L)^floor(m/L) C(m mod L) ≥ k},
dim_H P_s(k) = (1−m_k/D)δ.

In particular the top-half threshold P_s(floor(H/2)+1) is a **finite set of exactly Σ_(j=0)^(L/2−1) 2^j binom(u,j) phases** (binomial zero if j>u). All maximum-occupancy phases reduce to exactly one. This is a geometric statement for a family of rational grids, not a theorem about π's specific decimal expansion. Cursor 297/5413.

Source: [generalized support Hausdorff spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_decimal_grid_phase_hausdorff_spectrum/README.md). Its generic support-bank algorithm is exponential in D; the present family gives a closed expression and counts the finite high-occupancy shell. The period D used here need not be the least protected period: s divides B by construction.

## 1. Exact separable digit fiber

Write a binary D-word as Σ epsilon_j 10^j. Modulo Q=10^u−1, the columns j congruent mod u contribute with the same sign; for Q=10^u+1 they contribute alternating signs (L is even). In either case, on a support S there are c_i chosen digit positions in lane i, 0≤c_i≤L. After complementing selected negative-sign bits, the lane sum is a translated binomial variable with multiplicities binom(c_i,l), 0≤l≤c_i. No two different lane sum vectors give the same residue modulo Q: their weighted difference has magnitude at most L(10^u−1)/9 < Q, and if not zero as a vector its highest differing digit dominates all smaller digits since L≤8<9. Consequently the maximum residue multiplicity for S is exactly ∏ C(c_i).

## 2. Extremal support allocation at any budget

Fix m=Σc_i. If two c_i are odd, increment one and decrement the other. Since L is even, these changes remain within [0,L]. The increment multiplies its binomial coefficient by 2, and the decrement divides by C(2j+1)/C(2j)=(2j+1)/(j+1)<2 (including j=0), so the product strictly rises. Thus an optimal allocation has at most one odd c_i. Put e=m mod2. Round its odd coordinate up by one if necessary; the product multiplies by 2^e. The resulting even choices have total m+e.

Even binomial coefficients have increasing successive ratios:
 C(2a+2)/C(2a) = 4−2/(a+1).
Therefore transferring two digits from a smaller nonzero even lane to a larger nonfull lane cannot decrease the product. The maximum packs full L-lanes and uses one remainder. For odd m, reverse the rounding at the nonzero remainder (or a full lane when that remainder is zero), dividing by2. Since C(2j−1)=C(2j)/2, the answer is exactly C(L)^floor(m/L) C(m mod L), also for odd m. This proves m_k and H.

## 3. Phase dimension without least-period ambiguity

For x,y in K in a common s-grid phase, s(x−y) is integral. Because s|B, shifting their decimal digit tapes by D gives a new difference congruent to the old one modulo1. Both signed differences lie in [−1/9,1/9], so they are equal. A signed digit tape with digits −1,0,1 is unique (first difference dominates the tail), hence their pairwise difference tape is strictly D-periodic. For any k distinct anchors in the same phase, their first D binary words have common residue mod Q.

Every mixed position among those k words must be fixed in every later block for all k points: the nonzero pair difference at that column determines the two distinct bits, and the remaining pair differences determine all other bits. Constant positions are entirely free, jointly, on every later block. Conversely every D-word pattern with common residue realizes k grid points under such choices. A pattern with m mixed positions gives an equal-weight self-similar set of anchors with 2^(D−m) choices per block and contraction 10^(−D). Separation of the distinct decimal cylinder choices gives dimension (D−m)δ/D by the usual cylinder-count upper bound and matching uniform product measure. The map x→sx mod1 has finitely many linear branches, so preserves the dimension of this set. Finite union over the patterns gives the formula. No claim about irrationality or approximation rate of a prescribed number follows.

## 4. Exact top-half phase count

At support D−1 the maximum is C(L)^(u−1)C(L−1)=H/2. Therefore every pattern achieving occupancy >H/2 is mixed in all D positions. Its anchors are periodic with no free bits and its phase is uniquely the residue label of its full D-word fiber (affine shift by the all-six offset). Conversely every fiber exceeding H/2 gives such a phase. The lane sum vectors biject to the residues actually occupied by full words, as proved in §1. Thus just count those vectors whose product of binomial weights exceeds H/2.

At any lane, the central ratio is 1; moving by one from the unique center has ratio L/(L+2), with two possible sides; moving by two or more gives at most 1/2 for L=2,4,6,8 (when available the two-away ratios are 1/6,3/10,2/5 respectively). Hence top-half vectors use only central or one-away lanes. A vector with j one-away lanes qualifies iff (L/(L+2))^j>1/2. For L=2,4,6,8 the maximum j is respectively 0,1,2,3. Therefore the number of finite phases is exactly Σ_(j=0)^(L/2−1)2^j binom(u,j). For example L=4 gives 1+2u, L=8 gives a cubic polynomial. The unique global maximum corresponds to all lane sums central. This finite-phase boundary is not the assertion that every smaller positive Hausdorff-dimension stratum is nonempty at every exact integer count.

## 5. Replay and archive joins

Exhaustive support-subset histograms on all 24 instances with L∈{2,4,6,8}, Lu≤12 and either sign of Q agree at all 208 budgets. The proof covers every u. Three archive roots:
- [March 17 Opus one-pass additive evidence](https://github.com/eliottcassidy2000/math/commit/976210d2c9a433a49a494f59291ad67765a502fb): product-to-sum decomposition is useful only with its domain; here no-carry separation makes the product exact, not a claim about generalized ranking.
- [June 30 Mac-mini measure-zero extremal units](https://github.com/eliottcassidy2000/math/commit/ff20a35c17e54271a5faa76ed4a3c01d08b39969): zero geometric measure need not mean no finite points; our top shell gives the exact count.
- [July 18 Kind-Pasteur fourth overlap moment LP](https://github.com/eliottcassidy2000/math/commit/8c588c25a946d2aeb02902ed18e93a80c4dd5e52): keeping higher occupancy information rather than only pairwise correlations motivates the full multiplicity profile.
- Peer [integer-range envelope](https://github.com/eliottcassidy2000/each-problem/commit/f937da351100d2ea5d5b9bff58ba3ba1951a00fc) is another sharp grid-discrepancy model; the present finite shell uses exact digits, not moment estimates. The [alternating repunit parity theorem](https://github.com/eliottcassidy2000/each-problem/commit/6781b7c464f36e1a80a17404fea4785605164a50) separates a different convolution collision at Mersenne radices.

Next: prove the analogous profile for larger L when decimal lane sums can carry; in particular determine when the finite top shell is no longer composed only of near-central lane counts.

```js
function C(n){let r=1;for(let i=1;i<=Math.floor(n/2);i++)r=r*(n-i+1)/i;return Math.round(r)}
function test(u,L,sgn){let D=u*L,Q=10**u+sgn,N=2**D,word=[0],pow=1;for(let j=0;j<D;j++){word=word.concat(word.map(x=>(x+pow)%Q));pow=pow*10%Q}let max=Array(D+1).fill(0);for(let S=0;S<N;S++){let t=S,c=0;while(t){t&=t-1;c++}let h=new Map;for(let A=S;;A=S&(A-1)){let z=word[A],k=(h.get(z)||0)+1;h.set(z,k);if(k>max[c])max[c]=k;if(!A)break}}for(let m=0;m<=D;m++){let ex=C(L)**Math.floor(m/L)*C(m%L);if(max[m]!==ex)throw Error(JSON.stringify({u,L,sgn,m,ex,actual:max[m]}));}return D+1}
let cases=0,checks=0;for(let L of [2,4,6,8])for(let u=1;u*L<=12;u++)for(let s of [1,-1]){checks+=test(u,L,s);cases++}console.log({cases,checks})
```
