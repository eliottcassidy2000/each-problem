# Exact degree/read tradeoff is a boundary-priced graph cover

2027-01-01. Extend the [unrestricted-degree Smith character budget](https://github.com/eliottcassidy2000/each-problem/commit/0750653b0405455a2f3f99c24acf082206ea36e2) and the [weighted Ramanujan realization / complete-pair family](https://github.com/eliottcassidy2000/each-problem/commit/a82b8914789a5c588ae22432f23a516f1bc3af90). Work in its weighted, nonnegative integer Fourier model, with independent conductor phases; not a lower bound for arbitrary aggregated observations or Boolean footprints.

Let Γ be a simple graph on L vertices, having no isolated vertices or isolated-edge components so the d_i below are distinct. Choose a distinct odd prime p_ij for each edge, N the product of all these primes, and d_i=product of the edge primes incident to i. The nonvanishing Fourier conductors are precisely d_i. These can occur in a nonnegative integer footprint by the cited Ramanujan-sum construction. After diagonal alignment, each phase j_i belongs to Z/d_i. The CRT defect modulo a common translation consists of one independent C_(p_ij) per edge, with coordinate the phase difference on that prime.

For a subset S of vertices let ∂S={i∈S: some neighbor is outside S}. Define the cost c(S)=|S|+|∂S|.

**Theorem.** For a maximum individual monomial degree D, the minimum number of additional translation-invariant nonzero Fourier monomial marks forcing global phase agreement for every assignment is EXACTLY the minimum cardinality of a family of subsets S with c(S)<=D whose induced edge sets cover E(Γ).

Proof of necessity. The support S consists of conductors that actually appear among nonzero non-DC factors of a monomial; conjugates count as negative unit frequencies, still unit. In the sum of frequencies in Z/N, at prime p_ij only incident endpoints i,j can contribute. If i∈S,j∉S, and i contributes only one primitive factor, this sum is nonzero modulo p_ij: the numerator is a unit times N/d_i, also a unit at that prime. Translation invariance would fail. Thus every boundary vertex contributes at least two factors and every other vertex at least one; degree>=c(S). On an edge with an omitted endpoint, the sole present endpoint's aggregate frequency must be zero at its prime, so the character cannot constrain that edge's independent defect. A family failing to cover some edge leaves that defect entirely invisible. This proves the lower bound.

Proof of sufficiency. For each chosen S, choose nonzero opposite frequency contributions at p_ij for every internal edge, and zero contributions for every external edge. For any vertex i∈S these prescriptions determine one aggregate frequency coefficient z_i modulo d_i by CRT, after absorbing the fixed unit N/d_i at its incident primes. At nonboundary vertices all coordinates are nonzero and z_i is a unit, hence use one primitive factor. At boundary vertices, use two primitive factors summing to z_i; at each odd prime choose the first nonzero and different from z_i, then CRT and subtract. This works even if z_i=0. The combined global frequency is zero modulo N, so the monomial is translation invariant and nonzero. Its phase character has nonzero restriction on every internal edge's C_(p_ij); since the edge primes are distinct, one value equal to one forces EACH internal defect to vanish individually. The degree is exactly c(S). A covering family thus annihilates all defects. No enumeration of phases is necessary.

## Complete-pair family: covering designs

For Γ=K_L, L>=5, c(S)=2|S| for every proper nonempty S, and c(V)=L. Therefore:

* D>=L: one mark suffices, exactly degree L (as in the earlier one-mark result).
* 4<=D<L: exact minimum count is the ordinary pair-covering design number C(L,floor(D/2),2), the minimum number of subsets of size floor(D/2) covering all unordered pairs. Smaller blocks can be enlarged without exceeding D. No mark with degree <=3 suffices when D<L.
* D=4 or 5<L: every block is a pair, giving L(L-1)/2 marks.
* D=6<L: blocks are triples. For L=7 the seven Fano lines are an optimal degree-six bank (21 pairs, three pairs per mark, exactly once). For L=9, the twelve affine-plane lines over F_3 attain the pair-count lower bound 36/3=12. More generally whenever a Steiner 2-design with block size floor(D/2) exists, the elementary counting lower bound is reached.

The transition at D=L is discontinuous in possible scope: a monomial using all vertices no longer pays boundary compensation and packs every edge into distinct prime factors simultaneously. The theorem gives an exact optimization for the intermediate degree/read cost, preserving the named incidence rather than only the total Smith rank. It directly connects pair-based coherent codes to covering designs; hard actual Boolean realization and automorphic transfer are not claimed.

## Checks

For L=7 use the cyclic Fano triples {i,i+1,i+3} modulo 7. All 21 unordered pairs occur exactly once. For L=9 take points Z/3 × Z/3, and the 12 lines, three in each of the four directions (1,0),(0,1),(1,1),(1,2). Every pair lies on exactly one line. In both cases the theorem constructs individual degree-six Fourier monomials by the CRT unit-pair rule, not a weighted combination of monomial reads.
