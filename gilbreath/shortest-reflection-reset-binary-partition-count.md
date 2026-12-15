# Counting shortest parity resets: a binary partition law

[The sharp bounded reflection reset](https://github.com/eliottcassidy2000/each-problem/blob/336bf563f5d970a9b706e7f3589521355aa8c2b0/gilbreath/reflection-register-sharp-reset-word.md) shows that ceil(log₂ A) folds are necessary and sufficient to reduce the full address interval [0,A] to width one. The question here is how many shortest words do it.

Put k=ceil(log₂ A) and D=2^k−A. Then the number of distinct shortest chronological words is exactly the number of partitions into powers of two of any integer from 0 through D, counting the empty partition. In particular a power-of-two width has a unique shortest word. The count is not monotone in A: it depends on the distance to the *next* power of two, and collapses to one there.

Proof. Work in address-composition order, then reverse the word; this is a bijection with chronological words. For A≥2, every fold in a shortest word must strictly reduce the width. If any fails to reduce it, at most k−1 folds remain that can shrink by a factor of no more than two, leaving width at least ceil(A/2^(k−1))≥2. A strict reduction puts the interval back at [0,w] for some w, since the center is interior. Thus from width A a center a gives width max(a,A−a), and to finish there must be a first choice with next width w=2^(k−1)−d for 0≤d≤floor(D/2). These w exceed 2^(k−2) when k≥2, so the suffix itself has shortest possible length k−1. Each w has two first choices except exact midpoint symmetry: one choice when D is even and d=D/2. At A=1 the empty word is unique.

Let f(D) denote the count (the induction just showed independence of k). We have f(0)=1 and
    f(2n)   = 2 Σ_{i<n} f(i) + f(n),
    f(2n+1) = 2 Σ_{i≤n} f(i).
Taking differences gives f(D)−f(D−1)=f(floor(D/2)) for D≥1. Therefore F(x)=Σ f(D)x^D satisfies (1−x)F(x)=(1+x)F(x²). Iterate in formal power series. Since ∏_{i≥0}(1+x^(2^i))=1/(1−x),
    F(x) = (1/(1−x)) ∏_{i≥0} (1−x^(2^i))^(−1).
The product counts binary partitions and the first factor takes cumulative counts.

At A=13, D=3, and there are six chronological words:
    (1,2,4,5), (1,2,3,6), (1,2,4,6),
    (1,2,3,7), (1,2,4,7), (1,2,4,8).
The first twelve values f(0),…,f(11) are 1,2,4,6,10,14,20,26,36,46,60,74.
The proof counts words in an unrestricted bounded alphabet of fold centers. It does not assert that the true prime prefixes supply any particular short word, or that the two retained parity bits are clean.

Replay: independently counted reducing interval words for all widths 1 through 96; compared the difference recurrence against direct binary-partition knapsack counts for D≤4096. Both agree exactly.
