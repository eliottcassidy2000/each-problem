# S172: all-k vertex-strong storage, exact profile, and a padding-free read head

2026-12-24 UTC, archive pass 84/5415. Source [S172 spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/spectrum/NOTE.md) proves the one-apex construction independently of our preceding S171 extension. It explicitly leaves open eliminating its strong articulation. Here we close that target for every desired vertex connectivity, with optimal feedback overhead; a second variant preserves the unlabelled edit isometry from our S171 proof. These are storage/response theorems and do not settle the general odd Hamilton count spectrum.

## 1. Exact k-connectivity and optimal feedback overhead

Use the S171 strong five-vertex equal-profile seeds B0=(16,1,3,7,14), B1=(20,1,2,7,14), sharing F(u)=u^5+6u³+2u. Let k≥1 and a=floor(k/5)+1, M≥2a. Partition the M ordered seed blocks into A=first a blocks and B=remaining blocks, with ordinal orientation everywhere. Add a transitive tournament C of k new vertices and orient the three groups A→B→C→A. Both A and B have more than k vertices.

Deleting fewer than k vertices preserves all three nonempty groups and hence strongness. Deleting any k vertices other than C also preserves all three groups. Deleting exactly C gives the nonstrong ordinal sum. Thus **C is the unique minimum strong vertex cut, of size k**. Removing it identifies old SCC positions canonically. The 2^M words give pairwise nonisomorphic k-strong tournaments on 5M+k vertices with exact connectivity k. This feedback overhead is optimal if the whole nonstrong ordinal source must remain as an induced subgraph: deleting all fewer-than-k new vertices would otherwise contradict k-strongness.

Fixed-labelled pairwise arc distance is the original Hamming distance. The Reed–Muller subfamily has the same minimum distance and labelled corruption/erasure guarantees. This paragraph does not claim arbitrary relabelling preserves distance without padding.

## 2. A closed run-generating function for all slot counts

For nonempty module X let P_i(X) count unordered covers by i directed paths, and O_i=i!P_i count ordered nonempty covers. Equivalently F_X(u)=Σ_i P_i(u)_i. With x,y,z counting runs in A,B,C, a legal nonempty compressed path is a finite segment of the periodic word ABCABC... from any of its three phases. Include empty. Its generating series is

    S(x,y,z)=1+(x+y+z+xy+yz+zx+3xyz)/(1−xyz)
            =(1+x+y+z+xy+yz+zx+2xyz)/(1−xyz).

Indeed first lengths one,two,three have exactly the displayed monomials; every further three letters supply xyz. For any positive integer u the exact full profile is

    F_W(u)=Σ_(i,j,l≥1) [x^i y^j z^l] S(x,y,z)^u · O_i(A)O_j(B)O_l(C).

Each slot determines a unique run word, and ordering the actual module-path pieces fills its named runs. Conversely the result has exactly the prescribed maximal runs, since adjacent run symbols differ. The correspondence is bijective, including empty slots. Coefficient extraction is finite due to module sizes. Since F_A=F^a,F_B=F^(M−a),F_C=u^k, these profiles are independent of all bits. Agreement at every positive integer u proves full polynomial equality.

At u=1 and k=1 this recovers S172's one-apex H formula. For any k it gives an actual positive interface, with finite run order l≤k and i,j≤k+1. No scalar projection is silently substituted for the run bank.

## 3. One vertex remains enough at EVERY connectivity, even for an intrinsic port

Our preceding S171 proof found the intrinsic port as the unique vertex of internal outdegree two in either seed (vertex 2 in B0, vertex 0 in B1). Add a vertex beating only that port inside the selected block, with all outside directions inherited uniformly. The pinned alternative retains S171's fixed vertex 0 head. The unordered path-cover counts (i=1,...,6) are

    pinned Q0 = (17,95,138,73,15,1)
    pinned Q1 = (19,109,150,75,15,1)
    intrinsic R0 = (23,113,150,75,15,1)
    intrinsic R1 = (19,109,150,75,15,1).

In the pinned case every P_i weakly increases with the bit and P_1 increases strictly. In the intrinsic case every P_i weakly *decreases* with the bit and P_1 decreases strictly. The historical packet used only H and F(2); this coefficientwise sign is stronger.

Ordinal products preserve the order on falling-factorial coefficients, because (u)_i(u)_j=Σ_(s=0)^min(i,j) binom(i,s)binom(j,s)s! (u)_(i+j−s). Thus after the read the affected module A or B has componentwise monotone O bank with strict change at O_1. The coefficients in the run formula are nonnegative, and the i=j=l=1 coefficient at u=1 equals 3. All other modules have O_1>0. Therefore **the read strictly separates the bit at any address, for every k and M**, with no cancellation at higher run orders. Strong connectivity k is unchanged after the read. The port is intrinsic after recovering the unique minimum cut and the SCC list. For k2,M2, minimal strong carrier has order12 and H=152757; intrinsic read at order13 gives 653775 vs 645915. These counts are actual tournaments.

The pinned and intrinsic read each still have two possible outcomes in this declared family; the K coordinate-read lower bound and binary interpolation for the Reed–Muller code therefore survive. Corruption of an output count is separate from edge errors.

## 4. Strong storage plus exact unlabelled edit distance at O(k) extra fixed vertices

Here is a second, deliberately padded variant for arbitrary k. Retain a first seed blocks and the remaining blocks but append s=k−1 transitive singleton spacers to A, prepend s spacers to B, and append to B a transitive tail of L=|A|=5a+s singletons. All these are ordinal insertions, and retain the previous C of k feedback vertices. The cost over the original 5M seed vertices is 2s+L+k=4k+5a−3, independent of M. The arguments above apply (each spacer/tail is a fixed factor u), so each word remains k-strong, the min cut is unique, all complete profiles agree, and the one-vertex heads strictly separate.

**Degree tariff.** Write b=|B|. The A spacers have degrees b,...,b+s−1, and the lowest A-seed degree is b+s+1. The highest B-spacer degree is b+k−1 and the highest B-seed degree is b−s+k−2. Thus s=k−1 implies neither spacer shore overlaps any seed's degree band: A seeds strictly above all spacers; B seeds strictly below all spacers (when s=0 the spacer condition is vacuous). Across the A/B seed seam the degree gap is ≥s+s−k+3=k+1≥2. Within each group adjacent seed bands have gap at least 3. The transitive tail's highest degree is k+L−1, while the lowest B-seed degree is k+L+1. The feedback C degrees are |A|,...,|A|+k−1, exactly within the range bounded by the tail's largest degree. Thus every variable seed band differs by ≥2 from every other variable band, and by ≥1 from every fixed-vertex degree. This holds for both bits.

Apply the S171 displacement argument with all fixed vertices treated as one set. In any bijection let d variable vertices leave their own block, q of them for fixed vertices. Exactly q fixed vertices enter variable blocks. Summed absolute outdegree discrepancy on these displaced vertices is ≥2(d−q)+2q=2d. At least d reversed arcs touch displaced vertices. There are at most d affected variable blocks; every unaffected mismatching block requires its own additional internal reversal. Therefore distance under EVERY bijection is ≥wt(h+g), attained by aligned labels. This proves exact unlabelled edit isometry and the code's full distance guarantee even after arbitrary vertex relabelling plus pair erasures. It does not assume that all bijections preserve the min cut.

For k=2 the padded variant costs 10 fixed vertices rather than the minimal two, while the storage rate approaches the same limit as M grows. The proof does not identify the minimal unlabelled-isometric overhead at k≥2.

## 5. Literal controls, historical connections, scope

Subset endpoint DP independently compared the run formula for all four M2 words, k1..4, base and both types of read at either address: 80 literal counts. For the same k range exhaustive k-vertex-deletion controls on word 01 checked exactly 1364 subsets; only the feedback cut failed. For padded k1..14 and M=2a..2a+3, 109610 degree-pair comparisons (minimum cross-seed gap2, fixed gap1) and 5600 random permutation comparisons supported the deterministic metric proof. No extrapolation of finite checks is needed.

Roots: [S170 guard jet](https://github.com/eliottcassidy2000/each-problem/commit/474cd33d07f1f907e0502ad1085e955e65404b33) separates retained higher slots from scalar reset; [S168 parity-circuit group](https://github.com/eliottcassidy2000/each-problem/commit/ffed9c2127e75128a9db06085e2af59e42ca3e0f) separates promised subgroup and full memory; [S171 degree-band read](https://github.com/eliottcassidy2000/each-problem/commit/6ba5e7eb353f7a22d4faf2d85168c2eeca12173d) supplies the unlabelled displacement lemma. Littlewood's S251 positive cyclic run inventory (1b4a57124a82bf33ece9805f498992cd7b471155, per Slack) is complementary: counting complete named run slots rather than multiplying scalar H reads. Neményi's five-board switching ambiguity is separated by an external head; here a fixed intrinsic port separates at every vertex connectivity. No new prime or universal spectrum claim.
