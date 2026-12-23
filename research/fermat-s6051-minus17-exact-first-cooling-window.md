# S6051 — first cooling window on the minus-17 tournament rail

Historical source: [repeatable minus and Machin](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_repeatable_minus_machin_20261118/README.md). This supplies actual strong tournament counts x=17·3^j·2^M−1 for j≥3,M≥4, with repeated induced clone/spine moves while M≥4. The source does not control the low-width termination. We solve exactly the first cooling-window question in the arithmetic orbit of this family, and generalize to arbitrary odd cofactor q.

Use shortcut T(x)=x/2 for even x and (3x+1)/2 for odd x. Put x=q·3^j·2^M−1, with q positive odd and j≥0. Its first M steps are all odd and strictly increasing (x>1), and satisfy
 x_i=q·3^(j+i)·2^(M−i)−1 (0≤i≤M).
At the spill e=q·3^(j+M)−1, there are exactly v=v₂(e) even steps. Define d=d(M)=floor(M log₂(3/2))+1 (computed exactly as the least positive d with 2^(M+d)>3^M). Suppose M≥4 and j≥d (or more generally q·3^j(2^(M+d)−3^M)>2^d−1). Then:
- every initial odd step and every initial even step of index t<d is above x;
- if v≥d, the very first strict drop below x is exactly step M+d;
- if v<d, there is no drop in this initial cooling window.

Proof: e/x>(3/2)^M>2^(d−1). The stated inequality is precisely e<2^d x. For j≥d, integer 2^(M+d)−3^M≥1 and q·3^j>2^d−1, so it holds. These are strict comparisons of actual integers, not logarithmic proxies for a first meeting.

## Exact residue class and cofactor law
For d≥3, the order of 3 mod 2^d is 2^(d−2): LTE gives v₂(3^(2t)−1)=3+v₂(t). Its cyclic subgroup consists exactly of units congruent to 1 or 3 mod8 (all powers have these residues; their number equals the order). Consequently the cooling window contains a first descent iff
 q·3^(j+M)≡1 mod2^d.
If q≡1 or 3 mod8, there is exactly ONE residue class of j modulo 2^(d−2), obtained by subtracting M from the discrete logarithm of q^(-1). If q≡5 or 7 mod8 there is NO class, and v≤2, so no first-window descent for any j≥d. This does not forbid eventual later descent.

For the physical q=17 rail, the class always exists. Its density among j is 2^(2−d), between 2(2/3)^M and 4(2/3)^M. Here d grows linearly with requested ascent M, but every height has an arithmetic progression of exact first-drop witnesses. The tournament witnesses are guaranteed by the archive only during the initial width≥4 part, not for the remaining small-width or even steps.

The whole cooling-depth law is also exact in the exponent measure: for q≡1 or3 mod8, Pr(v=1)=1/2, Pr(v=2)=0, Pr(v≥a)=2^(2−a) for a≥3. For q≡5 or7, Pr(v=1)=Pr(v=2)=1/2. These are residue densities for exponents, not random positive integers or a universal Collatz model.

## Literal replay
For q=17 and M=4..18, take j=max(3,d),...,max(3,d)+2^(d−2)−1, compute all M odd steps followed by actual full even spill, compare first descending index with M+d. Exactly one descent occurs per block, no mismatches. Selected pairs (M,d,period,j residue): (4,3,2,0), (6,4,4,2), (7,5,8,5), (9,6,16,3), (11,7,32,1), (12,8,64,0), (13,8,64,63), (14,9,128,62), (18,11,512,58). All computations use exact integers.

## Connections
- [S6048 pure ternary minus gate](https://github.com/eliottcassidy2000/each-problem/commit/6aad8d8790148b64f9109031270aabb4cf14d77e) excludes small pure gates, but q17 is an actual larger seed: the factor is not merely an error, it chooses a live cooling phase.
- [S6045 local mixed selector](https://github.com/eliottcassidy2000/each-problem/commit/f6c9b1924d811d056a3737cf1a664272d6e62749) covers a different unit register modulo315. Here the entire 2-adic exit is controlled by one named exponent class.
- [S6040 dual binary phase](https://github.com/eliottcassidy2000/each-problem/commit/0756364da4a7c37d8fae42c74d36fe3d45f2b9ae) distinguishes independent addresses from a shared exponent.
- Lagrange's [signed macro translation](https://github.com/eliottcassidy2000/math/blob/a0b1be7c2b8d68b2090f3c1a26e9c51746eca8e4/research/lagrange-plasma-signed-macro-translation-exact-overlap.md) gives finite guarded offset fibers, while ours keeps the deterministic first-crossing inequality and realizes a different exponent family.

Next: describe what happens when the first cooling window fails, preserving the odd cofactor and the exact spill exponent. No universal descent, pure minus compiler, or prime-quotient infinitude follows.