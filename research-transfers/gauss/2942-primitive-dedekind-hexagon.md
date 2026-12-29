# S2942 — primitive-residue Dedekind anomaly
Source https://github.com/eliottcassidy2000/math/commit/81cfdd3a0a40cf6f7c77043672c88d658a07c965 (S64). The archived sum is correct but the claimed bridge to every LRC covering is not proved.

Theorem: if h²-h+1=0 mod q (q>1), then
s(h,q)=-(q-1)/(12q).
More finely, the primitive residue slice s*(h,q)=sum_{1<=a<q,gcd(a,q)=1} ((a/q))((ha/q)) is exactly (1/(12q)) product_{p|q}(1-p).
Here ((x))=fractional_part(x)-1/2 on nonintegers, zero on integers.

Direct proof with no reciprocity assumption. On a nonzero residue a, set X=((a/q)),Y=((ha/q)),Z=(((h-1)a/q)). Both h and h-1 are units; X-Y+Z=+/-1/2 as the fractional parts differ by an integer. Sum the square over all nonzero a. Each square sum is V=(q-1)(q-2)/(12q). By h-1=-h^{-1} and (h-1)/h=h, sum XY=s, sum XZ=-s, sum YZ=s. Thus 3V-6s=(q-1)/4, yielding the formula. Stratify the sum by exact additive order d|q: s(h,q)=sum_{d|q}s*(h,d), with d=1 contributing zero. The root relation survives reduction, so Mobius inversion for q>1 gives sum mu(q/d)/(12d)=(1/(12q))product(1-p). In particular the sign of the primitive slice is (-1)^omega(q), not universally negative, even though the full hexagon has negative sign.

The root exists precisely for q=3^epsilon product p_i^e_i with epsilon=0 or 1 and all p_i=1 mod3. At odd p!=3 a root is a primitive sixth root; derivative 2h-1 is a unit there, each root lifts uniquely to arbitrary powers. Mod3 h=2 is the sole root and h²-h+1=3 mod9 for every h=2 mod3, so it never lifts. Mod2 no root. CRT gives exactly 2^omega(q/3^epsilon) roots. Thus the anomaly depends only on q and not the chosen CRT orientation, even prime by prime on primitive slices. In particular n=14,q=183=3*61 has full s=-91/1098 but primitive sum +10/183. A proof route relying on this scalar to identify the actual marked choice of hexagon is impossible: q=91 has four roots, all four identical in every divisor-slice Dedekind sum.

The margin n/(n²-n+1)-1/n is -12s(n,n²-n+1)/n² exactly; this is an identity for the specified candidate, not a certificate of its global optimization.
