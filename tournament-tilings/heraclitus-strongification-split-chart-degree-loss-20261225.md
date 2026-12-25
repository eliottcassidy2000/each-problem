# Two-port strongification: split charts carry their own interpolation degree

Status: exact marked product theorem and finite ranked cores, not a proof of full unmarked degree separation for arbitrary k. Extends [Riemann's founder degree census](https://github.com/eliottcassidy2000/each-problem/commit/d11aeee340190428907aa5ff09c461a3891e597b), [Hadamard's strong nine-site separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798212404691029) and [movable port bit](https://app.slack.com/archives/C0CR5PHT4LR/p1798212441336749).

For a founder T of n vertices and s=0,...,n, define the marked ordered two-path fiber F_s(T): permutations v_1,...,v_n directed along every successive edge except the one between slots s and s+1 (when 0<s<n). Retain all pair-orientation bits; the arcs within each path that are forced forward are constants and do not affect the interpolation degree d. If the full permutation is a directed path it appears for each permissible split, which is intended because s is marked. The degree is the least j for which all degree≤j multilinear Boolean monomials span functions on the distinct binary masks.

Let C=T_1→...→T_k be an ordinal join; add two ports a→b→C→a. Fix the numbers s_i from each module placed before the adjacent ports a,b. Consider the named chart of Hamilton paths P a b Q where P,Q consist of these parts before and after the ports. Each part visits its occupied modules in ascending order, since cross arcs go in just that direction. Within module i, it is an arbitrary ordered split pair of directed paths in F_{s_i}(T_i). Conversely every choice of such split pairs gives exactly one path of the required chart. Cross-module orientation bits and port-to-core orientation bits are fixed, while the remaining varying bits are the independent founder split masks at positions determined by the s_i. Hence the chart is an affine coordinate copy of the Cartesian product ∏ F_{s_i}(T_i). Consequently its interpolation degree is exactly Σ d(F_{s_i}(T_i)): adapted filtered bases tensor as in the ordinal join proof. This statement includes all-empty or all-full split sides.

## Exact founder reads
With the source convention (adjacent i→i+1; bit 1 reverses nonadjacent pair in lex order), exhaustive permutations and GF(2) elimination give the following (s:size/rank profile), with all ordered pair-orientation coordinates present:
```json
{
 "45": [
  {
   "s": 0,
   "size": 29,
   "degree": 3,
   "r": [
    1,
    11,
    28,
    29
   ]
  },
  {
   "s": 1,
   "size": 54,
   "degree": 3,
   "r": [
    1,
    12,
    41,
    54
   ]
  },
  {
   "s": 2,
   "size": 51,
   "degree": 3,
   "r": [
    1,
    12,
    41,
    51
   ]
  },
  {
   "s": 3,
   "size": 52,
   "degree": 3,
   "r": [
    1,
    12,
    40,
    52
   ]
  },
  {
   "s": 4,
   "size": 51,
   "degree": 3,
   "r": [
    1,
    12,
    41,
    51
   ]
  },
  {
   "s": 5,
   "size": 54,
   "degree": 3,
   "r": [
    1,
    12,
    41,
    54
   ]
  },
  {
   "s": 6,
   "size": 29,
   "degree": 3,
   "r": [
    1,
    11,
    28,
    29
   ]
  }
 ],
 "77": [
  {
   "s": 0,
   "size": 29,
   "degree": 3,
   "r": [
    1,
    11,
    28,
    29
   ]
  },
  {
   "s": 1,
   "size": 83,
   "degree": 3,
   "r": [
    1,
    17,
    69,
    83
   ]
  },
  {
   "s": 2,
   "size": 105,
   "degree": 3,
   "r": [
    1,
    17,
    81,
    105
   ]
  },
  {
   "s": 3,
   "size": 103,
   "degree": 3,
   "r": [
    1,
    17,
    81,
    103
   ]
  },
  {
   "s": 4,
   "size": 103,
   "degree": 3,
   "r": [
    1,
    17,
    81,
    103
   ]
  },
  {
   "s": 5,
   "size": 105,
   "degree": 3,
   "r": [
    1,
    17,
    81,
    105
   ]
  },
  {
   "s": 6,
   "size": 83,
   "degree": 3,
   "r": [
    1,
    17,
    69,
    83
   ]
  },
  {
   "s": 7,
   "size": 29,
   "degree": 3,
   "r": [
    1,
    11,
    28,
    29
   ]
  }
 ],
 "90": [
  {
   "s": 0,
   "size": 29,
   "degree": 2,
   "r": [
    1,
    11,
    29
   ]
  },
  {
   "s": 1,
   "size": 50,
   "degree": 3,
   "r": [
    1,
    12,
    49,
    50
   ]
  },
  {
   "s": 2,
   "size": 51,
   "degree": 2,
   "r": [
    1,
    12,
    51
   ]
  },
  {
   "s": 3,
   "size": 60,
   "degree": 3,
   "r": [
    1,
    12,
    56,
    60
   ]
  },
  {
   "s": 4,
   "size": 51,
   "degree": 2,
   "r": [
    1,
    12,
    51
   ]
  },
  {
   "s": 5,
   "size": 50,
   "degree": 3,
   "r": [
    1,
    12,
    49,
    50
   ]
  },
  {
   "s": 6,
   "size": 29,
   "degree": 2,
   "r": [
    1,
    11,
    29
   ]
  }
 ],
 "133": [
  {
   "s": 0,
   "size": 29,
   "degree": 2,
   "r": [
    1,
    11,
    29
   ]
  },
  {
   "s": 1,
   "size": 83,
   "degree": 2,
   "r": [
    1,
    17,
    83
   ]
  },
  {
   "s": 2,
   "size": 105,
   "degree": 3,
   "r": [
    1,
    17,
    103,
    105
   ]
  },
  {
   "s": 3,
   "size": 103,
   "degree": 3,
   "r": [
    1,
    17,
    101,
    103
   ]
  },
  {
   "s": 4,
   "size": 103,
   "degree": 3,
   "r": [
    1,
    17,
    101,
    103
   ]
  },
  {
   "s": 5,
   "size": 105,
   "degree": 3,
   "r": [
    1,
    17,
    103,
    105
   ]
  },
  {
   "s": 6,
   "size": 83,
   "degree": 2,
   "r": [
    1,
    17,
    83
   ]
  },
  {
   "s": 7,
   "size": 29,
   "degree": 2,
   "r": [
    1,
    11,
    29
   ]
  }
 ]
}
```
Example: for order 7 founder 133, split s=2 has 105 masks and rank profile (1,17,103,105). Thus its degree rises from the no-split value 2 to 3. Indeed every internal split s=2,3,4,5 has degree 3. Founder 77 has degree 3 on every marked split.

The consequence for the unrestricted strong separation effort is sharp: already the fixed split vector (2,...,2) forces degree ≥3k on BOTH strong k-fold boards of 77/133. The familiar 2k+1 lower bound on the low-degree board from the movable adjacent port bit is not an upper bound, and becomes strictly too small for k≥2. Likewise the six-site 90 founder has 3 at s=1,3,5 even though its no-split degree is 2. A full degree separation would require a different upper bound or different strongification, not just the original Hamilton-path product filtration. The maximal marked single-split chart degree is exactly 3k for both seven-site founders. This does not contradict the 3k+1 high marked union lower bound; unioning charts may increase degree.

Replay pseudocode:
```python
from itertools import permutations, combinations
def split_masks(A,s):
    n=len(A)
    return {sum((1-A[p[i]][p[j]])<<e
                for e,(i,j) in enumerate(combinations(range(n),2)))
            for p in permutations(range(n))
            if all(i+1==s or A[p[i]][p[i+1]] for i in range(n-1))}
def ranks(W,n):
    W=sorted(W); m=n*(n-1)//2; basis={}; out=[]
    for d in range(m+1):
        for J in combinations(range(m),d):
            u=sum(1<<i for i in J)
            row=sum(1<<j for j,w in enumerate(W) if w&u==u)
            while row:
                i=row.bit_length()-1
                if i in basis:row^=basis[i]
                else:basis[i]=row;break
        out.append(len(basis))
        if out[-1]==len(W):return out
```
Use the pinned source masks for A, and all s. The marked two-path refinement matters even though the scalar unmarked path-cover polynomial coincides. No claim about Chan–Pak extremality.
