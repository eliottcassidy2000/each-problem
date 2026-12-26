# Fixed-board precision for integer tournament score guards

Start from the [exact cut characterization of even flip masks](https://github.com/eliottcassidy2000/each-problem/commit/f700543e7311761f7332494102f69e439a812dbe). Given a named tournament \(T\) on \(n\) sites, a \(k\)-row integer guard bank \(W\) is sound if checking \(Wt=0\) on any even flip mask of imbalance \(t\) implies \(t=0\). Suppose its row weight ranges are at most \(R\). Write
\[
h(T)=\min_{\varnothing\ne U\ne V}\frac{\min(d_T^+(U),d_T^-(U))}{\min(|U|,n-|U|)},\qquad L=\lfloor h(T)/2\rfloor.
\]
Then every such bank, even if designed for that very board, satisfies
\[
(nL+1)(nLR+1)^k\ge (L+1)^n.
\]

Proof: for digital vectors \(x,y\in\{0,\ldots,L\}^n\) of equal total weight, \(2(x-y)\) is even, sums to zero, and its cut magnitude is at most \(2L\min(|U|,n-|U|)\). Thus it is physically feasible by the directed cut theorem. Hence the map \(x\mapsto(\sum x_i, Wx)\) must be injective on the full digit cube. Subtract the minimum coefficient of each row from that row. This does not change equality when \(\sum x_i\) is fixed, and all shifted row outputs are integers between zero and \(nLR\). Counting output boxes proves the result. No randomly sampled tournament or orientation comparison is needed.

In every odd regular tournament, \(d_T^+(U)=d_T^-(U)=|U|(n-|U|)/2\), so \(L=\lfloor(n+1)/8\rfloor\). Conversely in a regular tournament a feasible \(t_i/2\) has magnitude at most \(\lfloor(n-1)/4\rfloor\). Split the \(n\) sites into \(k\) blocks of size at most \(\lceil n/k\rceil\), and for each block use one radix row with base \(1+\lfloor(n-1)/4\rfloor\), checking successive residues to recover a vanishing block from a zero row result. Thus, for fixed \(k\) and all large odd \(n\), the minimum precision obeys
\[
 \log_2 R_{\min}=\tfrac{n}{k}\log_2 n+O_k(n).
\]
In particular a single adaptive guard needs \(n\log_2 n-O(n)\) bits on every regular board and \(n\log_2 n+O(n)\) bits suffice. On a directed three-cycle there are no nonzero feasible even imbalances, so this is an expansion-dependent obstruction, not a claim about every strong tournament. No Hamilton count reconstruction follows.
