# The two-tree rounding obstruction occurs on actual strict Collatz histories

The [one-tree rounding lemma](https://github.com/eliottcassidy2000/each-problem/commit/340da4f051d7fe9719516347e05886d10b22d5fe) preserves every prefix count up to integer rounding, plus small errors on joint observations. The two-tree counterexample there was only abstract. Here it is realized on physical starts in [Plasma's strict-arrival convention](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L29-L68).

**Theorem.** For m≥6 put H=84m+3, n=3m+1, K=2^(m−4). At a common positive odd target y prime to three there is a bank of 2K distinct positive odd starts prime to three, with n odd departures in H shortcut steps, all strict arrivals at exponent 1/16. Under the uniform bank law a certain parity bit is fair. Every K-subset respecting the floor/ceiling quotas for the prefix and suffix trees fixes that bit, hence has error 1/2. Such K-subsets exist. The target can depend on m.

**Proof.** In chronological order use a common prefix 100 and three blocks A,B,C, each with m ones. In block j=1,2,3 take m cells of length 2·3^j+2 with one 1 per cell in any position except the last two. For a word w put

    c(w)= Σ_{i:w_i=1} 2^i 3^(# later ones),   counting i from zero.

The forward numerator is 3^n x+c(w), denominator 2^H. In block j select a single residue of its local c modulo 3^(jm+2) with at least (2·3^j)^m/3^(jm+2)=2^m/9 members by pigeonhole. This gives at least K choices in each block. Every concatenation has the same c(w) modulo 3^(n+1): the j-th block has 3^((3−j)m) as a multiplier from its later ones, besides a fixed power of two from its position. Pick an odd y with

    2^H y ≡ c(w)+3^n mod 3^(n+1).

The last one makes c(w) a unit mod 3, so such y are positive units after choosing a positive representative. Every start x=(2^H y−c(w))/3^n is 1 mod 3. To see legality, invert from the target: on a final 0 double, on a final 1 use (2z−1)/3, integral from the residual numerator congruence mod 3. In each case the preceding word retains its inverse congruence by substitution. An integral inverse 1 yields an odd number, and the first letter of the full word is 1. Moreover every forward 1 comes with two following zeros. Any suffix partitions into 0 and 100. The inverse of 100 takes z to (8z−1)/3 ≥ (7/3)z at z≥1, strictly more than 2^(3/16)z, and a single inverse 0 doubles. Thus all intermediate states are positive and every nonempty suffix has the strict rate, including those beginning inside a cell.

Choose K distinct A_i and C_i, and two distinct B_0,B_1. Take

    100 A_i B_j C_(i+j mod K)   (0≤i<K; j=0,1).

Select a middle bit distinguishing the two B's. Determinism makes all starts distinct. Each named prefix through A and each named C suffix must be selected exactly once. On the cycle of prefix-to-suffix incidences this permits only the two perfect matchings j constant. These two choices also meet all finer quotas (at most one selected per parent) and all coarser ones (sums of exact quotas). Neither can preserve the fair bit.

This is a counterexample for rounding **within the specified support**, not to the existence of different history banks, not to the [source's profile theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L1733-L1798), and not to convergence.

## Separate small-bank replay

Use longer one-hot cells with explicit period shifts instead of pigeonholing. For H=714,n=4,K=4 this yields y=65, eight starts; both matchings are confirmed by checking all 70 subsets, and every shortcut parity and strict inequality is checked over integers.

```python
from itertools import combinations
def alone(L,i):
 return '0'*i+'1'+'0'*(L-1-i)
def offset(w):
 return sum(2**j*3**w[j+1:].count('1') for j,a in enumerate(w) if a=='1')
A=[alone(57,j*18) for j in range(4)]
B=[alone(165,j*54) for j in range(2)]
C=[alone(489,j*162) for j in range(4)]
words=['100'+A[i]+B[j]+C[(i+j)%4] for i in range(4) for j in range(2)]
H=len(words[0]); n=4
y=(offset(words[0])+3**n)*pow(2,-H,3**(n+1))%3**(n+1)
if y%2==0:y+=3**(n+1)
X=set()
for w in words:
 x,r=divmod((1<<H)*y-offset(w),3**n)
 assert not r and x%2 and x%3
 X.add(x)
 for j,b in enumerate(w):
  assert x**16>y**16*2**(H-j) and x%2==int(b)
  x=(3*x+1)//2 if x%2 else x//2
 assert x==y
good=[J for J in combinations(range(8),4)
 if len({words[j][:60] for j in J})==len({words[j][-489:] for j in J})==4]
print(H,y,len(X),good)
```
