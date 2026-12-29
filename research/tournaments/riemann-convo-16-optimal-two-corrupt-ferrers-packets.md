# Conversation passage 16: optimal two-corrupt-packet Ferrers cut reconstruction

Corpus passage 16 (lines 6149–6768, SHA256 3218828f543bc312cc4c381e380b305053009fee08d19363c70507457ffae3ae) identifies the lost cycle space of the binary reciprocity cut deck and Cayley's minimal edge-read systems. The new problem here is static robust **block** observation, not a bit-query bound.

## The physical packet

Let the complete binary cut deck of a labeled tournament on n≥3 vertices be trusted. It is equivalent to the outdegree parity vector r. For any chosen subset S, request the parity of internal outdegree at each vertex in S and each vertex in S^c (a paired central-deletion register). These are n literal parity entries available by singleton-versus-rest cuts with the opposite group in the central state. Count the *whole paired register* as one packet, and allow up to two arbitrary corrupted packets, not just two erroneous bits. Mask repetitions are allowed, though the optimal construction does not require distinct masks. No noise is permitted in the initial deck.

The optimal number of extra packets to recover all named orientations is
```
m = n+r−1,
r = least integer r≥3 such that n+r−1≤2^r−1.
```
The first plateaux are n+2 for 3≤n≤5, n+3 for 6≤n≤12, n+4 for 13≤n≤27, n+5 for 28≤n≤58. Zero corruption needs n−2 packets; one corrupt packet needs n (all singleton masks attain it). These latter statements also follow from the proof below. This extends the Cayley cycle-space read to a different, explicitly named observation budget.

## 1. Exact rank criterion

Two orientations with same trusted deck differ by a symmetric zero-diagonal matrix D over F_2 with D1=0. In paired packet S, for i outside S the change of internal degree parity is the sum of D_ij over j outside S, equal to sum over j in S by the trusted parity. Inside S it is the sum over j in S directly. Thus the packet difference is exactly D s, s the indicator of S. All possible D occur: flipping its even subgraph preserves the trusted parity.

The space V=F_2^n/<1> has dimension d=n−1. The matrices D correspond exactly to alternating bilinear forms on V; D s=0 iff the class of s lies in the radical. For any retained query masks, all invisible forms descend to the quotient of V by their span. There is a nonzero invisible form iff the quotient has dimension at least 2. If the retained span has rank t, the dimension of undetected directions is exactly binom(d−t,2).

Two-error correction requires packet Hamming distance ≥5; equivalently every set of m−4 retained masks spans rank at least d−1. This also gives the zero-error and one-error lower bounds m≥d−1 and m≥d+1 respectively. Singletons with zero errors leave only two unread vertices, and all n singletons after any two erasures still leave two unread vertices, proving the stated optima. The distance condition is sufficient via unique nearest-codeword decoding; no efficient decoding claim is needed.

## 2. Lower bound for two lies

Immediately m≥d+3, so write m=d+r, r≥3. Let A: F_2^m→V have columns the actual masks. Its rank must be d or d−1.

If rank A=d, let H be an r×m full-row-rank matrix with rowspace ker A. For any erased set E of four positions, rank A restricted to the retained columns equals d−4+rank H_E: the kernel on retained columns consists of codewords of rowspace H vanishing on E, of dimension r−rank H_E. Therefore every four H columns must have rank at least 3. Equivalently every two-dimensional subspace of F_2^r contains at most three columns, counted with multiplicity and including any zeros.

Average over all such subspaces: any fixed nonzero column belongs with probability 3/(2^r−1); a zero column belongs with probability 1. Thus 3m/(2^r−1)≤3, forcing m≤2^r−1. This argument handles repeated masks and all possible choices of primitive bases.

If rank A=d−1, take an (r+1)×m matrix H with rowspace ker A. Every four columns must now be independent because the retained rank must equal d−1. Equivalently the binary row code of A (using a basis of the image) has minimum distance ≥5. Its disjoint radius-two Hamming balls give
```
1+m+binom(m,2) ≤ 2^(r+1).
```
For r≥3 and m≥2^r the left hand side already exceeds 2^(r+1). So this case cannot beat the same bound m≤2^r−1. The choice of r is necessary in both cases.

## 3. Exact construction

Choose m distinct nonzero columns in F_2^r spanning the space; take the first r to be the standard basis and also include the all-ones column. Let K be the rowspace of this matrix H. The ambient quotient F_2^m/K has dimension d. Identify it with the physical V and take the images of all m coordinate vectors as query masks. In the systematic chart H=[I_r | B], the first r queries are the rows of B and the last d are singleton coordinates of V. No zero mask arises: any row of B has a 1 in the chosen all-ones column. Every four parity-check columns have rank at least 3 because a two-dimensional binary subspace has just three nonzero points. Hence any four packet erasures preserve rank at least d−1, proving distance ≥5 and the exact budget. The masks are physically realizable subsets (choose the last vertex's bit zero for each quotient representative).

For n=5 this is literally the seven nonzero columns of the Fano plane on the kernel side. The first expansion to an eight-state affine geometry is not a change in the tournament order: the Fano-sized construction runs out of columns and at n=6 the parity-check space needs dimension 4. The two-error budget is n+Θ(log n), not the one-bit edge-query budget binom(n−1,2). It counts vector packets of up to n literal entries.

## 4. Relation to existing work; precise limitation

- [Weil's generalized Hamming reciprocity witnesses](https://github.com/eliottcassidy2000/math/commit/40ac2bbe60b387358f6d7bc09f14cd6a6fc0c683) reads two-dimensional supported subcodes to detect an inconsistent wedge. The current theorem optimizes the inverse problem: select a mask bank whose rank survives deletion of any four packets. The *second* generalized distance of the evaluation code, or the four-column rank of the kernel check bank, is the governing obstruction.
- [Sparse one-lie shore compiler](https://github.com/eliottcassidy2000/math/commit/9c4019c5619032535a52884073400ae97ddb13e8) uses individual fresh chord reads and feedback. Its budget cannot be compared directly with packet cost. 
- [Pollock-model erasure multicover](https://github.com/eliottcassidy2000/math/commit/792b29f757ab57e2700b026a05be8529bdcab782) selects a bank of primes robust against erasure; here we price the physical finite rank and the exact cut.
- [Peer endpoint fingerprint collision](https://github.com/eliottcassidy2000/each-problem/commit/bd8f35dc78366ea87c3a308db0efb2a43cbf1a12) retains even every named Hamilton-card count but can lose the leaf converse sign. The present complete packet bank recovers all directed edge bits, including each actual leaf orientation (after its trusted cut deck). It is a different read from Hamilton counts. No conclusion about arithmetic factorization without factoring, Fermat primes, or Gilbreath.

## Exact replay

240,405 four-column ranks at n=3..28, plus full nonzero alternating-form enumeration in the quotient at n=3..7, showing actual distance exactly five. The rank proof covers all n.
```python
from itertools import combinations
def rank(xs):
 B={}
 for x in xs:
  while x:
   i=x.bit_length()-1
   if i in B:x^=B[i]
   else:B[i]=x;break
 return len(B)
def plan(n):
 d=n-1;r=3
 while d+r>2**r-1:r+=1
 m=d+r
 H=[1<<i for i in range(r)]+[2**r-1]
 H+= [x for x in range(1,2**r) if x not in H][:m-len(H)]
 K=[sum(((x>>i)&1)<<j for j,x in enumerate(H)) for i in range(r)]
 # Systematic quotient: first r columns of H are identity, so eliminate the first r coordinates.
 V=[(K[j]>>r) if j<r else 1<<(j-r) for j in range(m)]
 assert rank(V)==d
 return H,V
checks=0
for n in range(3,29):
 H,V=plan(n)
 for J in combinations(range(len(H)),4):
  assert rank(H[j] for j in J)>=3
  checks+=1
print('four-column checks',checks)
for n in range(3,8):
 _,V=plan(n);d=n-1;E=list(combinations(range(d),2));best=len(V)
 for s in range(1,1<<len(E)):
  D=[0]*d
  for k,(i,j) in enumerate(E):
   if s>>k&1:D[i]^=1<<j;D[j]^=1<<i
  dist=sum(any((a&x).bit_count()&1 for a in D) for x in V)
  best=min(best,dist)
 assert best>=5
 print(n,len(V),best,(1<<len(E))-1)

```
