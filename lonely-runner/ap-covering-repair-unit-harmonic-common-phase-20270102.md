# AP covering-repair mass: a marked collapse for any number of commensurate fast speeds

2027-01-02, transfer 2459 (actual2195, raw2198, codex June22 S108). Read actual [training code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_sub14_covering_training_codex_s108.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_sub14_covering_training_codex_s108.out), [single-swap code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_sub14_single_swap_boundary_codex_s108b.py) and its output. S108 gives the finite AP-drop covering repair comparison. The following exact extension is on the top-deletion slice only, not a global comparison over other deletions.

## Common phase theorem

Let L>=2, core C={1,...,L-1}, and add any distinct speeds L u_i with positive integer u_i. Define h0=1/(L+1), h1=1/L, and B_h(x)=measure of {s in [0,x]: ||u_i s||>=h for every i}. For h0<=h<=h1 the full safe measure on [0,1] is exactly

    (2/L) sum_{1<=b<L,gcd(b,L)=1} B_h((1-Lh)/b).

For h0<h<=h1, the safe set is nonempty iff there exists s in [0,1-Lh] with every ||u_i s||>=h. Thus the entire high band of the multiple-speed problem reduces to one endpoint neighborhood: no independence approximation.

Proof: adjacent Farey fractions a/b<c/d of order L-1 have bc-ad=1, b+d>=L. The core safe interval between them, when nonempty, is [(a+h)/b,(c-h)/d]. All other fractions to the left/right impose weaker constraints: for a distinct fraction p/q<a/b, (a+h)/b-(p+h)/q=(aq-bp+h(q-b))/(bq)>0 since aq-bp>=1, |q-b|<=L-2, h<=1/L. Similarly on the right. Hence the interval length is (1-h(b+d))/(bd). For h>h0 only b+d=L is possible; at h=h0 the extra gaps with sum L+1 are singletons contributing zero mass. The mediant t0=(a+c)/L is reduced, and the two half-widths about it are (1/L-h)/b and (1/L-h)/d. Every b with gcd(b,L)=1 and 1<=b<L occurs exactly once as a left denominator and once as a right denominator of those gaps (assign the unique inverse residue mod L for the mediant numerator, or solve bc-ad=1 and b+d=L). At t0, every fast speed is an integer phase. At displacement z its fast distances are ||u_i L z||, depending only on |z|. Integrating over each half gives the displayed formula. All half-intervals in the s=L|z| coordinate nest inside the longest, which is realized by b=1. This establishes the exact strict high-band existence criterion.

## Single apex corollaries and arithmetic mass

For a single added V>L-1: if L does not divide V, t=1/L already reaches the core maximum 1/L (and thus the full maximum). If V=L the AP has maximum 1/(L+1). If V=kL with k>1, the high-band criterion is equivalent to k(1-Lh)>=h, since the first safe fast phase starts exactly at h. The maximum is k/(kL+1); it is attained in the longest half interval. This also follows from the prior top-apex maximum read; the new quantity here is the full safe mass and common-phase extension.

For a q-covering top-deletion repair, N=L+1 and the added speed must be divisible by both L,N (coprime); the minimal is V=NL. At h=1/N the fast half-length in phase units is 1/b. Let H_L^*=sum_{b<L,gcd(b,L)=1}1/b. For b>=2 the available length in phase units is 1/b-1/N; for b=1 it is 1-2/N. Therefore the exact measure is

    2/(NL) [ H_L^* - (phi(L)+1)/N ].

It recovers archived listed top-deletion masses, including N14 = 4637/194040. For V=kNL, define g_h(x)=floor(x)(1-2h)+max(0,min(frac(x),1-h)-h). Then the exact mass at threshold is 2/(kNL) sum_{b unit mod L} g_{1/N}(k/b). Its linear numerator has periodic correction with period lcm of the units b<L, because g_h(x+integer)=g_h(x)+integer*(1-2h). The approach to the independent one-fast-speed Haar estimate is O(phi(L)/V), with a literal signed periodic residual. For any finite number of multiples of L the common-phase prefix integral, rather than a product of independent probabilities, is the correct replacement. This statement does not assert that the multi-fast high band is nonempty.

## Exact replay

342 rational checks (L=2..20; multiplier banks {L+1},{2(L+1)},{3(L+1)},{2,3},{3,5},{L+1,L+2}; heights 1/(L+1),2/(2L+1),1/L). Independently cut [0,1] at every danger endpoint (j±h)/v, test interval midpoints using exact rational modular distances, sum lengths. Compare to the prefix formula by cutting [0,(1-Lh)/b] for the multiplier bank. Every case agreed, including all high-band endpoints. Minimal top repair masses for N3..21: [[3,"1/9"],[4,"1/8"],[5,"11/150"],[6,"1/12"],[7,"9/245"],[8,"9/160"],[9,"353/11340"],[10,"17/504"],[11,"157/7623"],[12,"461/15120"],[13,"5251/390390"],[14,"4637/194040"],[15,"1237/96525"],[16,"9047/640640"],[17,"1142819/104144040"],[18,"34429/2162160"],[19,"1941703/276441165"],[20,"21883/1633632"],[21,"4184497/611080470"]].

Related archive lenses: [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). A common marked denominator aligns every fast phase; the weighted safe-mass deck keeps all different denominator apertures even where the max only sees the largest one.
