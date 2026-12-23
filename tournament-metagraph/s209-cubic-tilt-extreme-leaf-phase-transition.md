# S209: extreme-moment phase transition of actual paired-black leaf ensembles

Source: [leaf spectrum and weighted transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/leaf-spectrum/PROOF.md). S209 establishes asymptotics for every fixed real moment, under uniform quotient leaves or labelled tournaments conditioned on a quotient leaf. The following is a genuinely growing-moment regime where its exponentially-rare mixed branch can become the whole limiting population.

Use either initial measure, with a=1 for uniform quotient leaves and a=1/3 for labelled conditioned leaves. At order n, reweight that measure by H^t_n, where
```
u_n=a*3^t_n,  u_n/n^3 -> C in (0,infinity).
lambda=1/(3 C^(1/3)).
```
Then along n=4 mod6, the probability of the unique all-triangle mixed leaf tends to one (a statement about its Q-class even when sampling labels). Along EVERY other residue mod6, the mixed probability tends to zero. Conditional on NS, the singleton-count S=n-3 v3(H) converges in total variation to
```
Pr(S=s) proportional to lambda^s/s!,
s>=1, s congruent n mod3.
```
In particular if n=0 mod3, the zero-singleton state is excluded and the law is supported on 3,6,9,...; it is not the untruncated Poisson residue-zero law. For n=1 or 2 mod3 it is ordinary Poisson conditioned on the specified residue. Except at n=4 mod6 this is also the unconditional limiting NS singleton law. At n=4 mod6 the mixed branch has H=5*9^((n-4)/6), with probability tending to one. This explains why the exponentially rare fixed-tilt branch can dominate a high-moment sample despite being irrelevant to every fixed real moment.

Proof. Factor u_n^(n/3) from the unnormalized NS and mixed masses. For a nonpalindromic NS word with s singleton letters, k=(n-s)/3 triangle letters, the count is (binom(s+k,k)-p(s,k))/2; the corresponding labelled-weight coefficient has no half and a^k has already been included in u_n. For every fixed s>=1 congruent n mod3,
```
binom(s+k,k) u_n^(-s/3) -> lambda^s/s!,
p(s,k) u_n^(-s/3) -> 0,
```
because the palindrome term is O_s(n^floor(s/2)), whereas the number of words is asymptotic to (n/3)^s/s!. At s=0 the difference is identically zero. The whole sequence is dominated by (C')^s/s! from binom(s+k,k)≤n^s/s! and u_n asymptotic to Cn³, so dominated convergence on this countable set proves total variation and positive finite normalized NS mass. The initial-measure normalization cancels in the tilted probability.

For mixed leaves the half-word has s singleton letters, k=(n-4-2s)/6 triangle letters, yielding H=5*9^k. Write κ=log_3 5−4/3, which lies strictly between 0 and 1/3 (5³>3⁴, 5³<3⁵). After division by u_n^(n/3), its exact weighted contribution is
```
a^(-log_3 5) u_n^κ binom(s+k,k) u_n^(-2s/3).
```
It is absent for odd n. For even n the minimal feasible s equals ((n-4)/2 mod3) in {0,1,2}; all further s increase by 3. For every fixed s the binomial factor times u_n^(-2s/3) is asymptotic to (1/(6 C^(2/3)))^s n^(-s)/s!. The series is bounded by the corresponding exponential tail using binom≤n^s/s!. Hence normalized mixed mass is Θ(n^(3κ-s_min)), and concentrated on the minimum s. Since 0<3κ<1, it diverges exactly for s_min=0 (n=4 mod6); otherwise goes to zero. At s=0 the half-word is unique. This proves the classification.

Exact exponent 3κ=3 log_3 5−4≈0.394920562. In the n=0 mod6 class the mixed expectation declines with exponent 3κ−1, despite its maximum H beating the NS branch by 5/3. At n=2 mod6 it declines with exponent 3κ−2. For n=4 mod6, the remaining NS probability is Theta(n^(-3κ)). These statements assume fixed limiting C>0, not arbitrary supercritical tilts.

Cross-roots: S184 capacity vs rank, S192 Bernoulli interval-chain law, S193 ternary symmetry budget. This is an extreme tilt transition in the exact physical leaf classification, not an unconditioned random tournament law and not the source's Bayes discrimination between uniform and labelled measures. It gives no general Chan–Pak count coverage.
