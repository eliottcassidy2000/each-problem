# A wrap-free equal-clock q-steering architecture

Peer [four-power wrap count](https://app.slack.com/archives/C0CR5PHT4LR/p1798532301733859) implies a large worst-case halving bill for the four-power logarithmic integer decoder. A different architecture avoids all order-of-2 wrap costs, at the expense of longer modular time.

For q coprime6, let affine shortcut T_k(x)=(3x+1)/2^k in Z/q. The two words (1,2) and (2,1) have the same total halving cost 3, and their forward maps are respectively (9x+5)/8 and (9x+7)/8. Let h=9/8, b=5/8, d=1/4, all taken modulo q. After r blocks the reachable set from any x is exactly
    h^r x + b(1+h+...+h^(r−1)) + d · sum_{i=0}^{r−1}{0,h^i}.
Each increment h^i is a unit. If A is nonempty and proper in Z/q, A+{0,u} is strictly larger whenever u is a unit: equality would imply A+u=A and u generates the whole additive group. Starting from {0}, every block therefore adds at least one residue until all q are present. In q−1 blocks, EVERY target residue is reached, with total scheduled q-halving bill exactly 3(q−1), and no use of ord_q(2).

The canonical forward maps are not automatically actual odd-to-odd Collatz edges when the initial physical integer and the terminal integer are both prescribed. This is an exact modular equal-clock statement and not a proof of convergence or a bound on physical lifting. It is nevertheless a direct comparison of two modular architectures: for long order P≈q, the logarithmic four-power bank incurs an order q log q worst-case bill in its restricted decoder, while the longer two-block bank reaches every target with an order q bill.

For a constructive decoder, keep a predecessor for each first occupied residue in the subset-sum layers; backtrack the 0/1 choices from the required additive correction. This uses O(q²) elementary modular steps and O(q²) stored predecessor flags (or the same O(q²) time and O(q) state if retaining first arrival and allowing unused later terms).

A useful bound when q is prime: if h has order ℓ≤q−1, the first ℓ blocks have ℓ distinct additive generators. If a shorter subset-sum bank already fills q, stop there. The uniform q−1 bound does not need any order information. For composite q the same proof applies, because each increment is still a unit.

Independent exact control: exhaustive reachable sets for all q≤1001 coprime6, recording the first saturating depth.
There were 333 moduli; the largest first-saturation block count was 31, at q=145, 725. Such finite checks do not establish a sublinear worst-case bound.


## Prime q: sublinear q-only exponent tariff using all equal-clock words

For prime q≥5, choose r≥1 with (4/3)6^r<q (for the few small primes use the two-choice construction). Fix K=2r. All positive compositions k_1+...+k_r=K yield maps
    x -> (3^r x+C)/2^K, C=sum_{i=0}^{r-1}3^(r-1-i)2^(k_1+...+k_i).
There are b=binom(2r−1,r−1) distinct integers C: v2(C−3^(r−1))=k_1 when r≥2, and dividing and subtracting the next 3-power recursively recovers all but the final k_r, fixed by K. Also C≤3^(r−1)+2^(K−r+1)(3^(r−1)−2^(r−1)) < (4/3)6^r. Thus all b survive distinctly modulo q. The block has common slope, so after t blocks its additive correction support is a sum of t scaled translates of this same bank. Cauchy–Davenport gives at least min(q,1+t(b−1)) elements. Indeed for A,B with a+b−2<q, if their sumset had size a+b−2 or less, multiply linear factors (X+Y−c) over a containing set of that size. The coefficient of X^(a−1)Y^(b−1) is a nonzero binomial mod q, contradicting vanishing on A×B by Lagrange interpolation; larger sizes reduce by taking subsets. So t=ceil((q−1)/(b−1)) suffices for r≥2. 

As q grows, take r=(log q)/(log 6)+O(1). Stirling's estimate gives b=Θ(4^r/√r), and the q-only halving cost 2rt is
    O(q^(1−log_6 4) (log q)^(3/2)),
where 1−log_6 4 = 0.226294... . (Small r<2 uses the initial construction.) This is a substantially sublinear prime-shore schedule independent of ord_q(2), not an exponent bound for full physical inverse lifts. The new equal-clock words require literal positive compositions, and every one has exactly the same slope and cost. Unlike a pure multiplicative digit bank, no clock-wrap penalty occurs. To extend beyond prime q, need a composite sumset/quotient bound; to make this physical, need a ternary guard on the prescribed terminal integer.

Exact composition enumeration r=2..8 (r, number, max C): [[2,3,11],[3,10,89],[4,35,635],[5,126,4241],[6,462,27251],[7,1716,170969],[8,6435,1056395]].
