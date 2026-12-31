# S553: multiplicative ratio-three corridor closed by a single preimage identity

Source [S553 next obstruction](https://github.com/eliottcassidy2000/math/commit/62e08b43340be8db4919fb94b245e4db20d69744) explicitly leaves (a,b,3b) open after proving the (1,3,q) residue table. At threshold 1/4 the preimage bookkeeping has an exact one-line Fourier filter.

Reduce gcd(a,b)=1. Put I(x)=[||x||≥1/4]. For y=bt modulo 1, the b preimages have a phases (ay+ak)/b modulo 1, the k residues permuted because gcd(a,b)=1. Almost everywhere
 (1/b)Σ_{k=0}^{b−1} I((ay+k)/b) = 1/2 if b is even,
 = 1/2 + χ4(b)/b · (I(ay)−1/2) if b is odd.
Proof: I−1/2 has Fourier coefficients −sin(πj/2)/(πj), supported on odd j. The averaging operator retains only original indices divisible by b. For b even no terms survive; for b odd their coefficients are χ4(b)/b times the original coefficients. Equality holds in L² and almost everywhere. Equivalently this is counting b equally spaced preimages in the half-circle, with the odd-bank alternating extra-point correction.

The pair b,3b forces y∈[5/12,7/12]. Integrating the filter over that interval yields
 M(a,b,3b)=1/12 for b even;
 M(a,b,3b)=1/12 + χ4(b)/b · (M(1,3,a)−1/12) for b odd.
Thus with the source's residue correction R[a mod12]=(0,1,−2,3,−2,1,0,−1,2,−3,2,−1),
 M(a,b,3b)=(ab+χ4(b)R[a mod12])/(12ab) for odd b.
This also works when a=1 or a=3 in the one-speed table, allowing repeated speeds in M(1,3,a) as an intermediate object.

For odd b≥3, the elementary interval bound 0≤M(1,3,a)≤1/6 yields M≥(b−1)/(12b)≥1/18. Equality requires b=3 (χ4(b)=−1) and M(1,3,a)=1/6. The table gives a=1 or 3, but gcd(a,3)=1 eliminates 3. Thus among b≥2 primitive ratio-three triples with distinct speeds, the exact minimum is 1/18 at (1,3,9); for b even it is 1/12. For b=1 the source already supplies sole zero a=2, value 1/24 at a=4, and minimum 1/18 on the other distinct rows (excluding permutations of the adjacent row). Consequently the entire ratio-three family adds no new competitor below the additive-return sharp positive minimum 1/28.

Exact rational event sweeps for all 283 coprime a≤25,b≤18 with distinct speeds agree with the formula. More generally, for ANY bank of velocities divisible by b, the same filter expresses appending a coprime speed a as the half-weighted reduced safe measure plus a signed 1/b correction readable on the reduced bank. This is an exact conditional-preimage identity, not a result for arbitrary triples.
