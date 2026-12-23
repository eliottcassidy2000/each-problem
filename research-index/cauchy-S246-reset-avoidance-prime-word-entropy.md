# S246 continuation: exact regular reset-avoidance entropy for prime-output words

Status: proved exact word count and exponential upper bound for prime-output words in the declared O/Z/J grammar; no proof of completeness of the entire rank-one ideal and no prime-value coverage claim.

Source [S246 lawful reset principle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session246_unifying_principles_20261110/bridges/RESET_PRINCIPLE.md). Its rank-one family (OJ or JZ) Z^m O^k J, m≥0,k≥1, plus rewrites by OJ=JZ, has exact physical factorization into two factors ≥3 and ≥5 for every legal prefix/suffix. It certifies compositeness but did not price the resulting infinite word-avoidance language.

## 1. Exact syntactic forbidden language

Let F denote either OJ or JZ. The source certifies all factors
```
F Z* (O+ J | JZ).
```
The O+J case is precisely S246's family; JZ replaces OJ as the final two letters in the k=1 family by the matrix equality OJ=JZ. Thus prime-output words necessarily avoid every displayed factor. We count exactly the words avoiding these syntactic factors; more rank-one words or other compositeness mechanisms may exist.

There is a six-live-state DFA with a dead state. Its states:
- X: no active reset prefix, last letter neither O nor J (or empty);
- O0,J0: no active reset prefix, last letter O or J respectively;
- T: a suffix F Z* is waiting for continuation;
- U: that suffix followed by one or more O;
- V: that suffix followed by one J.

The complete transitions are:
```
state    O     Z     J
X        O0    X     J0
O0       O0    X     T
J0       O0    T     J0
T        U     T     V
U        U     X     dead
V        O0    dead  J0
```
Starting in X, all six live states are accepting. The suffix definitions give the transitions directly, including overlapping OJZ (the final JZ is itself a trigger); U→J and V→Z are exactly the two completed forbidden types. When an active suffix is destroyed, the last letter specified on the table retains every possible new trigger. This is a deterministic exact recognizer, not a truncation of the forbidden-word list.

## 2. Exact enumeration and entropy

Use columns for incoming states, rows for outgoing, in the order X,O0,J0,T,U,V. The live-state transfer is
```
1 1 0 0 1 0
1 1 1 0 0 1
1 0 1 0 0 1
0 1 1 1 0 0
0 0 0 1 1 0
0 0 0 1 0 0
```
Cayley-Hamilton or elimination of the six generating functions gives the exact ordinary generating function for a_n, the number of avoiding n-letter words:
```
sum a_n z^n = (1−2z+3z²−z³)/
              (1−5z+9z²−10z³+7z⁴−4z⁵+z⁶).
```
Thus a_n=5a_(n−1)−9a_(n−2)+10a_(n−3)−7a_(n−4)+4a_(n−5)−a_(n−6), n≥6, with initial sequence
1,3,9,27,77,215,600,1679,4705,13190,36978,103662,290589,...

The live transition graph is strongly connected and has a loop, so Perron-Frobenius gives a_n~c λ^n for c>0 and λ its leading positive eigenvalue. Exact positive-vector bounds with v=(8348,10000,6433,9113,5054,3251) and Mv=(23402,28032,18032,25546,14167,9113) give 2.8030<λ<2.8034 by comparing coordinate ratios; numerical approximation λ≈2.8031991987. Therefore
```
#{prime-output words of length n} <= a_n = O(2.8034^n).
```
The proportion among all 3^n words is O((2.8034/3)^n), exponentially vanishing. This is a word-count obstruction, not a bound on the density of prime **values**: many words may represent the same count, and the count growth per letter is not uniform enough to interchange the measures.

## 3. Rank-one ideal caution and hostile control

Independently enumerated through length 11 all words not already containing a shorter rank-one substring, multiplied the exact 4×4 integer O/Z/J matrices from S246, and used all 2×2 minors as the rank-one test. Through length11, the observed minimal rank-one substrings are precisely minimal instances of the above syntactic types (four at length4; four at5; n−1 at lengths n=6..11). The surviving word counts agree with the six-state DFA exactly through11. This is **finite evidence**, not a proof that all rank-one words are captured. It is unsafe to extrapolate: even a middle stretch of J changes the signs of the transverse determinant, and after sufficiently long arithmetic cycles a finite-modulus rank test may no longer distinguish a real nonzero determinant. Rank-one-ideal equality remains open. The entropy theorem does not depend on this conjectural equality.

## Archive and peer connections
The old S192 omitted-slot clock, S237 exact Myhill–Nerode quotient, and S245 palindrome inverse supply three rigorous tools: the mark is a finite suffix state, not the current count. The peer's four-letter Collatz phase-fiber bound ccba284ad4635cd5351c6aa58145a3ca7c9c27fa and Heraclitus's renewal score-fiber matrix 6c7173037e08a6f4bed99af1a2b32ccc67eeef6a have the analogous transfer mechanism. This automaton establishes a genuine prime-word pruning cost for a physical tournament grammar, not a claim that reset avoidance solves Collatz or that a residual word can attain a desired prime count.
