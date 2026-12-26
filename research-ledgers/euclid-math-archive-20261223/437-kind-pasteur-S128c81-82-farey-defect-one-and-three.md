# S128c81-82 — exact Farey defect 1 and 3 for all consecutive cores (pass437)

Source [THM-1153](https://github.com/eliottcassidy2000/math/commit/e6ef58e0d2b1134e5d013055b0093514de97541c) reports the 12n+1 and 12n+3 shapes, without pinning the latter. The following explains the specific 168,338 pair as a complete infinite family.

Write M(V)=max_t min_{v in V} ||vt||, q>=3, m=q-1, core V0={1,...,m}. Suppose K is a positive multiple of q.

**Theorem A.** For K>=2m, M(V0 union {K})=K/[q(K+1)]. Adding arbitrary further speeds preserves precisely this value iff each extra speed is safe at t=K/[q(K+1)] (or its reflection, equivalent).

**Theorem B.** For K>=3m, M(V0 union {K,2(K+1)})=2K/[q(2K+3)]. Both formulas are exact, and the only maximizing times modulo 1 are the displayed maximum and its reflection. For q=12,K=168 this yields 28/339, so c=3 is not an anomaly; q=12,K=312 yields 26/313 for the single-killer value, and 364 is safe there.

Proof of localization. If core is safe at height 1/q-delta, the q points {0,t,...,mt} have distinct ranks r_i in 0,...,q-1 with r_0=0, and every circular gap is at least 1/q-delta. Thus the errors E_i={it}-r_i/q and every difference E_j-E_i are bounded in absolute value by m delta: use the sum of respectively r or q-r successive gaps. Put p=r_1. Since i*t differences are t modulo 1, the integer r_(i+1)-r_i-p is divisible by q whenever 2m delta<1/q (because E_(i+1)-E_i-E_1 has absolute value <=2m delta). Hence r_i=ip mod q and p is a unit modulo q. Write t=p/q+h. In particular |h|<=m delta. The two rank-1 and rank-(q-1) velocities i_+,i_- satisfy i_++i_-=q. Their core distances near p/q give the upper bound 1/q-s|h|, where s=i_+ if h<=0 and s=i_- if h>=0. No hidden wrap: by induction {it}=r_i/q+i*h, since each consecutive difference differs from t by the exact integer determined by the ranks. Rank one and q-1 are within m delta<1/(2q) of their prescribed positions.

For Theorem A test t_A=K/[q(K+1)]<1/q. All core multiples i*t_A lie between t_A and 1-t_A; K*t_A is within t_A of the integer K/q, exactly t_A away. Hence the value is at least t_A. For any competitive t take delta=1/[q(K+1)]; localization applies. Because K is divisible by q, ||Kt||<=K|h|. Therefore min(1/q-s|h|,K|h|)<=K/[q(K+s)]<=t_A, equality only s=1 and |h|=1/[q(K+1)]. When s=1, either p=1 and h<0 or p=q-1 and h>0. This proves uniqueness and the extra-speed criterion.

For Theorem B set L=2(K+1), t_B=2K/[q(2K+3)]<t_A. Core min at t_B equals t_B, K*t_B is within 3K/[q(2K+3)]<1/2 of K/q (q>=3), and L*t_A=2K/q is integral, L*(t_A-t_B)=t_B. Thus M>=t_B. With delta=3/[q(2K+3)] and K>=3m localization applies. If s>=2, previous upper bound K/[q(K+2)]<t_B excludes competitiveness. By reflection assume p=1,h<0. For t<=t_A, min(t,L(t_A-t))<=L*t_A/(L+1)=t_B, equality only t=t_B. For t>=t_A, min(K(1/q-t), L(t-t_A))<=K L*(1/q-t_A)/(K+L)=2K/[q(3K+2)]<t_B for K>1. This proves theorem.

Consequences: the special two-killer construction shifts denominator defect from 1 to 3 when the second killer is exactly twice the first denominator-scale K+1. The two speed ratios carry literal arithmetic, not arbitrary Farey-neighbor magic. For fixed q all values approach 1/q; they do not settle unrestricted LRC. The archived 2..12 core is a different case and not asserted here.

Cross-connection: compare the peer's branch-point restriction on admissible rational Collatz carriers, where the finite labels cannot substitute for literal displacement and valuation; here localization forces literal ranks before the active-pair arithmetic. The marked centre ledger of pass436 separates the rank condition from the size of the interval.
