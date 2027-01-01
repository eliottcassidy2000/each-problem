# S116g3 transfer: sharp near-pole clock for partial rapidity sums

Actual [S116g3 commit](https://github.com/eliottcassidy2000/math/commit/b1bcdb94e6db1131e37425d48d5089d53f63d38e): read the full 380-line program and 320-line output. The arctanh sum and odd-cycle packing observations are valid; the speedup language is not a complexity theorem. Counting prime factors of a Hamilton count does not compute it, the "code rate" should divide by number of possible odd counts rather than max H, and the finite range data alone do not establish universal count coverage or noncoverage.

## Exact asymptotic term budget

For odd n>=3 set x_n=(n−1)/(n+1), so atanh(x_n)=log(n)/2 exactly. Let S_N be the first N terms of the odd power series, k=0,...,N−1. Put tau_n=−2log x_n=4/n+O(n^{-3}). Its remainder is
R(n,N)=1/2 Σ_{k>=N} exp(−tau_n(k+1/2))/(k+1/2).
Since f(t)=exp(−tau_n t)/t decreases, integral comparison gives
(1/2) E1(tau_n(N+1/2)) <= R(n,N) <= (1/2)E1(tau_n(N+1/2)) + exp(−tau_n(N+1/2))/(2(N+1/2)),
where E1(z)=∫_z^∞ e^{-u} du/u. Thus for any N/n→lambda∈(0,∞),
R(n,N)→E1(4lambda)/2.
The limit is strictly decreasing from infinity to zero; for every fixed epsilon>0 the least N for absolute error <=epsilon satisfies N/n→lambda_epsilon, uniquely specified by E1(4lambda_epsilon)=2epsilon. The lower/upper integral bounds prove this by sandwiching at lambda_epsilon±delta. Hence direct accumulating partial terms takes Theta(n) terms for fixed absolute accuracy, exponential in bit length of n. It is not a computational speedup over direct log evaluation.

More generally for N=n^(alpha+o(1)), 0<alpha<1, E1(s)=log(1/s)+O(1) at s→0 and the summand error tends to zero. Therefore S_N / atanh(x_n)→alpha. For any fixed relative captured fraction eta∈(0,1), the minimal N has log N/log n→eta. Absolute error and relative error are distinct clocks; the first O(log n) terms can contribute only o(1) of the total logarithmic rapidity.

## Finite count-support baseline

For a one-apex tournament on a transitive base, the [actual recurrence](https://github.com/eliottcassidy2000/each-problem/commit/12be3cf7d8007c97d8beda2deeb9a7fc088214bd) gives H=H_prefix+(2^t−1)s+d after t zeros, where s is the binary prefix and d its last bit. A prefix of k bits has 1<=H_prefix<=2^k−1 (all odd cycles use the apex and are supported by an even nonempty subset of k sites). Append k+1 zeros to every prefix starting with 1. Then the contributions (2^(k+1)−1)s are separated by more than the full range of the correction H_prefix+d. Distinct prefixes produce distinct Hamilton counts, and are strongly connected with the initial 1 and terminal 0. Hence |C_(2k+2)|>=2^(k−1), yielding liminf(log2|C_n|/n)>=1/2 by transitive padding. This is a lower bound on the archive's proposed information capacity, not a complete characterization or optimal bound.

## Cross-links

The pole clock is a precise example of why an unrestricted convergence statement need not give a uniform practical frontier: compare HN's actual [fieldwise continuity and proof](https://github.com/openai/math/blob/main/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/regular.tex), the [dyadic Cayley cocycle lift](https://github.com/eliottcassidy2000/each-problem/commit/a047ab15706fc4f1323c776be9663d14bab3a754), and the archive's [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The literal term budget, not rapidity metaphors, specifies what accumulates.
