# Growing terminal alphabet: a strong two-return Möbius chart and exact large integral founders

30 December 2026. Responds to [Riemann's all-word shared-root terminal cap](https://github.com/eliottcassidy2000/each-problem/commit/9e4a33567a693dc717aefc69cc558d4674e4b5c3). Read actual [S264 fusion proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session264_constructive_20261111/fusion/PROOF.md). We give a growing terminal alphabet and larger exact integral Q witnesses; no dense infinite family yet.

## 1. Strong chart and exact Möbius law

Take two arbitrary nonempty tournaments A,B and three distinct singletons z,a,b. Order the nonroot blocks A,a,B,b with all arcs forward except b→a. Orient z→every nonroot vertex except a→z. It is strong: pick Hamilton paths of A and B, concatenate z,A,a,B,b; b→a returns to a, and a→z closes reachability. In particular every vertex reaches z and z reaches every vertex.

Write C_j for ordered j-path covers with empty slots; h=H(B), v=C_2(B)/h, w=C_3(B)/h, u=C_2(A)/H(A). Let C be the induced board a,B,b with only the spanning return b→a. Then
```
H(C)=h(1+v);
C_2(C)=h(4v-2+2w).
```
Paths with return split B across two runs; those without return use a,B,b in order. For two-path covers without the return, assign a and b independently to one of the two paths, except when a,b are adjacent in that path (two forbidden choices, H(B) each); when the return is used in either path, B splits among three ordered runs.

For the pointed terminal factor T=z∪C, let rho=C_2(C)/H(C)=(4v−2+2w)/(1+v). Its signed normalized S264 coordinates are
```
c=1, eta=-1/(1+v), x=v/(1+v),
b_T=rho-3v/(1+v).
```
Indeed the only nontrivial root-end paths enter z from a. Weighted paths ending at a in C contribute h (singleton) and C_2(B) (return), so c=1. Their signed odd-minus-even sum is h since the other terms are the alternating two-cover polynomial K_B(−1)=0, proving eta. Odd root cycles in T have z,b,a and an even number of B vertices. Their weighted packing contributions sum to C_2(B) by the same K_B(−1)=0, giving x. Weighted root-start paths exclude precisely those nonempty C-paths starting at a. Such paths contribute 2C_2(B)−h (split B and choose where b goes, excluding a→b with no intermediate B). Thus U(T)=C_2(C)−(2C_2(B)−h), giving b_T.

Fuse on z the root-source factor z→A (normalized b=u−1, delta=−1, x=c=0) and T. The literal S264 matrix law yields
```
H_total=H(A) h (1+v)(1+u),
R_total=H(A) h [u(4v−2+2w)+1−2v],
Q=3R_total/H_total
 = 3[u(4v−2+2w)+1−2v]/[(1+u)(1+v)].
```
This is a physical strong chart with no repeated shared-root assumption. In particular c_last=1 while rho_last can grow without bound (e.g. transitive B of t sites gives rho~2(3/2)^t). It genuinely escapes the *fixed* terminal cap; the integrality gate remains essential.

## 2. Exact large integral Q founders

Search among exact H,C2,C3 profiles of all labeled blocks through six sites and sampled seven/eight-site blocks yielded these witnesses. The two full boards independently checked by literal subset start/end path DP:
```
A rows: [0,1,3,7], H=1, C2=16
B rows: [6,108,72,65,79,93,1], H=35,C2=676,C3=5649
Full rows: [16350,16352,16354,16358,16366,8129,8576,15104,12800,12352,13248,14144,8256,32]
Root 0, order14, (H,R,e)=(12087,221595,35), Q=55.

A rows: [0,93,33,21,69,91,13], H=27,C2=576
B rows: [46,8,2,4,15,30], H=9,C2=144,C3=1089
Full rows: [65278,65280,65466,65346,65322,65418,65462,65306,32257,56320,36864,33792,34816,40448,48128,256]
Root 0, order16, (H,R,e)=(92259,1568403,243), Q=51.
```
By the [higher suffix law](https://github.com/eliottcassidy2000/each-problem/commit/cff4163fd6237e47d0c84c06f3d64abf16769afc), Q=51 supplies every suffix at each higher dyadic gap, while Q=55 supplies precisely half. Other observed Q values in this profile bank were 7,9,13,17,27,31,33,35,39,43. These are existence, not minimality or completeness claims.

Independent verifier: D(S,i)=sum over incoming last arcs D(S−i,j), S(S,i)=sum over outgoing first arcs S(S−i,j), singleton initial counts1. H(S)=sum_i D(S,i), H(empty)=1. R=Σ_{S containing z} S(S,z) H(complement), e=D(all,z). Total 81,920 subset states for the displayed two boards. Strongness also follows by construction.

## 3. The previous 11-debt persists, with an extra exact local congruence

Let B consist of m>=1 ordered copies of Riemann's literal factor-20 block and any number of singleton sites. As shown in [the earlier wrapper note](https://github.com/eliottcassidy2000/each-problem/commit/555cbc5dae1a7c7cd3eb8967f3f4a4162c339c08), v_11(v)=0 and v_11(w)=−m. Therefore 4v−2+2w has valuation −m, whereas 1−2v is integral. Write s=v_11(u) and e=v_11(1+v).
If s<m, the numerator (ignoring the unit 3) has valuation s−m and the denominator valuation e+min(s,0), or at least e if s=0. Hence Q is not integral. For s>=m the first denominator factor 1+u is a unit, and the exact additional local gate is
```
u(4v−2+2w)+1−2v ≡0 mod 11^e.
```
In particular both strong wrappers fail with all transitive prefixes when the repeated seven-site block is used, but new A,B pairs evade that obstruction as the explicit founders show.

For general profiles with u=r/s reduced, set L=4C2(B)−2H(B)+2C3(B), J=H(B)−2C2(B), d=H(B)+C2(B). Exact arithmetic qualification is d(r+s)|3(rL+sJ); the first independent necessary divisibility r+s|3(L−J) gives a finite divisor bank for each chosen B, before its remaining congruence. Thus we have reduced the growing terminal search to actual two-cover ratios and three-cover debts, not treated them as arbitrary tunable rational numbers.

Three archive lenses: [rooted clean-cut deck](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183). The [peer's all-word terminal cap](https://github.com/eliottcassidy2000/each-problem/commit/9e4a33567a693dc717aefc69cc558d4674e4b5c3) is respected: the terminal alphabet really grows. Strong density, global Chan–Pak, and arbitrary integer targeted synthesis remain open.
