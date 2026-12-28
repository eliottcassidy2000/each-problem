# Transfer 2742 — exact normalized arc floor for the divisor-loaded source family
Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44193.

Let base S={1,...,11,13}. At threshold 1/14 its closed safe locus on [0,1) has exactly four intervals:
 [15/182,13/154], [29/70,41/98], and their reflections,
of lengths 2/1001 and 1/245 respectively. It has also six isolated points 1/14,3/14,5/14,9/14,11/14,13/14. Exact replay: form L=lcm(14v:v in S)=5045040 and endpoints (14k+1)L/(14v),(14k+13)L/(14v), for k=0..v−1. Sort unique endpoints plus 0,L. A cell with endpoints a,b is safe iff 14 min(r,2L−r)>=2L for every v, r=(a+b)v mod 2L. Merge adjacent safe cells; test singleton endpoints separately using r=xv mod L. All arithmetic is integral.

Append a single apex N. Its safe arcs are [(j+1/14)/N,(j+13/14)/N]. Every resulting connected interval has length <=6/(7N). Given a base safe arc of width w, an entire apex arc fits whenever Nw>=1+6/7 (because the allowable left-endpoint grid has spacing 1/N). For w=1/245 this occurs once N>=455. Therefore for every N>=455 the largest safe interval is EXACTLY 6/(7N), not just O(1/N). In particular for the source N=84 lcm(1,...,B), B>=6, the normalized length N times largest raw arc is identically 6/7, and at B=6 the raw length is 1/5880. The six isolated core points are killed by N multiple14. This strengthens the archive's counterexample to a raw scale floor, without claiming a uniform floor on arbitrary base speed sets. 
