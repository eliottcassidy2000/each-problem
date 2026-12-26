# The online CRT radix carry has an exact inclusion-exclusion state count

Transfer 816/5413, [Opus March 16 S90cd](https://github.com/eliottcassidy2000/math/commit/aa8cf9d67749538db82945618fd7b0c3c49701ba). The archived base-42 encoder changes representation; a base-42 digit genuinely decomposes by CRT into binary, ternary and septenary symbols. However, digitwise CRT and the residues of the whole integer modulo powers of the three primes are distinct. The [power-channel entropy](https://github.com/eliottcassidy2000/each-problem/commit/24a0c5ad985fb8476e6fed9b1c1fdd430d5bd233) and [digitwise entropy profile](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/base42-digitwise-crt-entropy-profile-nonvanishing-pair-dependence.md) identify the statistical distinction. This note measures the exact **online conversion state** needed to cross it, in both directions.

## 1. State model and equivalence

Let B=42, p∈{2,3,7}, q_p=B/p. Read the base-B digits least significant first. At stage j the consumed prefix is N_j∈[0,B^j), and the emitted p-channel digits represent N_j mod p^j. The output streams cannot be reread by the converter; j is known, and the stream may continue arbitrarily long. We count distinct internal states necessary and sufficient for all continuations, not the state cost of a machine also counting j or buffering the entire input.

Define C_p=⌊N_j/p^j⌋. When a fresh digit d arrives, the next p-digit is
    e_p=(C_p+q_p^j d) mod p,
and the new carry is
    C'_p=⌊(C_p+q_p^j d)/p⌋.
These follow from N_(j+1)=N_j+B^j d. Knowing all three carries suffices; the p-digit tuple determines d uniquely by CRT because q_p is a unit mod p, so the same transducer can also convert in reverse.

More generally for a suffix of h fresh base-B digits representing W∈[0,B^h), the h additional p-digits encode
    E_p = C_p + q_p^j W (mod p^h).
Thus for known finite remaining horizon h, prefixes are equivalent exactly when their carry vectors coincide modulo (2^h,3^h,7^h). Necessity follows by setting W=0. Sufficiency follows for every W by the displayed equation. The reverse conversion has precisely the **same equivalence**: the suffix map is a bijection by CRT and distinct affine maps have distinct inverses. This shows why independent digitwise channels are not independent power-residue streams: already for the binary channel, N=0 and N=2 have equal base-42 digit mod2, but distinct residues mod4 (pad both to two digits).

## 2. Exact unbounded-horizon state count

For arbitrary continuation, equivalent prefixes must have exactly the same C_p for every retained p. With only one channel p the necessary and sufficient number is q_p^j. With a finite horizon h it is min(q_p^j,p^h): the carry runs over every integer from 0 to q_p^j−1.

**Joint theorem.** The exact simultaneous state count is
    S_j = 21^j + 14^j + 6^j − 7^j − 3^j − 2^j + 1.
Indeed the vector C changes if and only if the integer prefix crosses a multiple of one of 2^j,3^j,7^j. All coordinates are nondecreasing, so each distinct breakpoint starts a new state. Count the union of the three sets of multiples in [0,42^j), including zero. Pairwise intersections have sizes 7^j,3^j,2^j and the triple intersection is {0}. This proves the formula, including j=0. States can be indexed in their increasing order, requiring exactly ceil(log₂ S_j) fixed binary bits. Its asymptotic slope is log₂21=4.392317... bits per input digit, rather than the sum of three separate carry capacities. The formula gives 30,612,11844,231696 for j=1,2,3,4. In particular neither direction admits a uniformly bounded checkpoint under this online model.

Generalize to B=∏_(i=1)^r a_i, pairwise coprime integers a_i≥2. Converting to base-a_i streams, for any nonempty retained index set J the same proof gives
    S_j(J)=Σ_(∅≠I⊆J)(−1)^(|I|+1) (B/∏_(i∈I) a_i)^j.
If the a_i are primes and all are retained, S_j is also the number of prefix integers divisible by at least one p^j (including zero). The exact forward/reverse state law is an inclusion-exclusion divisor board, not a count of arbitrary possible tuples of carries. Output prefixes already emitted are explicitly excluded as readable memory: if all such residues could be reread, one could reconstruct N_j by CRT and the lower bound would not apply.

For uniform N_j, C_2 is uniform on 21^j states. Conditional on its interval of length 2^j, each larger modulus contributes at most one interior split; charge the entropy from a cell with r such splits by log₂(1+r)≤r. Hence
    j log₂21 ≤ H(C_2,C_3,C_7) ≤ j log₂21+(2/3)^j+(2/7)^j.
The upper bound follows by charging at most 14^j+6^j interior splits across all 21^j equally likely cells. Thus even variable-length optimal average checkpoint coding cannot remove the linear carry cost. This is an entropy result for the full uniform digit cube, distinct from a truncated byte block.

## 3. Finite-horizon replay and codec guardrails

For j=1..4, the finite-horizon equivalence counts for h=1..4 are
| j | h=1 | h=2 | h=3 | h=4 |
|--:|--:|--:|--:|--:|
|1|30|30|30|30|
|2|42|612|612|612|
|3|42|1764|11844|11844|
|4|42|1764|74088|231696|

The finite table does not imply that all finite horizons h<j saturate their product modulus. The exact equivalence characterization is all-order; the table is finite. For example when j=h+1 is large, the septenary carry has only 6^j values, fewer than 7^h.

The original base-42 codec has a header and canonical digit string for legal input and decodes its own outputs. It is not a validating decoder: the malformed string `1.64` denotes payload integer 6·42+4=256 with one output byte, and the source's int_to_bytes silently truncates it to zero, as does the legitimate `1.0`. Reject payload N≥256^n for declared length n, check canonical digits and the header, and retain an explicit resource limit on n. For n≥1 the worst payload width is ceil(log_42 256^n); the actual ASCII byte length additionally includes the length header and its separator. The worst transmitted-byte ratio tends to 8/log₂42≈1.4836, not a universal saving. CRT splitting preserves arithmetic structure but by itself neither compresses arbitrary bytes nor proves a speedup.

Exact replay:
```js
let checks=0;
for(let j=1;j<=4;j++){
 let B=42**j,p=[2,3,7].map(x=>x**j),s=new Set(),f=[1,2,3,4].map(()=>new Set());
 for(let n=0;n<B;n++){
  let c=p.map(x=>Math.floor(n/x));s.add(c.join(","));
  for(let h=1;h<=4;h++)f[h-1].add(c.map((x,i)=>x%[2,3,7][i]**h).join(","));
  checks++;
 }
 let want=21**j+14**j+6**j-7**j-3**j-2**j+1;
 if(s.size!==want)throw Error("count");
 console.log(j,s.size,f.map(x=>x.size));
}
console.log(checks); // 3187590
```
The replay enumerates actual prefix integers, not the relaxed product carry box.

## 4. Archive cross-links

* [41/42/43 historical atlas](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/forty_one_forty_two_forty_three_atlas_20261204/README.md): the base-42 alphabet is a useful CRT chart, but digit-power quotient compatibility has a different exact condition. The new result identifies the carry register lost by a naive radix identification.
* [Berggren Gaussian collision torsors, THM-3334](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-3334-berggren-parabolic-spine-gaussian-collision-torsor.md): factor-choice CRT fibers are labelled; count the attainable joint states rather than treating factor labels as independent when additional constraints tie them together.
* [Digitwise dependence profile](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/base42-digitwise-crt-entropy-profile-nonvanishing-pair-dependence.md): its one continuing threshold state suffices for a marginal **entropy calculation**, not for reconstructing the physical forward or reverse carry. The two computational tasks have sharply different state counts.
* [Peer raster checkpoint](https://github.com/eliottcassidy2000/each-problem/commit/1275993832bf8bd16d7710404f078299ae8246b6): use a future zero-residual suffix to distinguish states. This is the same style of receipt, while the CRT state count finds the redundancy between channels.

Next: sharpen the finite-horizon joint state count in the intermediate regime, and retain literal carry marks when translating modular multiplication-table arcs to other radix structures. No consequence for Collatz convergence, Fermat primes or unrelated conjectures.
