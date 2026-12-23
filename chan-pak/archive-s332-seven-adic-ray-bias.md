# S332: the surjective seven-adic diamond ray is not equidistributed

[Commuting diamond source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/COMMUTING_DIAMOND.md). It proves that the physical fixed-state diamond ray hits every scalar residue at every seven-adic precision. The exact fibre law modulo 49 yields a persistent quantitative distinction between coverage and balance.

Write x=(3,1), D=[[39,−8],[11,−2]], and H_m=(D^m x)_1. The base orbit comprises all 48 nonzero pairs modulo 7, and D^48 ≡ I+7B modulo 49 with B=[[3,5],[1,5]], as in the source. For m0 in [0,47], the seven indices m=m0+48t with t=0,…,6 thus have first coordinates

    H_m ≡ H_m0 + 7t (3H_m0+5e_m0) mod 49,

where e_m0 is the second coordinate. Every regular line gives every lift of its scalar mod-7 phase once. The exceptional line 3H+5e=0 contains exactly one point above each nonzero scalar and no nonzero point over zero. Thus all 49 residues get six regular indices each, and exactly six residues receive seven additional indices. The critical m0 and their exceptional residues are

    m0       0  8  16  24  32  40
    H mod49  3 44  41  46   5   8

(the dozen entries follow by direct recurrence modulo 49). The period of the **pair** modulo 49 is 336: a return time is divisible by 48 and Bx=(0,1) mod 7 is nonzero, requiring seven such steps. Counting scalar residues uniformly over this verified pair period gives exact total variation 43/392 from uniform on Z/49: each of the six exceptional probabilities is 13/336, and the others are 6/336.

The pair period at precision 7^k is similarly 48·7^(k−1): binomial lifting yields D^(48·7^(k−1))≡I+7^kB mod 7^(k+1); raising to a seven-unit power does not cancel its first nonzero effect on x. Each finer period therefore projects to whole copies of the same 336-step cycle when k≥2. Total variation at every precision k≥2 is at least 43/392 by projection. This is a physical example in which arbitrarily fine scalar surjectivity coexists with a permanent measurable bias; it does not bound the bias of other tournament sources or decide Chan–Pak.
