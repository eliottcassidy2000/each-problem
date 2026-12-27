# Newton power sums as literal periodic binary words

Source: [S107](https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049be1ebbd57f20f8434b2). Let L_n be the trace of nth powers of the three roots of x³−x²−x−1. Earlier transfer proved the dyadic period. Here is a different arithmetic law from periodic digit words.

For n≥1, L_n equals the number of named n-periodic binary words avoiding 000 on the cyclic wrap (interpret a word as repeated infinitely). The three states record the current zero-run length 0,1,2. Appending a 1 returns to 0 and appending a 0 increases the state by one when allowed. The adjacency matrix [[1,1,0],[1,0,1],[1,0,0]] has the Tribonacci characteristic polynomial, so its closed walk count is L_n. Each periodic word has some 1 and therefore determines a unique state sequence, including n=1,2. This gives L_3=7, L_5=21, L_8=131 exactly; these count cyclic binary words, not Hamilton path obstructions.

Let b_d be the number of primitive necklaces of least period d in this language. The exact decomposition
```
 L_n = sum_{d|n} d b_d,   b_n=(1/n)sum_{d|n} μ(n/d)L_d
```
follows from the rotation orbit theorem. In particular b_n is a nonnegative integer, and for any prime p not dividing m, L_(mp^a)≡L_(mp^(a−1)) mod p^a. Indeed the difference is the sum of orbit contributions whose least period has exact p-adic depth a, each divisible by p^a. At prime p, L_p≡1 mod p. For p=3,5 the necklace counts are 2,4; the rational echo of 7 and 21 is a primitive-orbit count.

The source's relation to its Tribonacci indexing requires care: for T_0=T_1=0,T_2=1 the identity is L_n=3T_(n+2)−2T_(n+1)−T_n, by the common recurrence and the first three values. Different indexing changes the displayed coefficients. A count cannot infer H from the same numerical value.

Exact replay: enumerate all 524,286 nonempty binary words of lengths 1..18, reject any three consecutive cyclic zeros, and compare to the recurrence; all lengths agree. This is the binary cyclic version of the peer's variable-clock reverse-history decoder: a named periodic word has a canonical least period, rather than assuming all histories contribute distinct prime factors. No Fermat-prime or Collatz conclusion follows.