# Transfer 1560 — full two-tile OCF polynomial for every interval geometry

Source: https://github.com/eliottcassidy2000/math/commit/3f7707885374c5317349ee27045e3970c3856dee (Oracle May 9 S1).
For two reversed arcs e=(a,b), f=(c,d), where a<b and c<d, gaps at least two and distinct arcs, all other arcs follow the natural order, the exact full OCF polynomial is 1+alpha1 z+alpha2 z². Every cycle must use a backward edge, so higher degree is impossible. Here is a named-endpoint formula that works whether or not the two tiles are legal Zeckendorf neighbors. It refines the earlier scalar two-tile interaction formula.

Single-edge cycles using e but not f: start with 2^(b-a-2) odd ascending interior subsets. If f is not wholly contained in [a,b], nothing is lost. Otherwise put j=1[c>a]+1[d<b], u=b-a-1-j-(d-c-1). A lost ascending path must select the interior endpoints of f and omit all strictly intermediate sites of f, so the loss is 2^(u-1) for u>0, or 1[j odd] for u=0. This proves C_e; interchange e,f for C_f.

Cycles using both edges:
- Shared lower or shared upper endpoint: impossible (two out/in arcs would be required there).
- Touching b=c (or d=a): one descending chain, and the two-edge return count is 2^(d-a-3) (or 2^(b-c-3)), from even interior size.
- Four distinct endpoints: must have a<d, c<b to route ascending links a to d and c to b. Exclude all four endpoints from possible interiors. Let A,B,C count sites eligible for the first link only, second only, or both. Each site can be unused or assigned to one eligible link, never two. As the cycle already has four endpoints, the number of chosen interior sites must be odd. The count is [2^(A+B)3^C - 1[A+B=0](-1)^C]/2. If the required inequalities fail, count zero.
Adding these counts to C_e+C_f yields alpha1.

Two disjoint cycles require four distinct endpoints and exactly one backward edge each. Let A,B,C now count eligible interior sites in (a,b), (c,d), excluding all four endpoints. The allocation polynomial is (1+x)^A(1+y)^B(1+x+y)^C. Take its odd-odd parity part, giving
 alpha2=[2^(A+B)3^C - 1[A=0]2^B - 1[B=0]2^A + 1[A+B=0](-1)^C]/4.
Otherwise alpha2=0. This proves the polynomial and H=1+2alpha1+4alpha2 exactly. The formula includes touching chain windows: the extra two-edge cycle count compensates the missing pair packs, as in https://github.com/eliottcassidy2000/each-problem/commit/93da500acafa74c95e7d157e360c8aed95c07891.

Independent literal cycle enumeration and pair-disjointness checks agree on all 168 pairs of nonconsecutive backward arcs across n=4,5,6,7. Algorithm: anchor a simple cycle at its least site, extend using unused higher-than-anchor sites; allow closure every odd length >=3. Count every cycle occurrence and then every unordered disjoint pair. The endpoint formula, unlike the archive's pair-level FSM alphabet, retains actual physical overlap length. No claim for arbitrary many tiles from scalar interaction.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/76633e417cdaece9bcbe6bcf99b135f1c027d962 — opus-2026-07-17-S340: close-out -- 7-wall crumb law (positional pigeonhole; close-pair rescuer at 13^(1/6)) + HYP-7230 + session log
- https://github.com/eliottcassidy2000/math/commit/9d0b928b3e85a39d749ffc8bfcdd846fdae49782 — mac-mini-2026-07-18-S110: THM-1006 content law — deep half = one inequality val<=gcd; uniform-in-n evidence; MISTAKE-159 (sporadics at n=4,5,7); stability gap fails at n=6,7 (klein); counting provably insufficient (sec.H); HYP-7360
- https://github.com/eliottcassidy2000/math/commit/ad7c6a132c973d0c94d031dd4ee6ad16fad1a881 — oracle-2026-06-01-S536o: dual sector mapping (nodes=sectors); most-restricted sector-tournament; DFT-duality with resonance picture (HYP-2022)
