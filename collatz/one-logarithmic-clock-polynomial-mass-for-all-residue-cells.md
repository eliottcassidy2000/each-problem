# A common logarithmic clock populates every residue class with polynomial cost

This uses the *prescribed time and bounded gaps* theorem as a source premise, [statement and construction](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L2952-L3106). The Fourier displacement lemma is inherited, not reproved here. The thresholds are ineffective. This replaces a [long single-rail transport](https://github.com/eliottcassidy2000/each-problem/commit/6b09c7e7a4a05eb7708925648f3cc225ccf40dbc) with *simultaneous* fibers, also for nonunits and arbitrary odd parts. It does not assume the Collatz conjecture.

Write T(x)=x/2 for even x and (3x+1)/2 otherwise. A seed y is odd and prime to three. Fix modulus m=2^k d with d odd. Use h=18, J=[17.5,18.5], A=1 in the source. Choose the same n for every residue and every seed: take the least n above its uniform threshold with n≥k+2 and 3^(k+1)d≤2^(cn), decreasing c to at most 1 if needed. Thus n=O(log(2m)). Put L=k+1+18n.

**Simultaneous count.** For every residue a mod m, take a positive representative x₀, let q be the number of odd steps in its first k letters and put

    M=3^(q+1)d,    Q=n+q+1,    B=2^L / 3^Q,    J₀=3^(n−1)/(2M).

For EACH y there are at least J₀ distinct x≡a mod m satisfying

    T^L(x)=y,     #odd=Q,      y < x ≤ B y.

The same clock works across all cells; Q and B may differ. Sets from distinct seeds are disjoint, by determinism. Both B and the reciprocal of the counting loss are controlled by powers of 2m; indeed J₀≥(3/2)^n/6. One may increase the absolute threshold to have J₀≥1. These are actual starts, not independently resampled bits.

**Proof.** Set t₀=T^k(x₀). Use the source to obtain at least J₀ strict arrivals z at y with n odds and time 18n, in the class

    z ≡ (3t₀+1)/2 mod M.

The division here is in the odd residue ring. This target is always a unit at three, even if t₀ is not. Choose the starts supplied by the proof, so z>2^(16n)y by its reverse growth estimate. Set t=(2z−1)/3. This is positive odd, T(t)=z, and t≡t₀ mod 3^q d. Thus

    x=x₀+2^k (t−t₀)/3^q

is an integer in the required cell. The parity prefix is unchanged: at position i the difference from the earlier orbit is 2^(k−i) times an integer for i≤k. This identity also works on signed integers; positivity follows independently by reversing each letter, since every integral odd inverse of a positive integer is positive. The extra letter bridges the nonunit restriction without searching for large representatives. Also t≥z/3 and T(u)≤2u imply x≥2^(−k)t>y. In fact the entire inserted prefix before z stays above y. Finally the nonnegative intercept of the L-step map gives x≤By. Different z are reached at the same k+1 so produce distinct x.

**Weight transfer.** Let p be a bounded nonnegative profile, p(2u)=p(u), and on odd u either p(u)=p(Tu) or p(u)=[3u/(3u+1)]p(Tu), using one convention throughout. For s>1 write R=∑ p(u)u^(−s) and R_a for the restriction to the cell. Then

    R_a ≥ J₀ B^(−s) (1−2^(−s))² 2^(−s) R.

In the transported case p(x)=x p(y)/(B y) by telescoping, so p(x)x^(−s)≥B^(−s)p(y)y^(−s); the invariant case is even more direct. Sum over disjoint starts. To compare the seed sum with R, removing all powers of two leaves (1−2^(−s))R. T maps the odd integers injectively to integers prime to three, p(u)≤p(Tu), T(u)≤2u. Removing the powers of two in the latter set again gives the stated factor.

Thus every cell receives at least (2m)^(−O_s(1)) of total Dirichlet mass. For any component the analogous unweighted count up to BX is ≥J₀ times its odd-unit count up to X. In particular this transfers polynomially many actual sources even with growing moduli. No equidistribution at the natural 1/m scale, positive density or forward descent is implied; the proof models an inverse family, not the fate of a specified start.
