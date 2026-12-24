# Opus Oct18 S44: full conic conjugacy spectral duality and odd-cycle census
Chronological index4823, [S44 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3217-from-opus-2026-10-18-opus-2026-10-18-s44-li-spectr.md), Coxeter conic dictionary and triangle rule. We derive exact interior/exterior spectral comparison by full projective polarity. Classical identifications credited to Coxeter; no general Hamiltonicity conclusion.

Let p odd prime and conic C of x²+y²−z² in PG(2,p). Let I/E denote interior/exterior points (sizes i=p(p−1)/2 and e=p(p+1)/2), adjacency A_I,A_E for orthogonality within each. Degrees dI=(p+1)/2,dE=(p−1)/2, as in S44. The full symmetric polarity-incidence B includes loops on conic points and has B²=pI+J since distinct polar lines meet once. Split into C,I,E:
    
B = [[I,0,M],[0,A_I,H],[Mᵀ,Hᵀ,A_E]].
    
M is the 0/1 incidence of conic vertices with exterior points, identified with unordered tangency pairs; hence MMᵀ=(p−1)I+J. The block equations give M Hᵀ=J, M A_E=J−M, and A_I H+H A_E=J. They also give A_I²+HHᵀ=pI+J, A_E²+HᵀH+MᵀM=pI+J.

**Spectral theorem.** Spectrum of A_E is obtained from A_I by removing ONE dI eigenvalue, negating every remaining eigenvalue, and adding dE once plus −1 with multiplicity p. In particular for k>=1,
tr(A_E^k)=dE^k+p(−1)^k+(−1)^k[tr(A_I^k)−dI^k].
    
Proof: On exterior, im Mᵀ splits into constants (dE) and p dimensions of lifted zero-sum conic vectors (−1) by M A_E=J−M. Its orthogonal complement W=ker M has dimension e−(p+1)=i−1, equal to I's centered space U. H maps W to U and Hᵀ maps U to W by the equations and constant row sums. On these spaces A_I H+H A_E=0, A_I²+HHᵀ=pI, A_E²+HᵀH=pI. Nonzero singular sectors of H therefore pair opposite adjacency eigenvalues by the intertwiner. On kernels the squared adjacency is pI. The two kernels have equal dimension because H:W→U is square. Moreover each is a rational subspace; t²−p is irreducible over Q for prime p, so the multiplicities at ±sqrt(p) are equal in each. These exceptional sectors thus also pair oppositely, without assuming H invertible. This proves the whole multiset relation, including disconnected graphs and repeated principal eigenvalues. Over square field orders the rational-conjugacy step alone would not suffice.

**Cycle consequences.** Both graphs lack 4-cycles by polarity incidence (two distinct rows share at most one polar neighbor). The sum of triangle counts is p(p²−1)/24 by k=3 trace; S44's triangle rule puts it entirely on E for p=1 mod4 and entirely on I for p=3 mod4. Let T=p(p²−1)/24, d*=dE or dI respectively, c5 total undirected length-five cycles across both. Every closed length5 walk in a simple graph either runs along a simple 5-cycle or a triangle plus one backtrack. A triangle contributes 30 length5 walks internal to it (K3 spectrum), plus 10 for each external incident edge, 3(d−2) such edges. Thus tr A^5=10 C5+30(d−1)T. The k=5 identity yields
c5=[dI^5+dE^5−p−30(d*−1)T]/10.
At p5 gives 12 (Petersen), at p7 gives 0 (Coxeter/Heawood-line). This is undirected graph comparison, not the directed Paley tournament cycle count or carousel relation.

Verification: literal projective point enumeration and adjacency products at p=3,5,7,11,13,17,19,23,29,31, exact traces k1..6 (60 comparisons; all integers below binary64 exact range) agree. The triangle split counts trI³,trE³ at p5 =0,30, p7=84,0, p13=0,546, p31=7440,0.    

Archive roots: S44 Pythagorean conic, S40 Paley character area, S39 elliptic trace, plus peer S265 SCC Kirchhoff covariance and S58 Paley/carousel five-cycle lead. The joint physical polarity gives a genuine intertwinement here, rather than identifying tournament and undirected cycle counts by numerical resemblance. This doesn't settle Lovasz/Hamiltonicity or the Moore57 existence problem.
