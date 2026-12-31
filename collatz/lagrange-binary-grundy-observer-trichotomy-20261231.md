# Which one-bit Grundy observations preserve the first-visit rate?

Read [Plasma's ordinary-clock Grundy proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2403-L2492) and its [weighted block theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L449-L468). Use its conclusions as inputs, not as an independent formal replay.

Read an ordinary Collatz first-visit path backwards from 1, with letters E (double) or O (subtract one and divide by three, odd predecessor), p letters total. Start the label word at 0. Adding E gives label 1 after 0 and 0 otherwise. O always follows E; it gives the mex of the last two labels. The pair includes 0 and a nonzero label by the even rule, so O never gives 0.

**Twoness.** Given just the positions of 2, the whole ternary word is forced. At an unmarked site the label is 1 after zero, 0 otherwise: the only possible O not giving 2 acts on 2,0 and produces exactly the same 1 as E.

**Oneness.** Given just the positions of 1, at most two ternary words survive. Between successive ones all symbols alternate 0,2, because neighbors never agree. The last symbol immediately before a 1 has to be 0. This decodes all completed gaps. Before the first 1 the initial zero fixes phase; only the trailing gap can cost a bit. The bound two is attained already at p=12, with common prefix 010101010201 and final symbols 0 versus 2.

Consequently at either of these one-bit reads, the maximum number of physical starts per observation remains 2^o(p) by the cited full-word theorem. The number of distinct reads still has p-th root tending to (3+√21)/6. Even o(p) arbitrarily located bit changes or unknown deletions, separately or jointly, preserve the subexponential list bound: sum over the changed or reinserted positions and their bits by the binomial entropy bound.

**Zeroness is different.** The zero marker admits an exponentially large fiber at the fixed physical root. First take EE to reach 4 with label 0. At every subsequent even site y≡1 mod 3 with label 0 consider two-letter blocks:
- EE gives 4y with intervening label 1.
- OE gives 2(y−1)/3 with a nonzero intervening label, and stays a 3-unit congruent to 1 when y≡7 mod9.

Both end at an even site with label zero. Within three blocks take all EE, or wait with EE until the unique residue 7 among y,4y,16y mod9, take OE there and finish with EE. The OE input is at least 16, so no return to 1. Thus each complete six letters doubles the number of actual paths, with the same alternating zero indicator throughout. Finish any incomplete block by doubling. Forward determinism separates the starts. Hence the maximum fiber is at least 2^floor((p−2)/6) for p≥2. This construction uses no analytic hypothesis.

**Upper bound.** For a fixed zero indicator, a run of nonzero labels has length at most two. A double is necessarily 1,2 and uses E,O (O cannot be consecutive). Only isolated nonzero sites can choose E or O. In any block of 2L letters there are at most L such sites. Group choices by the number j of optional O's, keeping the forced O count f. There are at most binom(L,j) strings in that group. For each list of counts apply the cited infinity-norm estimate at target 1. Optional O's are separated from every other possible O by forced E's, including across cuts, so the concatenation condition is obeyed. Summing over lists bounds the total by

    2^o_L(p) [L+1+(4/3)^L]^floor(p/(2L)) O_L(1),

using Σ_j max(1,binom(L,j)3^(−j−f)) ≤ L+1+(4/3)^L. Take p→∞ then L→∞. Thus the limsup p-th root is at most √(4/3). The sharp exponent for the zero indicator at 1 is not established here.

## Replay

22,907 actual first-visit histories through p=38. At p=36 the alternating zero indicator already has 358 distinct starts.

```python
A={1:(0,)}
count=0;h=False
for n in range(39):
 P=[{}for _ in range(3)]
 for y,s in A.items():
  for i in range(3):
   z=tuple(x==i for x in s)
   P[i].setdefault(z,set()).add(s)
 assert max(map(len,P[2].values()))==1
 assert max(map(len,P[1].values()))<=2
 if not h and max(map(len,P[1].values()))>1:print('1 case',n,next(v for v in P[1].values() if len(v)>1));h=True
 count+=len(A)
 if n%6==0:
  print(n,len(A),sum(all((x==0)==(j%2==0) for j,x in enumerate(v))for v in A.values()),max(map(len,P[0].values())))
 B={}
 for y,s in A.items():
  B[y*2]=s+(int(s[-1]==0),)
  if y%6==4 and y>4:B[(y-1)//3]=s+(3-s[-1]-s[-2],)
 A=B
print(count)

```
