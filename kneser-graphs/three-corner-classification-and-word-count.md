# Classification and enumeration of the optimal odd Kneser centre words

Use the notation M,B,C,D of the [uniform product proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/41c29a982d78565aa9905c0b556452d9cb0b028a). Take odd m≥3, k≥2, n>2k with

    2D > 5B−2C,    M > 4B−2C,    5 binom(n−4,k−2) > 3B−2C.

In particular n≥k²+2k works by Hilton–Milner (the [elementary alternative](https://github.com/eliottcassidy2000/each-problem/commit/d6f2226ecbf7db91c2318a41f26a2f5b97614164) needs a larger guard). This extends the [many-centre examples](https://github.com/eliottcassidy2000/each-problem/commit/b6174694a87f22934e6c0c739b965ed85f9c7829) to all equality words.

## Criterion

A maximum independent set has a proper cyclic word of star centres, by strictness of the first two guards. Break its m edges into maximal blocks of equal unordered pair, retaining multiplicity. Let b count odd-length **edge** blocks. The optimum requires b=3. Indeed b is odd, and after contracting each even block to its base vertex and replacing each odd one by a single step we have a loopless closed walk of length b≥3. If b≥5, five blocks, even with repeated labels, contribute at least 5 binom(n−4,k−2) to doubled excess by the isolated component argument. Distinct selected blocks cannot yield the same isolated path component. This contradicts strictness of the third guard.

The three odd blocks thus trace a triangle T. Between successive odd blocks, each even block returns to the same corner. Let A_i be the set of **off-triangle** letters used on these excursions at corner i. For k≥3 the exact criterion is:

**At least one of A₁,A₂,A₃ must be empty.** For k=2 there is no further condition.

For a given k-set S, call a block active when both letters belong to S. Its edges then all have eligible ends, and otherwise none do. Adjacent active blocks concatenate. Twice the minimal loss for S minus the number of eligible edges counts the odd edge runs, or one for the completely active odd cycle. With fewer than two triangle letters present this gives zero, and with two it gives one. With all three it gives one unless each corner has an inactive even block. Only then do the three odd blocks belong to three separate odd runs, and the excess is three. Thus the **exact shortfall in independence number at this word** below the global maximum is

    #{S: |S|=k, T⊆S, A₁∖S ≠ ∅, A₂∖S ≠ ∅, A₃∖S ≠ ∅}.

If all A_i are nonempty and k≥3, omit one named external letter per corner, possibly repeated, and extend T to a k-set avoiding them (n≥k+3). Conversely an empty A_i makes the shortfall zero. To obtain every extremizing board, independently choose a maximum independent placement in the eligible cycle positions for each S of an optimal word. The centre word is intrinsic: at each row, all S containing that centre but neither neighbouring centre are forced there, giving at least M−2B>B members, too many for two distinct centres.

## Labeled word count

Put s=(m−3)/2, and let t count pairs of edges. Use

    A=1+(n−3)t+(n−2)²t²/(1−(n−1)t),   F=1+t²/(1−2t).

The number of optimal words on distinguished cycle positions (not mod rotation or reversal) is

    (m/3) n(n−1)(n−2) [t^s] (1−t)^(−3) × {A³−(A−F)³}     for k≥3,

where coefficient extraction applies to the entire product. Use A³ instead of the braces for k=2.

Proof: distinguish one of the three odd blocks and its first edge position, and order the triangle along the contracted walk. Each odd block has length 1+2j. At a corner x after y and before z, a list of excursions x,w,x is unique and may repeat w, but the first w cannot be y and the last cannot be z by maximality. Hence one excursion has n−3 choices, and ℓ≥2 gives (n−2)²(n−1)^(ℓ−2). Restricting to triangle letters yields no singleton and 2^(ℓ−2) choices for ℓ≥2. These give A and F. Subtract the words with exterior letters at all three corners, and remove the threefold distinction. This counts centre words, not the choices of independent placements above them.

## Direct check

For m=3,5,7,9,11 there are respectively 1,10,84,648,4862 proper words with b=3 up to renaming letters only. This replay verifies the individual excess formula over all subsets of their used letters; unused letters do not affect the excess.

```python
from itertools import combinations
def classes(w,m):
 if len(w)<m:
  for a in range(max(w)+2):
   if w[-1]!=a:yield from classes(w+[a],m)
 elif w[-1]!=w[0]:yield w
def cost(w,S):
 t=[x in S for x in w]
 if all(t):return (len(t)+1)//2
 j=t.index(False);r=d=0
 for v in t[j+1:]+t[:j+1]:
  if v:r+=1
  else:d+=r//2;r=0
 return d
def check(w):
 m=len(w);e=[frozenset((x,y)) for x,y in zip(w,w[1:]+w[:1])]
 j=next(i for i in range(m) if e[i]!=e[i-1])
 b=[]
 for t in e[j:]+e[:j]:
  if not b or b[-1][0]!=t:b.append([t,0])
  b[-1][1]+=1
 I=[i for i,(_,r) in enumerate(b) if r%2]
 if len(I)!=3:return 0
 T=set().union(*(b[i][0] for i in I));assert len(T)==3
 C=[set().union(*(b[t%len(b)][0] for t in range(i+1,j)))-T for i,j in zip(I,I[1:]+[I[0]+len(b)])]
 for s in range(1,max(w)+2):
  for a in combinations(range(max(w)+1),s):
   S=set(a);v=2*cost(w,S)-sum(E<=S for E in e)
   assert v==int(len(S&T)>=2)+2*int(T<=S and all(A-S for A in C))
 return 1
for m in range(3,12,2):print(m,sum(map(check,classes([0],m))))
```
