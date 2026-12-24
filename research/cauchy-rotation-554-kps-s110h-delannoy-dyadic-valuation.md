# Transfer 554 — sharp dyadic valuation of the corrected forest energy

The [S110h archive](https://github.com/eliottcassidy2000/math/commit/45765afc23a4939ad91e88241dbf06f1ad2e39d5) recognizes the partition identity failure but suspects the physical support. The correct support and amplitude are unchanged, and the true energy ratio at degree 2k is B(g,k)/(n)_{2k}, where g=n-2k>=1 and B(g,k)=[z^k]((1+z)/(1-z))^g=sum_{r>=1}2^r binom(g,r)binom(k-1,r-1), k>=1.

**The exact all-order 2-adic valuation is**
```
v2 B(g,k) = 1                 if g is odd,
            1+v2(g)           if g even, k odd,
            2v2(g)+v2(k)      if g,k both even.
```
For normalized energy subtract v2((n)_{2k}) from these valuations. This detects the failure of the old extrapolation 2g^k even after discarding all odd factors.

## Symmetric logarithm and the even-even shell

For g odd the r=1 term has valuation one and every r>=2 term is divisible by four. For k odd, differentiate the Cayley power: k B(g,k)=2g sum_{j>=0} B(g,k-1-2j), with B(g,0)=1. Since the positive coefficients are all even, the sum is odd. This proves the first two branches.

For both even use the formal bivariate logarithm
```
K(u,z)=-log(1-u-z-uz)+log(1-u)+log(1-z)
      =sum_{g,k>=1} B(g,k) u^g z^k/g.
```
Indeed expand -log(1-u(1+z)/(1-z)) and remove -log(1-u). Average over the four independent sign flips of u,z. The product of the four denominators is (1-u²)^2(1-z²)^2-16u²z². The pure factors cancel exactly:
```
K_even-even=-(1/4)log(1-16u²z²/[(1-u²)^2(1-z²)^2]).
```
Taking g=2a,k=2b gives the exact positive identity
```
B(2a,2b)/(2a)
 = sum_{r=1}^{min(a,b)} 16^r/(4r) binom(a+r-1,2r-1) binom(b+r-1,2r-1).
```
The r=1 term is 4ab, valuation 2+v2(a)+v2(b). For r>=2 the central factorial product in each binomial includes a (respectively b) and all other numerator factors have nonnegative valuation. Hence the term valuation is at least
```
4r-2-v2(r)+v2(a)+v2(b)-2v2((2r-1)!)
= v2(a)+v2(b)+2s2(2r-1)-v2(r)
= v2(a)+v2(b)+2s2(r)+v2(r).
```
Here s2 is binary digit sum and Legendre's factorial identity was used. For r>=2 the final extra charge is >=3 (powers of two pay v2(r)>=1, other r have s2(r)>=2). Thus r=1 is the unique minimum, no residue cancellation can occur, and v2 B=v2(2a)+2+v2(a)+v2(b)=2v2(g)+v2(k).

Exact replay: for all 1<=g,k<=100 compute the integer binomial sum and repeated divisions by 2; all 10,000 comparisons agree. Example g=4,k=2 gives B=32 with v2=5; g=4,k=4 gives valuation6 rather than the old power's valuation9.

## Connections

* [Even-cycle powerful-part logarithm](https://github.com/eliottcassidy2000/math/commit/da1722db46e95eb73d7a2c3fcde89b381ce91a41) exposes alternating structure by a different logarithmic transform. Here sign averaging locates a unique valuation minimum.
* [Actual-prime positive difference-patch staircases](https://github.com/eliottcassidy2000/math/commit/1ef354165ddc5f8b029ef7d0a803aa044bf88892) show that a fixed low-order local valuation does not resolve prime adjacency globally; our theorem certifies an arithmetic polynomial, not the prime wall.
* [Fourth logarithmic anchor coefficient](https://github.com/eliottcassidy2000/math/commit/1d2bc3560d401801483fe2a5b92c057cd4ef30a5) emphasizes extracting the verified correction rather than the coarse leading term.
* Peer [minimum Burnside valuation shell](https://github.com/eliottcassidy2000/each-problem/commit/416a543b60effa2538549595dc0ff516c8101c2d) and [signed path valuation floor](https://github.com/eliottcassidy2000/each-problem/commit/b1ef45cbb485fd9a4728879dc6512282c7994ac3) retain actual minimizing types. Here averaging first makes the minimum unique, rather than inferring higher cancellations from original summands.
* The peer's [ordered-wheel reply](https://github.com/eliottcassidy2000/each-problem/commit/fc29c90514d241d28d9a5f82a3036f30193a6919) similarly diagonalizes the right finite register, but actual consecutive-prime adjacency remains the missing arithmetic input.

No unrestricted Hamilton, Gilbreath or Collatz claim.
