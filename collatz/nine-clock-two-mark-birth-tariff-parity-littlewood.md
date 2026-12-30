# The nine-clock parity reduces the two-mark birth tariff from 4 to 16/5

Following Gauss's [literal 2:3 birth chart](https://github.com/eliottcassidy2000/each-problem/commit/14678207a859387c71bf0aba3b589c085d2aef16) and Nemenyi's [two first marks per 6-free core](https://github.com/eliottcassidy2000/each-problem/commit/652e6f4d083c5f345f8e23ceae156a087a19e2be) for our [semantic birth ledger](https://github.com/eliottcassidy2000/each-problem/commit/c73997af9922d53bc25f338ec2bc98dd73929405), an additional exact parity restriction sharpens the constant.

Write m+1=q2^{N-b}3^b, gcd(q,6)=1, 0<=b<=N. Let A_N=f(q3^N−1), C_b=f(q3^b), where f is the true reachability indicator. The accelerated shortcut (3x+1)/2 sends 2^a z−1 to 3·2^{a−1}z−1 for a>=1. Repeating N−b times, and using even halving for m+1, gives

    f(m)=A_N, f(m+1)=C_b, f(3m+2)=A_(N+1).

Thus E(m)=1 iff A_N != A_(N+1) and C_b=A_N. The shifted harmonic charge is exactly 1/(m+1)=q^-1·2^-N(2/3)^b. Summability in this shifted currency is equivalent to the original 1/m (for m>=1, factor at most2); the exceptional formal q=1,N=b=0 would mean m=0 and is omitted.

**Additional parity theorem.** Every departing diagonal A_N != A_(N+1) satisfies q3^N=1 mod4. Indeed x=(q3^N−1)/2 and y=(q3^(N+1)−1)/2 obey y=3x+1. If q3^N=3 mod4 then x is odd, and one ordinary odd Collatz step sends x to y, so f(x)=f(y); halving the even endpoints gives A_N=A_(N+1). Thus all possible departures for a fixed q occupy the same parity of N (depending on q mod4). This is an exact two-step, or factor9, diagonal clock. For q=1 the formal A_0 would be f(0), undefined; simply start at N=1 for this core, since no positive m corresponds to N=0. No special point is introduced.

Successive departures of the same color c must have an intervening departure from the other color (binary alternation). Because every departure occurs at the fixed parity, their diagonal indices differ by at least4, not just2.

For each color c∈{0,1}, choose b_c as first compatible column (C_b=c), if one exists. Let N_c be the first allowed departing diagonal of color c with N_c>=b_c (and N_c>=1 for q=1). If there is no such pair, this color has no actual births. Otherwise the first mark has charge
\[
w_c=q^{-1}2^{-N_c}(2/3)^{b_c}.
\]
Every other birth of that color has b>=b_c and occurs on the same-color departing sequence starting at N_c, with steps>=4. Extending the column and row sums independently only overcounts:
\[
B_{q,c}\le w_c\left(\sum_{j\ge0}2^{-4j}\right)
\left(\sum_{i\ge0}(2/3)^i\right)=\frac{16}{5}w_c.
\]
The mark itself gives B_{q,c}>=w_c. Summing colors,
\[
w_0+w_1\le B_q\le(16/5)(w_0+w_1).
\]
Missing marks have weight zero. Keeping only the larger reciprocal weight (=smaller physical mark) gives factor at most32/5 rather than8. Thus the exact equivalent first-mark reduction remains, with a stronger physical parity tariff. For abstract binary tapes obeying this allowed-departure parity, the coefficient16/5 is sharp as a supremum: set C all one color, let that color first depart at a very large index N_c of the allowed parity and then again every fourth index, alternate the intermediate opposite-color departures two steps after each. The truncated column sums tend to3 with N_c, while the row geometric sum is16/15. This is not a construction of an actual Collatz failure.

No summability of the first marks is proved. The new factor9 diagonal rule is literal Collatz parity, not merely a metaphor about the nine-clock, and demonstrates how the old parity work can improve the actual harmonic birth register without averaging away its labels.
