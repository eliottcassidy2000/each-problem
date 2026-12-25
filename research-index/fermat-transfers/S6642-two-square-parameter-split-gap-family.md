# S6642: Two-parameter Pollock split charts include exact valuation-one families

Source: [chronological archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_wick_split_gap_selector_20261202/README.md) (base 1940, pinned).

## Transfer

Generalize the archive's k-square family. Let u,v be distinct positive integers, d>0 an integer with d(u²+v²) even. Set a=u²,b=v²,M=(a+b)/2, e=d(a,b,−M,−M), V=(b,−a,uv,−uv). Then sum e=0, e·V=0 and B_e(V,V)=d(ab²+ba²−2Mab)=0. Its gap is
h=d³(a−b)²(a+b)/32
from sum e_i³=24h. There are two clean integral regimes. If u,v odd, all a,b,M odd and z=d*1 has exactly the required parity and is null; d may be arbitrary. If u,v of opposite parity and 4|d, all edits are even and z=0 is a valid null base. Center V by 4V−(sum V)1 as in the archive and take lower indices w1+(z−e)/2+t V_centered with sufficiently large common translation; every gap and both moments hold identically. Adding a copied fifth index yields the archived O(N^(1/3)) signed-height selector for every gap in this family.

For opposite parity and d=4d0, h=2d0³(u²−v²)²(u²+v²); when d0 odd its 2-adic valuation is exactly one, giving an infinite valuation-one rail (e.g. u=2,v=1 gives 90). In the both-odd regime v2(h)=3v2(d)+2v2(u²−v²)−4, since u²+v²≡2 mod8. For odd d this takes only positive even values (v2(u²−v²)>=3). These are explicit distinct gap families and valuation constraints inside this chart, not a classification of all four-edit gaps or Pollock's conjecture.
