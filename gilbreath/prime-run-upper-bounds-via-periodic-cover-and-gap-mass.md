# Actual prime runs: a large-gap covering theorem gives an upper bound on bounded-gap strings

Let R(G) be the maximum number of consecutive primes possible under the cap that every full gap is at most G. The same theorem used to construct **long** prime gaps gives a uniform **upper** bound on R:
```
log R(G) ≪ G log₂G / (log G · log₃G).
```
Here log_j is the j-fold iterated natural logarithm. In particular R(G) ≤ exp(o(G)); the bound is independent of the height of the primes and applies to every Gilbreath branch with that cap, with no periodicity assumption on the run.

**Transfer.** Let Y(y) be the covering quantity in [Ford–Green–Konyagin–Maynard–Tao, Long gaps between primes](https://arxiv.org/abs/1412.5029), definition and bound (1.2). Choose one residue a_p mod p for every prime p≤y covering 1,…,⌊Y(y)⌋. CRT gives T such that every T+j has a prime divisor ≤y for j in that interval. The important extra is that the *whole block* repeats every P=∏_{p≤y}p. Every copy above y is genuinely composite, not just wheel-ineligible. A sequence with gaps ≤G cannot cross a copy of a covered block of G consecutive integers: crossing requires a gap at least G+1. Above y, a run is trapped between consecutive copies; allowing the O(y) small integers does not change the bound R(G)≤P+G+O(y). The theorem gives Y(y)≫ y log y log₃y/log₂y. Set y a sufficiently large constant times G log₂G/(log G log₃G) and use log P=O(y). Precisely, it is the *covering certificate* in the large-gap theorem, not just the existence of one isolated large gap, that provides this height-uniform bound.

Equivalently every sufficiently long run of R consecutive primes has a gap at least a constant times log R · log₂R · log₄R/log₃R. This does not give an absolute upper bound when the allowed gaps grow. Indeed for the [alternating unit-half-gap branch](https://github.com/eliottcassidy2000/math/blob/06424be0aab4801769995ef654e8559882c96749/research/gilbreath-alternating-unit-band-sharp-primorial-and-dickson.md) a uniform absolute length bound would contradict Dickson: admissible fixed offsets of each length can be isolated by CRT before applying the prime-tuples hypothesis.

## A separate transfer: bound how many starts have long runs

Suppose a selected L-vertex pattern forces at least an η fraction of its L−1 gaps to have full size ≥D(L), e.g. every gap on a fixed-amplitude alternating run has this property for D(L)=exp((1/2+o(1))L). Count starts of such L-vertex runs whose entire span lies in [X,2X]. A given gap belongs to at most L−1 starts, hence
```
number of starts ≤ (# full gaps ≥D in [X,2X])/η ≤ X/(ηD).
```
There is a local short-interval version. For 0<h<D, a large gap (p,q) supplies q−p−h≥D−h disjoint-in-start-coordinate positions t with (t,t+h] prime-free, ignoring a set of measure zero. Thus the numerator is at most E(X,h)/(D−h), where E is the measure of prime-free h-interval starts t in [X,2X−h]. In particular if Jθ(X,h) is the integral over those t of (θ(t+h)−θ(t)−h)² with θ the prime-only Chebyshev function, E≤Jθ/h². This converts a gap-distribution or short-interval variance improvement into a run-count improvement without making a prime-independence assumption. For alternating runs the elementary mass bound alone makes length (2+ε) log log X exceptional among prime starts in [X,2X] for every fixed ε>0 (by the prime number theorem).

For longest run below X, a global maximum prime-gap bound G_max(X) may instead be inserted in the appropriate *pattern-specific lower bound* D(L). For example [Baker–Harman–Pintz](https://doi.org/10.1112/plms/83.3.532) gives at most (1.05+o(1))log X vertices in the alternating branch with fixed unit amplitude, since the necessary primorial reaches L/2. A polylogarithmic maximum gap bound would give O(log log X) for that branch. These are deductions for actual consecutive primes, not a proof that all long prime runs satisfy one of the modeled gap patterns, and not a proof of Gilbreath.
