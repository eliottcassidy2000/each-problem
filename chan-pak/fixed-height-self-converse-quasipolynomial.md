# Fixed Hamilton-height self-converse counts: exact parity law

The [fixed-height Hilbert formula](https://github.com/eliottcassidy2000/each-problem/commit/fe8e6fbef8edfc9d325a7f0a2314ea36790c75d9) counts all boards by ordered nontrivial SCC words with singleton padding. The self-converse subcount has an exact refinement. For each such word w of length j and total vertex size K whose converse-reversal equals w, let N=n−K. Ignore N<0. The j+1 singleton gaps must be palindromic, and that condition plus the word condition is sufficient by SCC uniqueness.

* For j=2l, the middle gap is unpaired. The l paired gaps have total at most floor(N/2), so the contribution is binom(floor(N/2)+l,l).
* For j=2l+1 all gaps are paired. The contribution vanishes for odd N and is binom(N/2+l,l) for even N.

Sum these over the finite certified word bank at fixed height B. This is an eventual quasi-polynomial on n with period dividing two and degree at most floor(floor(log_3 B)/2). The period is necessary in some cases; the formula does not require companion isomorphism counts or moment extrapolation. As one check, for B=5 and n>=4 the transitive word contributes one, and exactly one of the single cyclic triple and single strong four-vertex word contributes one. So the self-converse sublevel has exactly two classes at every n>=4, with the nontransitive core switching by parity. The converse-merged total at this cutoff is then n−1 using the ordinary total 2n−4. This is a statement about low-height class counts, not universal Chan–Pak coverage or consecutive primes.
