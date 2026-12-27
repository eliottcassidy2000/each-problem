# Extra logarithmic power in the universal Collatz visit bound

Write rho=log_3 2 and H=H_2(rho)=0.9499555.... On any positive nonrepeating shortcut Collatz orbit, the number V(X) of states at all times with height <=X satisfies
    V(X)=O( X^H / (log X)^(0.51) )
with an absolute uniform constant. This improves the single-checkpoint square-root denominator. It does not exclude sparse divergent trajectories.

## Success and failure sectors

Let K=ceil(log_2 X). Take suffix sizes t_i=J R^i up to K/2, with J=ceil((log K)^4) and R=10000. Use the d=1+number of suffix sizes checkpoints K and K-t_i, and put C=(8d)^(1/H). If A_j-rho j <= -log_3(4C) at any checkpoint j, the first affine term of T^j u for u<=X is <=X/(4C). Its offset is at most (3/2)^A_j-1=O(X^(1-rho)), by the extremal affine sum, also <=X/(4C) for large X. Thus that shift reaches below X/C. Each shift injects visited states into the same orbit, so at most d V(X/C) starts succeed. Each of the rest has a unique K-bit word (the parity address modulo 2^K), and all its tested prefix counts stand above the low-odd threshold.

Use Bernoulli(rho) as a counting measure over words, not as a model of the orbit. If z=A_K-rho K and b=log(rho/(1-rho)), the counting weight is 2^(HK) exp(-bz). Unsuccessful words have z>-L, L=log_3(4C). The range z>D log K contributes O(2^(HK) K^(-10)) for suitable fixed D. For the remaining z, the reversed centered suffix sums S_t=A_K-A_(K-t)-rho t satisfy S_(t_i)<D log K+L at all tested t_i.

## A uniform killed-walk contraction at geometric times

Let Y_i=S_(t_i)/sqrt(t_i). Under the Bernoulli counting law
    Y_(i+1)=Y_i/100 + ξ_i
with independent centered innovations. Hoeffding's exponential bound gives E exp(-ξ_i)<=exp(1/8); their variance tends uniformly to rho(1-rho)(1-1/R). The binomial CLT gives Pr(ξ_i>0.2)>=1/4 uniformly for all sufficiently large K (t_i>=J and the limiting standardized threshold is below 0.42). The normalized upper barrier is at most 0.1 at each checkpoint for large K.

Set W(y)=1+0.01 exp(-y). If y>=-10, the chance to exceed the next barrier is at least 1/4, and
    E[W(Y_next) 1_(Y_next<=barrier) | y] <= 3/4 + 0.01 exp(0.1+1/8) < 0.9 W(y).
If y<-10, omit the killing indicator and use
    E W(Y_next) <= 1+0.01 exp(1/8+|y|/100) <= 0.9 W(y).
For the last inequality exp(1/8+|y|/100)<=exp(|y|)/2 and the remaining exponential gap easily exceeds 0.1. The initial E W(Y_0) is bounded by Hoeffding. Hence suffix survival is O(0.9^(number of checkpoints minus one))=O(polylog(K) K^(-η)), η=-log(0.9)/log(10000)>0.0114. The polylog factor is from starting at J rather than a constant height.

## Counting and recursion

Condition on the whole tested suffix, of length at most K/2. The remaining prefix count has maximum atom O(K^(-1/2)) uniformly. Summing exp(-bz) over the possible unit-spaced z>-L costs O(exp(bL)), itself polylogarithmic in K. Therefore the unsuccessful words number O(2^(HK) K^(-0.51)), absorbing both polylog losses in η-0.01. We have proved
    V(X) <= d V(X/C) + O(X^H (log X)^(-0.51)).
For F(X)=X^H (log X)^(-0.51), the slowly varying factor changes by 1+o(1) from X to X/C, and d C^(-H)=1/8. Thus d F(X/C)<=F(X)/4 for large X. Induction in height proves the bound uniformly, using V(X)<=X at bounded heights.

In particular the reciprocal sum over visited states above height X is O(X^(H-1)/(log X)^0.51). Any J consecutive distinct states contain a height at least a constant times J^(1/H)(log J)^(.51/H). These are physical occupancy constraints, not assertions about probable parity sequences or individual descent.
