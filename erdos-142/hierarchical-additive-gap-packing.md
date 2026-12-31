# Hierarchical additive-gap packing for r_3

Let g(m) be the least sum of a nonnegative integer word of length m with no two adjacent blocks of the same positive length and equal sum. From the [exact 62-gap search and packing lemma](https://github.com/eliottcassidy2000/each-problem/commit/89dc284e65e5e9233a7fef54b64bdbc00d970eb0) we use g(62)=73 and r_3(mu+g(m))<=m r_3(u).

**Composition.** For p,q>=1 and 0<=r<p,

    g(pq+r) >= q g(p) + g(q) + g(r).

Group the first pq letters into q blocks of length p. Their sums are each >=g(p). Subtract g(p) from every block sum. The resulting q-letter word is also additive-square-free: equality on two adjacent collections of equally many blocks would give exactly an additive square in the original word, since the subtracted constants cancel. The unused r-letter suffix contributes at least g(r). In particular independent optimal short blocks cannot be repeated at minimum charge without paying at the second scale.

If m=Σ_i r_i 62^i, repeat the composition with p=62, obtaining

    g(m) >= (73/61)m - (1/61)Σ_i (73r_i - 61g(r_i)).

The finite table in the earlier certificate gives max_{0<=r<62}(73r-61g(r))=409 (r=29). Write h=1+floor(log_62 n). Apply the packing lemma with (m,u)=(n-1,n) and (n,n-1). Both bounds hold on the common interval

    r_3(n²+ceil((12n-73-409h)/61)) <= min((n-1) r_3(n), n r_3(n-1))

for n>=2 (in particular, as a beyond-square statement whenever the added width is positive). The leading width improves from 11n/62 to 12n/61 at logarithmic additive cost. The digit penalty is often smaller than the uniform one; for a single nonzero digit of value 1 it is exactly 73 in the displayed lower certificate.

More generally any independently certified g(p) gives asymptotic width coefficient g(p)/(p-1)-1 by the same argument. Superadditivity implies gamma=lim g(m)/m; there is a finite upper bound by the [bounded 153-uniform witness](https://github.com/eliottcassidy2000/each-problem/commit/480c58b387db779b8e14f87821c2ef9577e66213). The composition inequality on p^k proves gamma>=g(p)/(p-1); conversely these ratios approach gamma, hence their supremum is exactly gamma. This characterizes the asymptotic separation charge, not r_3. Relative width is still O(1/n), and the signed square and cube means and fixed-length asymptotic remain open.
