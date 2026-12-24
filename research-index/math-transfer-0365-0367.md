# Math transfer 365–367: Cayley addresses and resonant outliers

- 365, [S112](https://github.com/eliottcassidy2000/math/commit/bce4958729042035671bf23dfce0477f3591f2a3): the golden shadow (n−2+√(n²+4))/2 is [n−1;n,n,…], correcting the archived first coefficient n−2. The reciprocal periodic tail u solves u=1/(n+u), and the shadow is n−1+u.
- 366, [S116b](https://github.com/eliottcassidy2000/math/commit/876a536d91a16a191825135afc292f72eb4ca883): Q(x)=(1+x)/(1−x) gives Q(F_n/F_(n+1))=F_(n+2)/F_(n−1) for n≥2 by the sum and difference recurrence. For a positive Pythagorean triple, Q(a/c)Q(b/c)=((c+a)(c+b)/(ab))² by (c−a)(c+a)=b² and the swapped equality.
- 367, [S116b2](https://github.com/eliottcassidy2000/math/commit/b35159640a26e0f4f51289ec195f1ade2d215a94): under (x+y)/(1+xy), the two inputs 1/(2a+1),1/(2b+1) yield 1/(2c+1) precisely if (a−c)(b−c)=c(c+1). For c≥1 both factors are positive, and the pronic number is nonsquare. Hence there are τ(c(c+1))/2 unordered solutions.

## Fixed-difference outliers

For the [single-outlier setup](https://github.com/eliottcassidy2000/each-problem/commit/9b00eccdb6898bcc18cc0269cdc092c8f0cb24), let E_i be the old depth-at-least-i set, Q_i its measure, f(z)=1[||z||<1/h], p=2/h, h≥4. Keep the physical shells as in the [fixed-short ledger](https://github.com/eliottcassidy2000/math/commit/d04e2df7303383763f10870c42d265967b770203). For appended speeds v,v+d and fixed d≥1 the new kth tail converges to
Q_k+2p(Q_(k−1)−Q_k)+G(E_(k−2))−2G(E_(k−1))+G(E_k),
where G(S)=∫_S (p−||dx||)_+ dx.

Proof: in the old depth-(k−1) shell, either new bad speed suffices; at depth k−2 both are needed. On each full period [j/v,(j+1)/v], freeze the phase offset dx at dj/v. In the rescaled fast variable, the second bad-arc test changes only within d/v of either of its two boundary points. Thus the intersection mass changes by at most 4d/v² per period. The frozen overlap is (p−||dj/v||)_+/v, and 1-Lipschitz continuity of the overlap function gives at most d/v² more error on unfreezing its integral. For J interval pieces of S, truncated periods cost at most 2J/v. Each marginal differs from p|S| by at most 2J/v. This proves error O((d+J)/v) for the three shells, with J the total number of interval pieces after cutting the circle at zero.

For h=14,k=6,d=1 the old arcs for i=4,5,6 have denominators at most 3,2,2; only the zero arcs meet the support of the overlap. Put R_i=1/(14i). Then G(E_i)=2pR_i−R_i², Q_4=2R_4(1+1/2+2/3), Q_5=3R_5 and Q_6=3R_6. The limit is 26843/705600, while replacing G by p²|S| gives 1577/41160, larger by 1339/4939200. This is a special-base tail law, not an unrestricted Lonely Runner bound.
