# Recursive fixed-excess bank, independent of depth cutoff

This sharpens the prefix-window theorem by using its improved bound recursively, not only the raw odd-endpoint bound. It also removes the need for a separate Markov tail depending on r.

Let b_j be a universal upper bound on the number of admissible reverse words of any depth with total excess j. Start with b_0=1, raw b_j=2^(j−1) for j>0 (odd endpoints in a strict interval of length <2^j). For a split with h suffix steps and L excess threshold, let
U(j,h,L)=floor(2^(j−1)[(2/3)^h+2^-L(1−(2/3)^h)])+1+Σ_{e=0}^{L−1} b_e binom(j−e+h−1,h−1).
For 1≤L≤j all b_e on the right were already constructed. If the depth r>h, the previous high-low prefix proof yields U. If r≤h, simply count unrestricted compositions, at most V(j,h)=binom(j+h−1,h−1), monotonic in h. Consequently the following recurrence is valid uniformly over every depth:
b_j=min(2^(j−1), min_{h,L} max(V(j,h),U(j,h,L))).
This is induction on excess j, not depth and not a conjecture about ghost residues.

Using h≤floor(j/4) and L≤j for j≤160 gives the exact normalized partial sum
Σ_{j=0}^{160} b_j/2^j = 12694694601081500431241918114739188707038417185484 / 2^160 < 8.686063.

Replay:
```python
from math import comb
J=160
b=[1]
s=1<<J
for j in range(1,J+1):
 best=1<<(j-1)
 for h in range(1,j//4+1):
  v=comb(j+h-1,h-1)
  if v>=best: continue
  a,d=2**h,3**h
  low=0
  for L in range(1,j+1):
   e=L-1
   low+=b[e]*comb(j-e+h-1,h-1)
   high=((1<<(j-1))*(a*2**L+d-a))//(d*2**L)+1
   best=min(best,max(v,high+low))
   if low>=best: break
 b.append(best)
 s+=best<<(J-j)
assert s==12694694601081500431241918114739188707038417185484
```

For all j≥161 choose h=floor(j/8), L=floor(j/4), and use the raw prefix bounds. For depth r≤h the unrestricted composition count V is at most (9e)^(j/8)<2^(5j/8); normalized mass ≤2^(-3j/8), already bounded by the low-prefix term below. For larger depth the high-prefix odd endpoint count and low-prefix entropy proof yield normalized mass ≤(2/3)^h/2+2^-L/2+2^-j+2^-j/8. This works for every j without a restriction j≤4r. Sum from j≥160, using the full floor blocks:
12(2/3)^20+4·2^-40+2^-159+13·2^-20 < 0.004.
Thus the complete normalized mass is less than 8.691, for every depth and every moving residue, odd p≥3, either sign. In particular the universal constant 9 holds with no separate depth-dependent Markov tail. The tail is conservative; the finite partial sum is exact.

This builds on Shannon's proof https://github.com/eliottcassidy2000/each-problem/commit/284dc38ab5cf3007f353a538296fcf6df27247b6 and Hadamard/Ramanujan's minimization. The recursion changes the proof structure: b_e on the low side comes from earlier improved rows, and explicitly includes the shorter-depth branch. It gives no proof of all-depth ghost maximality or ordinary Collatz.
