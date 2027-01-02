# S4 transfer 1118: the terminal ternary valuation is a two-state forest law

Source actually read: [kind-pasteur S4 note at receipt 97f0fde](https://github.com/eliottcassidy2000/math/blob/97f0fde6f26d7ad732442b78593b598eb5484df4/05-knowledge/results/sheets_root27_rank_untouchables_20261025.md), sections 0–6. Inherits its carry cylinder law, not its unresolved root-27 inequality. Also use [root-27 arithmetic anchor](https://github.com/eliottcassidy2000/math/blob/97f0fde6f26d7ad732442b78593b598eb5484df4/05-knowledge/results/root27_machine_bridges_20261026/anchor/README.md), [strategy cube](https://github.com/eliottcassidy2000/math/blob/97f0fde6f26d7ad732442b78593b598eb5484df4/01-canon/theorems/THM-4474-strategy-cube-provability-by-cycle-densities.md), and [aliquot driver lock](https://github.com/eliottcassidy2000/math/blob/97f0fde6f26d7ad732442b78593b598eb5484df4/05-knowledge/results/collatz_aliquot_lehmer_five_20260927.md). Peer comparison: [Littlewood's exact named prime-grid phases](https://github.com/eliottcassidy2000/each-problem/commit/72c119977fd883d384d813db12b657559f72af5f), a finite marked phase test rather than an unmarked radical.

## 1. Exact conditional terminal law

Let T(z)=(3z+c)/2, c=z mod 2, and credit start at 1, incrementing by 2 on 1 and decrementing by 1 on 0. A halt is the formal first blocked zero (not an executed native step). The finite first-hit word consists of a full ordered ternary tree. For odd starting z the first bit is 1, so what remains is a forest of three trees.

The carry-cylinder law says every n-bit word fixes exactly one residue modulo 2^n. Haar random 2-adic sources therefore give fair independent bits, conditional on any fixed prefix. Write p=(sqrt(5)-1)/2. The extinction probability from one pending slot is the smaller root p of p=(1+p^3)/2 (the least fixed point follows by finite tree depth approximation). Given extinction, each tree is independently a leaf with probability b=1/(2p), or internal with probability a=p^2/2, with three independent conditioned trees. Indeed the original probabilities of these two outcomes and eventual extinction are respectively 1/2 and p^3/2, so conditioning divides by p. Then a+b=1, 3a<1.

Let F(t) be the PGF of the final run of zeros of a conditioned tree. A leaf contributes bt. Otherwise either all children are leaves (probability b^3), or choose the rightmost nonleaf child with j=0,1,2 later leaves; earlier children integrate to 1. Thus
```
F = bt + a [ b^3 t^3 + (1+bt+b^2 t^2)(F-bt) ],
F-bt = a b^2 t^3/(1-a t-a b t^2).
```
For a forest of q independent trees its final-run PGF is
```
F_q = (bt)^q + (F-bt) sum_{j=0}^{q-1}(bt)^j.
```
In particular cancellation gives the exact two-state rational law
```
F_3(t)=b^2 t^3/(1-a t-a b t^2).
```
Thus for odd inputs conditioned on halting, R=final number of zero carries satisfies Pr(R=3)=b^2, Pr(R=4)=a b^2, and Pr(R=r)=a Pr(R=r-1)+ab Pr(R=r-2) for r>=5. All-zero remaining forest has exactly R=3 because the first forced bit was 1. The mean is 3+(a+2ab)/b^2. Multiplying this conditional law by p^3 gives the unconditional Haar mass among odd sources of each finite halt type.

There is a literal arithmetic read: for every *positive integer* source with a halt word containing a 1, the formal terminal integer has v_3(T^n z)=R. At the last 1 the output is a unit mod 3 (2 inverse mod 3); every subsequent zero multiplies by 3/2 and adds exactly one to v_3. Hence the above is a Haar law of residue cylinders carrying terminal 3-adic valuations for their integer members, not a 3-adic valuation on arbitrary 2-adic random points. It never replaces the marked z=7 by a random source.

## 2. Finite prefixes, arithmetic progressions and rate

Starting with q pending slots, the number of first-hit words with j ones is C_{q,j}=q binom(3j+q,j)/(3j+q). This follows from the cycle lemma for q-tree preorder forests (or Lagrange inversion for Z=1+xZ^3 and Z^q). Their length is n=3j+q, and each has mass 2^-n. Thus finite cutoff J has a literal mass sum, tending to p^q. For fixed q, Stirling gives C_{q,j}=Theta_q((27/4)^j j^-3/2); omitted Haar mass is O_q((27/32)^J J^-3/2).

On an arithmetic progression z=z0+M i, M odd, each cylinder has exactly one i-class modulo 2^n. Among X consecutive i values its count differs from X 2^-n by less than one. More generally after fixing a carry prefix of length l and an odd residue modulus, the surviving lifts of that prefix have the same property for the remaining carry word: T^l is affine with odd multiplier on its source cylinder, hence its residue for n future bits ranges bijectively. For fixed q, cutoff J therefore differs from its Haar count by at most sum_{j<=J} C_{q,j}=O_q((27/4)^J (J+1)^-3/2). Set J=floor(log_8 X), alpha=log(32/27)/log 8. A finite cutoff count normalized by X is within O_q(X^-alpha (log X)^-3/2) of p^q; in particular the fraction actually halting is at least p^q minus this error. The same bound can be used for any selected subset of the finite terminal-run bins. It is NOT an upper bound for actual eventual halting among positive integers: late certificates beyond the cutoff are not uniformly controlled by Haar measure. This is the precise mark-preserving bridge to the peer's odd-prime CRT phase story.

## 3. Checks and scope

Independent exhaustive carry replay: q=1..6, all 2^16 residue representatives, first hit through 16 symbols. All 96 length bins match the forest formula. Independent q=1..6, all 2^14 residues, through 14 symbols: verified 6997 terminal 3-adic valuation and trailing-zero DP comparisons (including exact cylinder multiplicities). No native-machine transition count or Collatz proof; no assertion about Sierpinski prime existence. The fixed-source rank barrier remains.
