# Last Pascal collision and the exact two-to-three-depth mixed-read threshold

In the [relaxed balanced-splice cube](https://github.com/eliottcassidy2000/each-problem/commit/d132a7ada10b2f4bccdeeda829772a07bc64a037) the sharp read count is N−1 minus the maximum disjoint family of invisible intervals. Here is the exact point where the saving vanishes, plus the whole collision list when N≥2k.

For k≥2, N>k write m=N−k. Let L be the least power of two **strictly greater** than k. Let p be the place value of the **last one in the initial run of ones** of k, read from the most significant end. Thus

    k=L−p+b,     0≤b<p/2.

Then the columns of the k-th binary forward difference on N coordinates are pairwise distinct **iff N≥2L−p**. If N≥2k, all equal pairs (smaller index first, zero-based) are exactly

    (j−p,j),   m+b ≤ j ≤ L−1.

Thus the exact mixed point/gap read count for N≥2k is

    N−2 for 2k ≤ N < 2L−p;    N−1 for N ≥ 2L−p.

This sharpens the earlier sufficient N≥3k. At powers of two 3k is sharp, whereas at k=2^a−1 the last saving is already lost at N=2k+1. At k=13 the threshold is 28, not 39. At N=26 the equal pairs are (11,15),(10,14), and their invisible intervals overlap. This is not an assertion that all cube words occur as consecutive primes.

## Proof

Let F=(1+x)^k in F₂[x], with coefficients F_t taken zero off [0,k]. Its support comprises bit-subsets of k by the Frobenius product. Column j has entries F_(j−s), s=0,…,m−1. A collision of i<j, d=j−i, means exactly that

    Q=(1+x^d) F

vanishes at every exponent in [j−m+1,j].

For d=p we have Q=(1+x)^(p+k)=(1+x^L)(1+x)^b. Its central zero run is b+1,…,L−1. If m≤L−b−1 take j=max(p,m+b); then p≤j≤min(L−1,k+m−1) and the tested window lies in that run. This gives a repeated pair even for m<k. Since k+L−b=2L−p, it proves the lower direction.

Now m≥k. On indices 0,…,m−1 the last nonzero row of each column is its index; on k,…,N−1 its first nonzero row is its index minus k. Thus any collision has i<k and j≥m. The zero window starts at most at d since i≤m−1, and contains d, hence F_d=1. In particular d≤k and [d,k] lies in the window. If d has at least two set bits, let w be its largest power-of-two bit. Then w<d and F_w=1, so Q_w=1. The reciprocal symmetry of Q gives Q_(k+d−w)=1 too. As w<d≤k≤k+d−w, the window must be strictly between these two nonzeros and has length at most k+d−2w−1<k. Contradiction.

Thus d is a single set bit of k. For d>p, the sum w of all lower bits of k is at least d/2 (the leading run continues one more bit); the identical two-nonzero argument applies. For d<p take z the first zero bit-value of k above d. It exists with z≤p/2 because the bit just below p is zero. All bits from d through z/2 are ones, giving F_(z−d)=1 but F_z=0. This contradicts Q_z=0 in [d,k]. Only d=p remains, where the two nonzero coefficients at b and L force precisely the listed range because the window contains [p,k].

The invisible intervals [j−p+1,j] have length p. Their consecutive right endpoints number at most L−k−b=p−2b≤p, so all intersect when present. This proves the stated optimal mixed-read count, including the adaptive reference branch via the cited interval theorem.

## Replay

Full column lists were compared for 2≤k≤256 and k≤m≤2k+1. The shift formula uses reciprocity F_t=F_(k−t).

```python
for k in range(2,257):
 L=1<<k.bit_length()
 p=L//2
 while p>1 and k&(p//2):p//=2
 b=k%p
 F=sum(1<<i for i in range(k+1) if (i&k)==i)
 for m in range(k,2*k+2):
  seen={}; pairs=[]
  for j in range(k+m):
   c=((F<<j)>>k)&((1<<m)-1)
   assert c
   for i in seen.get(c,[]):pairs.append((i,j))
   seen.setdefault(c,[]).append(j)
  assert pairs==[(j-p,j) for j in range(m+b,L)],(k,m,p,b,pairs)
print('matched')
```
