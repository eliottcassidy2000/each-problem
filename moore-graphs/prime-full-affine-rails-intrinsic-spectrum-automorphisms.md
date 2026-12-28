# Prime affine two-rail graph: intrinsic rails, distance shells and automorphism classification

Corpus C034 (lines 13201–13600, paraphrase only) joins the prime cubic Heisenberg address, the 16-state Petersen even code and the two-shore affine matching y=x+ij. The following extends the full-rail case of that last construction; no claim about unrestricted degree 57 follows.

Let p>5 be prime, r∈F_p^×\{±1}. Vertices L_(i,x), R_(j,y), all indices in F_p. Left internal steps ±1, right ±r; match L_(i,x) to R_(j,x+ij) for every j. There are 2p² vertices of degree p+2. The graph has girth at least 5: a four-cycle with four cross edges would force (i−i')(j−j')=0 and hence repeat a rail or vertex; with two cross edges it would require an internal step in both rails, impossible because ±1 and ±r are disjoint. Triangles cannot occur, and each rail alone has length p.

## Fourier read
Fourier transform in the common translation coordinate x,y. At frequency zero the matrix is [2I,J;J,2I], so eigenvalues 2±p once and 2 with multiplicity 2p−2. At each k=1,…,p−1 the left and right diagonal blocks are a_k I and b_k I where a_k=2cos(2πk/p), b_k=2cos(2πrk/p). The cross block has entries exp(2πikij/p); its product with its adjoint is pI by character orthogonality. Therefore the remaining eigenvalues are

(a_k+b_k ± sqrt((a_k−b_k)^2+4p))/2,

each with multiplicity p at each frequency (coincident values add).

No nonzero-frequency eigenvalue equals 2: otherwise (2−a_k)(2−b_k)=p. Since k≠0 the cyclotomic Galois action makes this hold at all p−1 frequencies. But the product of all factors (2−a_k) is p², from Φ_p(1)=p; the b-product is also p². Thus p^(p−1)=p⁴, requiring p=5, excluded.

Consequently the 2-eigenspace is exactly the functions constant on each rail with sum zero separately on the left and right rail indices. Two vertices have identical evaluations on every vector in this eigenspace iff they lie on the same rail. This identifies the rails *intrinsically* even for an automorphism not assumed beforehand to preserve them. The rail adjacency quotient is K_(p,p), so any automorphism preserves both shores or swaps them.

## Complete automorphism count for p>5
A rail-preserving map is a cycle dihedral map: x↦ε_i x+a_i on L_i and y↦η_j y+b_j on R_j, with signs ±1, and rail permutations I,J. Matching requires η_j(x+ij)+b_j=ε_i x+a_i+I(i)J(j), hence every sign is the same ε. Taking a double difference in i and j gives (I(i)−I(i'))(J(j)−J(j'))=ε(i−i')(j−j'). This forces I(i)=u i+v, J(j)=(ε/u)j+w with u≠0. Substitution gives a_i=c−uw i, b_j=c+vw+vεj/u, for arbitrary c∈F_p. Conversely these formulas satisfy all edges. Thus the shore-preserving group has exactly 2(p−1)p³ elements.

For an interchange, the rail cycle maps have coordinate slopes ±r (L→R) and ±r⁻¹ (R→L). The same coefficient comparison in the matching relation forces a common slope, possible iff r²=±1. Since r≠±1 it is equivalent to r²=−1. In that case L_(i,x)↦R_(i,rx), R_(j,y)↦L_(-rj,ry) is an explicit interchange. Hence

|Aut G| = 2(p−1)p³ · (1 + 1[r²=−1]).

The shore-preserving group acts transitively on either shore, so vertex transitivity holds exactly at r²=−1. In particular for p≡3 mod4 no full-rail graph in this family is vertex-transitive. This is a prime rail analogue of the distinction between cyclic and reflection/shore symmetries, with the mixed coordinate ij doing the real work. At p=5 the eigenvalue-2 argument fails precisely at the Moore case; do not apply this classification there.

## Physical distance shells
From L_(i,x) all p sites of each other left rail have exactly one two-cross-edge route, since j ranges freely. To R_j the direct and two-step sites have offsets from x+ij in {0,±1,±r}; every other right site is reachable in three cross steps because the extra offset is (i−i')(j'−j), with i'≠i freely chosen. On the original left rail the ≤2 offsets are {0,±1,±2}; at three steps the only extra offsets are ±3,±r. Four cross steps reach the entire original rail by choosing an intermediate distinct i' and two right indices with prescribed difference. Put s_L=|{±3,±r}\{0,±1,±2}|, and s_R the same with r⁻¹ replacing r. Each left vertex has distance counts

1, p+2, (p+2)(p+1), p(p−5)+s_L, p−5−s_L.

For right vertices replace s_L by s_R (scale coordinates by r⁻¹). At p=7 the diameter is three; at p≥11 it is four. For p≥11 and r=±2 or ±3, the two shells differ, an elementary witness of shore inequivalence. When both shells tie the intrinsic eigenspace still detects exactly whether swapping shores is allowed.

The Moore equation remains p=5 in the full-rail model: 2p²=(p+2)²+1 iff (p−5)(p+1)=0. Degree 57 is not ruled out in general.

## Connections and next test
- The p³ Heisenberg coordinate from the corpus records precisely the bilinear cross term; the four-cycle obstruction is its mixed difference.
- The Petersen E5 even code has 1+10+5 states, but the five-fold rail Fourier split keeps marked ports rather than merely those counts.
- Euler's fault-tolerant Green triple read (https://app.slack.com/archives/C0CR5PHT4LR/p1798471598050149) likewise needs named incidence rather than a single eigenvalue. Here the complete 2-eigenspace, not its multiplicity alone, recovers a physical partition. Next: truncated rail sets give Fourier *submatrices*, so can a spectral projector still recover the physical rails with adversarial missing cross ports?
