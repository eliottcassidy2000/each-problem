# S6620: A nine-site Moore mark forces thousands of long marks

Source: [chronological archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_micro_macro_width_20261202/README.md) (pinned source, base 1918).

## Transfer

Assume a linear odd-cycle support model of a hypothetical 57-regular Moore graph as in the archive. A length-nine mark forces a site cohort S of s>=356 cycles; the Hoffman bound gives s<=400. For every exterior vertex x put t_x=|N_G(x) intersect S|. No edges lie inside S, and each pair in S has exactly one common neighbor outside S. Consequently sum t=57s and sum t(t-1)=s(s-1). The exact centered energy is
sum_{x outside S}(t_x-8)^2 = s^2-920s+208000 = (400-s)(520-s).
An exterior mark must have length >=s-t_x, rounded up to odd. For t_x<=10 and s>=356 this is >=347. The number with t_x>=11 is <=floor((400-s)(520-s)/9). Therefore at least 3250-s-floor((400-s)(520-s)/9) marks have length >=347. This is >=2093 throughout 356<=s<=400: the real lower bound is increasing there (derivative (920-2s)/9-1>0). At s=356 it is 2894-floor(7216/9)=2093. At s=400 all t_x=8, so all 2850 exterior marks have length >=393. This strengthens the previously proved one-long-mark and 299-for-all conclusions with a physical population estimate. The result is conditional on a Moore graph and a linear marked realization, not a bound on arbitrary tournament Hamilton counts.
