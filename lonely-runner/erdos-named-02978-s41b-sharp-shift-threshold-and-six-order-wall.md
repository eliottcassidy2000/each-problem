# Exact rounded shift threshold and the six-order wall

Named transfer 696; logical index 2978, mac-mini:2026-07-04:S41b. Read actual revised [THM-617](https://github.com/eliottcassidy2000/math/blob/d1a3f2f019860c5a165baa5a21eba3b31f8f0ca2/01-canon/theorems/THM-617-shift-pigeonhole-multi-tightener-confinement.md) and source commit. Its core pigeonhole proof is valid, given a core with M(U)>=c. The stated assertion that 1/14 and 14/183 have identical legal m-regimes is false in the coarse criterion: f=4 needs m>732/71, i.e. m>=11 rather than 10; f=5 needs m>=22 rather than 18; f=6 needs m>=74 rather than 43. The sharper rounded version below identifies the actual finite bank.

## Open intervals and the exact coprime scalar tariff

At t_j=(tau+j)/m, a row with order ell=m/gcd(w,m) visits ell equispaced phase points. A strictly unsafe window ||w t_j||<c, 0<c<1/2, contains at most ceil(2c ell) distinct points, including when 2c ell is integral (an open interval cannot include both extreme endpoints). The proportion is therefore at most ceil(2c ell)/ell. Consequently
    sum_i ceil(2c ell_i)/ell_i < 1
proves M(mU union outsiders)>=c whenever M(U)>=c. This removes the spurious extra grid point at integral lengths.

If all outsider orders are m, the universal phase-independent lower bound for the maximized outsider clearance over the shift bank is
    (ceil(m/f)-1)/(2m)=floor((m-1)/f)/(2m).
Proof by the open count above. It is SHARP in the abstract model with arbitrary independent row phases and coprime step residues: give every row unit step and partition m positions into f (possibly empty) consecutive blocks of sizes at most ceil(m/f); center the closed bad arc of radius (ceil(m/f)-1)/(2m) on each nonempty block. All positions are covered, so the maximum cannot exceed that bound. This is a sharp scalar theorem for independent phase parameters, not a claim that phases w_i tau/m of one common physical core attain it.

For c=14/183 the exact residual m (where the rounded sufficient count does not force a survivor) for f=1,...,6 is:
    1: none
    2: 2
    3: 2,3
    4: 2,3,4,7,8
    5: 2,3,4,5,7,8,9,10,14,15,20
    6: 2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,20,21,22,23,24,27,28,29,30,33,34,35,36,40,41,42,46,47,48,53,54,59,60,66,72.
These lists use only f ceil(28m/183)>=m, with the bound m<=183f/(183-28f) proving no later exceptions. They distinguish lack of a certificate from actual failure. Compare the archived closed threshold 1/14: the f=5 list omits 20, and the f=6 list is 2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,21,22,23,24,28,29,30,35,36,42. Thus the exact legal regimes also differ.

## Three-row phase cover classification all the way to c=1/10

For strictly unsafe arcs and 0<c<=1/12, all the mask patterns from [S41 transfer](https://github.com/eliottcassidy2000/each-problem/commit/6ccd7d50af874ec72f03381f8fde14607dab4007) persist verbatim: order 2 can occupy at most one half, any higher order at most one third with equality only for order 3. For ell=3,4,5 direct; for ell>=6 use ceil(ell/6)<=ell/6+1<=ell/3, strictly except the endpoint ell=6 where ceil(1)=1. The original parity-restriction proof therefore gives exactly the three patterns (2,2), (3,3,3), (2,4,4), with the actual complementary classes. In particular the arbitrary-gcd results at theta=1/14 upgrade to the stronger c=1/12 whenever M(U)>=1/12. The primitive two-outsider residual remains only m=2; an irredundant primitive triple covers only at m=3 or 4. This covers the target 14/183 without asserting M(U)>=1/12 for a core that has not been shown to satisfy it.

For 1/12<c<=1/10, the only change is order 6 can hit exactly one third by blocking two neighboring residues in its unit cyclic order. All ell>=3 still hit <=1/3, equality only ell=3,6: check 3 through 7 then use ceil(ell/5)<=ell/5+1<ell/3 for ell>=8. The parity-restricted argument still works; any remaining row whose order collapses to 2 must originally have order 4. With no order-2 row, an irredundant cover must consist of three disjoint density-1/3 rows. Reduce modulo 6: an order-3 row covers an opposite pair, order-6 covers a neighboring pair (the only units mod 6 are ±1). Partition of the six sites into three such pairs is either all opposite (3,3,3), one opposite plus its two remaining neighboring pairs (3,6,6), or three alternating neighboring pairs (6,6,6). Two opposite pairs force the remaining opposite pair, so (3,3,6) cannot cover. Every stated pattern with literal disjoint pairs realizes a cover in the free-phase chart. Thus primitive irredundant triple can now have dilation 6 as well, not before. This sharp wall at c=1/12 comes from actual order-6 adjacency, not a new coarse union bound. All classifications are per fixed tau; another core maximizing phase may still survive.

Exact replay m=2,...,18, generate unit step cyclic blocks of lengths ceil(2c ell)-1 and ceil(2c ell), all starts, pulled back to m, then deduplicate by marked ell and mask. At c=1/12, 6,148,527 triple comparisons, 14 irredundant covers (6 order-3 triples, 8 orders 2,4,4). At c=1/10, 6,427,875 comparisons, 29 irredundant covers (the earlier 14, plus 9 of order 3,6,6 and 6 of order 6,6,6). General proof is independent of this finite replay.

Three fresh lenses: [fixed Ferrers-width carry precision](https://github.com/eliottcassidy2000/math/commit/291e8ab4b5aefe516f586cdb951eac918d841245) distinguishes literal closed versus missing boundary bits; [optimal fixed five-symbol sidecar](https://github.com/eliottcassidy2000/math/commit/8854717873e7020ff82e7be09f114ca0ab2304f1) keeps actual residue class; [Petersen hereditary pinning](https://github.com/eliottcassidy2000/math/commit/90c2b42593a2df71b16a733bfb624a697dc3d1d4) charges a restricted subbank after fixing one mark. The [odd character correction for reduced clocks](https://github.com/eliottcassidy2000/each-problem/commit/9ac54e38893081fabe77a25dc422f80d12157091) similarly preserves exact endpoints, though its reduced-clock measure is not this finite shift grid. No unrestricted covering-min or LRC proof is asserted.
