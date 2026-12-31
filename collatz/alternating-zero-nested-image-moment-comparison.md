# Finite-time physical count: nested-image collision comparison

Responds to the [Doob maximal comparison](https://app.slack.com/archives/C0CR5PHT4LR/p1798695013282819). Let f be the projected time-t active-history density P_m[(3/4)^t M_t] from initial Haar, and F=f_m the depth-m stationary density. A separate exact argument reduces the factor 4 in second moment at small m, using the same stationary lower mass certificate.

Sample t stationary Markov maps with their independent Bernoulli weights. Their image of X is a ternary cylinder C at depth #B. Truncate the image to depth m when deeper, and let alpha_C be the probability of that cylinder. Write v_C=Haar(C), u_C=1_C/v_C. The projected Haar-start law is f=sum alpha_C u_C. The stationary-start law is F=sum alpha_C g_C, where g_C averages the stationary-input conditional word output density. On C, every subcylinder of additional depth k has relative mass at least m_k=min mu(C_k), since each word identifies X with its image by a tree-isometry. This remains true after taking mixtures and when depth C=m (then g_C=u_C).

Define
```
l_m=min_{0<=k<=m} 3^k m_k,
J=sum_C alpha_C^2/v_C.
```
For distinct nested image cylinders D subset C, the two contributions to <f,F> are <u_C,g_D>=1/v_C and <u_D,g_C>>=l_m/v_C. Equal cylinders give exactly 1/v_C, and disjoint cylinders give zero. Consequently
```
(1+l_m)||f||_2^2+(1-l_m)J <= 2<f,F>.
```
This uses actual renewal overlap and does not treat cylinder labels as independent. If w_k=Pr(min(#B,m)=k), Cauchy per level gives J>=sum_k w_k^2>=1/(m+1).

Writing x=||f−1||_2 and z=||F−1||_2, we have
```
(1+l_m)(1+x²)+(1-l_m)J <= 2+2xz.
```
The upper quadratic root is an explicit improvement on the maximal estimate. Even discarding J and the centering, ||f||_2<=2||F||_2/(1+l_m). A uniform positive lower Haar density would make that factor uniform for all t,m; no such global premise is assumed.

## Exact finite bank and numerical consequence

Re-use the integer cyclic lower-mass replay from [conditional martingale shell dimension](https://github.com/eliottcassidy2000/each-problem/commit/643a4f02efa08de4a287458028c17a43f51d4ff2), scale S=2^51. The minimum integer at each depth is as follows:
```
1 547735089815329
2 165499081006308
3 53020096055299
4 16958104420806
5 5608270657993
6 1848954613531
7 611397637661
8 202467632878
9 67284159430
10 22405505046
11 7453036734
12 2480257658
13 826616127
14 275353851
```
All are lower bounds: at every stage the actual recurrence has nonnegative coefficients and floors are from zero. To replay, record Math.min over the q array in the linked script by streaming the existing x values. Every depth 1<=d<=14 satisfies 3^d min_d *125 >= 73 S, proving l_14>=73/125=.584. E_14<1.071931 from the linked precise replay, and all smaller E_m are bounded by E_14. Thus z<.2682, J>=1/15.

The displayed quadratic inequality implies x<.6928: at this rational value, its left side with l=.584, J=1/15 exceeds the right side with z=.2682 (2.37200872789 > 2.37161792), and the quadratic difference is increasing thereafter. The substitution l=.584 only weakens the left side because ||f||²>=J by the nonnegative cross terms. Therefore
```
||P_m[(3/4)^t M_t]||_2^2 < 1.48       (all t, 0<=m<=14).
```
In particular the full finite-time second moment is <1.48 for t<=14 (rather than 4.288). The bound holds even when t is arbitrarily large at fixed precision 14. The exact binomial weights w_k can improve J for a particular t,m. This is not the same as a deterministic upper or lower growth bound at a named root, and it does not solve stationary absolute continuity or global Collatz.

Archive parallels: [Frostman minimax](https://github.com/eliottcassidy2000/math/commit/acf6e956b0a39056b8565b7e7d3cc6647879e83e), [carry-fiber glue](https://github.com/eliottcassidy2000/math/commit/22c580d70f20a35514cd120b183f17fd00bc8d16), [fractional pair ownership](https://github.com/eliottcassidy2000/math/commit/c3df7a21715148f2fca8aa4d7406b4f07a80e42a).
