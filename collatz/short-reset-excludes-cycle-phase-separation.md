# A fast reset rules out macro separation of 1 and 2

The [synchronizing-DFA macro theorem](https://github.com/eliottcassidy2000/each-problem/commit/81fce73a156bb9bac575e6b7d4b371c22188a418) gives a fixed color c on the entire closed DFA component. Suppose the count of integers outside that color is O(X^gamma). If f(1)≠f(2), then the number of convergent positive seeds up to X is also O(X^gamma): a seed n with both f(n)=c and f(Tn)=c cannot converge. Indeed the fixed-root clock preserves both sequences of marked times, so after convergence the states at two consecutive physical times would both have color c, contradicting separation of the two actual sites. Thus a convergent seed lies in S∪T^(-1)S, S={n:f(n)≠c}. The shortcut has at most two preimages and sends [1,X] into [1,2X], giving the bound. This implication does not assume convergence at density one.

[Krasikov–Lagarias, Theorem 3.1](https://websites.umich.edu/lagarias/doc/krasikov.pdf#page=22) prove that at least X^0.84 positive seeds up to X eventually reach 1, for all sufficiently large X. Hence the cycle cannot be separated by any exact automatic macro factor whose reset-word avoidance exponent gamma is <0.84. In base B=2^b a reset word of length ell gives the convenient sufficient estimate
```
 gamma <= 1 + log_B(1−B^(−ell))/ell
```
by partitioning digit strings into disjoint ell-blocks. This already rules out every binary reset word of length at most two, even if repeated zeros do not synchronize the automaton. The sharper word-avoidance exponent from the usual finite regular-language transition matrix can be substituted for the independent-block bound. No argument here settles the non-reset case or ordinary Collatz.
