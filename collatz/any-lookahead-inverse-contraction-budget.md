# Long contracting inverse words are rare even with unrestricted lookahead

This complements the finite-information greedy inverse obstruction and the [short physical inverse cylinders](https://github.com/eliottcassidy2000/each-problem/commit/be9b7706a040f4d4c727b0116c1d4826c59f3ec6). We allow all positive halving exponents, and look for existence of any word (not a specified policy).

Put alpha=log_2 3. Starting at an integer target y, each inverse odd block I_e(y)=(2^e y−1)/3 (e>=1) has its literal e−1 even inverse steps followed by one odd inverse. A word of k odd inverses and total E admits exactly one y residue mod 3^k. The final congruence implies all earlier divisions, and at sufficiently large representatives of the residue every inverse site is positive. Its direct target slope is 2^E/3^k. Thus for the Haar-uniform ternary target the mass of the existence event for *any* strict contracting word of length k is at most
    binom(floor(alpha*k),k)/3^k = O(k^(-1/2)e^(-gamma0*k)),
where gamma0=log 3−alpha log alpha+(alpha−1)log(alpha−1) is about 0.05497947. The binomial counts all compositions of any sum E<=floor(alpha k) into k positive parts. Overlaps can only lower the mass. Neither unbounded lookahead nor selecting a word after seeing the target evades this bound.

## Native forward-root version

Fix a literal r-step forward parity prefix of the ordinary shortcut, with o odd steps. On its dyadic cylinder the target is y=(3^o n+c)/2^r. Over the ternary register, y is uniform on one residue class mod 3^o by CRT. Thus for k>o each candidate inverse word occupies conditional mass 0 or 3^(-(k−o)). Its slope relative to n is strictly below one exactly when E<r+alpha(k−o). Consequently the conditional mass is bounded by
    min(1, binom(floor(r+alpha(k−o)),k) / 3^(k−o)),
with binomial zero if its upper index is smaller than k.

In particular assume 0<=r<=k/20. With fixed tilt x=39/100,
    mass <= (x/(1−x))^k x^[-r−alpha(k−o)] 3^[-(k−o)] <= exp(−0.006 k).
The uniform inequality follows since log 3+alpha log x<0, so o=0 is worst, and the logarithmic exponent at r/k=1/20 is about −0.00642985. Because it holds separately on every literal forward prefix, integrate over those dyadic cylinders rather than union-bounding over them. Taking a union over the at most floor(k/20)+1 different forward times gives O(k exp(−0.006k)); the time can be chosen using full hindsight. For fixed k this is also an upper bound on the natural density of starting integers with such a strict-slope certificate, since it is a finite residue event. It does not count subcritical intercept-only phenomena at finite heights or allow the reverse length to grow with observation height without another uniform estimate.

For any proposal population with relative entropy D_k against the reference residue law, the same rare event has probability at most (D_k+log 2)/log(1/p_k), where p_k is its reference probability. This is binary data processing for relative entropy. Thus D_k=o(k) still cannot make these long contractions typical. Heavy compiled survivor classes can be strongly correlated across the forward and inverse marks, or use longer forward times; this observation is not a Collatz convergence/divergence theorem or a restriction on their actual existence.
