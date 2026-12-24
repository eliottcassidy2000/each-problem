# A growing all-order top-deficit band for even graphs without universal vertices

Littlewood chronological pass 124, index 5273, Opus Nov9 S89. Read [THM-5040](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5040-sharp-even-graph-chan-pak.md), [HYP-9610](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-9610-even-graph-domination-no-universal-and-dictionary.md) and its audit's complement-excess argument. Prior theorem settles even-graph domination counts, but containment at fixed order without universal vertices was only checked through n=13. This extension constructs an unbounded subexponential-width top-deficit interval at every large order, using explicitly co-even complement components. It does not settle the entire no-universal-vertex conjecture.

## The statement
For integer L>=2 and any n>=3L(L+1)+17, every integer excess
    0<=e<=4^(L+1)-2L+1, e not in {1,2,5}, e=n mod2
has an even graph G on exactly n vertices, without universal vertices, with
    d(G)=2^n-n-1-e.
This gives a width 2^( (2/sqrt(3))*sqrt(n) - O(1) ) top-deficit band, subject exactly to the known small excess exclusions and parity. (This is a subexponential band, not positive density of all targets.) Separately, by padding isolated vertices and THM-5040, every count in E(n-1) already has a no-universal-vertex realizer at order n. The present result fills a different band near the top at order n.

## Complement building blocks and parity
For H=comp(G) without isolated vertices, e(H)=D(H)-1-|H| counts subsets of size>=2 lying in an open neighbourhood. The source proves d(G)=2^n-n-1-e(H), e additive over disjoint components, and that G even iff H co-even (automorphism's reference edge-reversal sign equals its vertex permutation sign). In a disjoint union of co-even connected graphs, repeats of even-order components are safe: permuting two equal order-s blocks has vertex sign (-1)^s and reverses no internal edge in the compatible labeling. Repeated identical odd-order components are NOT safe. We will use at most one odd component, K3; all other components have even order.

The suppliers are:
- K2 order2 excess0 (padding);
- K3 order3 excess3;
- P6 order6 excess4 (only flip has vertex sign (-1)^3 and edge sign (-1)^5; both negative);
- paw graph (triangle plus a pendant leaf), order4 excess6, outgoing neighbor masks [14,5,3,1]. The only nontrivial automorphism swaps the two unmarked triangle vertices, reversing one edge and being an odd permutation. The neighbourhood set union directly gives six excess sets. Its complement is P3 plus an isolated vertex, also even by the known twin rule;
- K_(2r), r>=2, order2r excess w_r=4^r-2r-2. All automorphisms of a clique have its edge sign equal to vertex sign; every subset other than the entire clique lies in some open neighbourhood.

The small even residues 0,4,6,8,10,12,14 can be made at orders 0,6,4,12,4,8,10 respectively from these suppliers. For every even e>=4, a crude alternate construction uses paw excess6 repeated, plus zero, one, or two P6 components to fix e mod6. If e=2 mod6, necessarily e>=8; subtract8; if e=4 mod6, subtract4. The order is at most (2/3)e+20/3. This construction has only even-order components. An odd e=3 uses K3; odd e>=7 uses a single K3 and the even construction for e-3. Thus all permitted excesses have some finite co-even no-isolate complement; the issue is order efficiency.

## Greedy clique compression
We prove by induction on L>=2 that every even e>=0, e!=2, e<=w_(L+1)+5, can be realized by even-order suppliers on at most B_L=3L(L+1)+14 vertices. For e<16 use the small table. Otherwise take the largest r with w_r<=e-6, so r<=L, and choose q=floor((e-6)/w_r), leaving residual e'=e-q*w_r with 6<=e'<w_r+6, even. All q copies are allowed because 2r even.

Base L=2: w2=10,w3=56, q<=5 and residual<=14. Cost at most 5*4+12=32=B_2. For L>=3 one can simply split at the largest permitted weight w_L if e>=w_L+6; otherwise use the induction directly. Since w_(L+1)=4w_L+6L+4<5w_L for L>=3, the quotient q<=4. The residual e'<=w_L+5.
- q<=3: cost <=6L+B_(L-1)=B_L.
- q=4: the bound e<=w_(L+1)+5 and evenness give e'<=6L+8. Use the alternate paw/P6 representation for e' rather than recurse, cost <=(2/3)(6L+8)+20/3=4L+12. Including 4 cliques the total is <=12L+12 <=3L(L+1)+14 (holds for L>=3).
This proves the even bound. For odd e subtract 3 and add one K3 (or simply use K3 at e=3), total <=B_L+3. The maximum excess threshold w_(L+1)+5 is 4^(L+1)-2L+1. Every graph constructed has order of the same parity as e, because every supplier has that property. Add K2 components until exactly n vertices, preserving e and co-evenness. Complement to obtain the claimed G with no universal vertex.

The construction explicitly avoids the trap of using repeated identical odd components; padding by K2 is not the same as padding by an isolated vertex in the complement.

## Finite exact controls
Checked greedy supplier counts for L=2..8 through the full e interval (349448 total e positions across overlapping windows (sum of the listed limits plus1 each)), excluding 1,2,5. Below are maxima for the simpler greedy recursion before using the special q=4 branch, all no larger than the improved proved bound; these are not asserted optimal.
| L | max e | observed order max | proved bound |
|---:|---:|---:|---:|
|2|61|35|35|
|3|251|53|53|
|4|1017|77|77|
|5|4087|107|107|
|6|16373|143|143|
|7|65523|185|185|
|8|262129|233|233|
The small graph masks for excess6 were found by exact enumeration of all graphs through order4, checking every permutation for the complement orientation-sign condition. P6, K3, K2, cliques use the above direct proofs. The numerical checks just replay exact additive component costs, not huge graph enumeration.

## Dictionary and boundary
S87/S122 factorization weights describe a budget in the arithmetic target monoid; here excess additivity produces a literal graph supplier monoid with parity-dependent multiplicity restrictions. S224 ordered components and S228 gcd-one SCC bank both caution that multiplicity is physical, not just arithmetic. S218 supplier hypergraph suggests choosing larger blocks for low cost, and Shannon's exact congruence-complete thin gate is a counterpart: this construction covers an absolute interval near one boundary, while modular completeness alone cannot fill it. Next investigate high-degree sparse asymmetric co-even blocks that bridge exponential gaps between the padded lower repertoire and this top band. HYP-9610's exclusions are retained; the middle containment is not established.
