# S5992: sharp fixed-core sheet margin for every complementary split

Source [8-sheet runner comparison](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_eight_split_20261117/RUNNER_SHEETS.md) proves 3/16 for the paired speeds n,7n at fixed core time, and gives general bound 1/4−1/(2c), sharp for c divisible by4. We give the exact worst-phase margin at every integer c>=3 and for every complementary split a+b=c with gcd(a,c)=1, not just n,(c−1)n. In particular the arithmetic split 8n=3n+5n has the same sharp 3/16 margin as n+7n.

**Theorem.** Fix c>=3, 1<=a<c with gcd(a,c)=1, b=c−a, and n positive coprime to c. Given any core time t0, among t=(t0+k)/c, k=0,...,c−1, the best margin for the two added speeds an,bn is exactly

    f(θ) = max{ θ/2−|| (c/2−a)θ ||/c,
                 (1−θ)/2−|| c/2+(c/2−a)θ ||/c },

where θ={nt0}, and ||·|| is distance to nearest integer. The worst θ is uniquely θ=1/2, and the sharp guaranteed pair margin equals

    1/4−1/(2c),     c≡0 mod4,
    1/4,            c≡2 mod4,
    1/4−1/(4c),     c odd.

(The c=2 case is the duplicated speed, not a distinct extra pair.) If {an,bn} is disjoint from cV, the scaled core cV retains its original margin δ at all sheets, so the new set has margin at least min(δ,the displayed sharp constant). This is a structured extension, not an unrestricted Lonely Runner proof.

## Proof

The two extra phases are x and θ−x modulo1. Since gcd(an,c)=1, the candidate x form the grid {(aθ+j)/c: j=0,...,c−1} modulo1: the integer part of nt0 changes only the index j. The best distance of a grid point from the nearer of 0 and θ is found at a grid point nearest the midpoint of one of the two complementary arcs. The half-lengths of those arcs are θ/2 and (1−θ)/2. The distance from their midpoints θ/2 and (1+θ)/2 to the shifted grid is respectively ||(c/2−a)θ||/c and ||c/2+(c/2−a)θ||/c. An arc containing no grid point contributes a negative formal score but cannot maximize over the two scores, since one arc has length >=1/2 and c>=3. This proves the formula (including boundary θ=0).

Reflecting both circle and grid shows f(θ)=f(1−θ). For c even the two norm terms are equal, so on θ∈[0,1/2] the second expression dominates. Its slopes, where defined, are −1/2±(c/2−a)/c, both strictly negative because 0<a<c. Hence its minimum is at θ=1/2. Since a is odd for even c, the common norm at half phase is ||(c−2a)/4||, equal to 1/2 for c≡0 mod4, zero for c≡2 mod4.

For c odd, ||z+1/2||=1/2−||z|| for every z, so the first and second expressions sum to 1/2−1/(2c). The second is strictly decreasing with slopes −1/2±(c/2−a)/c. At θ=1/2 the norm ||(c−2a)/4||=1/4, so both scores equal 1/4−1/(4c). Thus on [0,1/2] the second dominates and reaches its unique minimum at half, giving the odd case. Reflect for the other half of θ. Every minimum phase is attainable by t0=(j+1/2)/n, so the guarantee is sharp. QED.

## Independent exact piecewise checks

The formula is piecewise affine. It suffices to test θ=0,1/2,1 and all crossings of integer/half-integer arguments of both norm terms and of the two resulting affine scores. An independent exact grid enumeration checked every c=3..32, every coprime split a, and θ=k/60 for 0<=k<=60: 19,642 comparisons of the claimed formula against all c sheet margins, using only integers after scaling by 120c. All agreed. No numerical minimization is part of the proof.

The parity improvement for c≡2 mod4 rests on the physical correlation of the grid offset with θ, so it does not follow by optimizing an independently translated grid. The odd-c improvement also holds for arbitrary grid offset, because its two midpoint distances sum to 1/(2c), but the exact phase formula retains the original time relation.

Three archive hooks: two-vertex one-exit sevenfold contact defect A+D=(5−|Q|)J, physical recontact mask menu 1/3/5/7/9 splitting 8 as 1+7 and3+5, one-apex opposite-sign reader union exponent log₃2. Gauss S126 fixed-noisy read and Riemann's S205 torus peel distinguish common-sheet choice from independent marginal witnesses: this result prices precisely the correlated common sheet. Not a tournament count of 8n, which remains forbidden by parity.
