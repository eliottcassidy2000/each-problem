# Sharp critical-width fallback debt for q-ary run shells

A continuation of [the flat-field floor](https://github.com/eliottcassidy2000/each-problem/commit/e2c46156509b2193e75691950a0f2d40a844eb5d) and [run fragmentation](https://github.com/eliottcassidy2000/each-problem/commit/e94002d9a9260136aa0920237017c0bc4b8181e2). Here alphabet size q≥2 and scan length n≥2 are known to decoder. The task is an exact q-ary prefix-code budget, not a claim about PNG.

Require every flat string length ≤2 digits and every exactly-two-run string ≤3 digits. There are q flat strings and M=q(q−1)(n−1) two-run strings (ordered distinct colors and seam). Put N=q^n−q−M and B=1/q+(q−1)(n−1)/q². If N>0, the exact minimal worst fallback length is

L*=ceil(log_q(N/(1−B)))

when B<1, otherwise no finite fallback exists. This is necessary by q-ary Kraft and sufficient by assigning each class its allowed maximal length, then canonical prefix allocation. If N=0 only B≤1 is required.

For q≥4, n≥3:
- 3≤n≤q−1: L*=n+1;
- n=q: L*=n+2;
- n≥q+1: impossible, regardless of fallback length.

Proof: at L=n+1 total Kraft is K=2/q+(q−1)(n−1)/q²−[1+(q−1)(n−1)]/q^n. It increases strictly in n≥2. At n=q−1 it is <1−1/q+2/q²≤1; at n=q it is 1+1/q²−[1+(q−1)^2]/q^q>1 because q^(q−2)>1+(q−1)^2 for q≥4. Adding one further fallback digit makes K≤1−1/q+2/q²≤1 at n=q. At n≥q+1, B≥1 and N>0. Finally L=n fails at every n≥3: B>[1+(q−1)(n−1)]/q^(n−1), directly at n3, and the left side increases while the right decreases afterwards. At n=2 there is no fallback. Small-alphabet exceptions: q=2 only n=2 feasible; q=3 n=3 has L*=4 and all n≥4 impossible.

## Exact number of extended words at critical width

At n=q≥4, permit N fallback words either n+1 or n+2 digits. Let E be the number using n+2. The remaining Kraft budget is (q−1)/q². Then

[(N−E)q+E]/q^(q+2) ≤ (q−1)/q²,

so the exact minimum E is

ceil((q^q−q²[1+(q−1)^2])/(q−1)).

Sufficiency again follows from Kraft with precisely E longer lengths and the rest at n+1, since 0<E≤N. Necessity holds even if other fallback strings are allowed shorter than n+1; shorter assignments only consume more Kraft mass. As q tends to infinity, E/N ∼1/(q−1): at the critical byte width 256, about one fallback in 255 needs the second extra byte. Insisting every fallback fit one extra byte is impossible, but insisting every one take TWO is unnecessarily wasteful; the exact rare subset correction is the formula above. From width257, even an arbitrarily large fallback cannot meet the two structured promises simultaneously. This identifies both the first local repair and its absolute limit.

The general cutoff and L* were independently reviewed. Exact integer checks for q=2..16 reproduced every displayed minimum length. The extended-word formula is the direct two-budget Kraft identity; its asymptotic follows by dividing numerator and N by q^q. Canonical assignment is an existence proof, not an efficient streaming implementation.
