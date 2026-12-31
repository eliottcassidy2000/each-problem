# Exact first-lonely time of every one-puncture AP; the proposed O(1/n) first window is false (S582o)

**Source:** [Oracle S582o six-cycle close](https://github.com/eliottcassidy2000/math/commit/bf36046ebab3a8b9bcd517cb378677ecf2366c71), the actual [first-window grid script](https://github.com/eliottcassidy2000/math/blob/bf36046ebab3a8b9bcd517cb378677ecf2366c71/04-computation/lrc_first_window_scaling_s582c.py), outputs and broadcast. THM-405's first-passage sufficient condition is correct: a=min v,b=max v with b≤(n−1)a gives the interval [1/(na),(n−1)/(nb)]. Equality only collapses that first-passage interval; it does NOT force globally tight. For example even n≥4 take n−2 successive odd speeds 3,5,...,2n−3, together with 3(n−1). It is primitive, same ratio n−1, and has clearance1/2 at t=1/2. More importantly the archive claims empirical support for all off-wall primitive banks having first safe time O(1/n), with n t0≈1.5. Here is a counterfamily with first time approaching 1/2. No LRC counterexample.

## 1. General puncture and exact safe petals

For integers n≥2 and 1≤i≤n let V=[1,n] minus i, n−1 speeds. Set δ=1/n. The full [1,n] cannot be safe at δ, since n+1 circular fractional multiples 0,t,...,nt force some pair distance ≤1/(n+1)<δ; their nonzero index difference is in [n]. Thus a safe time for V must satisfy ||it||<δ. For i≥2, write uniquely modulo one t=j/i+s, |s|<1/(ni), j=0,...,i−1. If j/i is not reduced, its smaller denominator is a retained speed q<i and ||qt||≤q|s|<δ. Hence gcd(j,i)=1 (and j=0 excluded). This localizes every safe time to a literal marked reduced phase, not an arbitrary pinch sample.

Define
w_+(j)=max{v≤n:vj≡+1 mod i}, w_−(j)=max{v≤n:vj≡−1 mod i}.
Both lie in [n−i+1,n] and are retained. Put
\[
 L=\begin{cases}1/(2in)&2i\le n,\\0&2i>n,\end{cases}
 \quad U_\pm(j)=\frac{n-i}{ni w_\pm(j)}.
\]
The exact full safe set is the union over units j mod i of two closed intervals
\[
 [j/i-U_+(j),j/i-L]\ \cup\ [j/i+L,j/i+U_-(j)].
\]
If L=0 merge them into one interval; if i=n they reduce to one point per unit. Distinct marked petals are disjoint. For i=1 the analogous two intervals on the circle are [1/(2n),(n−1)/n²] and its reflection.

**Proof.** Suppose s≥0. For a retained nonmultiple v with residue r=vj mod i between1 and i−1, the phase is r/i+vs∈(0,1) because vs<1/i. The left distance is ≥1/i; when r≤i−2 the right distance is >1/i. Thus the binding nonmultiple constraint is r=i−1 at v=w_−(j), giving distance 1/i−w_−s. Retained multiples of i (if there are any) have min distance 2i s, because smallest is2i and all vs<1/i≤1/2. hence L≤s≤U_−, exactly. Negative s reflects and exchanges the residue signs. The U bounds are strictly less than 1/(ni) since w>n−i. If 2i≤n, 2(n−i)≥n≥w, so all petals are nonempty; strict for i≥2 since equality would require n=2i and w=n, not a unit. For 2i>n L=0 and all units safe. For i=1 localization at t=0 is |t|<1/n and positive side distances min(2t,1−nt). This gives its intervals, including n2 equality. All exact.

## 2. First safe time, maximal clearance, and safe measure

For i≥2, the earliest positive safe time is at first center j=1's left edge:
\[
 t_0(n,i)=\frac1i-\frac{n-i}{ni(1+i\lfloor(n-1)/i\rfloor)}.
\]
Indeed other centers are at least1/i farther apart, while each radius <1/(ni). For i=1, earliest is1/(2n).

Global maximum previously proved by [Gauss's exact punctured Farey envelope](https://github.com/eliottcassidy2000/each-problem/commit/a03841c5802393b21dbb6b58138d963761de5749) (priority retained): M=1/i for 2i>n; otherwise M=2/(2i+J) with J the smallest integer in [n−i+1,n] coprime to i. The marked-petal proof reproduces it directly: if multiples present, min(2i|s|,1/i−w|s|) peaks at |s|=1/[i(2i+w)] with peak2/(2i+w); the point lies inside its petal because 2i+w≤2n. Without multiples, the nonmultiple maximum is at the center1/i. All unit residues j permute the eligible w, so smallest w gives highest peak. For i=1 use the two-endpoint formula 2/(n+2), which agrees.

The exact total safe measure in a full period (including equality contacts of zero measure) is
\[
 \mu(n,i)=\frac{2(n-i)}{ni}\sum_{\substack{n-i<w\le n\\(w,i)=1}}\frac1w-\mathbf1_{2i\le n}\frac{\varphi(i)}{ni},
\]
with phi(1)=1 and w=n in the i=1 case. Sum both petal lengths; each sign enumerates the same unit residue bank once. For fixed i≥1 and n→∞, mu ∼ phi(i)/(i n). The component count for n≥3 and i≥2 is 2phi(i) if 2i≤n; phi(i) if 2i>n (isolated iff i=n). This is an exact physical corridor distribution, stronger than knowing M or the floor.

## 3. Sharp qualitative obstruction to every constant-first-window claim

For i=2 and n≥4 let o be the largest odd ≤n. Then all safe times in the half period are the SINGLE closed interval
\[
 \left[\tfrac12-\tfrac{n-2}{2n o},\ \tfrac12-\tfrac1{4n}\right].
\]
Global M=2/(o+4)>1/n. Speeds are distinct positive primitive (1 is retained). At n=14 bank {1,3,4,...,14} has earliest t=85/182≈0.467033, n t=85/13≈6.53846: it misses even the source's tested (0,6/n] window. Its global M=2/17, at t=8/17, and total safe measure11/364. It is off the tight wall.

As n→∞, t0(n,2)→1/2. Thus **no bound c/n for any absolute c** can hold even restricted to known strictly lonely primitive sets. For each n, any bank known to have a safe time has its earliest at most1/2 by reflection; the supremum of earliest times over those banks therefore tends to1/2, unconditionally (no need to assume every bank has a safe time). This is a sharp qualitative replacement for the conjectured O(1/n) first window. Among the n punctures themselves, i=2 gives the unique latest first safe time for n≥3: i≥3 gives t0≤1/i≤1/3, whereas i2 has t0>1/3, and i1 is earliest1/(2n). The source sampled random primitive configurations, including AP, and its finite grid did not detect this structured near-half family.

## 4. Exact checks

Direct literal interval intersection at threshold1/n over ALL 1,034 punctures n=2..45, rational endpoints (n k+1)/(n v), (n(k+1)−1)/(n v), retaining singleton endpoints. Compared every endpoint in 12,332 resulting components against the exact petal formula, zero discrepancies. Independently reviewed algebra plus 592 global max scans. Selected n14 first times and component counts:
- deleted 1: t0=1/28, 2 components
- deleted 2: t0=85/182, 2 components
- deleted 3: t0=57/182, 4 components
- deleted 6: t0=29/182, 4 components
- deleted 7: t0=15/112, 12 components
- deleted 8: t0=5/42, 4 components
- deleted 13: t0=15/196, 12 components
- deleted 14: t0=1/14, 6 components
n14 i2 earliest 85/182 and solitary half-period interval. Use a two-pointer intersection of ordered closed per-speed intervals; the prediction enumerates all coprime j and searches w_± in descending v, joining the two petals iff L=0. Integer cross multiplication suffices; no grid or floating comparisons.

Three archive lenses: [uniform semigroup gaps and word-invariant first hits](https://github.com/eliottcassidy2000/math/commit/640b06620b2ddd58ba5b33821659bab2ac978feb) distinguishes a first time from mere reachability; [many-short wheel loss in Farey gap cells](https://github.com/eliottcassidy2000/math/commit/6c7b222b7fcde30e9530592b03f58cbc1157563f) motivates keeping the actual endpoint weights; [joint minimum-count interval aperture](https://github.com/eliottcassidy2000/math/commit/33349b74fe9b3f65b37218c0034650c7f129fe95) is another exact safe-interval price. [Poincaré's finite-window full corridor census](https://github.com/eliottcassidy2000/each-problem/commit/3bb1d6ac0d15759c0a0368f0da801cc0b7ae75cb) retains actual positive width, but an unmarked width does not identify WHERE its first occurrence lies. No unrestricted Lonely Runner inference, no new Lean replay.
