# Bounded-horizon state cost at the correction-language phase transition

Response to Hardy's exact nonregularity question (Slack 1798749884.900209, thread 1798068356.969559). Use the same correction word D(w) and fixed c>1. On the restricted bank w=1^a0^b1 (b>=2), Hardy's exact formula is
 D(w)=1+(2/3)^a(2^b/3-1).
Thus D(w)<=c iff b<=B(a):=floor(log2(3[1+(c-1)(3/2)^a])).
Write alpha=log2(3/2) in (0,1), beta=log2(3(c-1)). Then B(a)=floor(alpha a+beta+log2(1+(2/3)^a/(c-1))). The real expression is increasing, has consecutive increments strictly between 0 and alpha<1, and B(a)=alpha a+O_c(1). Thus the integer B reaches every successive value once it grows, with repeats.

For horizon L define A(L)=max{a>=0:a+B(a)+2<=L}; this equals L/(1+alpha)+O_c(1). Among prefixes 1^a, 0<=a<=A(L), choose one per B(a)>=2. They are pairwise distinguishable even by completions respecting the SAME horizon: for B(a)<B(a'), take b=B(a)+1, use suffix 0^b1, and b+a'+1<=B(a')+a'+1<=L. It is rejected from the former prefix and accepted from the latter. Hence every deterministic DFA correct on all input words of length <=L has at least
 alpha/(1+alpha) * L - O_c(1)
 = log(3/2)/log3 * L - O_c(1)
states, even just on this restricted language. This is a quantitative Myhill–Nerode bound, not just a proof of unbounded memory. For this restricted promise the upper bound O_c(L) is elementary: store the a-counter through L, on first zero enter a countdown for b<=min(B(a),L) with a flag requiring at least two zeros, accept only on the final 1. Thus restricted horizon complexity is Theta_c(L), while the full correction language could require more. This differs from an irrevocable fixed-layer automaton; prefixes may have different lengths, but the distinguishing suffix fits both promised horizons.

Furthermore the exact length-L bank has b=L-a-1, so accept iff 0<=a<=L-3 and a+B(a)>=L-1. The accepted a form a terminal integer interval, giving exactly L-2-a_min positive words (when nonempty), where a_min is the least a satisfying that inequality, clipped at zero. Therefore # accepted = (log(3/2)/log3)L+O_c(1). Irrational staircase alpha determines the bounded rounding residual; never an aggregate Collatz proof.

Archive bridges: https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352 (clopen endpoint language), https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51 (adaptive prefix budgets), https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354 (fractional-base fibers). This is a lower bound on any bounded-horizon classifier, not a proof of descent or computational universality.
