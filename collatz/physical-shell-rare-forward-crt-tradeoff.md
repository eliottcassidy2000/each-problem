# Rare-forward extension of the physical Collatz CRT shell

The previous [joint shell](https://github.com/eliottcassidy2000/each-problem/commit/d67aeeb3bd9c403329c77b53fdf3f8a175ebaa77) and the independent [parallel proof](https://github.com/eliottcassidy2000/each-problem/commit/41f0a441121afcee185df6eda3d0c16072344a55) keep a constant fraction of inverse witnesses by using near-typical forward tapes. Shorter, rarer forward tapes extend the growing-gain regime.

Fix 0<q<1/2 and set L_q=log 2-q log 3, D_q=log 2+q log q+(1-q)log(1-q), mu=log 3-(4/3)log 2. Write
`b(q) = (log(3)/mu + log(2)/L_q)^-1`.
For each fixed theta<b(q), uniformly for 2<=t<=X^theta there are
`≫_(q,theta) X t^(-2-D_q/L_q) / sqrt(log(2t))`
odd roots y in [X,2X] with a legitimate positive odd inverse ancestor x<y/(2t), and a forward descendant below that same x. Both depths are O_q(log(2t)). This is a lower bound for a witnessed population, not ordinary Collatz convergence.

Use the compact inverse union of density at least c/t^2 modulo 3^K, K=log(t)/mu+O(sqrt(log t)+1), with 2t<=g<4t and 0<C/3^k<=B. For bounded t one may instead use the least all-ones gain (3/2)^k >=2t, which is <3t, with uniformly bounded k and carry in any bounded t-range. Choose m=ceil(log(16t)/L_q)+O_q(1) large enough that floor(qm)>=1, and ask for exactly J=floor(qm) odd steps. The first shortcut bit must be 1. The binomial count binom(m-1,J-1)/2^(m-1) is bounded below by c_q m^(-1/2) exp(-m D_q), by Stirling with J=qm+O(1). The multiplier is at most 1/(16t), and the additive part at most m*3^J. The latter is o(X/t), since
`1+q log(3)/L_q=log(2)/L_q` and `theta*log(2)/L_q<1`.
So the forward endpoint lies below y/(4t)-B, in turn below every named inverse ancestor in the compact bank. By Chinese remaindering the two restrictions multiply on one period 3^K 2^m=o(X). The count of complete periods gives the asserted lower bound without an absolute error swamping the rare events.

As q tends to zero, the range tends to `(log(3)/mu+1)^-1`. The endpoint q=0 is interpreted as one compulsory odd bit followed by all evens: take m=ceil(log_2(48t)), multiplier 3/2^m, additive carry 1/2^m, and binary density exactly 2^(-m) among all residues. Thus for every fixed theta<(log(3)/mu+1)^-1 there are actually ≫_theta X/t^3 joint witnesses, with no square-root loss at this endpoint. The loss t^-1 buys a shorter CRT period and is not an improved t^-2 bound. Optimizing between q gives a quantitative tradeoff in the intermediate range.

Archive crosslinks: [golden Cartesian direction](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) motivates checking exact multiplication; [six-phase signature](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) warns that separate phase counts need not multiply under a shared constraint; [relative deletion complex](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) similarly keeps the map to a named witness rather than substituting an independent witness.
