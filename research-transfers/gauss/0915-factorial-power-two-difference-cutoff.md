# Transfer 915 — complete classification of powers of two separated by a factorial

Source title https://github.com/eliottcassidy2000/math/commit/a093a07d8ccfce38904e5779562e2bfa82f7fce4 (S90ei observes 2^5-2^3=4!, 2^7-2^3=5!; only session-state patch). These factorial identities have a sharp endpoint.

The solutions of 2^a-2^b=k!, a>b>=0,k>=0 are exactly
(a,b,k)=(1,0,0),(1,0,1),(2,1,2),(3,1,3),(5,3,4),(7,3,5).
Proof. Write b=v2(k!) and set t=a-b. Then 2^t-1 is the odd part of k!. If k>=3 and e=v3(k!), 3^e divides 2^t-1, so t is a multiple of ord_(3^e)(2)=2*3^(e-1). (Order 2 mod3, and v3(2²-1)=1, then cubing increases valuation exactly one by binomial expansion.) But t=log2(oddpart(k!)+1) <= log2(k!) for k!>=4, because b>=1 and oddpart+1<=k!. For k>=12 write j=floor(k/3)>=4, so e>=j. We have
t <= k log2 k <= (3j+2) log2(3j+2) < 2*3^(j-1) <= ord_(3^e)(2),
contradiction. The strict middle inequality starts at j=4 since 14 log2(14)<54 (equivalently 14^14<2^54, direct integer calculation). Increasing j by one triples the right side and increases the left side by a factor <3 (x+3<1.5x and log2(x+3)<2 log2 x for x>=14). The remaining finite k<=11 give the following exact table (k,b,oddpart,a if it exists): [[0,0,"1",1],[1,0,"1",1],[2,1,"1",2],[3,1,"3",3],[4,3,"3",5],[5,3,"15",7],[6,4,"45",null],[7,4,"315",null],[8,7,"315",null],[9,7,"2835",null],[10,8,"14175",null],[11,8,"155925",null]]. This verifies every residual case without relying on a guessed absence of later coincidences.

The cut is therefore caused by an exponentially growing 3-adic exponent order competing with an O(k log k) height. Compare the current two-place Collatz renewal budget: here the basic clock denominator grows fast enough to beat the total factorial; no need for a deep approximation theorem. It neither addresses arbitrary differences of factorials nor proves an absolute Collatz statement.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ba941db855de723cda5c57b5369263c8cb72e0b1 — opus-2026-03-20-S92p: seven overnight — 7 NEVER divides H(T) at any n≤6 (0 residue-0 classes\!), deletion chain ALWAYS skips 
- https://github.com/eliottcassidy2000/math/commit/cb2321786b2321804bd1d3e1974eaed43c9ea5a3 — klein-2026-07-20-S351: the GAMMA BRIDGE -- TNC => NC2 => GMC(2); NC2 <=> E_r[log(Pi(r,t)/(t g_{-M}))] constant, psi_m polynom
- https://github.com/eliottcassidy2000/math/commit/20b978c5abe02d2a85098a7a092d4ccfa1b03a7e — kind-pasteur-2026-07-03-S29: consolidate -- MISTAKE-096 + session log + corrected reflection/INDEX/memory (S28 uniform-q over
