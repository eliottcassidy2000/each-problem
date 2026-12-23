# Cheaper Collatz-source intercept: exact fractional moment boundary

Source: [S99 intercept moment boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/transfer/INTERCEPT_MOMENT_BOUNDARY.md). The inherited proof gives finite first through third integer moments and infinite fourth. We extend its criterion to every real moment order.

Under the stated punctured Haar source law, stopped map n↦Un+V satisfies 0<U<=3/2, EU=1, m_r=EU^r the least nonnegative root of m=L_r+B_r m³, with B_r=3^r/(2^(3(r+1))-1), L_r=3^r/(2^(r+1)-1)-B_r. Branch mass is 1/7 with three independent child source maps. The precise real threshold r_* is the unique root in (3,4) of
```
3^r/(2^(r+1)-1) + 7*3^r/(2^(3(r+1))-1) = 2.
```
Numerically r_*=3.23945712098835... . Then E V^r <∞ exactly for 0<=r<r_*, and the moment at r_* itself diverges.

## Proof
Orders below or equal three and at least four already follow from the inherited integer moments. For 3<r<4, write the branch decomposition V=W_0+W_1+W_2+W_3, where W_0=bU_1U_2U_3, W_1=V_1U_2U_3, W_2=V_2U_3, W_3=V_3. For nonnegative w_i, max w_i=M and R=sum(other w_i), elementary mean-value inequality gives
```
sum w_i^r <= (sum w_i)^r <= sum w_i^r + r 4^(r-1) sum_(i!=j) w_i^(r-1) w_j.
```
The upper bound follows from (M+R)^r-M^r<=r(4M)^(r-1)R and including the other nonnegative pure powers. By bounded U,b, every mixed term has finite expectation controlled by EV^(r-1) and EV, with different V_i independent; no same-child U,V independence is assumed. Root and leaf parts are bounded. The pure child terms have total expected coefficient alpha=(1+m_r+m_r²)/7 on EV^r.

To avoid assuming the desired moment finite, truncate to completed trees of height<=h as in S99: the r-th moment satisfies y_h<=alpha y_(h-1)+C with a uniform C from the mixed-term bound. If alpha<1, induction plus monotone convergence proves finiteness. If alpha>=1, the lower bound gives EV^r>=alpha EV^r+c for strictly positive leaf contribution c if the moment were finite, contradiction. Thus equality also diverges.

The condition alpha<1 is m_r<2. Since U bounded and nonconstant, m_r is continuous and strictly increasing for r>=1: convexity of E U^r and strict Jensen at EU=1 imply strict increase beyond 1 (or use E U log U>0). The inherited cubic f_r(x)=L_r+B_rx³-x is strictly decreasing on [0,2] for r>=1, because B_r<=1/21. Its least positive root crosses 2 exactly once in (3,4) by the source's integer endpoint checks. Evaluating f_r(2)=0 gives the displayed threshold. The decimal approximation is merely a numerical bisection, not a proof of the exact crossing.

This is a moment criterion, NOT yet a proof of power-law tail asymptotics for V. The S94 critical parity clock tail exponent1/2, S73 native ROOT literal-clock exponent1, and S97 positive-integer cheaper queue logarithmic finite clock are three different source/functionals and do not contradict this source-intercept threshold. In particular no claim about convergence or Haar resampling of a fixed integer follows.
