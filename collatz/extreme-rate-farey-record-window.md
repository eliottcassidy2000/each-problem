# Extremal initial Collatz rates lie in a Farey record window

Use the [growing-cap clock](https://github.com/eliottcassidy2000/each-problem/commit/0573cad449c0003a0d8fda55f55ac9593fe263f7), [ballot prefactor](https://github.com/eliottcassidy2000/each-problem/commit/23bab183b446dabd451d32837d46d92305eee7b5), and [literal shell comparison](https://github.com/eliottcassidy2000/each-problem/commit/d9807c56889c5bcb22f685f9d4565c5b4c20c60f).

Let alpha=log_2 3, and let b<1 be the coefficient-block decay parameter. Put e_l=floor(alpha*l)+1-alpha*l and R(j)=max_{1<=l<=j} ceil(l/e_l). Write M_T for the highest rate among blocks completed within valuation budget T. Put v_T=(log T-(3/2)log log T)/log(1/b). For any h tending to infinity with h=o(log T), with probability tending to one,

    R(floor(v_T-h)) <= M_T <= R(ceil(v_T+h)).

If no strict deterministic record jump lies in this length window, M_T equals the common record value with high probability. This is not concentration around a smooth rate function.

The ballot estimate gives c_l=Theta(l^(-3/2)b^l) for the block length. At length l its maximum rate is ceil(l/e_l), attained whenever the independent geometric terminal surplus is zero, with probability c_l/2. At most T iid blocks can be completed, so by a union bound the probability any completed block has length greater than ceil(v_T+h) is O(b^h). For the lower bound choose one l attaining R(floor(v_T-h)). Among the first floor(eta*T) blocks with fixed 0<eta<1/E[A], each trial has chance at least c*b^(-h)/T of that length and zero surplus, by monotonicity of l^(-3/2)b^l. Failure is at most exp(-c' b^(-h)). The probability those first eta*T blocks do not all fit in the budget is exponentially small in T by the positive exponential moment of A; no conditioning independence between trial success and cost is needed.

The exact shell comparison transfers this to the initial physical first-descent blocks of a uniform odd start using the proven prefix budget T. It does not control later rates or assert convergence.
