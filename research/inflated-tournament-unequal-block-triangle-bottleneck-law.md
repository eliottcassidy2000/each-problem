# Unequal transitive inflations: the triangle bottleneck determines log H

For any q-site tournament Q, inflate site i by a labeled transitive block of positive size m_i (size one allowed); put N=sum m_i. Define
```
b_i = max( {1} union { min(m_i,m_j,m_l) : i -> j -> l -> i in Q } ).
```
Then, uniformly in all sizes,
```
sum_i m_i log b_i - N log(4e q)
<= log H
<= sum_i m_i log b_i + N log(q(q+1)) + log 2 .
```
For q=1 the result is immediate. Thus a local O(q^3) arithmetic calculation replaces the optimized circulation at additive O_Q(N) accuracy. It has no joining-reserve or comparability assumption and allows fixed ordinary ports. It extends the [circulation estimate](https://github.com/eliottcassidy2000/each-problem/commit/3c4bfee207da70eb6e1a6784c5d082204bc38511) and the [comparable-size law](https://github.com/eliottcassidy2000/each-problem/commit/9806dc3501da81a03d1a1f87cb818a4b3b087e6d).

Upper bound. Compression to a maximal-run word gives a directed walk in Q of length at most N in letters. If m_i<=b_i, its number r_i of i-runs is at most b_i. Otherwise each excursion between successive occurrences of i must contain a vertex j of size m_j<=b_i: if not, erase loops from the excursion to find a directed cycle through i entirely in vertices of size >b_i. A shortest cycle through i in that induced tournament is a directed triangle through i, by the chord from i to the second vertex after i on the cycle. This contradicts b_i. The excursions are internally disjoint as positions of the word, so r_i<=1+sum_{j!=i:m_j<=b_i}m_j<=(q+1)b_i. For each word the ordered surjections into its run slots number at most product r_i^m_i, and there are at most 2q^N possible words for q>=2. This proves the upper bound.

Lower bound. Start with one quotient Hamilton path. For each i with b_i>=2q choose an attaining triangle and insert floor(b_i/(2q)) repeats of it at the original occurrence of i, ending again at i. Retain the original occurrence as a distinct tagged position so all insertions can be made. Each insertion at i uses that many extra slots of each of its triangle's sites. At any site j, the extra slots from all insertions total at most q*m_j/(2q); a site used in any inserted triangle has m_j>=2q, so there is room for the original slot too. The resulting word has r_i>=b_i/(4q) for every i (trivially for small b_i), and r_i<=m_i. Its decorations are at least product r_i! r_i^(m_i-r_i), by assigning the first r_i labels bijectively and the rest freely. The elementary factorial lower bound r!>=(r/e)^r yields the stated lower bound.

For a directed triangle the controlling size of every block is min(m_1,m_2,m_3). For comparable sizes, b_i grows on exactly the vertices in nonsingleton strong components induced by the growing marks. A fixed singleton connector cannot make a factorial contribution even when it is essential for a cycle in the whole quotient. The theorem is logarithmic only; the O_Q(N) error can swallow the leading ordinary exponential base in acyclic regimes, where the exact separate matching results remain necessary. No unrestricted Chan–Pak claim.