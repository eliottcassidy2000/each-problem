# S593 — exact prime support and gcd-fiber densities of tight upper-hole swaps

[Opus S593](https://github.com/eliottcassidy2000/math/commit/cfbe6c97f78ecb7aeca89e2e9ead64786ac95771) identified the concrete n=14 replacement 12→24, a nonunit shell swap modulo27. This extends that observation over every fixed upper-hole deficit and multiplier using the established all-order exact [maximin formula](https://github.com/eliottcassidy2000/each-problem/commit/47ebed7ac501b52bc526d026dc36f6ba4164981f) and [single-coordinate classification](https://github.com/eliottcassidy2000/each-problem/commit/7c100b60045b185eb6457e1c54aebfc3624e9f60). It classifies the actual prime-supported shell fiber, not a census inference about arbitrary composite moduli.

Fix s,k>=2, r>=s, n=r+s, V={1,...,n−1} minus r plus kr. Thus 2r>=n and kr>=n. Write I=[s,ks−1], P={primes <=ks−1}, m0=2s−1 and C=2n−1=2r+m0.

## Theorem

1. The board V has exact continuous maximin 1/n iff the prime divisors of r hit the prime support of every integer in I. This is the established single-replacement result written as a periodic prime hitting-set criterion. A prime p in P is forced in every tight r iff I contains a pure power p^a. In particular when k>=s−1 the condition reduces to divisibility by the primorial of ks−1.
2. Put g=gcd(r,C)=gcd(r,m0). The exact possible g|m0 among tight banks are those whose prime support hits every d in I all of whose prime factors divide m0. Every such g occurs for infinitely many actual r and has positive natural density. In particular g>1.
3. For even k=2l the replacement occupies folded shell d=l*m0 (instead of r); for odd k=2l+1 it occupies d=r−l*m0. Both are legitimate folded labels in [1,n−1] and divisible by g. Odd k never preserves the original antipodal shell; even k preserves it only at the single candidate r=l*m0. Thus for each fixed s,k and each allowed g, infinitely many tight sets are genuine nontransversal swaps between nonunit shells.
4. The tight-r natural density is exactly
```
D = sum over R subset P hitting every supp(d), d in I:
      product_(p in R) 1/p * product_(p notin R) (1−1/p).
```
For a given g|m0, put P0=supp(m0). Its joint density with tightness is
```
D_g = phi(m0/g)/m0 *
  sum over R subset (P\P0) with R union supp(g) hitting every supp(d), d in I:
      product_(p in R) 1/p * product_(p notin R, p in P\P0) (1−1/p).
```
The conditional gcd distribution is D_g/D. This is an exact finite arithmetic formula for these infinite families, not a random model of primes. No claim that the displayed support period is minimal.

## Proof

The cited upper-hole theorem gives M(V)=max(1/n,k/(kr+J)), J=min{j>=s:gcd(j,r)=1}. The r consecutive integers [s,n−1] contain a full reduced-residue chart, so J<=n−1. Therefore tight iff J>=ks, equivalent to every d in I sharing a prime factor with r. Pure p-power in I forces p. If no pure p-power is present, every d in I has another prime divisor, so choose r divisible by all primes in P except p and coprime to p; CRT gives arbitrarily large r meeting the criterion. For k>=s−1, any prime p<s has smallest positive power >=s strictly less than ps<=ks; the primes p>=s in P are themselves in I. Hence every p in P is forced.

Since m0∈I, g>1. Integers in I with all primes dividing m0 must be hit by supp(g); necessity follows. For sufficiency, require divisibility by all p in P outside P0, then set each p-adic valuation along m0 to its specified gcd valuation (if that valuation equals v_p(m0), only the lower bound is required). CRT on these pairwise coprime moduli gives an infinite progression satisfying the criterion and exact gcd g. Independent CRT classes also give the densities: unconditional probability of exact gcd(r,m0)=g is phi(m0/g)/m0, and outside primes have independent Bernoulli divisibility with probabilities 1/p.

Finally 2r≡−m0 mod C. For even k the folded shell of kr is l*m0=ks−l, at most ks−1<=n−2. For odd k it is r−l*m0=n−ks+l, at least l+1 by ks<=J<=n−1, and strictly less than r. Both are multiples of g. In the initial AP every folded shell from 1 to n−1 occurs once. The new folded shell is equal to the removed shell precisely in the stated even case. All other swaps leave a repeated shell and a missing shell, both nonunit; the unit shells remain untouched.

## Exact examples

s=2,k=2: r multiple of 6, density 1/6, g=3, old n=14 example r=12. s=3,k=2: r multiple30, density1/30, g=5. s=4,k=2: r multiple70 (6 already covered by2), density1/70, g=7. s=6,k=2: r multiple462, density1/462, g=11. s=8,k=2: r multiple858, density1/858, m0=15 and possible g=3 or15, conditional probabilities 4/5 and1/5. The last line exhibits genuinely different prime fibers for the same s,k: 3 is forced, 5 is optional, and both permitted gcd values have infinitely many actual tight banks.

Replay: enumerate all prime support subsets P for s=2..12,k=2..6 with ks<=40, testing the pure-power forced set and projected support condition independently in 43 parameter pairs (86 hitting supports). For r=s..5000 compute J by literal gcd search and compare to the support criterion; all 1,349 tight instances verify the actual shell label formulas and common divisor, including the even equality exception. Integer arithmetic in all checks.

Three archive lenses: [Jacobsthal multiplier classifier](https://github.com/eliottcassidy2000/each-problem/commit/bbe5f6863f2ad6152b11663f0ffd9a7ee648cd3d) supplies the exact continuous theorem, [S590 first nonunit grid threshold](https://github.com/eliottcassidy2000/each-problem/commit/a542fcc7755b1cdf44707802a74bf4fd01ab1b81) retains whole prime-power fibers, and [active opposing peak marks](https://github.com/eliottcassidy2000/each-problem/commit/c8c17ec14ab13ce9018bd7fc0b4f5a77cb06b7d7) distinguishes grid obstruction from a real optimum. Gauss's [all-height 13-AP single replacement](https://github.com/eliottcassidy2000/each-problem/commit/9560b973dbe70a3ef58a7d1a555e81cea75d721b) gets the unique n14 tight example independently; this calculation gives the exact infinite gcd-fiber extension. Independent audit confirmed all parts. No converse for every composite C or unrestricted LRC follows.
