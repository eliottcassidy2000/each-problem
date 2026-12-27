# Entropy of distinct physical parity windows forces superlinear polynomial height
2026-12-27.

Use the positive integer shortcut Collatz map T(x)=x/2 for even x and (3x+1)/2 for odd x. Suppose the orbit x_0,x_1,... is nonrepeating (hence escapes every finite set). Write M(t)=max_{0<=i<t} x_i, e_i=x_i mod2, alpha=1/log_2(3)=0.63092975357..., H=H_2(alpha)=0.949955527188... and beta=1/H=1.052680858607..., where H_2 is binary entropy.

**Theorem.** Every such nonrepeating positive orbit satisfies
liminf_{t->infinity} M(t)/t^beta >= 1/2.
In particular no escaping ordinary Collatz orbit can have M(t)=O(t^d) for d<beta, including linear-height counter models. This is an unconditional necessary condition, not a proof that nonrepeating orbits exist or an unrestricted convergence theorem.

Proof. Distinct positive states imply sum_{i<t} 1/x_i <= harmonic(t) <= 1+ln t. The exact log balance gives
log_2(x_t/x_0) = -t + log_2(3) sum_{i<t} e_i + sum_{i<t} e_i log_2(1+1/(3x_i)).
The final sum is nonnegative and <=(1+ln t)/(3 ln 2), uniformly, rather than only o(t). Also x_t <=2M(t), so the deviation between the empirical odd frequency on i=0,...,t-1 and alpha is bounded by O((log(M(t)+1)+log t+log(x_0+1))/t).

Put L=ceil(log_2(M(t)+1)). The first t starting states lie in [1,2^L-1], are distinct, and have pairwise different length-L parity windows by finite parity bijection (each specified parity word determines a unique residue modulo 2^L; induction uses the odd affine slope at each division by two). Choose a uniformly random starting index I from {0,...,t-1}, and let W=(e_I,...,e_(I+L-1)). Hence Shannon entropy H(W)=log_2 t, not just a factor count. Each coordinate mean differs from the empirical odd frequency over the first t starts by at most 2L/t: this follows by shifting the averaging interval by <=L-1. By Shannon subadditivity,
log_2 t = H(W) <= sum_{j=0}^{L-1} H_2(P(e_(I+j)=1)).
If M(t)>t^2 the claimed lower bound is immediate. For the other t, L=O(log t) and each coordinate mean is alpha+O(log t/t), so differentiability of H_2 on an interval around alpha gives
log_2 t <= L H + O((log t)^2/t).
Thus L >= beta log_2 t-o(1). Since L < log_2(M(t)+1)+1, M(t)+1 >= 2^(-1-o(1)) t^beta. This uniform dichotomy proves the liminf statement. Shortcut steps are used for counting t; ordinary native step time differs by at most factor 2, so the exponent obstruction holds in native time as well, though its displayed constant is for shortcut time.

**More general empirical window bound.** At any length ell, equal windows correspond to congruent states modulo 2^ell. Among t distinct states <=M(t), no word can occur with multiplicity exceeding 1+floor((M(t)-1)/2^ell). Consequently the empirical min-entropy is >=log_2(t/(1+floor((M(t)-1)/2^ell))), and so is Shannon entropy. This lower bound can be compared directly with coordinate marginals, without equating distinct-word count and empirical entropy. At the largest precision it becomes the equality H(W)=log_2 t used above.

Relation to the earlier entropy-height law: distinct states already imply P(L)>=t at precision L, hence polynomial height forces positive factor entropy. The new restriction uses the actual empirical odd bias alpha imposed by exact near-zero log drift, rather than the full binary alphabet's entropy 1. No assumption of independent parity bits or a random orbit is made. Running maximum height is bounded below; no claim that every individual late state has that growth.