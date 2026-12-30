# Paired-or-anchored transport of a semantic birth

This supplements the [harmonic birth ledger](https://github.com/eliottcassidy2000/each-problem/commit/c73997af9922d53bc25f338ec2bc98dd73929405). Let f(n)=1[n reaches1], D(n)=1[f(n)≠f(n+1)], E(m)=1[f(m)=f(m+1)≠f(3m+2)]. Write E=1 as a born middle, with actual endpoint label a and opposite middle label b.

**Parity anchors.** If m=2r is even and E(m)=1, then f(m+1)=f(3r+2) and f(3m+2)=f(3r+1), so D(3r+1)=1, with ordered labels (b,a). If m odd, f(m)=f(3m+1) and the middle is f(3m+2), so D(3m+1)=1, with ordered labels (a,b). Thus all birth anchors are actual adjacent failures at indices j≡1 mod3. The two maps can overlap only at j≡4 mod6: their preimages are m odd and 2m, respectively.

**Exclusive overlap.** For every m, if E(m)=1, then E(2m)=E(2m+1)=0 because both refined child adjacent pairs already have different endpoints; a birth requires equal endpoints. In particular the two possible births mapping to the same j under the previous formulas are mutually exclusive. Their directions are opposite relative to the old equal-end label. This is a true paired-or-anchored structure absent from an independent sum of the two branch costs.

Consequently for M>=1, using indicator inclusion and exact weights,
\[
\sum_{m\le M} E(m)/m
\le \sum_{\substack{j\le 3M+1\\j\equiv1\ (6)\\ j>1}}
 \frac{3D(j)}{2(j-1)}
+\sum_{\substack{j\le 3M+1\\j\equiv4\ (6)}}\frac{3D(j)}{j-1}.
\]
In the j≡1 mod6 class only an even preimage can occur; in j≡4 both can occur syntactically but at most one is an actual birth, so its weight is bounded by the larger of the two. The bound permits absent preimages near the cutoff harmlessly. No birth maps to j=1.

**Odd birth ascent.** If E(m)=1 with m odd, put t=(3m+1)/2. Then f(t)=a, f(2t+1)=b and f(2t+1)=f(3t+2). Therefore either f(t+1)=b, so D(t)=1 with labels (a,b), or f(t+1)=a, so E(t)=1 with the same ordered birth labels (a,b). These alternatives are exclusive. In particular a chain of odd→odd born middles progresses along the actual shortcut Collatz rail t=(3m+1)/2, and can stop when a genuine adjacent discrepancy at the smaller anchor appears. If repeated l times while all inputs remain odd, the parameter is exactly t_l=(3/2)^l(m+1)−1. No arbitrary decision about the intermediate label is permitted.

This is a named semantic transport and a sharper duplicate-load bound than treating two parity anchors independently. It is not contractive on all harmonic discrepancies: the larger coefficient tends to3, and the odd ascent may be long. The open task is to use the 7/4 record/rail constraints or the distribution of directional D among these named residue lanes to obtain a summable birth charge at exponent1. No proof of finiteness is claimed.
