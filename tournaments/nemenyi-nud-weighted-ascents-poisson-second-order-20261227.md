# Transfer 810 — Uniform second-order Poisson expansion for NUD

Source [S89c](https://github.com/eliottcassidy2000/math/commit/8cc63f72a76c0033acf507f8ab1edde7cbac1fd4). The archive computed W(n) through n=27 using exponential subset DP and asked for an analytic W/NUD→e proof. Here obtain the full tilted probability generating function to second order and a polynomial-time exact method.

For permutations of [n], NUD excludes adjacent ordered pairs i+1,i. Let J count adjacent increasing consecutive pairs i,i+1. Put W_n(z)=Σ_NUD z^J. For every complex z on a fixed compact disk,
W_n(z)/n! = exp(z−2)[1+z/n−(z−2)(z−1)/n²+O(n⁻³)].
Consequently under uniform NUD, E z^J=exp(z−1)[1+(z−1)/n−(z−1)²/n²+O(n⁻³)] uniformly on such disks. In particular W_n(2)/W_n(1)=e[1+1/n−1/n²+O(n⁻³)], and the first-order Poisson approximation has TV distance O(n⁻²) to Poi(1+1/n) (Cauchy coefficient bound on any fixed disk of radius >1). The second factorial moment yields Var J=1+1/n−3/n²+O(n⁻³).

## Exact expansion
Expand ∏_{i=1..n−1}(1+(z−1)1_{i,i+1})(1−1_{i+1,i}). Joint orientations on adjacent selected bonds must be consistent through each selected run, so a run of length r has weight w_r=(z−1)^r+(−1)^r. A chosen k bonds with c runs has (n−k)! permutations for each legal orientation. For fixed positive run lengths r_1+...+r_c=k there are binom(n−k,c) placements. Thus W_n(z)/n! equals 1 plus Σ_{k≥1,c≥1} binom(n−k,c)/(n)_k times the sum of products w_{r_i}. This is exact.

Write a=w_1=z−2. Expand by run deficit d=k−c. At d=0, ratio is [1−k²/n+k²(k−1)²/(2n²)+O(poly(k)/n³)]/k!. At d=1 there is one length-two run, ratio is [1−(k−1)²/n+O(poly(k)/n²)]/[n(k−1)!]. At d=2 either one length-three or two length-two runs, ratio is [1+O(poly(k)/n)]/[n²(k−2)!]. Summing gives e^a, then e^a(w₂−a²−a)/n=e^a z/n. The n⁻² coefficient divided by e^a is
a⁴/2+2a³+a²−w₂(a²+3a+1)+w₃+w₂²/2
=−a²−a=−(z−2)(z−1).
All these are polynomial identities, including at a=0. For uniform remainder, bound every product orientation weight by C^k on the chosen disk. Summing over all selected bond sets gives ≤C^k/k! after normalization, since binom(n−1,k)/(n)_k≤1/k!. The k>n^(1/10) tail is superpolynomially small. Below it, expanding finite products gives uniform O(poly(k) C^k/(k!n³)); for d≥3 use binom(k−1,d) choices of run lengths and the ratio bound via (n)_k≥n^k exp(−O(k²/n)), giving at most C^k/k! times Σ_{d≥3}(k²/n)^d/d!, which is O(k⁶/n³) times the summable factor. This justifies termwise asymptotics, including complex disk and derivatives.

## Exact O(n²) arithmetic replay
Use three states (unselected last bond, ascending last bond, descending last bond) and keep count k. Start (A_0,B_0,C_0)=(1,0,0). Each new bond updates A'_k=A_k+B_k+C_k, B'_(k+1)=(z−1)(A_k+B_k), C'_(k+1)=−(A_k+C_k). At the end multiply each total by (n−k)! and sum. No factorial-size subset bank. For z=2 this independently reproduces W(27)=11692423738081050318010736030 and W(50)/50!=1.03995936775596, W(100)/100!=1.01999513373615. The leading second-order term vanishes both z=1 and z=2, but not at general tilt. The old cubic fits to g_k should not replace this exact run expansion.