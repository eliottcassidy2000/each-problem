# S281 transfer: bounded full-fusion observation in three counts, prepared receiver in one

**Proved in the inherited same-root fusion language.** This extends the [S281 seven tiny experiments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/wildcard/PROOF.md) by trading context size against number of observations, using [S280 two-rail physical probe](https://github.com/eliottcassidy2000/each-problem/commit/036db76ad7f8794d3b6261cd19302ad6a712181b). Full seven-coordinate carrier equality is context-complete, not graph isomorphism; the hidden bounded state need not itself be physically realizable.

Let the unknown nontrivial rooted packet have H,h,Q,U,V,d,e with H,h positive, U,V>=h, H,h,Q,U,V <= B and |d|,|e|<=B. The upper-triangular matrix of S281 is M(T)=[[h,U-h,d-h,H-h],[0,Q,0,V-h],[0,0,0,e-h],[0,0,0,h]]. Fusion obeys multiplication and H is entry11+entry14. Known one-apex contexts have h=1 and transitive deletion; for word w with binary P, complementary reversed Q_bit, their H=g(P), U=P+1,V=Q_bit+1, d=1[P even], e=1[Q_bit even]. Avoid confusing Q_bit with the source's full two-cover count Q. All contexts below are literal rooted tournaments under the allowed fusion operation.

## 1. One observation of the complete prepared triple

Choose a power X=2^k>B, k>=1. The special left word L=1 0^k 1 0^k has P=2X^2+X, H_L-1=2X^2, d_L=1 by the previous result. Its single fusion count is

    N_L=H+P V-X h
       =H+X(V-h)+2X^2 V.

Recover H=N_L mod X, then T=(N_L-H)/X, V=floor(T/(2X)), h=V-(T mod (2X)). All digits are nonnegative and below their corresponding radices since 0<=V-h<B<X. This recovers H,h,V on the bounded unknown carrier, without measuring H separately. Per S281, equality of h,V across an interval bank is exactly what one common C1 preparation needs: it aligns e and preserves H spacings. Thus one tagged enlarged count for each seed certifies the prepared receiver (three coordinates) even if raw signed e differs. This observer does not itself create a wider bank at a prescribed N.

Its added spine length is 2k+2=2log2 B+O(1). Lower bound for uniform observation on the full formal box H,h,V<=B with h<=V: there are order B^3 possibilities, but any single one-apex-left probe of spine length n has coefficients O(2^n), so possible outputs are an interval of O(B2^n) integers. Hence n>=2log2 B-O(1). The leading length is optimal on this bounded formal model (not necessarily on a sparse physical seed inventory).

## 2. One two-sided observation reads five coordinates at once

Keep the same L. Choose a power J of two with J>(2X+1)B and put Z=XJ. Right context R has word 1^m 0 with m=log2 Z. This gives Q_bit(R)=Z, H_R=Z+1 and e_R=1 (Z even).

The inherited matrix multiplication supplies the exact count

    N=H+P Z Q+P V+Z U-Xh.                        (1)

Indeed row1(M(L))=(1,P,0,2X^2); M(R)(e1+e4)=(Z+1,Z,0,1)^T. Multiply these through M(T). Old signed coordinates d,e disappear but no other source information is dropped. In particular the two degree scales are actual words, not arbitrary linear readout coefficients.

Decode (1) by successive Euclidean division:
    H=N mod X, T=(N-H)/X;
    E=T mod J, S=floor(T/J);
    V=ceil(E/(2X+1)), h=(2X+1)V-E;
    U=S mod P, Q=floor(S/P).
To verify, T=J(P Q+U)+(2X+1)V-h. Its low register E=(2X+1)V-h is nonnegative (V>=h) and below J. Since 1<=h<=B<2X+1, a ceiling division recovers V. The high register S=P Q+U has 0<=U<=B<P. Every reconstruction step is exact and needs no iterative search. The new L and R add O(log B) vertices together, with leading total spine length at most 5log2 B+O(1). No optimal-length claim for the five-coordinate observer is made.

Now use the two smallest supplementary fusion experiments from S281:
    N_e=H(S_source*T)=H+V-e,
    N_d=H(T*E_sink)=H+U-d.
The already recovered H,U,V give e=H+V-N_e, d=H+U-N_d. Thus three actual observations (one enlarged two-sided count, two single-vertex experiments) recover all seven unknown coordinates. This is enough to test equality under every same-root fusion context by S281, despite using fewer than seven reads. The price is bounded scale and larger contexts; the old seven small universal linear experiments stay valid without a bound.

## 3. Three reads are necessary on the formal bounded box within this observer class

For any probe with at most one one-apex active or inactive block on each side (or singleton identity), the coefficient of H is 1, while the coefficients of d,e are in {0,-1}. This follows directly from row1 and col as above, allowing d_L-1 and e_R-1 to be -1. They do not grow when those one-apex contexts become long. Fix h=1,Q=4,U=V=4 and center the remaining triple at (H,d,e)=(3,2,2). All coordinates including parity constraints H,h odd and d=U mod2,e=V mod2 remain within the formal guard B>=5 when we perturb this triple by any vector in {−2,0,2}^3. (The guard includes 0<=d,e<=U,V; it does not claim realizability.)

Any two observation rows restricted to this triple are (1,a,b),(1,c,d') with a,b,c,d' in {0,-1}. If independent, their cross product is a nonzero vector with entries in {−1,0,1}: first entry ad'-bc is a difference of bits and the other entries are differences of bits. If dependent, a vector with that same bound in their orthogonal kernel is immediate. Twice the vector gives a valid nonzero perturbation within the formal guard with both observations unchanged. Even adaptively choose the measurements by answering on the center first; the second row is determined at that transcript, and the perturbation preserves both answers. Hence two counts cannot be complete on this formal bounded box in this particular observer class. Three is optimal in number of reads there. A larger composed left/right context need not have these bounded d,e coefficients; and the actual physical seed set may have much lower information capacity. No lower bound is claimed on that restricted physical set.

## 4. Exact checks

For each B in {2,5,19,96,1000,1000000}, choose the least dyadic X>B and J>(2X+1)B. Generate 10,000 integer carriers respecting the five nonnegative guard coordinates (signed d,e varied separately), compute N by explicit row-matrix-column multiplication, recover all five coordinates, then recover d,e by the two tiny probes. All 60,000 match. The one-left receiver decoder also passes all 60,000 independently. These are mathematical guard checks; the arbitrary carriers are not asserted to be actual tournaments.

Literal check at B=2: choose X=4,J=32,Z=128. Left word 100100 and right word 11111110 fused at the root around each of the two rooted edges. Independent literal subset-DP on the 16-vertex boards gives counts 9413 and 9505 for source words 0 and 1, respectively, matching (1). Left-only literal boards give counts69 and33, respectively. The proof applies to all lengths; the finite recount checks the convention.

Three fresh archive lenses:
- [Effective-n comparison diagnostics](https://github.com/eliottcassidy2000/math/commit/ebcf4a319bfd6455af6001f325c793055c83aa6e) distinguish amount of readout data from an actual full observation; its scaling heuristics do not supply the present algebraic guarantee.
- [Finite-address covering spine](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70769-L70785) keeps a named finite address rather than a scalar bound; the two radix addresses are explicit here.
- [Chain-split dichotomy with residual obligation](https://github.com/eliottcassidy2000/math/commit/6ad474d5efcedabea8a428afe91772fb3ee144b5) inspires separating the bundled five-coordinate problem from the two remaining named signed coordinates, not treating closure of one as closure of the other.

Peer [two-arc mixed Hessian](https://github.com/eliottcassidy2000/each-problem/commit/5a22fad7675d0c85bc500ed0e6415fff8d52c381) keeps the named ports in a mixed intervention. Here the two physical contexts compress joint port responses deliberately and two remaining signed readings are indispensable in the formal model. Next: can a two-sided physical context with nontrivial deletion counts enlarge the signed coefficients enough to make a one-count read of the FULL carrier? Such a construction must account for actual graph realization, absolute baseline and scale. No Chan-Pak theorem or reroot sufficiency.
