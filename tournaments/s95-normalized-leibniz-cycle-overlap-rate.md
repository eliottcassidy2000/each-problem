# S95: a normalized tournament Leibniz series with an L2 rate

AI-assisted exact transfer 1032. Both [S95 receipts](https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835), [actual script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/transcendental_deep.py), and [actual output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/transcendental_deep.out) read. The source asks whether a directed-cycle alternating harmonic sum yields pi. Its raw sum at n=5 is exactly 41/60 and its own output already contradicts the claim of constancy within each H-class.

Let T_n be a uniform independent tournament; c_k count directed simple cycles without distinguished starting vertex. For k>=3, E c_k=(n)_k/(k 2^k). Define Z_k=c_k/E c_k and

    L_n(K)=1+sum_{odd 3<=k<=K} (-1)^((k-1)/2) Z_k/k.

Then for K=floor(n^(2/3)),

    ||L_n(K)-pi/4||_2=O(n^(-2/3)).

The normalization is essential, and the limit is in L2, not an identity for all tournaments or the unnormalized series.

Proof. An undirected simple polygon contributes the indicator of either cyclic orientation, of mean 2^(1-k). For two polygons of the same k, let t count shared undirected edges. When t=0 or 1 their indicators are independent (condition on the shared edge in the latter case). For t>=2, joint probability is either zero or exactly 2^(1-2k+t), depending on whether the required directions of the common edges agree after choosing their global orientations. Thus normalized absolute covariance is at most 2^t-1-t. Summing over uniform independent undirected polygons C,D yields Var Z_k <= E(2^t-1-t), the sum of containment probabilities of all edge subsets S of C of size at least two.

For a proper nonempty subset S with j edges and r path components on C, r+j<=k. Contract the r marked paths to blocks; count k-cycles containing S. The exact containment probability is

    2^r (k)_(j+r)/(n)_(j+r) * (k-j-1)!/(k-1)!
    = 2^r k (k-j-1)_(r-1)/(n)_(j+r).

Indeed choose its k-j-r other vertices, cyclically order the k-j blocks, and independently orient each marked path; the global reversal cancels in the quotient. The one-block case of a length k-1 path has the same formula. If k<=n/2, this is at most (2k)^r/(n-k)^(j+r). There are at most binom(k,r)binom(j-1,r-1) such subsets of the fixed polygon: choose the r run starts and positive run lengths summing to j, discarding overlap. Write q=1/(n-k). The r=1, j>=2 terms sum to O(k^2/n^3) by the geometric series. For r>=2, sum j>=r using sum binom(j-1,r-1) q^j=(q/(1-q))^r; sum r>=2 is O((k^2/n^2)^2) by the exponential series, uniformly for k<=n/2. The one full-edge-set term is 2k/(n)_k, at most O(k^2/n^3) in this range. Therefore

    Var Z_k = O(k^2/n^3+k^4/n^4), uniformly 3<=k<=n/2.

The triangle inequality in L2 gives ||L_n(K)-E L_n(K)||_2<=O(K/n^(3/2)+K^2/n^2). But E L_n(K) is the partial Leibniz series, with error O(1/K). Substitution proves the claimed rate. In the source sign convention c3/3-c5/5+..., the normalized limit is instead 1-pi/4. The proof retains the shared physical path components rather than assuming independent cycles.

**Five-site exact correction.** Exhaustive literal permutation/path/cycle enumeration of 1024 labeled tournaments, bit=1 reverses the corresponding lexicographic unordered pair from smaller-to-larger, gives (H,c3,c5,count):
(1,0,0,120),(3,1,0,120),(5,2,0,240),(9,3,1,240),(11,4,1,120),(13,4,2,120),(15,4,3,40),(15,5,2,24). In particular masks 40 and 76 both H=15 but have S=11/15 and 19/15 respectively. The actual source records two distinct values in this class; its abstract summary calling S a function of H is wrong.

The source identifies e^(-4/3) numerically with a finite tournament information rate. It arises rigorously, but in a different problem: the equal-prime-bin Sierpinski bank's critical constant (and the signed-bank refinement has (3/(8e))^(4/3)). Entropy per tournament arc cannot have a positive limiting fraction for H alone: H<=n!, so its output entropy <=log2(n!), which is o(binomial(n,2)). Also mean H=2 n! /2^n, so Stirling has a missing factor 2 in the source's displayed formula. Neither Wallis division by zero odd Walsh levels nor the conjectured universal e extremum supplies a theorem here.

No Chan-Pak coverage or Sierpinski prime occurrence inferred.