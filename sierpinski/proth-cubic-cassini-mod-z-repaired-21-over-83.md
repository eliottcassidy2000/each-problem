# Repaired 21/83 Proth height fence via the marked negative fourth carry

AI-assisted proof. Uses the literal high-height chart and previous factor-fence reduction from [11/43](https://github.com/eliottcassidy2000/each-problem/commit/ad3ff2c971438f22b0b47a75ecc9112cb0508e07), NOT the erroneous cubic determinant with a missing z. This is a factor height bound, not a prime witness.

Notation and exact recurrence as in [corrected cubic Cassini chain](https://github.com/eliottcassidy2000/each-problem/commit/8ecc5aafe201c68ebe113c0a1dd2066287a2745d). In particular u_0=U=2^d,u_1=c,u_2=q,u_3=v>0,u_4=S v−k²q, S=t z²−2k, t=2^r. We proved q³>=U, z²<<_k U^(1/3)/t, and the exact v²−q u_4=k⁴z³. The original factor identity xz=c+kU gives u_j≡(-k)^j U mod z for all j, since S≡−2k mod z. Here v is odd, u_4 even, and v_2(u_4)=2 for d>2.

**New global inequality.** If u_4>=0 then v>=k²z^(3/2)>=k²z. If u_4<0 put w=−u_4>0. Then v²+qw=k⁴z³, so w<=k⁴z³/q. Because q>=U^(1/3) and z²<<U^(1/3)/t, we get w<<_k z/t. Crucially w≡k v mod z by the original xz register. As w even and kv odd, w−kv is nonzero, so z<=|w−kv|<=w+kv. For sufficiently large t, w<z/2, hence v>=z/(2k). Thus v>>_k z in BOTH sign branches. The already positive q²=cv+k²z³ implies v<=q²/c. From c²=Uq+z³ and cz²<<U/t we have q<=c²/U<<U/(t²z⁴). Therefore v<=q^(3/2)/sqrt(U)<<U/(t³z⁶). Combining gives the global initialization
    z⁷<<_k U/t³.
No bounded-d/r or positive fourth carry assumption is used.

**Finite Catalan schedule.** Import the proved arbitrary-degree moment lemma in the linked 11/43 note. Its panel (i,j) with j>=1 has integer nonzero H if d−ir tends to infinity, pure positive magnitude <=C U/(t^(i+j+1) z^(2j+2)), perturbation <=C t^(j−1) z^(2i+2j+1)/U. When perturbation <1 the nonzero integer is positive, yielding z<=C U^(1/(2j+2))/t^((i+j+1)/(2j+2)). All constants depend only on the fixed bank and k. No higher quotient signs imported.

For a target D assume U<=t^D 2^(−M) and d>=(D−1)r−O_k(1). Start z<=C U^(1/7)/t^(3/7). Each panel thereafter changes the formal exponent g at U=t^D to (D−i−j−1)/(2j+2). The perturbation exponent is e=j−1+(2i+2j+1)g−D using the PREVIOUS g. At equality e=0, the exponent of U in the perturbation is positive as listed below; large fixed M handles it. In each row all i<=D−2, so the original integral valuation condition holds. A final g=0 gives z<=C 2^(−M/(2j+2))<1; a negative final g also gives contradiction.

D=16: (0,3),(1,3),(0,4),(1,4),(0,5),(0,6),(0,7),(14,1). All e<0; final g=0.
D=17: (0,3),(1,3),(0,4),(1,4),(0,5),(0,6),(0,7),(6,5),(15,2). All e<0; final g=−1/6.
D=18: (0,3),(1,3),(0,4),(1,4),(0,5),(0,6),(0,7),(0,8),(16,1). Only e=0 at (0,6), U exponent 1/12; final g=0.
D=19: (0,3),(1,3),(0,4),(1,4),(0,5),(1,5),(0,6),(0,7),(0,8),(8,5),(17,2). Only e=0 at (8,5), U exponent 1/2; final g=−1/6.
D=20: (0,3),(1,3),(0,4),(1,4),(0,5),(1,5),(0,6),(0,7),(0,8),(0,9),(18,1). Only e=0 at (1,3), U exponent 1/8; final g=0.

The base D=15 lower fence is the separate 16/63 schedule from [Heraclitus](https://app.slack.com/archives/C0CR5PHT4LR/p1798870240711649); it uses the valid initial positive quotient and not the erroneous later identity. Thus inductively d>=20r−O_k(1), or 83h<=21n+O_k(1) since h=d+r,n=4d+3r. The corrected proof reaches the previously proposed slope using congruence on the *negative* fourth carry rather than incorrectly replacing z³ by z². It does not validate 26/103 or 31/123. The next degree-three offset is blocked at D=21 with this initialization. No prime witness follows, and a finite effective cutoff for each candidate is a separate task.