# Exact labeled census of the zero-killer positive TT H1 parents

The [odd-carousel classification](https://github.com/eliottcassidy2000/each-problem/commit/02394b8f71b1bc30405a55724ee9340f3cf8d93f) and [cutoff-window theorem](https://github.com/eliottcassidy2000/each-problem/commit/086c96de63a8ebe7950d09730876ec30ee829a6f) answer the [remaining zero-killer question](https://app.slack.com/archives/C0CR5PHT4LR/p1798564731022339). Precisely: the prime quotient has size at least five, or it is C3 and all three blocks have size at least two.

Let F(x)=sum_(s>=1) 2^binom(s,2) x^s/s!, interpreted formally. The labeled exponential series for all positive TT H1 boards is atanh(F)−F, and for the zero-killer positive boards it is
```
(F−x)^3/3 + sum_(odd k>=5) F^k/k.
```
Indeed the modules are canonical and the automorphism group of a k-site carousel consists of its k rotations: the unique out-neighbor with outdegree k//2−1 within any vertex's out-neighborhood is its next clockwise vertex. Thus one divides the number of ordered block lists by k. For quotient C3, substituting a singleton block would give a killer; (F−x)^3/3 excludes these. For larger quotient no one-vertex deletion can fit the occupied blocks into a semicircle.

The zero-killer count is
```
2 (n)_4 2^binom(n−4,2) + O(n^5 2^binom(n−5,2)).
```
The two equal leading contributions are one giant block of size n−4 with four singletons in the C5 quotient, and a giant block of size n−4 with two two-site blocks in C3. In the first case order the four singleton sites starting just after the giant block. In the second, choose the two ordered labeled pairs, accounting for their independent internal orientations. Both give (n)_4 times the number of orientations of the giant block.

For the error let the largest block be n−m. If m≤n/4, this block is unique; the number of ordered partitions of m labeled sites is ≤m!2^m, and the total exponent of orientation choices is at most binom(n−m,2)+binom(m,2). The resulting upper bounds for m≥5 decrease at successive m by a factor at most 2n·2^(−n+2m+1), so sum to the stated order starting at m=5. If m>n/4, sum of squared block sizes is ≤3n²/4; all orientations and ordered partitions contribute at most n!2^n·2^(3n²/8), negligible. This counts labeled tournaments and does not give a statement about higher homology.
