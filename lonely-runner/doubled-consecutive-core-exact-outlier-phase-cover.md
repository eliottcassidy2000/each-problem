# Exact phase-cover rule for a doubled consecutive runner core

Extend the [eleven-speed counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/599ee805804b95ea114e3671620f8e85e42e2ceb). Let m≥3, with core speeds 2,4,...,2(m−1), and let E be any finite set of positive additional speeds. Write U=(Z/(2m))^×/{±1}. An outlier v which is a unit marks the single sign class [v^−1] in U. Nonunits do not mark a unit class.

The full set attains margin 1/m if and only if at least one of the following holds:
1. No v in E is 0 mod 2m and the marked unit classes do not cover U.
2. m is odd and no v in E is 0 mod m.

In particular at m=12, if neither of two extra speeds is a multiple of 24, they can never destroy the margin 1/12, without parity or relative residue assumptions. With multiples of 24 excluded, the sharp minimum number of speeds that destroy the margin is four, one unit from each sign class; for example 25,29,31,35.

## Proof

The m circle points 0,2t,...,2(m−1)t are pairwise separated by at least 1/m exactly when the core attains that margin. The cyclic adjacent gaps sum to 1, so all must be exactly 1/m. The first point is 0, so 2t=j/m and j is a unit modulo m (otherwise the progression repeats). Conversely each such y=2t attains the core's margin. Thus every potential maximizing t modulo 1 is k/(2m) with gcd(k,m)=1. If k is odd this means k is a unit mod 2m, and failure at an outlier means kv mod 2m is 0 or ±1. The first occurs precisely at an outlier 0 mod 2m and kills every unit phase; the two nonzero failures occur precisely for unit v and kill one sign class. This proves condition 1 exactly.

The remaining k are even and exist only when m is odd. Write k=2h with gcd(h,m)=1. Now kv mod 2m is even, so only zero is a strict failure. That is equivalent to m|v, independent of h, proving condition 2. If neither condition holds, the full objective has maximum strictly below 1/m, because it is continuous on a compact circle and none of the core maximizers works.

In the absence of outliers 0 mod 2m, the sharp number of outliers needed to break 1/m is |U| for even m, and |U|+1 for odd m. Take one representative unit from every sign class; for odd m add one speed congruent to m mod 2m to kill the even bank. Choose positive representatives outside the core by shifting by 2m. This proves minimality as each unit can hit only one sign class and the odd-m even bank can be killed only by a nonunit. This is a statement about the core margin, not a universal lonely-runner bound or a claim that the other reduction predicates survive all choices.

## Archive lenses

- [S175 exact enumeration quotients](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S175.md): quotient only by a proved symmetry; sign classes here are exactly the paired phases, not an averaging surrogate.
- [S240 elevenfold symmetry gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S240.md): a named eleven-site structure has a different obstruction once the symmetry is specified; here the exact mark is the unit class of an outlier.
- [S254 growing local repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S254.md): adding one new condition can exclude an exact finite set without global coverage; four independent unit-class hits, not four arbitrary outliers, close the even m=12 bank.
