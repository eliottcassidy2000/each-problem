# Quantitative common-bit pair law: uniform polynomial error by optimized clock blocks

Source fully read: plasma-ai/collatz@356812b5f350b4c518d42897b2b8d17495ff7754, paper/parts/p07_machinery/two_paths_common_bits.tex L1–1400, 1401+ empty. L1–500 previously read and exact holding/drift extension each-problem@226d373a8f688685e6fa8bb54bb4d8c9c65be298; this pass actually read L501–EOF, including clock lemma, order lemma, rational denominator argument and entire two-track entropy contraction. Lagrange's independent L501–569 read credited but not counted as our own. The source proves uniform erf survival with o(1). We sharpen that specific estimate quantitatively without strengthening any global Collatz assertion.

## Claim
With integral initial intercept, 0<=D_0<=C sqrt(M), H_0=Γ_0²<=M^C, for every ε>0,
 |P(τ>M)−erf(D_0/sqrt(M))| + P(τ>M,D_M<=0) = O_{C,ε}(M^(-1/7+ε)).
This is for the Haar/common-bit sample and adjusted-count coalescence. It is not a bound on fixed-integer convergence.

## Optimized clock (same atom/word comparison)
Use threshold h=floor(M^(2/7)), u first gap at most h, block size k=ceil(M^(2/7−δ)), block relative tolerance M^(−1/7+δ) for arbitrarily small fixed δ>0, and initial burn-in l0=ceil(M^.6). For l≥l0 the initial gap O(sqrt M) and Hoeffding for separate fair tracks give |D_l|<=M^.55, both counts J_l>=M^.55 with failure exp(−c M^.1), simultaneously. For source Γ drift and E U_l=l/4, Markov plus union bounds give polynomial intercept/offset caps Γ_l<=M^K, U_l<=M^K (choose K large for arbitrary polynomially small failure). Also at every time 0<=l<=M, without burn-in, Γ_l<=M^K except O(M^(−A)) for chosen A by drift EΓ_l<=Γ_0+O(1) and K depending C,A. This blanket cap avoids needing a separate early-hit argument; logarithm of its square remains O(log M).

For a deterministic complete block start l≥l0 with g=|D_l|>h, fix both counts, upper index, a=floor(B/3^g). Number of tuples polynomial. Source exact numerator injectivity gives joint atom mass <=2^(−l)+M^K 3^(−g)<<M^K 3^(−g), since J_l>=g. Average over the 3^g representatives of intercept modulo 3^g and fresh lower-site bits mod2^k, exactly as source. A bad block under this averaged law has probability <=2 exp(−2k M^(−2/7+2δ)) +2^k 3^(−g). The first is superpolynomial since k M^(−2/7+2δ)>=M^δ, second also superpolynomial since k=o(h). Multiply by polynomial tuple/atom factors and sum over at most M blocks. Thus outside O(M^(−A)) for any fixed A,
 |Q_j−j/2|=O_C(M^(6/7+δ)), 0<=j<=u∧M.
Initial burn-in and at most one partial block cost O(M^.6+k), smaller. No false conditioning on survival: the joint intercept atom bound is used unnormalized.

## Reflection and coalescence tail
If D_0<=h, source integer bound gives survival O((1+h+sqrt(log M))/sqrt M)=O(M^(-3/14)), and erf similarly. Otherwise D_0>h, using the coupling D_j=D_0+simple symmetric walk S_{Q_j}, the event u>t is sandwiched between deterministic walk survival above h to lengths t/2±O(M^(6/7+δ)), with O(M^(−A)) failure, for each t∈[M−M^(6/7), M]. Exact lattice reflection and uniform binomial normal approximation (absolute O(M^−1/2)) give
 P(u>t)=erf((D_0−h)/sqrt(t))+O_{C,δ}(M^(−1/7+δ)).
The error includes clock perturbation, since the survival function derivative with respect to t/M on [1/2,1] is uniformly bounded for normalized starts in [0,C]. Replacing D_0−h by D_0 adds O(h/sqrt M), smaller.

Let w=ceil(M^(6/7)). On u≤M−w and polynomial intercept cap, gap h and the source integer-intercept bound from the stopping state give conditional P(τ>M|F_u)≪(h+1+sqrt(log M))/sqrt(w)=O(M^(−1/7)). The late approach window M−w<u≤M has probability O(M^(−1/7+δ)) by taking the difference of the reflected limits at the two endpoints. If u>M then the counts are positively ordered and have not coalesced; if surviving and D_M<=0, u≤M must occur. Therefore both error terms in the claim are of the required size. Choose δ<ε; constants may depend C,ε. The optimization balances clock exponent a/2 with post-hit/late-window exponent (1−2a)/3 at a=2/7. This is a gain over the source's convenient .95 exponent, not an optimal-rate claim.

## Boundaries
Rational denominator phase and one-more-digit contraction in the remaining source were read; the preceding argument is only for integral initial intercept and polynomial normalized height. The source's exact 3-adic entry and restart must be priced separately before applying this bound to moving rational shifts. The next paper input is pair_law.tex.
Fresh roots: our exact holding register and previous Chebyshev basin observer, Lagrange's power-ray oscillation and reflection-fixed Berry–Esseen (distinct model), and the archive's named first-hit Gilbreath wall: hit chronology must stay distinct from eventual merging. No fixed-start or Collatz conjecture resolution.
