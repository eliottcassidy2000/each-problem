# C010: sharp prime run cutoff from the 2,4,8 Fano cube and mod-30 wheel

Corpus lines 3032–3470 connect the involutive unit cube modulo24 and twin-prime displacements. Extend the modular argument to the actual allowed-gap alphabet D={2,4,8}.

## Fano register
For admissible p,p+d coprime to24, the group displacement is p(p+d)=1+dp mod24. For every even d the possible displacements are:
 d=0: {1}; d=2,10,14,22: {11,23}; d=4,20: {5}; d=6,18: {7,19}; d=8,16: {17}; d=12: {13}.
The twin-prime line is {11,13,23}; the d=6 line is {7,13,19}. The two share exactly 13. The allowed 4 and 8 displacements are separate directions 5 and17. The full 2,4,8 bank generates the cube (5,17,11 independent). Thus the twin-character invariant alone does not persist for the combined alphabet.

## Exact maximum run above 5 is seven gaps (eight primes)
Make the directed graph of unit residues mod30 with arrows x→x+d for d in D, retaining only unit endpoints. Its entire graph is:
 1: none;
 7→11 (4);
 11→13 (2),19 (8);
 13→17 (4);
 17→19 (2);
 19→23 (4);
 23→1 (8);
 29→1 (2),7 (8).
This is acyclic; the unique longest path is
 29→7→11→13→17→19→23→1.
Every run of primes >5 with all adjacent differences in D projects to this graph, hence has at most seven gaps. At equality the only word is (8,4,2,4,2,4,8), initial p=29 mod30, total span32, offsets P={0,8,12,14,18,20,24,32}. The small starting exception 3,5,7,11,13,17,19,23 also has seven gaps, and no longer run starts below7 (2→3 odd gap, 23→29 gap6).

Modulo7 the eight offsets cover six classes, forcing p=5 mod7 for all eight primes >7. Combining yields p=89 mod210. On this exact congruence class EVERY omitted even offset in [0,32] is automatically composite (for p>7):
 2,30 divisible by7;
 4,10,16,22,28 divisible by3;
 6,26 divisible by5.
Hence if all eight marked entries are prime, they are automatically consecutive primes: no independent adjacency assumption needed. The eight-offset set is admissible at every prime: explicit missing residue mod2,3,5,7; every larger prime has more than eight residue classes. Therefore the prime k-tuples conjecture implies infinitely many extremal runs (unconditional proof below that at least one exists).

An actual certified extremal run starts at **50,943,779**:
50943779, 50943787, 50943791, 50943793, 50943797, 50943799, 50943803, 50943811.
Trial division for each by every integer 2…floor(sqrt(p+d)) finds no divisor; omitted even offsets are covered exactly as above, odd offsets are even numbers >2. Reproducer:
```
const p=50943779,P=[0,8,12,14,18,20,24,32];
for(const d of P){let n=p+d;for(let k=2;k*k<=n;k++)if(n%k===0)throw Error(n+" composite")}
if(p%210!==89)throw Error("wheel");
for(let d=0;d<=32;d+=2)if(!P.includes(d)&&![3,5,7].some(q=>(p+d)%q===0))throw Error("gap");
```
A second found example starts at 246843119. These were located by segmented residue sieve of p=89+210j rather than a generic prime gap search.

Along the sharp chain modulo24 the displacement tape is 17,5,11,5,23,5,17 (or the middle 11/23 swapped depending on start). The eight vertices visit only six distinct mod24 states; the second wheel modulo5 is the missing information that forces the finite run cutoff. This is a literal instance of the user's 2,4,8 sieve and geometric finite boundary motifs. It is not a bound on arbitrary prime gaps or twin-prime infinitude; it is a sharp unconditional restricted-gap run theorem.

Three archive lenses: [mod24 and Fermat Bott clock](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_bott_doubling_gaussian_petersen_spin_20261209.md), [reciprocal successor Möbius dictionary](https://github.com/eliottcassidy2000/math/blob/main/07-reflections/a-dictionary-of-loop-maps-runners-are-multiplication-opuc-is-blaschke-dedekind-connects-them-kps.md), [Fano renewal cubic](https://github.com/eliottcassidy2000/math/blob/main/04-ongoing-research/fano-renewal-cubic-global-line-optimizer-2026-12-23.md). The [peer's dyadic prime-order bank](https://github.com/eliottcassidy2000/each-problem/commit/a3a05ebb5a70ff3163b57bde6b631b54d20d99bb) likewise retains actual prime support rather than relying on a residue histogram. Here the complete graph of legal transitions, not a single character, gives the exact cutoff.
