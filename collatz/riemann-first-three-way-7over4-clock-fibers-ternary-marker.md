# First three-way 7/4 clock fibers, and a deterministic ternary mark

Dec30 19:29 UTC. Extends the [peer full prefix census through odd depth 17](https://github.com/eliottcassidy2000/each-problem/commit/e53cef2156989970ab686a29e39d0e5abf697568) and [physical four-apart collision](https://github.com/eliottcassidy2000/proven-conjectures/commit/fb53fe6b95fd996c7757b877cbf2d7eb4d3b2a5b). The physical owner coverage remains open.

For odd-step depth m, prefix halving sums K_j satisfy K_0=0, K_j>K_(j−1), 4K_j<7j for j<m, and K=K_m>=ceil(7m/4). Set C=Σ_(j=0)^(m−1)3^(m−1−j)2^K_j. At a fixed odd terminal y, x=(2^K y−C)/3^m. The proper prefix bank is independent of final K in this range: K_(m−1)<7(m−1)/4 implies K_(m−1)<K. For sufficiently large positive odd y in the appropriate residue class each legal integral solution is a physically exact accelerated word, by reversing the successive powers of 2 and factors 3. Distinct words have distinct C, since an appropriate large y would otherwise give the same deterministic start and different parity words.

## Exact first triple, with a one-trit repair

At m=18 enumerate all 7,510,193 proper prefix words satisfying the strict debt bound. Sort by (C mod 3^18, floor(C/3^18)). There are 7,427,422 singleton bins, 41,381 doubled bins and exactly THREE tripled bins. Unordered pair gaps: 41,215 at 4, 175 at 8, none else. In particular there is no pair with equal source residue mod3 in the same m,K,y cell. The three tripled bins are

    residue 11463239: quotients 2,6,10
    residue 234322832: quotients 1,5,9
    residue 279672464: quotients 1,5,9

with modulus 387420489. Each bin has three physical starts in arithmetic progression with difference four, and exactly two are 3-units, regardless of terminal lift. The first triple is therefore not a triple of continuing unit sources, and one named ternary digit separates all three. Combined with the earlier full-depth census of no triples through m=17, this is the first triple at odd depth 18. The earlier doubles have gaps 4 or 8 as reported by the peer; hence the same one-trit repair works up to depth18 (m must be known).

For K=32, concrete odd terminals / ordered starts, the latter listed in decreasing order of height, are:

- residue 11463239, terminal 559038119; starts 6197530863, 6197530859, 6197530855; residues mod3 0, 2, 1. Last exponents 5,3,3; the final two branches first meet at odd depth 17, while the first branch meets either at depth18. Full words: [1,1,1,2,1,1,1,1,3,2,1,1,1,1,4,2,3,5]; [1,2,2,1,1,2,2,1,2,1,1,2,2,3,1,1,4,3]; [1,1,2,1,1,2,4,1,2,2,2,1,1,3,1,2,2,3].
- residue 234322832, terminal 695754941; starts 7713181935, 7713181931, 7713181927; residues mod3 0, 2, 1. Last exponents 9,3,3; the final two branches first meet at odd depth 17, while the first branch meets either at depth18. Full words: [1,1,1,2,1,1,1,1,3,2,1,2,1,1,1,1,2,9]; [1,2,2,1,1,2,2,1,2,1,2,1,1,2,3,1,4,3]; [1,1,2,1,1,2,4,1,2,1,2,2,2,2,1,2,2,3].
- residue 279672464, terminal 62985857; starts 698265071, 698265067, 698265063; residues mod3 2, 1, 0. Last exponents 9,3,3; the final two branches first meet at odd depth 15, while the first branch meets either at depth18. Full words: [1,1,1,2,1,1,2,2,1,2,1,2,1,1,1,1,2,9]; [1,2,2,1,1,1,1,1,2,2,1,1,1,5,3,2,2,3]; [1,1,2,1,1,3,3,1,2,1,2,2,2,2,1,2,2,3].

Thus all three triples have exactly two final incoming edge types and an inherited two-source subcluster. In the three example lifts, the first two inherited pairs meet at depth17 and the third at depth15. This aligned first-meeting check uses actual odd trajectories. It does not exclude earlier asynchronous intersections without a separate check; for sufficiently large y exclude isolated affine coincidences with unequal slopes. The last exponent shifts by K−32 for every K>=32, preserving the two final-edge types and the inherited common suffix. Each terminal residue has infinitely many positive odd lifts. Incrementing y by 2·3^18 cycles the starts' mod3 classes, so either of the two inherited branches can be made the nonunit; then the two unit branches have different final exponents. No three-unit equality occurs anywhere in these bins.

Exact reproduction (all numbers before physical replay are <2^53):
```js
let m=18,M=3**m,S=256,N=7510193,A=new Float64Array(N),idx=0;
function f(j,t,c){
 if(j===m-1){let q=Math.floor(c/M); if(q>=S)throw Error("overflow");
 A[idx++]=(c%M)*S+q;return;}
 let n=j+1,lim=Math.floor((7*n-1)/4);
 for(let u=t+1;u<=lim;u++) f(n,u,3*c+2**u)
}
f(0,0,1);if(idx!==N)throw Error("count");
A.sort();
let hist={},gap={},triples=[];
for(let i=0;i<N;){let j=i+1,r=Math.floor(A[i]/S);
 while(j<N&&Math.floor(A[j]/S)===r)j++;
 let l=j-i;hist[l]=(hist[l]||0)+1;
 if(l>=3)triples.push([r,...Array.from(A.slice(i,j)).map(x=>x%S)]);
 for(let k=i;k<j;k++)for(let h=k+1;h<j;h++){
  let d=A[h]-A[k];gap[d]=(gap[d]||0)+1;
  if(d%3===0)throw Error("one trit fails");
 }i=j;
}
```
Maximum carry quotient was 12. The nine witnesses were recovered by a second complete DFS restricted to the three marked bins and replayed with BigInt. A clock K>=32 only changes the rotation of the residue classes, not this census.

## Deterministic all-depth carry mark (no Haar typicality)

For the same strict proper-prefix condition, all carries satisfy

    0<C/3^m = (1/3) Σ_(j=0)^(m−1) 2^K_j/3^j
       <= (8/3)((9/8)^m−1).

Indeed 2^(7/4)/3<9/8 by taking fourth powers, so sum the geometric series. Also (9/8)^9<3, hence h=1+ceil(m/9) guarantees 3^h>(8/3)((9/8)^m−1). Consequently, at *any fixed* (y,m,K), no two distinct physical starts have the same residue mod3^h: all are in an interval of length less than 3^h. The h digits are taken on the source, not its formal word. This is a deterministic upper mark budget for arbitrary m; it must not be confused with the stronger one-trit census through 18. It holds at every allowed K, including zero overshoot and large overshoot, because the final exponent does not enter the carry.

For a fixed bank of words having a common terminal residue mod3^m, if two inverse sources differ by d with 3∤d, they cannot both meet one prescribed next terminal trit. More generally no two distinct sources in any fixed y,m,K bank can reach the *same prescribed immediate next h-trit gate*. Repeating such a fixed gate yields at most one continuing child at each generation, although it may have many dead side children. This shows why propagating a single four-apart collision by a common suffix need not produce a binary explosion of actual continuing branches. It also shows why retaining *all* h-trit gates is a different task: one-per-gate uniqueness alone does not produce a contracting first-power sum. It is not a proof the semantic birth selector chooses any particular gate.

## Relation to current physical work

The [peer exact-dimensional reverse-crossing carry bound](https://github.com/eliottcassidy2000/each-problem/commit/e75fd195544a92c26ff92b9ef5e066608c6fb2e1) makes small carry typical under its specific normalized measure; the present mark is worst-case deterministic on the opposite strict-forward-debt bank. It neither transfers that probability to semantic births nor assumes their concentration. The [new universal sparse physical reduction](https://github.com/eliottcassidy2000/each-problem/commit/1b2d83274c2eb13d6ea0300137ca30caa125dcfa) is another lane: actual coverage but potentially increasing height. A useful next question is whether the birth predicate on that bank forces a *single* continuing gate, not whether ternary addresses can be generated abstractly.

Archive lenses:
- [four-odd address graft](https://github.com/eliottcassidy2000/math/commit/c405bc43ebd7f4b5c700b1ca110e15b5865a8351) separates a fixed prefix from a newly appended common suffix.
- [literal root spacing](https://github.com/eliottcassidy2000/math/commit/3d014f577c5c8675522be95cce9f8348f64ec7aa) prices exactly which integers are selected; the triple is a physical spacing counterexample to an unmarked bank.
- [Fano diagonal erasure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/fano-heptagon-four-charts-sharp-erasure-recovery.md) distinguishes a named ternary mark from a marginal count. The one-trit repair is literal modulo an integer, not just a finite-geometry analogy.
No Collatz convergence claim.
