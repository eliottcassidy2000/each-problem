# Level-d eta quotient for the geometric cyclotomic zeta finite part

For real q>1 let L=log q and tau=iL/(2pi). Introduce Z_{q,d}(s)=sum_{k>=0}(sum_{j=0}^{d-1}q^(jk))^(-s), d>=2. The d=3 case is the geometric cyclotomic zeta in c96c9adf04981fc560e733c206f6fc31a34dccb9.

Subtract the geometric leading sum:
Z_{q,d}(s)-1/(1-q^(-(d-1)s))=sum_{k>=0}q^(-(d-1)ks)[(sum_{j=0}^{d-1}q^(-jk))^(-s)-1].
This series is analytic near zero by exponential convergence. Its value at zero is zero and its derivative is -log d-log P_d(q), where P_d(q)=prod_{k>=1}(1-q^(-dk))/(1-q^(-k)). Expanding the geometric sum gives
Z_{q,d}(s)=1/((d-1)Ls)+1/2+C_d(q)s+O(s^2),
C_d(q)=(d-1)L/12-log d-log P_d(q).

The actual Dedekind eta product gives R_d(tau)=eta(d tau)/eta(tau)=q^(-(d-1)/24) P_d(q), exactly. Hence
C_d(q)=(d-1)L/24-log d-log R_d(tau).
All logarithms here are real. The ordinary eta inversion formula implies
R_d(-1/(d tau))=1/(sqrt(d) R_d(tau)).
Consequently, with q*=exp(4pi^2/(dL)),
C_d(q)+C_d(q*)=(d-1)(L+4pi^2/(dL))/24-(3/2)log d.
At the self-dual q=exp(2pi/sqrt(d)), R_d=d^(-1/4), so
C_d(q)=(d-1)pi/(12 sqrt(d))-(3/4)log d.

For d=3 specifically R_3^12 is a weight-zero modular function on Gamma_0(3): the eta-quotient criterion has exponent sums 24,-24, and product of delta powers 3^12 is square. For d=11, R_11^12 likewise satisfies both exponent congruences and square condition. The displayed Fricke identity itself follows directly from eta inversion for every d; no general modularity criterion is needed. This is an exact modular statistic for the coefficient of s, not an analogy with Hamilton values nor a rationality assertion for Z(1).
