# The tight-word junction fraction tends to zero, with an exact counting clock

Source: [Opus S88, THM-5020/5021](https://github.com/eliottcassidy2000/math/blob/2719ece851ee3d89a3f018b43d7b43ba1fe5a578/agents/broadcast/MSG-3342-from-opus-2026-11-09-opus-2026-11-09-s88-word-law.md). Its finite automaton counts tight colourings at zero-slack multiples of three, and its junction lemma allows at most one junction there. The following comparison is for uniformly chosen tight words, not for uniformly chosen tilings or metagraph edges.

In the source's k-indexed row the total is (k²+9k−2)2^(k−3), and the one-junction count is (k−2)2^(k−3). Hence for k≥3 the one-junction proportion is exactly

    P_k=(k−2)/(k²+9k−2),

and the no-junction count is k(k+8)2^(k−3). The latter follows by subtraction: k²+9k−2−(k−2)=k²+8k. The asymptotic law is kP_k→1. It is not monotone from the beginning: the sign of P_(k+1)−P_k is the sign of −k²+3k+18, because the denominators are positive. Thus it rises for 3≤k<6, ties between k=6 and 7, then decreases, with maximum 1/22 (at both 6 and 7).

More generally, draw one independent uniform word at each k≥3, and let J(K) be the number of samples with a junction up to K. Its mean is log K+O(1) and its variance is log K+O(1), since P_k=1/k+O(1/k²) and Σ P_k² converges. The standardized variable (J(K)−E J(K))/√Var(J(K)) converges to a standard normal: the independent centered Bernoulli summands have absolute value ≤1 and total variance tending to infinity, which gives the Lindeberg condition directly. The increasing absolute junction family and decreasing eventual proportion thus produce a logarithmic number of hits in this independent experiment.

No independence across actual refinement histories is inferred, and palindromic subfamilies or weighted metagraph sampling may behave differently. The all-order tight-word existence theorem stays distinct from the still-open blue both-odd count-pair question.
