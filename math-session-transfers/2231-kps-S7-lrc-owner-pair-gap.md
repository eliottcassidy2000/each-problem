# Transfer 2231: owner-pair exact gap tariff and sharp individual lonely component

Pinned [kind-pasteur June16 S7 THM-522](https://github.com/eliottcassidy2000/math/blob/f2ed5222641f370eb24d664faa152703293adcc8/01-canon/theorems/THM-522-lrc-lonely-measure-scale-invariance-and-quantization.md) read. Its lcm quantization and 1/1260 example are correct. A positive component actually has a sharper pairwise endpoint bound, depending on only the two physical owners, not the full lcm. It yields polynomial max-speed control of positive mass and has an exact 13-runner sharp family at the component level.

Let distinct positive integer runner speeds S, M=max S≥2, integer q≥3, and G={t∈[0,1]: ||vt||>1/q for every v∈S}. The relevant archived case is q=14, |S|=13. Since 0 and 1 are forbidden, the open components have pairs of actual endpoints. A left endpoint is an exit from a danger interval of some owner u and a right endpoint an entry into a danger interval of some owner v:
l=(q a+1)/(q u), r=(q b−1)/(q v), for integers a,b.
These descriptions remain true when multiple intervals share an endpoint; choose any incident owner of the correct side. Put g=gcd(u,v), U=u/g, V=v/g, and let ρ be the least strictly positive integer congruent to −(U+V) mod q (use q for residue0). Exact algebra gives

r−l = g[q(bU−aV)−U−V]/(q uv) ≥ gρ/(q uv).

The bracket is a positive integer in the stated residue class. If u≠v, width is therefore at least 1/[q M(M−1)]. If u=v, the endpoints must border a single safe tooth of that owner, giving width (q−2)/(qu); intermediate bad teeth cannot lie inside a good component. This bound also dominates 1/[q M(M−1)] for q≥3,M≥2.

**Consequences for total mass.** Every off-center component is paired by reflection t↦1−t with a distinct component of the same length. A component containing t=1/2 exists exactly when all speeds are odd, and then its exact width is (1−2/q)/M: all runners have phase halfway between integers at center and the fastest first reaches the boundary. Therefore if L(S)>0, 
L(S)≥2/[q M(M−1)]
for M≥3 (the centered case also satisfies it), and the centered case has the stated stronger bound. The quotient by gcd allowed in THM-522 should be taken before M. This is an unconditional quantitative bound on *positive* measure; no proof that L(S)>0 for every 13-set is supplied. The bound improves the lcm route whenever many incommensurable speeds make lcm huge.

**Exact sharp component in actual 13-runner sets.** Take q=14, M≥21 a multiple of 7, and S={1,...,12}\{7} ∪ {M−1,M}. The eleven small speeds are nonzero mod7. Set u=M−1,v=M,a=6M/7−1,b=6M/7. The component endpoints are exactly
l=6/7−1/[14(M−1)], r=6/7−1/(14M).
At l runner u exits its danger tooth and at r runner v enters its next danger tooth; both strictly safe inside. At t=6/7 each small runner has clearance≥1/7, and on the entire interval max perturbation ≤12/[14(M−1)]<1/14, hence they are strictly safe. The two endpoint owners block immediately outside the open interval, so it is a whole component, of width exactly 1/[14M(M−1)]. This proves the exponent and constant for individual components cannot improve in the actual 13-speed problem, even though the total measure may include much other mass. It does not demonstrate any global measure approaching zero.

**Archive extremizer check with literal owners.** For S={1,...,11,13,36}, exact integer arc sweep at D=14·lcm(S)=5,045,040 gives precisely the two mirrored good intervals
(29/70,209/504), (295/504,41/70).
Their width is1/2520 each, total1/1260. The first endpoint pair is owned by speeds 5 and36, a=2,b=15 and g=1; U+V=41≡−1 mod14. Hence bracket equals1 and width attains the sharp pair tariff 1/(14·5·36), not a denominator distilled from all thirteen speeds. This confirms the source's example independently and supplies the local phase explanation. It does not prove that this total is the unrestricted minimum.

Three archive connections: [physical gap and radius distinction](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) motivates retained distances rather than scalar diameter; [finite gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) emphasizes explicit positive differences; [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) is an analogous local-versus-global certificate distinction. Independent audit confirmed the endpoint congruence, reflection, sharp family and arithmetic hypotheses. The unrestricted Lonely Runner and uniform positive lonely-measure conjectures remain open.
