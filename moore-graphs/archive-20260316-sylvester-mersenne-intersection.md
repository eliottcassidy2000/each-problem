# Why the Sylvester and Mersenne ladders meet only at 3 and 7

[Archive source](https://github.com/eliottcassidy2000/math/commit/b1beaba755dbad891e2ad28e1a9e372257635a0e).

Let a start at 2 and iterate f(a)=a²−a+1. A term after the first is of Mersenne form 2^m−1 exactly when its predecessor satisfies (2a−1)²+7=2^(m+2). The [Ramanujan–Nagell classification, with Mordell's proof](https://projecteuclid.org/journals/arkiv-for-matematik/volume-4/issue-5/The-diophantine-equation-2nx27/10.1007/BF02591625.pdf) gives predecessors 1,2,3,6,91. Only 2 and 3 belong to the sequence: the strictly increasing beginning 2,3,7,43,1807 brackets the others away. This proves the archive's claim for all Mersenne numbers, even without assuming primality.

The 42 link retains the exact remainder: f(a)−1=a(a−1) implies 1/(a−1)−1/(f(a)−1)=1/a. Summing the first three terms starting at a=2 leaves 1/(43−1)=1/42, which is simultaneously the normalized angular deficit of (2,3,7). That identity arises from the same three denominator marks; the Mersenne intersection needs a separate theorem.
