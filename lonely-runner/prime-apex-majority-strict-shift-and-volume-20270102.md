# Prime-apex strict shift theorem: one bad point, not two

Transfer 2482, KPS S31ab (22 June 2026). [Actual broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1312-from-kind-pasteur-2026-06-22-kps-s31ab-star-structural-h.md) makes a finite perturbation observation and an unsupported inference that two separate large maxima imply a joint maximum. The [later gamma-trick reflection](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/the-gamma-trick-closes-the-14-covering-residual-by-apex-periodicity.md) contains the actual periodic shift move but charges two bad points per 7-shift to nonmultiples of 7. The target arc has length exactly 1/7, not 2/7. The corrected theorem closes the majority branch conditional only on a strict core witness, with quantitative margin.

## Theorem

Let p be prime, S a finite set of positive speeds, A={v in S:p divides v}, B=S minus A, b=|B|<p. Assume M(A)>1/(2p), with M the global maximal minimum circular clearance. Then M(S)>1/(2p). In fact, with V=max S,

    M(S) >= 1/(2p) + 1/(4p V).

For generic t with all A strictly safe, inspect t+j/p for j=0,...,p-1. A is invariant. Each v in B permutes the p equally spaced phase points because p is prime, so its *closed* bad arc of width 1/p contains exactly one sample away from the finitely many boundary times. Consequently at least p-b shifts are strictly safe for every speed. Since the core strict set is open and nonempty, generic t exists. The measure statement is also exact as a bound:

    mu{all S strictly clear 1/(2p)} >= (p-b)/p * mu{all A strictly clear 1/(2p)}.

This follows by integrating the count of good shifts on the entire unit period and using A's shift invariance; boundary times have zero measure. No independent-phase hypothesis. If A has a witness of clearance at least 1/(2p)+delta, its strict safe set has measure at least min(1,2delta/max A) by the Lipschitz bound; hence this gives a physical lower volume.

For the numerical margin, a positive lower-envelope maximum below 1/2 has opposite nonzero slopes. The active runners u,w give a rational t=j/(u+w), so M(S)=k/(u+w) for some integer k. Its strict excess above 1/(2p) is at least 1/[2p(u+w)] >= 1/(4pV). If M(S)=1/2 the displayed bound is also true (p>=2, V>=1). This argument requires only slopes of the minimum of the finitely many triangular waves. It does not use the incorrect primitive-shell-collapse inference.

## Application to 14

For a primitive list of 13 speeds with >=7 multiples of 14, take A to be ALL multiples of 7, not merely the multiples of 14. Then 7<=|A|<=12 (primitive), b<=6. If the smaller-order LRC bound assumed in the archive gives M(A)>=1/(|A|+1), then M(A)>1/14. The theorem proves M(S)>=1/14+1/(28V), with no equidistribution or relative-speed hypothesis. In fact the hypothesis >=7 multiples of 14 is stronger than necessary: >=7 multiples of 7 suffices. This is conditional on the requisite smaller-order bound, or unconditional in any actual row where A has a strict witness. We do NOT assert that the source's blanket smaller-order LRC claim has been independently proved. The branch with fewer than seven multiples of 7 is untouched by this argument; local finite perturbation data do not prove the claimed global minimum 1/13.

## General aperture and composite correction

For arbitrary q>=2, at strict threshold r, v sees q/g distinct shifted samples, each g times, where g=gcd(v,q). Away from endpoints the number in the bad interval is at most g ceil(2r q/g); if 2r q/g is integral, it is exactly g(2r q/g). For r=1/(2q), all nonmultiples with g>1 can charge g samples, not one. Thus a q-divisible core plus a strict witness suffices when sum over outside gcd(v,q)<q, and the same measure bound with that sum holds. This is the exact weighted union gate; no independence claimed.

For prime p and b>0, a second coarser guaranteed threshold is min(M(A), floor((p-1)/b)/(2p)), using b ceil(2p r)<=p-1 at that threshold, with *open* bad arcs for non-strict witness. (If b=0 use M(A).) For p=7, b<=3 this guarantees at least min(M(A),1/7), stronger than the 1/14 floor. The majority proof at b=4,5,6 relies instead on strict generic shifting at 1/14.

## Replay

Literal rational phase enumeration (not proof premises) checked prime and composite q=2..31, all v=1..50 and t=(2j+1)/122 for j=0..60, excluding exact closed-arc endpoints, at threshold 1/(2q). The count never exceeds gcd(v,q) for a nonmultiple; it equals one for prime q. There were 82,776 exact nonboundary checks. This isolates the prime-factor effect the archive missed. Three linked source reads are the broadcast, gamma-trick, and [unit-grid criterion](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-569-lrc14-denominator-14-unit-grid-lean.md).
