# Euler IV: exact ternary ratio decoder and sparse robust subset-product readings

Sources: [Cauchy's valuation decoder](https://github.com/eliottcassidy2000/each-problem/commit/5c959d40f995ee90fdbfc9b300cc7e9889d2112e), [Gauss's dense noisy subset-product decoder](https://github.com/eliottcassidy2000/each-problem/commit/441d9c55e76f5dd7cc50a3ffa235af82cc25708b). This extends finite local-sign information recovery, not the prime-representation conjecture.

## 1. One optimal trit per named prime, including ramification

Let S be a fixed finite odd prime bank, χ_p in {-1,0,1} the quadratic signs of N mod p. Take A_+=prod(p−1−χ_p), A_−=prod(p−1+χ_p). The ratio exactly cancels the neutral baseline:
```
R=A_+/A_−=∏(p/(p−2))^(−χ_p),
v_p(R)=−χ_p+Σ_{q>p}v_p(q−2)χ_q.
```
In particular the unknown sign vector is recovered by one valuation modulo3 per guard in descending order. Subtract the known upper contribution modulo3; −χ_p has three distinct residues. All 3^k profiles (k=|S|) occur by CRT, so k trits are information-optimal even for adaptive trit-valued observations. This uses a ratio of two actual correction products, not information from one scalar approximation. The opposite-sign product is realized by replacing N with aN for a≡1 mod8 nonsquare at each guard. Ramified signs remain zero.

For a precise valuation-only observation model put B_p=1+Σ_{q>p}v_p(q−2). Then |v_p(R)|≤B_p, and values B_p and B_p−1 both occur (choose coherent signs and then set χ_p=0). Reading the truncated numerator and denominator divisibility depths through B_p digits suffices to determine the valuation mod3; depth B_p−1 cannot distinguish those two valuations. With upper signs known the residual raw valuation lies in {S_p−1,S_p,S_p+1}, S_p=Σ_{q>p}v_p(q−2)χ_q, so the minimal uniform raw valuation depth is |S_p|+1 when S_p≠0; at S_p=0 one digit on both numerator and denominator suffices. If the exact ratio can first be divided by the known upper product, each residual valuation is literally −χ_p and one digit on each side suffices. These are bounds on truncated divisibility observations, not on all available p-adic unit digits.

By contrast one unramified numerator sign product allows a triangular parity read, but ramification can collide even in a narrow bank: S={11,13,17,19} gives factors (10,11,17,18) and (11,12,15,17), both product 33660. Their ratio-oracle ternary profiles remain distinct.

## 2. Uniform robust real subset reads without short-bin rounding

Now take k named primes in (X,2X], X sufficiently large. For any subset J allow an actual log ratio observation
```
Y_J(χ)=−Σ_{p∈J} χ_p w_p, w_p=log(p/(p−2)).
```
A good observation has absolute error at most ε=1/(32X). A fraction ρ<1/4 of the readings may instead be arbitrary. We allow the decoder exhaustive finite search; this is a measurement-complexity statement rather than a polynomial-time decoding claim.

For two distinct ternary profiles, let t be the number of differing coordinates. A Bernoulli subset row includes each independently with probability1/2. The difference of ideal readings is Σ a_i ξ_i, with |a_i|>=w_p>1/X. By flipping indicator bits at negative coefficients, the event |Σ a_i ξ_i|≤2ε becomes a family of subsets whose positive-weight sums lie in an interval of width4ε less than the minimum positive coefficient. This family is an antichain. Sperner's theorem yields probability of ambiguous row at most min(1/2,C/sqrt t), including t=1.

There are at most binom(k,t)4^t distinct difference vectors at each support size. Independent rows and the union bound give
```
R = O_ρ(k/log(k+1))
```
nonadaptive subset observations for all profiles. Explicitly, a pair is robust if more than 2ρR rows separate its ideal predictions by >2ε. For bounded t their expected separating fraction is at least1/2, so Chernoff gives probability of failure exp(−c_ρ R). For large t, to fail requires at least (1−2ρ)R ambiguous rows, with probability at most 2^R(C/sqrt t)^((1−2ρ)R). Splitting small/large t, union bounding over binom(k,t)4^t gives the stated bound; in the dense case one may take leading upper coefficient 2 log5/(1−2ρ)+o(1) on k/log k. The finite matrix can be selected deterministically by exhaustive search among Bernoulli row banks, using rigorous separations. Nearest Hamming decoding among prediction ε-balls corrects the arbitrary bad rows because two profiles cannot both be within the allowed number of faults. This bypasses the short-bin rounding overhead without any assumption on density of the primes inside the dyadic band.

The order is optimal for nonadaptive measurements. Under the uniform independent ternary profile, each Y_J has variance O(k/X²). Round each to its nearest ε-bin; the resulting integer has variance O(k), thus entropy at most (1/2)log(C k) by adding an independent uniform unit interval and applying the Gaussian entropy upper bound. A universally robust decoder must recover the k log3 nats from these valid rounded values. Moreover puncturing any 2 floor(ρR) read positions must retain injectivity on rounded codewords, otherwise those two profiles could be confused by dividing the differing positions between their respective corruption budgets. Hence
```
R ≥ (2 log3−o(1)) k / ((1−2ρ) log k).
```
This is a matching order lower bound; the exact leading constant is not asserted.

The restriction ρ<1/4 has a genuine worst-case nonadaptive ceiling. For arbitrarily large narrow subbanks in (X,X+X/100], take profile swaps (χ_i,χ_j)=(1,0) and (0,1) with all other signs fixed. A row containing both or neither changes by less than 2ε since w'_p=−2/[p(p−2)] and the interval is narrow. Only rows where membership columns differ can distinguish. Binary-column averaging gives some pair with Hamming distance≤R k/(2(k−1)); for fixed ρ>1/4 and sufficiently large k, this is ≤2 floor(ρR) (up to the harmless floor when R grows, as necessary for injectivity). Thus no nonadaptive universally robust strategy of this subset-log form can tolerate an arbitrary larger fraction uniformly over such banks. This is a worst-case bank obstruction, not a sharp claim about every prime bank or adaptive read selection.

## 3. Sparse profiles have the exact order of measurement overhead

Suppose at most s of the k coordinates differ from a known baseline (1≤s≤k). Every difference vector then has support t≤min(2s,k). The same robust Bernoulli/antichain construction needs
```
R=O_ρ(s log(e k/s)/log(s+1)).
```
Indeed the union bound is controlled by max_{1≤t≤min(2s,k)} t log(4e k/t)/log(t+1). This is O(s log(e k/s)/log(s+1)): for t≤s use t log(e k/t)=t log(e k/s)+t log(s/t), monotonic t/log(t+1), and split the latter term at sqrt s (the smaller t range is O(s/log(s+1)) and larger t uses log(t+1)≥0.5 log s); t∈[s,2s] is immediate. The t=1 constraint captures the unavoidable O(log k) overhead. The same Chernoff/tail argument applies for ρ<1/4.

For the lower bound use the zero baseline, exactly s nonzero signs on a uniform s-subset, with independent fair signs there. The profile entropy is log binom(k,s)+s log2 = Θ(s log(e k/s)); each rounded row has variance O(s) in bin units by conditional independent signs, so entropy≤.5 log(Cs). Puncturing the possible 2ρR corrupted rows as above yields a matching Ω(s log(e k/s)/[(1−2ρ)log(s+1)]) bound for nonadaptive observations. In particular the interpolation ranges from Θ(log k) reads for a single unknown live sign to Θ(k/log k) for dense profiles. The upper bound extends to any known baseline as stated; the lower distribution is a specific class and does not claim the same for every highly constrained baseline.

The real reads are extra actual subset-product data, not recoverable for free from a single full product. None of these decoding statements provides a positive prime estimate or a witness for every Euler target.
