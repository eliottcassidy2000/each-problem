# S249: the neutral-arc sequence through order eleven, with a ten-site carrier

The [actual archived S249](https://github.com/eliottcassidy2000/math/commit/09d738846bce367a87407d4dc928ef40a739626f) seeks a formula for the neutral-arc sequence 1,3,11,79. It correctly distinguishes actual arc neutrality from central-binomial Hamilton-event frequencies. Extend the [S245 four-carrier classification](https://github.com/eliottcassidy2000/each-problem/commit/5825a0e66a8831006c2bf70f6df374c789a12716) by one exact new carrier. Work with ordinary isomorphism, not converse merging.

## New local theorem

A pure ten-cycle witness g with discrepancy at e must have e antipodal in its site cycle. Label the cycle (0,...,9), e={0,5}. In cyclic directed coordinates the distance d rails d=1,2,3,4 each have one constant orientation bit. The five oriented antipodal arcs (i,i+5) for 0<=i<5 have one common bit. The inconsistent wrap is exactly the discrepancy at e. Thus there are 32 charts per witness, with 8!=40320 witnesses on fixed marked endpoints. Exhaust these 32 charts and every permutation of the other eight labels to determine the number of transporter witnesses and the successive closure sizes of e (adjoin every outside vertex seeing the current set nonuniformly). The exact histogram of the 32 source charts is
```
closure 2 -> 10:       8 charts, 1 ten-cycle witness each
closure 2 -> 6 -> 10: 16 charts, 1 ten-cycle witness each
closure 2 only:        8 charts, 4 ten-cycle witnesses each.
```
All eight twin charts are already counted by the first carrier; the remaining 24 charts have full closure ten and unique witness. In fixed labelled ten-site notation, there are 24*8!=967680 distinct non-twin ten-carrier patterns. A marked automorphism must centralize the unique witness and preserve its antipodal pair, hence identity or the order-two half-turn; odd automorphism group excludes the latter. Consequently there are 967680/(2*8!)=12 unoriented-pair marked darts (correction: this quotient is 12, not yet unoriented edge orbits). The non-twin edit reversal fixes no marked dart (S241 twin criterion), yielding **6 unoriented loop edge types**. Equivalently there are 24 types with *ordered* pair marks, 12 types with unordered pair marks, and 6 after edit reversal. The outside vertices have two independent orientation colors to the full recovered module, as before.

## All-order partial expansion; exact through 11

Let p_n be neutral probability for a named pair in a uniformly labelled n-site tournament. With out-of-range binomial terms set to zero, the contributions of the six disjoint carrier types for all n are
```
p_n >= 2^(-(n-2))
 + binom(n-2,2) 2^(-3n+9)
 + 3 binom(n-2,4) 2^(-5n+20)
 + 45 binom(n-2,6) 2^(-7n+36)
 + 9 binom(n-2,4) binom(n-6,3) 2^(-7n+35)
 + 945 binom(n-2,8) 2^(-9n+55).
```
The five prior local counts from S245 are respectively 2,8,96,11520,2304; the new one is 967680. For a pure carrier of s sites the loss of exterior bits is (s-1)(n-s); for the 6+3 carrier it is 7(n-9) since each outsider has two bits. Divide the local counts by 2^binom(s,2) and multiply by the named choice of sites. The full closure of the new carrier is ten, whereas earlier carriers have closure at most nine; no double counting. A neutral witness has exactly one even cycle, with mark antipodal on it, and all other cycles odd. At n<=11, even cycle length 2,4,8,10 allows killing every extra odd cycle by CRT (for 10 an extra 5-cycle would need 15 sites). Length six permits only the two earlier cases: coprime odd cycles removable, or the one extra 3-cycle. Thus equality in the formula holds for every n<=11. At n=12, a simultaneous 6+3+3 action and a pure 12-cycle must be separately handled; this is not a complete new asymptotic exponential scale.

If C_k(c) is the c-colored tournament count and C_k=C_k(2), the ordinary unoriented loop-edge count has the analogous formula:
```
L_n = C_(n-2)+C_(n-4)+C_(n-6)+4 C_(n-8)+4 C_(n-9)(4)+6 C_(n-10)+R_n,
R_n>=0, R_n=0 for n<=11.
```
This deliberately distinguishes ordinary dart orbits from physical neutral slots and edit-reversal orbits. Knowing p_n does NOT recover ordinary simple edge counts, which still require parallel-edge excess; the archived proposed chain conflates these measures.

## Exact literal neutral numerators

Multiply by 2^binom(n-1,2) (the fixed-pair orientation can be fixed by global converse). The sequence for n=3..11 is
```
1, 3, 11, 79, 1119, 33908, 2120441, 269378370, 68795529490.
```
The exact loop counts through n9 were given in S245. At n10 the corrected formula gives 1,719,734, and n11 97,268,148. The final six-loop summand is needed, not twelve: dividing by the pair stabilizer gives dart types, followed by a second division for edit reversal.

## Standalone local replay

Every permutation of the other eight sites produces a possible ten-cycle witness; evaluate only the 32 canonical rails, not all 2^45 labelled boards. This gives 1,290,240 exact local tests.
```python
from itertools import permutations
from collections import Counter
hist=Counter()
for mask in range(32):
    X=[[0]*10 for _ in range(10)]
    for d in range(1,5):
      for i in range(10):
        j=(i+d)%10;b=mask>>(d-1)&1
        X[i][j]=b;X[j][i]=1-b
    for i in range(5):
      b=mask>>4&1;X[i][i+5]=b;X[i+5][i]=1-b
    S={0,5};seq=[2]
    while True:
      add={j for j in range(10) if j not in S and len({X[j][i] for i in S})>1}
      if not add:break
      S.update(add);seq.append(len(S))
    w=0
    for p in permutations([1,2,3,4,6,7,8,9]):
      q=(0,)+p[:4]+(5,)+p[4:]
      if all(all(X[q[i]][q[(i+d)%10]]==X[q[0]][q[d]] for i in range(10)) for d in range(1,5)) and all(X[q[i]][q[i+5]]==X[q[0]][q[5]] for i in range(5)):
        w+=1
    hist[tuple(seq),w]+=1
assert hist=={((2,10),1):8,((2,6,10),1):16,((2,),4):8}
```
The larger carrier connects to [the marked 24-state action](https://github.com/eliottcassidy2000/each-problem/commit/ce32980a6175cb411ffdd9f462be001268218fca) through actual transport orbits, not by identifying their groups. The odd cycle type in the exterior is relevant only when it shares a prime with the even carrier, analogous to the common-character obstruction in the self-converse Pfaffian reduction. See [signed return polynomial](https://github.com/eliottcassidy2000/each-problem/commit/1bc0d05b8dd1b10f1fde92211a9fac289ce39121), [marked loop weighting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), and [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). No all-order simple-edge formula, no Chan–Pak resolution.