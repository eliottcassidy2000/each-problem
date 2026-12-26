# A deadline-free height fence for synchronized Collatz pairs

This extends the [signed occupation certificate for synchronized pairs](https://github.com/eliottcassidy2000/each-problem/commit/4358d5efe00f9d64c45bebdcb3b49e57ebe9b722). Use the positive shortcut map and the same-time, same-odd-count synchronization rule. Only the smaller source's trajectory has to be distinct before the meeting. The result bounds high-path meetings uniformly over deadlines, not the unrestricted large-deadline quota.

Let 1≤x<y, d=y−x. Suppose T^t x=T^t y with equal cumulative odd counts. Set F_u(j)=2^j/3^{k_u(j)} and I₊={j<t : k_x(j)<k_y(j)}. The exact area formula gives
```
4d = sum_(j<t)(F_x(j)−F_y(j))
   ≤ sum_(j in I₊) F_x(j).
```
Only sites on the **smaller** trajectory at positive-mismatch clock positions are charged. In particular I₊ is nonempty. Let M=min_{j∈I₊} T^j x and suppose the sites T^j x for 0≤j<t are all distinct. In the [translated curved-ballot bound](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/collatz-symmetric-curved-ballot-no-loglog-loss.md), truncate the last k=floor(log₂ L) positions in the finite proof, at cost O(log L). Then for every distinct segment the number of visits in a length-L interval is ≪L^β/(log L)^(3/2) for L≥16, β=H₂(log₃2). The [uniform bounded carry](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/collatz-thin-orbit-bounded-normalized-carry-and-record-drift.md) gives F_x(j)≤C x/T^j x for each charged j. Putting the charged states into shells [2^r M,2^(r+1) M), each shell contributes at most C x (2^r M)^(β−1)/(log(2^r M))^(3/2). Sum the geometric majorant. Also every charge is ≤C x/M. Thus
```
d/x ≪ min( |I₊|/M, M^(β−1)/(log M)^(3/2) )     (M≥16).
```
The bound continues to hold with harmless constants and log(2+M) for every M≥1. It needs neither distinctness of the larger trajectory nor a lower bound on its heights. Inverting the decreasing scale, a required positive-mismatch site on the smaller trajectory satisfies
```
M ≪ (1+x/d)^(1/(1−β)) / (log(2+x/d))^(3/[2(1−β)] .
```
In this display the exponent is 3/(2(1−β)); the inversion follows by substituting a sufficiently large constant multiple of the right-hand scale into M^(1−β)(log(2+M))^(3/2). In particular for relative separations d/x≥ε>0, that required height is bounded in terms of ε alone, even if the time of meeting grows arbitrarily.

For x,y∈[X,2X], the number of unordered pairs that admit a synchronization with the smaller positive-mismatch sites all ≥M and that smaller prefix distinct is O(X² M^(β−1)/(log M)^(3/2)) for M≥16. For each x there are at most floor(C X M^(β−1)/(log M)^(3/2)) positive integer gaps. A pair counted at several times is counted only once. Thus the high-path contribution is o(X²) for any M(X)→∞, without an upper limit on the deadline. The low-hit and repeated-prefix contributions are untouched; the full synchronization quota does not follow.

A separate exact clock mark: if ℓ=v₂(d) then the two initials share exactly ℓ first shortcut parity bits, since on that common tape their difference translates to 3^r d/2^ℓ, which is odd. The two positive-mismatch occupation positions occur after this opening stretch. No stochastic independence between the two trajectories has been used.

## Other archive lenses

- [Confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4): a physical confinement window can be useful when the observer is not invariant under arbitrary relabeling. Here bounded heights are measured on the named smaller leg, not on a pair average.
- [Connected bicolored bipartite enumeration](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80): keeping the two colors separate prevents paying for the wrong component. The count-tie area decomposes into signed banks, and only the positive bank can pay for d.
- [Doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47): a small named subbank can be responsible for the entire discrepancy even when the rest is large. The height fence says the positive bank necessarily reaches a low marked site for separated starts.

Neither ordinary Collatz nor the unrestricted synchronization estimate is proved.
