# Short-plateau false positives at negative critical Collatz lengths

2026-12-25 UTC. The public [Plasma critical-time section](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/critical_time.tex) proves that three additional odd returns give an exact plateau test for a visit to 1, and gives the distribution at negative integer lengths. One or two additional returns instead have nonvanishing plateau probabilities even within a fixed negative length band.

Use its notation: x uniform in 1,...,floor((4/3)^m); F_m=4^(-m) R^m x and L_m=floor(log_2 F_m). For any fixed j>=0 let D_j=L_(m+j)-L_m. Conditional on L_m<0, as m grows, D_j converges in law to
```
floor(log_2 W + j log_2(3/4)),   W uniform on [1,2).
```
This holds jointly for any finite collection of j with the *same* W, and also conditional on L_m=-k for any fixed k>=1. In particular the probability of no apparent change after one return tends to 2/3, and after two returns it tends to 2/9. After three returns it tends to zero in this negative band. The one- and two-return equalities on this band are asymptotically false certificates of a visit to 1.

## Proof from the marked restart comparison

Write Y=-B_(2m) as in the source. Fix an epsilon strip and first let m grow outside |Y|<=epsilon sqrt(m); then send epsilon to zero. On the negative side Y<0 every fixed finite list of odd sites from u_m is before the delayed meeting and tends uniformly to infinity, outside the source's negligible event. The source gives the limiting law of F_m on this side as half of uniform on [0,1]. On the positive side with a cyclic component, the contribution to L_m<0 tends to zero, by the scaled positive length and a finite high-density list of cyclic components as in the proof of the source theorem.

On the positive side with escape, apply the same bounded-site deadlines used for the source's escape-correction proof. For each fixed B all visits to sites <=B occur before the relevant restart odd index s, with probability 1-o(1), since s is of order sqrt(m) and the deadline is O(m^(1/4)). After the matched meeting, u_m and any fixed number of following odd sites of the original orbit are therefore >B, apart from negligible events. Send B upward. The limiting F_m law on this part is half of the image of du times nu_e(dt) under (u,t)->u/t, with u uniform on [0,1] and reciprocal escape correction t in [D_*,1]. Restricting to F_m<1 makes this measure exactly (epsilon_e/2) times uniform on [0,1], because for fixed t the event u<t has measure t and the conditional ratio u/t is uniform. Here epsilon_e=integral t nu_e(dt), also valid when there are no escapes.

On the two contributing parts, for fixed j,
```
F_(m+j)/F_m = product_(i=0)^(j-1) (3+1/u_(m+i))/4 -> (3/4)^j
```
in probability on the restricted measures. Thus the joint finite-lag length laws are obtained by taking floors on the same limiting uniform F_m conditional on F_m<1. All discontinuity locations have zero measure, including the possible band endpoints. For a uniform variable U in [0,1), in each dyadic band [2^(-k),2^(1-k)) the rescaled mantissa 2^k U is uniform on [1,2); this also holds when the negative bands are mixed. Therefore D_j has the claimed common-W law. For an equality D_j=0 one needs W >= (4/3)^j, giving 2/3 and 2/9 for j=1,2 and no interval for j>=3. On the contributing parts the odd sites tend to infinity, so in particular they are not 1 at any of these fixed lags apart from negligible mass. This does not say whether those starts visit 1 at much later times.

As an absolute reading, for every fixed k>=1,
```
P(L_m=-k, L_(m+2)=L_m) -> 2^(-k) (1+epsilon_e)/9.
```
The two-read ratio is universal within the negative bands, despite the escape-dependent factor in their total mass. No assertion is made about the two-return plateau fraction conditional on positive cyclic bands, where cycle phases can matter.
