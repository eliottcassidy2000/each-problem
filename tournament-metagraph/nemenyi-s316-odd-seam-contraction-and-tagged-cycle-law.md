# S316: exact contraction of odd-only seam forests and tagged cycle distribution

Source [S316 squarefree port elimination](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/SQUAREFREE_PORTS.md). Keep a fixed disjoint full-support internal k-path cover with p odd-length paths and q=k-p even paths. All end-to-start seams must be available. Weight a resulting cycle packing by 2 per cycle and forbid even-length cycles. We study the weighted distribution over seam permutations after reindexing by the fixed internal matching.

## Full deletion law
For p>0 every permutation cycle contains an odd, hence nonzero, number of odd sites. Delete all q even sites from the cycles. The surviving permutation on the p odd sites has ONLY odd cycle lengths. Conversely insert even sites as ordered lists in the p slots immediately following odd sites. Every weak composition (r_1,...,r_p) of q gives q! fillings by the q distinct even labels, independent of the contracted permutation. Thus every contracted permutation admits exactly q! C(q+p-1,p-1)=(k-1)!/(p-1)! extensions, with unchanged cycle count, placing the entire odd-only weighted law on p sites. The contracted permutation follows the Ewens-like weight 2^{number of cycles} restricted to odd cycles; the even lists are independent of it and their length composition is uniform. This strengthens the archived scalar closure mass 2p(k-1)! to the whole cycle law, including named locations. For p=0 no closure is allowed when k>0.

In particular the probability generating function of cycle count C is
    E[t^C] = (1/2) [x^p] ((1+x)/(1-x))^t.
This follows by the exponential formula on odd cycles (sum of x^j/j over positive odd j = 1/2 log((1+x)/(1-x))). Denominator coefficient at t=1 is 2, confirming the archive. C congruent p mod 2. The mean is
    E[C] = 2 sum_{1<=j<p, j odd} 1/j + 1[p odd]/p
         = log p + log 2 + gamma + O(1/p).
For p=1 exactly one cycle; p=2 exactly two, regardless of q. The first formula follows by differentiating PGF and using [x^r](1+x)/(1-x)=2 for r>0, 1 at r=0. All identities are exact except the asymptotic harmonic estimate.

## Tagged cycle and marked collision
Fix an odd site a. Its contracted cycle length L has distribution
    Pr(L=l) = 2/p, l odd and l<p;
    Pr(L=p) = 1/p if p odd;
    zero otherwise.
Indeed choose l-1 other odd sites, order the cycle in (l-1)! ways, weight it 2, then close the remaining p-l odd sites with mass 2(p-l)! when positive, or 1 when empty. Divide by total mass 2p!. Hence E L = p/2 (p even), (p^2+1)/(2p) (p odd).

Conditional on L=l and contracted permutation, the number X of even sites in that cycle has mass
    Pr(X=x | L=l) = C(x+l-1,l-1) C(q-x+p-l-1,p-l-1) / C(q+p-1,p-1)
for l<p; l=p gives X=q with certainty. This follows by splitting the uniform weak composition into the l selected and p-l other slots. E X=q*l/p. The actual tagged cycle contains L+X paths, whose expectation is k*E L/p. This is path count, not sum of their original vertex lengths.

Exact pair collision probabilities for any two distinct named sites:
- odd-odd (p>=2): (E L-1)/(p-1)
- odd-even (q>=1): E L/p
- even-even (q>=2): (E L+1)/(p+1).

For the last identity, conditional on a contracted cycle with l slots, independent of the permutation, two distinguished even sites lie in it with probability l(l+1)/(p(p+1)). One way to see this is sequential insertion: a uniformly ordered labelled list length composition is equivalent to starting one token per slot and adding labels with probability proportional to current slot token counts, placing the new label uniformly among the positions in the slot. Every arrangement has probability 1/(p(p+1)...(p+q-1)), and the first two labels select the same aggregate l slots with the displayed probability. Exchangeability of labels gives the result for any distinguished pair. Sum over cycles and use sum l=p and sum l^2=p E[L] after averaging over the contracted permutation.

These are occupancy laws for a genuine conditional closure family. They do not authorize replacing missing seams by their number, or treating fixed internal paths as arbitrary vertex partitions.

## Direct controls
Enumerate every permutation through k=8 and every p=1,...,k; reject any cycle containing an even number of odd sites. Accumulate 2^C by C. Each histogram equals the p-site histogram multiplied by (k-1)!/(p-1)!. All 46,233 permutations over sizes 1..8 (and every p) checked. At q=0 the first eight nonzero histograms (cycle count:weight) are:
  1: 1:2
  2: 2:4
  3: 1:4,3:8
  4: 2:32,4:16
  5: 1:48,3:160,5:32
  6: 2:736,4:640,6:64
  7: 1:1440,3:6272,5:2240,7:128
  8: 2:33792,4:39424,6:7168,8:256.
The old marked square-sum hinge, S299 squarefree petal inverse, and S303 cycle-index triangle merger all need the named support to survive quotienting. This contraction is lossless for cycle count and joint occupancy under the complete seam hypothesis; it cannot prove unrestricted Chan–Pak or LRC.
