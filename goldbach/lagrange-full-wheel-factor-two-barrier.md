# A factor-two barrier for every fixed schedule on the full Goldbach wheel

Let W be the product of the odd primes up to P, and let F(P) be the fewest predetermined shifts h whose exact scalar counts

    R(n+h) = ∏_{3≤p≤P prime} (p−2 + [p divides n+h])

identify every n mod W. Use the [S639 setup](https://github.com/eliottcassidy2000/each-problem/commit/f4160adf76a4dc7b9fa5f5d4fba69ba0e5431a58). This is a finite residue model, not a count of actual prime pairs. We extend the [common-singleton obstruction](https://github.com/eliottcassidy2000/each-problem/commit/63a01db37aacd46bdce0b993a7d700abd9a61595) without guessing any four-prime identity.

**Theorem.** Unconditionally liminf F(P)/P ≥ 2. More strongly, for each fixed 0<ε<1 and every list of L≤(2−ε)P shifts, some one transcript has at least

    2^((ε³/(27(2−ε)²)−o(1)) P/log P)

different input residues. The error is uniform in the list. No claim of a matching upper bound or of this result for adaptive queries.

## 1. The scalar has subexponentially few flag values

Write N=P/log P. Let D be the set of prime divisors of the combined product of all (p−1)(p−2). **|D|=o(N).** To see this, fix B>2. Divisors ≤P/B contribute at most (1/B+o(1))N by PNT. A larger prime divisor q forces p=a q+j, j=1 or 2 and 1≤a≤B. For each fixed a,j there are o(N) such p.

Here are the limit details of that last assertion. Choose any finite list of primes ℓ>2 not dividing a. For P sufficiently large, both p and q exceed every listed ℓ. Thus p is a unit avoiding the one further unit j modulo each ℓ. By CRT and the [prime number theorem for fixed arithmetic progressions, Selberg (1.1)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/4777B9A63C6938A14FA318C1BB593CE4/S0008414X00025657a.pdf/div-class-title-an-elementary-proof-of-the-prime-number-theorem-for-arithmetic-progressions-div.pdf), the limsup of the count divided by N is at most ∏(1−1/(ℓ−1)). This tends to zero as we enlarge the fixed list by divergence of the reciprocal-prime sum. First take P to infinity, then the list, finally B. No uniform progression theorem or prime-tuples conjecture is required.

Consider **all** subset products of r_p=(p−1)/(p−2). For q≤√P the valuation has at most 1+2π(P) log₂ P possible integer values, giving O(√P log P)=o(N) total log-cardinality. For q>√P let m_q count occurrences among p−1,p−2. Each such factor contributes at most one occurrence of any large prime combined. Hence Σm_q≤2π(P). The q-valuation has at most 1+m_q values (positive and negative occurrences give the two endpoints). For d such primes the total log-cardinality is at most

    d log(1+2π(P)/d) = o(N)

by concavity and d=o(N), with zero contribution for d=0. Unique factorization gives at most exp(o(N)) distinct subset products. This step needs the multiplicity bound, not just low rank.

## 2. Force two rows to carry many independent input bits

Pad to L=floor((2−ε)P) if necessary: a fiber for the longer list is contained in a fiber for the original. The top interval ((1−ε/6)P,P] contains (ε/6+o(1))N primes. If at least half of them have two or more unrepresented shift labels modulo p, toggle between two missing labels at each such prime, independently by CRT. The resulting fiber already has ≥2^((ε/12+o(1))N) inputs.

Otherwise at least (ε/12+o(1))N top primes have ≥p−1 represented labels. Each such column has at least 2(p−1)−L ≥ (2ε/3)P−2 singleton rows: a nonsingleton block of size s uses s−1 repetitions and s≤2(s−1). Averaging over unordered pairs of row indices, some one pair is simultaneously singleton for a bank of k primes with

    k ≥ (ε/12+o(1)) N · ((2ε/3)/(2−ε))².

For each of these primes choose which of the two rows fires, fixing all other primes. Singleton status ensures the two labels are distinct and these columns affect no other rows. CRT realizes all 2^k inputs. The changing part of the first row is a subset product of r_p, and the second is its complement (the full product divided by the first). Hence these inputs occupy only exp(o(N)) transcripts by §1. Pigeonholing proves the asserted fiber bound.

In particular the loss is not attributable to exceptional largest primes. A positive proportion of the near-top primes admit simultaneous two-row testing but the number of scalar multiplicative signatures they can expose is subexponential in their count. This proves a lower bound even when shifts can be chosen by arbitrary CRT designs.
