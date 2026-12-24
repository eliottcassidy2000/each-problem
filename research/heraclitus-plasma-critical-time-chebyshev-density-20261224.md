# Critical-time moments: certified spectral filters for Collatz basin density

Source fully read: plasma-ai/collatz pinned 356812b5f350b4c518d42897b2b8d17495ff7754, paper/parts/p01_one_random_start/critical_time.tex, lines 1–EOF (last range 901–1350). In particular the source itself already proves the optimal threshold one and gives the x=31,m=12 counterexample to threshold zero; do not rediscover or claim that result as ours.

## Extension: moment filters
Assume the source critical-time law and its component density theorem. Write Z=a_C², M_j=E Z^j (M_0=1), rho=P(Z=1). The paper proves a_C<1/9 for every nontrivial cyclic component and a_C=0 on escape, so the entire remaining spectral measure is supported on [0,b], b=1/81. Its moment theorem recovers M_j from normalized even length moments for each fixed j.

For j>=1, 0<=M_j-rho<=b^j(1-rho). Furthermore M_{j+1}-rho<=b(M_j-rho), giving (M_{j+1}-b M_j)/(1-b)<=rho<=M_{j+1}. This uses actual limiting moments, not a numerical claim about finite samples.

A stronger finite-order extraction uses Chebyshev T_k, defined by T_0=1,T_1=x,T_{j+1}=2xT_j-T_{j-1}. Put A=T_k(161), P_k(z)=(T_k(162z-1)+1)/(A+1), Q_k(z)=(T_k(162z-1)-1)/(A-1), k>=1. Both equal 1 at z=1. On [0,1/81], 0<=P_k<=2/(A+1), -2/(A-1)<=Q_k<=0. Therefore E Q_k<=rho<=E P_k, and the interval has width at most 4/(A-1) (indeed exact pointwise difference 2(A-T_k)/(A²-1)<=2/(A-1)). Each expectation is an explicit linear combination of the first k moments, including M_0. Since A=((161+sqrt(161²-1))^k+(161-sqrt(161²-1))^k)/2, the width decays on the order of (161+sqrt(25920))^-k, rather than 81^-k for raw moments.

k=1 gives P=z, Q=(81z-1)/80, the elementary interval. The degree-two filter uses T_2(162z-1)=52488z²-648z+1, A=51841; hence upper=(52488 M_2-648 M_1+2)/51842, lower=(52488 M_2-648 M_1)/51840. For rho=1 the interval collapses. Strong coefficient cancellation means fixed-order limits must be taken before increasing k unless quantitative errors are available.

## Offset threshold
For integer w and x<=2^w(4/3)^m, the same source product bound gives F_m<2^w(40/27) on nonperiodic u_m, hence L_m>=w+1 certifies periodicity. This is an offset version of the source's exact zero-offset threshold, not a proof of a counterexample. The critical spectrum is a bounded-support moment problem: Chebyshev interpolation isolates the trivial-cycle atom; the remaining escape/cyclic split still needs the two-reading or zero-atom test.

The result resembles historical 64-row bracket/finite observation, level-11 spectral separation, and signed 110 Collatz rail: a bounded invisible band can be filtered without reconstructing its internal distribution. These are method analogies, not equivalences. No Collatz resolution claimed.
