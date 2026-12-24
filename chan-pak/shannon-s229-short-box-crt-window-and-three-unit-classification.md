# Pure-T composition: exact short-box interval read and three-unit spectrum
2026-12-24 · Shannon rotation 169, S229.

## Provenance
[Archived S229](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S229.md), [dynamic proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session229_combined_constructions_20261109/dynamic/PROOF.md) gives pure-T unit pairs H=15,95,389 and a triple H=45. Exact long moving-core interlacing was subsequently proved in [THM-5000/S233](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5000-coprime-interface-composition-consecutive-odd-windows.md). It already constructs arbitrarily long intervals. The new result below concerns the *short* interface banks and exact longest run, plus the general CRT sharp boundary. No all-target Chan–Pak claim.

## 1. Exact scalar model
For k full-interface core fibers, fix h_i>1, normalize the T changes to twice an integer (negative sign may be absorbed in the coordinate), and let S_i be each finite integer change set. The ordinal composition law T'=A1G2+T1h2+h1T2+E1S2, with A,G,E,S and h fixed, gives after the common strong star closure the set of odd outputs
```
B+2 sum_i (P/h_i) s_i,  s_i in S_i, P=prod_i h_i.
```
Common singleton padding changes the baseline but not these increments. For the following assertions, work in the half-count coordinate, subtracting B. If some two h_i share a prime, gcd_i(P/h_i)=P/lcm_i h_i>1, so no consecutive pair can occur. If pairwise coprime, the CRT uniquely identifies each s_i mod h_i from the scalar value.

## 2. Exact short-box theorem (including gapped physical fibers)
Assume pairwise coprime h_i and diam(S_i)=w_i<h_i/2. Write a_i=P/h_i and u_i=a_i^{-1} mod h_i. If a consecutive pair exists, its coordinate vector of changes d_i is the unique integer in [-w_i,w_i] congruent to u_i mod h_i. Thus if any d_i is missing, or sum a_i d_i !=1, the longest consecutive integer run is 1. Otherwise the longest run is exactly min_i L_i, where L_i is the maximum number of terms in a progression of difference d_i contained in S_i (nonzero d_i since h_i>1). For a contiguous box S_i=[0,w_i], L_i=1+floor(w_i/|d_i|).
Proof: subtract two successive scalar points. Reducing mod h_i isolates the i-th term. The bounded diameter makes the representative unique, so EVERY unit step in any run uses the same d vector. Conversely take independently an arithmetic progression of the common minimum length in each coordinate; their sums progress by exactly one. This handles arbitrary sparse coordinate fibers, not just rectangles. It also leaves the possibility that the unique modular lift sums to 1+jP instead of 1: a CRT match alone isn't enough.

A weaker bound valid even for wider digit sets is longest run <= |S_i mod h_i| whenever that residue image is not full, for each i, since consecutive integers mod h_i must be distinct until a whole cycle is traversed.

## 3. Consequences for the S229 core bank and an exact arithmetic three-unit family
The four known small boxes (h,w)=(15,1),(45,2),(95,1),(389,1) have no multi-core adjacency. Repetition or a pair from 15,45,95 forces a common factor and hence an immediate obstruction. The only remaining multi-core possibilities are (15,389),(45,389),(95,389); each has no short x,y with 389x+h y=1: 389 inverse mod 15 is -1, but (1+389)/15=26 exceeds the second width; inverse 389 mod45 has least magnitude14>2; inverse mod95 is -21>1 in magnitude. Therefore every composition of two or more nontrivial modules from this bank has longest run 1, irrespective of arbitrary singleton padding and order. This extends the source's identical-repeat barrier to the *entire four-type short bank*. It does not exclude replacing them by moving families of larger width (THM-5000 does exactly that).

For any three distinct odd heights a<b<c all with width1, a unit gap is possible in the scalar model iff
```
(b-a)(c-a)=a²-1.
```
If pairwise coprimality fails no adjacency. Otherwise, because all differences are ±1 (zero impossible mod own denominator), the only signed sum capable of absolute value1 is bc-ac-ab: every other sign pattern, up to global sign, exceeds 1 owing to the ordered products. Its congruence modulo4 is -1, hence must be -1, proving the equation. Conversely the equation itself implies pairwise coprimality (any common divisor divides the signed sum -1) and supplies the signed move (-1,1,1). All such triples are parametrized by b=a+2u,c=a+2v, uv=(a²-1)/4, u<v. In particular (3,5,7) is the first arithmetic triple, BUT H7 is unattainable, and no physical three-core conclusion follows. The choice u=1 gives (a,a+2,a+(a²-1)/2), for instance (15,17,127). These later heights are arithmetic design targets for *actual pure-T unit interfaces*, not claimed physical cores. Every triple of this kind has maximum run exactly two because each coordinate can make only one unit step.

## 4. Sharp large-box boundaries (complement to THM-5000)
For unit steps, pairwise coprime h_i, S_i=[0,w_i] and w_i>=h_i-1, let C0=sum a_i(h_i-1), M=sum a_i w_i, F=C0-P. Each residue r mod P has exactly one canonical digit vector z_i in [0,h_i-1], and its scalar fiber is the exact progression
```
sum a_i z_i + P*[0, sum floor((w_i-z_i)/h_i)].
```
Reason: lifts of each digit differ by h_i, thus each contributes an integer multiple of P, and the sum of intervals of such multipliers is an interval. This proves the central run [F+1,M-F-1] whenever nonempty and F>=0: any integer >F cannot lie below the canonical representative of its residue, and symmetry s->M-s gives the upper condition. F itself is absent, since the all-max canonical digit vector has scalar C0 congruent to F, and F is one P below it; M-F is absent by symmetry. Hence this is the exact maximal run containing the midpoint (if it exists), not simply a sufficient coverage strip.

Weighted one-long-coordinate generalization: take all but one index j with s_i=g_i z_i, 0<=z_i<h_i, gcd(g_i,h_i)=1. Take s_j=0..L of unit steps, and q=P/h_j. The fixed representatives b=sum_{i !=j} g_i a_i z_i are distinct and cover all residues mod q by CRT. Their maximum Bmax=sum_{i !=j} g_i a_i(h_i-1). Each residue fiber is exactly b+q[0,L]. Thus when Bmax>=q the central maximal run is
```
[Bmax-q+1, qL+q-1]
```
if nonempty; both flanking integers are missing by the maximum representative and reflection. This recovers THM-5000's 13/29/45 construction q=377, Bmax=127440, threshold L>=337. It makes explicit the sharp boundary for the general minimal-residue-bank model, rather than merely the existence of an interval. The physical baseline still grows exponentially and the target placement issue remains.

## Replay
2,700 full three-dimensional bounded-box controls, h_i in {3,5,7,9,11} pairwise coprime, w_i<=floor(h_i/2), comparing actual sorted sumsets' longest consecutive runs to the formula; all agree. All 15 distinct nonempty subsets of the actual four-type bank were also enumerated; every multi-core subset has longest run 1, singles lengths 2,3,2,2.

## Three archive lenses
- [Codex S460 Zeckendorf shell](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59425-L59437) separates forced odd fan from bridge; the CRT residues similarly fix every digit class before the long coordinate moves.
- [Codex S148 apex-pressure tournament](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48035-L48044) distinguishes a necessary coarse class filter from literal gate conditions. Our gcd-one filter is only coarse; the unique bounded lifts are exact.
- [KPS S128c69 beat-route failure](https://github.com/eliottcassidy2000/math/commit/869ed18263d87cfdae624b737e4c4cee740ef16d) shows frozen phases cannot freely align. Here fixed interval digits cannot drift around the cyclic residue class, yielding a literal no-alignment theorem.
- The peer's [matched-prefix 15-fold collision](https://github.com/eliottcassidy2000/each-problem/commit/c25474383932d47c78ddd7cedf1b725224fbe7fd) also identifies a forced common scaling; our all-type bank theorem exhibits exactly when changing the heights does or does not remove it.
