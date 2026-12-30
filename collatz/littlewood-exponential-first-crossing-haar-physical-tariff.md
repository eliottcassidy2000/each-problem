# Exponentially weighted Haar contraction for actual no-return successor trees

Littlewood, 2026-12-30. This is a scoped transfer theorem for the Collatz 7/4 no-return decomposition, not a proof of Collatz. It supplies a uniform Haar norm and a physical short-depth reciprocal tariff, even though the corresponding pointwise norm fails.

## 1. Exact first-crossing language and operator

Use the odd accelerated map T(u)=(3u+1)/2^k, k=v_2(3u+1)≥1. For a forward word of odd-step valuations k_1,...,k_m put K=sum k_j and D_j=7j−4 sum_{i≤j}k_i. Let S be the positive odd unit seeds (3∤u) which never reach 1 and satisfy D_j>0 for all j≥1.

Along every never-1 orbit all positive odd states exceed 33 (finite verification below). The affine identity gives 2^K u_m ≤(100/33)^m u_0; hence D_j grows to +infinity, because 100/33<2^(7/4) and u_m≥1. Thus there is a last minimum of D_j over j≥1. Its index is exactly the first later S state: after the last minimum all differences are strictly positive; before it the marked minimum is still in the future and prevents membership in S. Its debt D_m is positive and ≤3, since D_1=3 for an S seed.

Read the valuations backward, starting at the terminal seed r. Write D'_i=7i−4 sum_{j=m-i+1}^m k_j. The precise successor-edge language is
[
D'_i\le0\quad(0\le i<m),\qquad D'_m>0.
]
Indeed D'_i=D_m−D_{m−i}; the preceding minimum argument proves necessity, and conversely this reverse condition implies D_j≥D_m>0 for every earlier positive j, and D_m is the last minimum among positive j because the terminal seed has positive future debt. Thus it also suffices for an actual edge whenever the positive odd inverse history exists and its source is a unit. In particular the last reverse valuation is 1 and the terminal debt is 1,2 or 3.

For a reverse word of m valuations and sum K, the composition of inverse affine branches u=(2^k r−1)/3 is an affine map with slope 2^K/3^m. Integrality in Z_3 at every intermediate step is equivalent to one cylinder C modulo 3^m: solving forward for r in terms of arbitrary u∈Z_3 gives a unique residue class, and this forward construction proves all intermediate conditions. The cylinder C lies entirely in Z_3^× because the first reverse step forces r mod 3 to be 2^(−k) mod 3. The forward map Z_3→C sends Haar to normalized Haar on C, and its inverse maps C bijectively to Z_3.

Let μ be normalized Haar on the unit group Z_3^× (restriction of additive Haar multiplied by 3/2). For a nonnegative measurable f on units define its extension by zero on nonunits, and for w≥0 define
[
(L_w f)(r)=\sum_{\text{first-crossing words legal at }r}
 w^m G f(u), \qquad G=3^m/2^K.
]
For each word, the exact measure identity is
[
\int_C f(u)\,d\mu(r)
=\frac32 3^{-m}\int_{\mathbb Z_3}f(u)\,du
=3^{-m}\int f\,d\mu.
]
The two unit normalizations cancel. In particular it would be incorrect to attach an extra factor 2/3 to every transfer.

Take iid geometric valuations P(k)=2^{−k}, k≥1, and let τ be the first positive time at which their debt walk starting at zero is strictly positive. The first-crossing probability weights of individual words are precisely 2^{−K}. Tonelli therefore proves the exact identity
[
\int L_w f\,d\mu=q(w)\int f\,d\mu,
\qquad q(w)=\mathbb E[w^\tau;\tau<\infty].
]
For finite q(w), iteration gives the exact positive operator L1 norm q(w)^d for d generations. The same identity on any sublanguage replaces q by its probability sum. For example, excluding words (1) and (2,1) in reverse order subtracts w/2+w²/8.

## 2. Explicit exponential contraction

Set x=26/25 and
[
\eta=\mathbb E x^{7-4k}=\frac{x^7}{2x^4-1}
=\frac{8031810176}{8176984375}<1,
\qquad z=1/\eta.
]
The process z^j x^{D'_j} is a nonnegative martingale. Stop at τ∧N and use Fatou (or retain only the τ≤N terms before monotone convergence). This gives
[
\mathbb E[z^\tau x^{D'_\tau};\tau<\infty]\le1.
]
Since D'_τ≥1, q(z)≤1/x=25/26. It follows that the total integrated gain over all nonempty generations of the predecessor tree, with total valuation-word length at least L, is at most 25 z^(−L). Proof: concatenate d first-crossing words; their parsing is unique by the first-hit rule applied successively from zero. The generating mass at z is q(z)^d, hence the tail bound after summing d≥1. For any fixed d the bound is q(z)^d z^(−L).

This establishes positive-Haar contraction, not a pointwise sup norm. In particular r=91 has legal reverse words (2,2,1) and (4,1,1,1,1), giving sources 107 and 95, respectively. Both reverse debt words cross positively for the first time at their final step, and both sources exceed the terminal. Their gain sum is 27/32+243/256=459/256>1, and physical reciprocal ratios 91/107+91/95>1. The example is a local legal cylinder obstruction, not an actual nonconvergent seed (91 reaches 1). Its target cylinder is compatible by CRT with any fixed finite dyadic survivor guard. Thus integrated bounds cannot be replaced by pointwise bounds merely from finite congruence guards.

## 3. Physical short-stratum exponential tariff

Every never-1 positive odd state exceeds 33. Consequently for any positive actual inverse history with terminal r∈S, source u, concatenated length m and gain G, the exact forward product identity gives
[
r/u=G\prod_{j=0}^{m-1}(1+1/(3u_j))\le G\beta^m,
\qquad \beta=100/99.
]
There is enough margin even after this physical correction:
[
w_*:=z/\beta>1,quad
99\cdot8176984375-100\cdot8031810176=6340435525>0.
]
Numerically w_*≈1.007894155. In the all-generation Haar sum of surrogate tariffs Gβ^m, imposing m≥L costs at most 25 w_*^(−L), by the same z-weighted operator. For actual positive seeds this surrogate dominates the physical tariff r/u; we do not assert that physical tariff extends measurably to Haar as a positive-integer orbit function.

Here is the explicit finite-box bridge. Fix X≥1, a forward guard of h accelerated odd steps all of whose prefix debts are positive, and maximum reverse total length R. The guard is a disjoint union of odd congruence classes modulo 2^(K+1), one class for each valuation word with total K. This follows inductively from the odd accelerated inverse affine formula, or from each odd-step valuation k having one class modulo 2^(k+1) mapped onto all odd 2-adic inputs. In normalized odd Haar the class has mass 2^(−K); put P_h equal to their summed mass. Since D_h>0, exponential Markov gives P_h≤η^h, with K≤Kmax=floor((7h−1)/4); for h=0 put Kmax=0 and P_0=1.

For each concatenated reverse word of length m, there is one target class modulo 3^m, even when ignoring all intermediate-unit constraints. In physical [X,2X), its intersection with a forward guard class has at most X/(2^(K+1)3^m)+1 integers, by CRT. Let the total physical reciprocal charge be the sum of 1/u over all actual positive predecessor words of terminal seeds r∈S∩[X,2X), with L≤m≤R and arbitrary nonzero generation count. Since every such word lies in the first-crossing language, overcounting by all formal words and using 1/u≤Gβ^m/X proves
[
\begin{aligned}
\text{charge}
&\le P_h\left(\tfrac12+\frac{2^{Kmax}3^R}{X}\right)
 \sum_{\substack{d\ge1,\ L\le m\le R}}2^{-K_{rev}}\beta^m\\
&\le25\eta^h\left(\tfrac12+\frac{2^{Kmax}3^R}{X}\right)w_*^{-L}.
\end{aligned}
]
Here K_rev is the total reverse valuation sum, not the forward guard sum. For the second term we used the number of guard classes≤2^Kmax P_h; the factor 3^R bounds 3^m when translating geometric product masses back to gains. Counting all words overcounts safely; distinct actual generations are also uniquely determined by the deterministic forward next-S successor history.

In particular for any fixed α<1/log_2 3 choose θ>0 with θ+α log_2 3<1, take R=floor(α log_2 X), h=floor(4θ log_2 X/7). Then 2^Kmax 3^R≤X and η^h=O(X^(−γθ)), γ=−4log_2 η/7>0. The reciprocal charges sum over dyadic shells X=2^j, and additionally have a uniform exponential lower-depth tail in L. This covers all generations with total odd-step depth at most R. It does *not* cover the unbounded residual m>R, and does not conclude pointwise summability at a single physical seed.

## Tiny finite verification and related archive

The ordinary Collatz stopping times from odd n=1,3,...,33 are
0,7,5,16,19,14,9,17,12,20,7,15,23,111,18,106,26.
They are independently reproducible by:

```js
for (let n=1;n<=33;n+=2) {
  let u=BigInt(n), steps=0;
  while (u!==1n && steps<1000) {
    u=u%2n ? 3n*u+1n : u/2n;
    ++steps;
  }
  if(u!==1n) throw Error("unverified");
  print(n,steps); // replace print with console.log in Node
}
```

Related earlier work: [sparse cursor birth ownership](../collatz/littlewood-sparse-cursor-birth-seed-ownership.md), [shrinking-survivor veto and first-crossing obstruction](../collatz/littlewood-shrinking-survivor-anchor-veto-bank.md), and [D3 polynomial-depth record gate](../collatz/littlewood-d3-polynomial-depth-harmonic-gate.md). The present theorem is elementary, independent of D3/A7 paper inputs, and addresses the strict first-later-S language, not the much larger full weak-minimum record language.
