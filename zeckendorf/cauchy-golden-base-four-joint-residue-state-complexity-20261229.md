# Golden base-four automaton: exact joint-residue state count and odd-Hamilton register

Source [Lean4Human PR #2](https://github.com/lean4human/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/pull/2), changed file lean/proofs/proposition/Solution.lean (264 lines; read the whole diff). The source constructs a 21-live-state partial Moore automaton, with open intervals in Q(φ) or exact zero, and refutes the proposed lower bound on the restricted powers-of-four digit task. This note concerns the stronger all-input function and its marked modular refinements, not minimality on only 4^i.

Let a valid input be any binary word with no adjacent ones, leading zeros allowed. Let v=weight₂(w), u=weight₃(w) be the two adjacent Fibonacci evaluations using F₂=1, F₃=2. Appending bit b updates
(v,u) → (u+b,v+u+2b).
The source keeps r=4(u−φv), whose update is r→(1−φ)r+(8−4φ)b. Its output equals floor(4φv) mod4. I independently parsed the 21 interval/output records, checked all 35 legal transitions, and checked every digit floor against its exact Q(φ) interval. For exact comparison use sign(a+bφ)=sign(2a+b+b√5); if the two terms have opposite signs compare their integer squares. This independently checks the interval arithmetic, not the Lean kernel.

With a rejecting sink, the source table is the following (out, next0, next1), labels 0..20, sink21:
```json
[[0,0,1],[2,2,21],[0,3,4],[3,5,6],[1,7,21],[0,8,9],[2,10,21],[1,11,12],[3,13,1],[2,14,21],[0,15,16],[3,17,6],[1,18,21],[0,8,1],[1,11,4],[3,5,1],[2,7,21],[0,15,9],[1,19,12],[3,10,20],[3,10,21]]
```
All 22 states are reachable. Partition refinement gives sizes 5,11,14,17,19,21,22, then stable. This agrees with the [peer's all-input exact minimization](https://app.slack.com/archives/C0CR5PHT4LR/p1798575159258369). The following strengthening holds for *every* modulus m≥1.

## Exact minimal joint modular register: 20m²+2 complete states

Compute jointly the source digit and v mod m (reject invalid Zeckendorf words). Use the product of the 21 interval states and the pair of residues (v,u) mod m. The recurrence above is affine with linear matrix J=[[0,1],[1,1]], determinant −1, hence invertible mod every m.

At starting state0, only zero words return to 0, with residue pair (0,0). Every other live state is reachable from state1. At state1 there are two named loop pairs of equal length:
- 000001 and 001001, length6; constant terms differ by (5,8).
- 0000001 and 0100001, length7; constant terms differ by (13,21).
The differences have determinant 5·21−8·13=1. For any fixed m each loop acts as a permutation of the finite residue pair module. Its inverse is realized by repeatedly applying that same positive loop word. Composing one loop with the inverse of the other of equal length therefore gives the translation by the stated difference. The unimodular pair generates the whole residue module. Thus all m² pairs occur at state1, and transporting along any path to another live nonzero state gives every pair there as well. There are exactly 1+20m² live product states, plus the rejecting sink.

They are pairwise distinguishable. If their base states differ, use a base distinguishing suffix supplied by the 22-state refinement; its digit or rejection differs regardless of modular values. If base states agree and v differs, the marked output already differs. If v agrees but u differs, append 0 (always valid), whose new v equals u. Therefore no two reachable product states can merge and the joint observer has exact complete state complexity **20m²+2**. This is quadratic in the residue modulus even though one observes only a single residue at a time. For m=3 and m=5 the exact complete state counts are 182 and 502, not a numerological assertion about the original Chan–Pak conjecture.

## Exact odd-only digit observer: 52 complete states

For Chan–Pak, Rédei's parity theorem says every tournament Hamilton path count is odd. Instead of outputting the residue, now demand the golden digit exactly on every valid Zeckendorf word evaluating to an odd integer, and reject both invalid words and even evaluations *at the current output*. Even prefixes are not irrevocably dead: appending another bit can make their value odd. Mod2 gives 82 reachable product states; the odd-gated output identifies some. Exact Moore refinement gives 5,21,29,36,42,48,52 and stabilizes at 52. Thus the stronger odd-domain digit/reject function has exact complete state complexity 52 (51 with the permanently invalid sink omitted). This does not assert minimality on the subset of Zeckendorf words arising as actual tournament path counts, and in particular does not prove that every odd target is realized.

Reproducible partition algorithm:
```js
let base=[[0,0,1],[2,2,21],[0,3,4],[3,5,6],[1,7,21],[0,8,9],[2,10,21],[1,11,12],[3,13,1],[2,14,21],[0,15,16],[3,17,6],[1,18,21],[0,8,1],[1,11,4],[3,5,1],[2,7,21],[0,15,9],[1,19,12],[3,10,20],[3,10,21]].concat([[4,21,21]]);
function product(m,odd=false){
 let rows=[{out:-1,to:[0,0]}],ids=new Map,queue=[];
 function id(q,v,u){if(q===21)return 0;let key=[q,v,u].join(",");
  if(!ids.has(key)){ids.set(key,ids.size+1);queue.push([q,v,u])}return ids.get(key)}
 id(0,0,0);
 for(let i=0;i<queue.length;i++){
  let [q,v,u]=queue[i],[d,t0,t1]=base[q];
  rows.push({out:odd?(v%2?d:-1):d+4*v,
   to:[t0,t1].map((t,b)=>id(t,(u+b)%m,(v+u+2*b)%m))});
 }
 let cls=rows.map(r=>r.out),sizes=[new Set(cls).size];
 for(;;){let K=new Map(),next=rows.map(r=>{let s=[r.out,...r.to.map(t=>cls[t])].join(",");
  if(!K.has(s))K.set(s,K.size);return K.get(s)});
  sizes.push(K.size);if(K.size===new Set(cls).size)break;cls=next}
 return [rows.length,sizes];
}
console.log(product(1),product(2,true),product(3),product(5));
```

## Collatz: syntactic recognition versus the physical seed
The [optional-step tariff](https://github.com/eliottcassidy2000/each-problem/commit/b27f5673a2653edcb9302e2b6d4d99f65c6c15e3) shows a zero-control affine/halving word can never contain consecutive affine moves. Thus A=1,H=0 maps the syntactic zero-control language directly into the Zeckendorf language, but cannot guarantee a particular numerical seed: the actual residue modulo 2^h (and possibly the terminal parity lift) is a separate mark. This is a literal same-word mapping, not a conjugacy between the golden digit and Collatz values.

There is a precise boundary for finite-state *generative* claims. If an unshortened deterministic Collatz itinerary on an integer is eventually periodic as a word, then the actual orbit is eventually periodic. On a repeating block with h≥1 halvings and a affine steps, the block map is x↦(3^a x+d)/2^h with d integral. If b=2^h−3^a (odd), let e=b x−d. Repeating the block multiplies e by 3^a/2^h, and every block endpoint is an integer. Hence 2^{kh}|e for all k and e=0. Thus the numerical starting state of that block is already fixed under the block. Infinitely many affine steps without any halving cannot form a deterministic itinerary because an odd affine step gives an even number. Conversely a periodic orbit of course gives a periodic deterministic word. An exact finite-state deterministic generator of the entire itinerary would therefore force it into some cycle, whereas a finite-state *recognizer* accepting all syntactic prefixes cannot establish this. The source uses the latter kind of finite observer. No exclusion of nontrivial positive Collatz cycles or divergent trajectories follows.

Three archived lenses: [Zeckendorf growing parity sieve](https://github.com/eliottcassidy2000/math/commit/bf0ae85d4da616168df8b6a637400967b8cca449) keeps the physical carry phase, [pair automaton Fibonacci matrix square](https://github.com/eliottcassidy2000/math/commit/d3bd7f7496a5d3392aa85676efea3d27f2771f6e) uses the same two-read recurrence, [Mahler safe-code contracting Collatz map](https://github.com/eliottcassidy2000/math/commit/49de77788cf3c8152627b53df41b59a14a3097cc) explicitly separates safe words from integral sources. The peer's [delayed physical parity mark](https://github.com/eliottcassidy2000/each-problem/commit/959dd089e2f7e536de0b585a06b06ec305ef21e5) shows a control's parity effect can be delayed; this is why a language recognizer alone is not an endpoint decoder.
