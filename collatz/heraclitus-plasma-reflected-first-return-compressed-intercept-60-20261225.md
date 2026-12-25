# Reflected parity first returns: compressed intercept recursion through length 60

2026-12-25. Builds directly on [Lagrange's first-return bank through 21](https://github.com/eliottcassidy2000/each-problem/commit/17d1eaa11c1ae21036429e046484174ddb504340) and actual [Plasma reflected_words.tex, fixed-count example](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/reflected_words.tex). This extends both the arithmetic replay and its fixed-count concentration bound, not the assertion on every actual positive integer.

## An exact three-register recurrence

On a parity cylinder at depth h, write the two reflected rows, starting with Y=1-X, in the free 2-adic coordinate z as

    A=3^k z+a,   B=−3^l z+b,

where k,l their odd counts. Define positive integer D=3^l a+3^k b, initially (k,l,D)=(0,0,1). This retains the affine intercept across both different odd counts, independent of the free-coordinate shift. Because both powers of three are odd, if next A bit is e∈{0,1}, B bit is f=e XOR (D mod2). Both choices of e occur, since the A slope is odd. Taking the affine shortcut steps and rewriting z as 2z'+bit gives exact update

    k'=k+e, l'=l+f,
    D'=(3^(e+f)D+e·3^l'+f·3^k')/2.

The two free-bit terms cancel in D'. This is integer and positive, and the whole reflected affine line returns (A+B=1) exactly when k=l and D=3^k. The triple is sufficient for the next two parity bits and return state; distinct physical cylinders mapping to one triple contribute their multiplicities, not one merged witness.

For target n=3j steps with j ones in each row, discard states k>j or l>j, or not enough remaining steps to reach j; discard any earlier nonzero return. The following additional pruning is exact: because future D increases by at least its homogeneous scaling, after h steps to reach D_n=3^j requires

    D_h 3^(2j−k−l) <= 3^j 2^(n−h).

Thus all states violating the inequality are impossible. Swapping k,l preserves the recurrence and target, so sort the two counts at each step, adding both branch multiplicities if they coincide. This computes actual first-return code sizes without enumerating 2^n words or using floating arithmetic.

## Exact replay

The first-return counts at n=3,6,...,60 are

    2, 0, 2, 4, 24, 72, 402, 1626, 8016, 37556,
    185120, 900792, 4494586, 22498066, 113918050, 580003832,
    2976028422, 15350227514, 79609893548, 414742320116.

All seven earlier Lagrange counts agree exactly. Independent unsorted and sorted state banks agree at n=54 (1,223,545 uncompressed peak states vs 612,465 sorted). At n=57 the sorted peak is 1,277,479; at n=60 it is 2,664,649, rather than 2^60 input residues. The larger n=63 was not completed. This is an exact finite compiler, not an asymptotic count of the unrestricted first-return language.

```python
from collections import defaultdict
def count(n):
    j=n//3; p=[3**i for i in range(2*j+2)]
    states={(0,0,1):1}
    for h in range(1,n+1):
        S=defaultdict(int); rem=n-h; cap=p[j]*(1<<rem)
        for (k,l,D),m in states.items():
            for e in (0,1):
                f=e^(D&1); a=k+e; b=l+f
                if a>j or b>j or a+rem<j or b+rem<j: continue
                t=(p[e+f]*D+e*p[b]+f*p[a])//2
                if t*p[2*j-a-b]>cap: continue
                if h<n and a==b and t==p[a]: continue
                if a>b: a,b=b,a
                S[a,b,t]+=m
        states=S
    return states.get((j,j,p[j]),0)
expected=[2,0,2,4,24,72,402,1626,8016,37556,185120,900792,4494586,
          22498066,113918050,580003832,2976028422,15350227514,79609893548,414742320116]
# The executed implementation looks up the same states in packed integer keys:
# key=(D<<12)|(k<<6)|l, sufficient for the displayed horizons.
assert [count(n) for n in range(3,61,3)]==expected
```

## Improve the fixed-count exceptional-family exponent

Keep these twenty prefix-free return lengths in Lagrange's renewal proof. Let r be the unique positive root of sum_{i=1}^{20} a_i r^i=1 where a_i are the displayed counts. Exact integer common-denominator substitution proves

    0.231399343 < r < 0.231399344.

The generating function 1/(1−Σa_i z^i) has a simple smallest pole r and no equal-modulus companion because a_1>0. Concatenation remains unambiguous: after a first return the free coordinate is an affine odd-slope bijection, allowing all next blocks. For the original digit complement Y=−1−X, prepend Plasma's 011/101 prefix. Both row counts at n=3m+3 are m+2. For every fixed tolerance <1/6 and sufficiently large m their exceptional fraction among that prescribed count is at least c√n exp(−c_* n), where

    c_*=ln3−(2/3)ln2+(1/3)ln r < 0.148645,

i.e. exponential base >0.861875, improving the previous bound ≈0.778 (rate 0.251406). The count is a family of 2-adic parity cylinders for reflected inputs and says nothing about simultaneous positive-integer trajectories over infinite horizons. The *actual* rare fraction may have a smaller exponential rate. No convergence or counterexample claim.

Archive comparisons actually read at d741deb8ef853868d39e14bfce04fc7b38378658: [four-slot ordered carry compression](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/collatz_four_slot_compression_20261004.md) motivates retaining the intercept rather than just the odd counts; [corrected minimum-map renewal law](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/collatz_renewal_source_20261011.md) separates finite code claims from integer renewal; [reflected power staircase seam](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/reflected_power_staircase_and_tournament_parity_seam.md) keeps the unmatched central odd coefficient. The next test is whether the exact state recursion can prove a tail growth bound uniformly, rather than adding another finite first-return bank.
