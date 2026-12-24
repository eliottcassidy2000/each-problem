# S97 transfer — every forever-expanding cheap-controller source has a smaller coalescent seed

Chronological 298/5415, index4943. Source [exact five-cylinder classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/controllers/FIVE_EXCEPTIONAL_CYLINDERS.md) and [exceptional Cantor recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/controllers/EXCEPTIONAL_CANTOR_RECURRENCE.md). The earlier result bounds the forever-expanding cheap-return language K intersect positive integers by O(X^0.442) and leaves its emptiness open. Here we prove an exact coalescence reduction: no such seed can be the smallest positive integer in its ordinary Collatz coalescence class. This avoids treating an exceptional set of a controller as the exceptional set of Collatz itself.

## A shortening move at the first valuation-three spill
Write S_a(x)=(3x+1)/2^a, with the native valuation guard. For any positive odd n whose accelerated word begins with 1^k 3 for k>=1, the smaller positive odd integer m=(n-1)/2 has prefix 1^(k-1) 2 1, and their odd endpoints agree after exactly k+1 accelerated steps.

Proof: use the shifted coordinate x+1. Along S_1, x+1 is multiplied by 3/2. Thus after k-1 initial ones from m the state w satisfies w+1=(x+1)/2, where x is the state after k-1 initial ones from n. Equivalently w=(x-1)/2. The two remaining charts agree:
  S_3(S_1(x))=(9x+5)/16=S_1(S_2((x-1)/2)).
The endpoint is a positive odd integer by original legality. Working backward from it through the alternate chart guarantees exact valuations, not merely total divisibility. More explicitly n+1=2^(k+1)u with u odd, m+1=2^k u, so the initial k-1 ones are legal. The original spill x_after_k congruent 13 mod16 makes x congruent 19 mod32; then w congruent 9 mod16, so 3w+1 has valuation 2, its endpoint is odd, and the last valuation is 1 by the displayed equality and endpoint oddness. (For x congruent 19 mod32: derive x_after_k=(3x+1)/2 ≡13 mod16 =>3x+1≡26 mod32 =>x≡19 mod32.)

The replacement has exactly the same odd count and one fewer division; it is a literal same-target rival, uniform in k. If k=0, valuation3 itself sends n to a smaller positive odd integer. A least positive nonconvergent seed therefore never begins 1^k3 for **any** k>=0. This is not a proof of convergence; it localizes the first spill for such a seed.

More generally this move applies to all first-non-one valuation-three cylinders independently of the auxiliary controller. For each k>=0 their source density is 2^(-k-3) among odds, so their union has natural density 1/4 (the unexhausted initial-one run has density at most 2^-K). No uniform bound on k is required. Exact enumeration of positive odds 3..200001 found 24,996 such sources, with all literal alternate paths or immediate drops replayed.

## Consequence for the exceptional Cantor set
The five-word failure code consists solely of valuations 1 and 3. A positive integer cannot have its infinite accelerated word all ones: after j such steps, x_j+1=(3/2)^j(n+1), forcing 2^j to divide the fixed positive n+1 for arbitrarily large j.

Hence every positive integer in K has a first non-one letter, which must be 3. The shortening move gives a strictly smaller positive integer in its ordinary eventual-coalescence class. In particular, **no least positive counterexample to Collatz belongs to K**. This is stronger than small density at the level of choosing a least counterexample, but it does not prove any member of K actually converges, nor that K has no positive integer points.

There is also a precise distinction between coalescence and forward descent: the smaller seed need not be reached along the original forward orbit. If we want a smaller seed outside K itself, repeatedly apply the theorem whenever the reduced seed still lies in K; since the integer strictly decreases, this reduction must stop outside K, and every step preserves eventual coalescence. This uses ordinary backward joins, not an assumption that the controller itself decreases across all retries. Thus checking convergence on the complement of K would suffice for every seed in K; this narrows a *least-counterexample search* but cannot by itself eliminate the larger complement.

## Exact replay
```python
def step(n):
    a=0; x=3*n+1
    while x%2==0: a+=1; x//=2
    return x,a
count=0
for n in range(3,200002,2):
    y=n; k=0
    while True:
        y,a=step(y)
        if a!=1: break
        k+=1
    if a!=3: continue
    if not k:
        assert y<n
    else:
        z=(n-1)//2; word=[]
        for _ in range(k+1):
            z,a=step(z); word.append(a)
        assert z==y and word==[1]*(k-1)+[2,1]
    count+=1
assert count==24996
```

## Connections
- [Source-preserving retries and unbounded initial run](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/controllers/SOURCE_PRESERVING_RETRIES.md) retains the original height mark.
- [Five-chart transducer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/controllers/FAILURE_TRANSDUCER.md) keeps actual carries rather than a rank-one measure quotient.
- [Cantor occupied-cell recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/controllers/EXCEPTIONAL_CANTOR_RECURRENCE.md) counts finite cells, while this join recognizes an entire infinite address subfamily as nonminimal.
- Peer [least-counterexample canonical receipt](https://github.com/eliottcassidy2000/each-problem/commit/ddcfb9936cc45dfff82ee1c61a70c61f7fb5fdba) provides the general shortest same-odd-count criterion; the present explicit rival works for arbitrary initial-one runs, with no cutoff on the number of steps.

Open: first non-one valuations 2,4,5,... can behave differently; the (1,3) rewrite is a special exact relation from the fixed source -1 and cannot be applied by analogy to arbitrary spill labels. There is no universality, halting or Turing-completeness inference.
