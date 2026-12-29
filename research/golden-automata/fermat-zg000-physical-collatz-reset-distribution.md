# ZG000: the physical Collatz probability law of the golden reset

Source read: [merged A057 PR #2](https://github.com/lean4human/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/pull/2), submitted head 475ea7dc9f8bebc2c95193eb8542e2d4ee324612, merge f7a90382936a6f8fe95e270bea8b42b3c46a1794. Read the complete 264-line [Solution.lean](https://github.com/jianwei-su/L4H-20261211-120342-A057-GoldenRatioBaseFourAutomatonMinimality/blob/475ea7dc9f8bebc2c95193eb8542e2d4ee324612/lean/proofs/proposition/Solution.lean): the 21-state interval table, transition proofs, legal-word characterization, Fibonacci index recurrence, floor computation and final contradiction. The source reports a successful Lean kernel/precheck; this note does not claim a separate full Lean build. The source disproves the specified lower bound for the powers-of-four task by an automaton that works for every valid word; it does not prove minimality for powers alone.

Atlas anchors: [selected cylinders and primitive returns](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/selected-cylinders-and-primitive-return.md) and [mixed-line compiler and golden return stocks](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/mixed-line-four-register-and-golden-return-stocks.md).

## The new exact law

Use ordinary, unaccelerated Collatz letters 0=H (even halving) and 1=A (odd 3x+1). Start with all 21 live states of the golden observer and discard rejected histories, as in [Hardy's exact eighteen-suffix theorem](https://github.com/eliottcassidy2000/each-problem/commit/0cd0a5f9bfb6426d441419aa82a7a23e8e208be5). R(n) is the first length at which the possible image is a singleton. Once attained it stays a singleton on the ongoing legal parity word; this is synchronization of an observer, not convergence of n. For every fixed L, write p_L for the natural density of positive integer starts with R>L (equivalently Haar measure on the dyadic integers).

**Theorem.** p_0=p_1=p_2=p_3=p_4=1, p_5=7/8, p_6=25/32. For L=l+6k, 7<=l<=12, k>=0,
```
p_L = (1 + A_l 4^k + B_l 2^k)/2^(l+6k)
l     7   8   9   10  11  12
A_l  44  56  72  92 112 152
B_l  12  14  16  18  20  22
```
In particular p_L=Theta(2^(-2L/3)), not the uniform-Zeckendorf-word tail 18/F_(L+2). The limiting mean over positive starts other than 1,2,4 is exactly **38861/4960 = 7.834879032258...**, and the limiting variance is **364414181/73804800 = 4.937540390326...**. The two isolated last-bit branches are included; omitting them changes the leading prefactor and the mean.

### Proof: cylinders must be weighted before quotienting

For a legal word w of length L with h zeros and terminal bit b, its physical density is exactly 2^(-h-b). Every nonempty legal word defines a single residue class modulo 2^(h+b). To see this, the current distribution conditioned on the word is Haar on Z_2 if the last letter is H, and Haar on 2Z_2 if the last letter is A. Initially it is Haar on Z_2. On a uniform input half the mass follows either parity, H sends the even half bijectively to Z_2, and A sends the odd half bijectively to 2Z_2 (since 3 is a unit). After A the next H is forced and again uniform. Equivalently each new unforced parity test adds exactly one binary condition in the original starting integer; induction on the affine formula, whose numerator coefficient is odd, proves the single-class form. Counting the unforced tests gives h+b: count all L letters except H immediately following A, of which there are #ones-b. Distinct words of a fixed length are disjoint even though their modulus can differ. Thus in denominator 2^L, the integer numerator contribution of w is 2^(L-h-b).

From the actual source table, the depth-six mask states and subsequent legal ambiguous edges are completely enumerated by the following replay. The 18 states comprise four disjoint directed cycles: 0, 000001, 001, 000101, of lengths 1,6,3,6, and two one-edge exits from the last two cycles ending in dead ambiguous states. Every mask at depth six is reached by one word and every state has exactly one incoming edge in this graph. Consequently every mask has one length-L predecessor word for each L>=6. At depth >=7, prepend the unique preceding six positions of the indefinitely extendible part to get the length L+6 word ending at that same mask. For the all-zero ring, number of ones added is 0; for 000001, one; for the two dense rings and their dead exits, two. Terminal bit unchanged. Thus the numerator contributions multiply by 1,2,4 respectively on a six-step extension. All-zero contributes 1. The grouped sums at lengths 7 through 12 directly give the displayed coefficients. This is a finite exact certificate with an induction, not an extrapolation of a long sample.

Summing tails, E[R]=sum_{L>=0}p_L; E[R^2]=sum_{L>=0}(2L+1)p_L. For l=7,...,12 add
2^(-l)[64/63+16 A_l/15+32 B_l/31]
to the mean after the first seven terms. In the second moment each component c q^{-k} contributes c[(2l+1)q/(q-1)+12q/(q-1)^2] / 2^l, with (c,q)=(1,64),(A_l,16),(B_l,32). Exact simplification gives E[R^2]=152967067/2306400 and the variance above.

For the integer mean (not just the Haar mean), Hardy's logarithmic cutoff follows from the four periodic rails: an r-fold integral return about a fixed rational point requires 2^(hr) to divide the nonzero integer discrepancy (2^h-3^i)n-C, with maximum ratio period/h=3/2. The only positive integral indefinitely ambiguous cycle is 1,2,4. Hence for n<=X outside those three, R(n)<=ceil(1.5 log_2(32X+64))+7. For each L>=6, the exact count of each of the 18 disjoint cylinders in [1,X] differs from X times its density by less than one. Removing the three starts contributes at most three more to the count error. Summing to the cutoff therefore gives a mean error O(log X/X), and the Haar tail beyond the cutoff is O(1/X). Summing the second moments gives O(log^2 X/X). Dividing by X-3 instead of X does not alter these bounds. This proves the claimed actual integer limits, without assuming Collatz.

## Transfer to other bases and to path stocks

For any finite deterministic partial observer in which legal input words have no consecutive ones, suppose the number of ambiguous prefixes is bounded in length. Form the reachable ambiguous-mask graph, retaining the previous-bit state. Every genuinely recurrent strongly connected component is a directed cycle: two internal return choices yield unbounded word multiplicity by concatenation, and a directed connection between distinct cycles likewise yields arbitrarily many choices of time to leave. Consequently the recurrent components are disjoint simple cycles with finite incoming/outgoing acyclic paths. On a cycle of length d with h zeros, the physical probability of one repeat is 2^-h. Taking a common multiple of d gives an exact eventual periodic sum of geometric sequences (finite acyclic paths before and after the cycle give the prefactors). If there is any recurrent ambiguous cycle, the exponential tail is Theta(2^(-gamma L)), gamma=min h/d over accessible ambiguous cycles. If there is none, reset time is bounded. This gives the distributional counterpart of Euclid's dyadic cut-period census, with the number of zeros, not merely period, as the necessary joint register. Every such fixed bounded-ambiguity observer has finite mean reset time since h/d>=1/2. These are assertions about physical parity-prefix density and information loss, not about all integer trajectories reaching 1.

Hardy's tournament embedding of valid words into named Hamilton paths of a single full-chord tournament gives another interpretation: the 18 surviving paths are not equally costly when the paths are read as Collatz residue receipts; assign 2^(-h-b) to each marked path to obtain precisely the theorem. This does not realize all Hamilton counts, nor prove Chan–Pak or ordinary Collatz. The modular residue pair still survives in Cauchy's marked observer.

## Independent replay

```js
const T=[[0,1],[2,-1],[3,4],[5,6],[7,-1],[8,9],[10,-1],
 [11,12],[13,1],[14,-1],[15,16],[17,6],[18,-1],[8,1],
 [11,4],[5,1],[7,-1],[15,9],[19,12],[10,20],[10,-1]];
const S=(1<<21)-1, amb=m=>!!(m&(m-1));
function step(m,b){
 let z=0; for(let j=0;j<21;j++)
  if((m>>j&1)&&T[j][b]>=0) z|=1<<T[j][b]; return z;
}
let W=[["",S]], nums=[1n];
for(let L=1;L<=42;L++){
 W=W.flatMap(([w,m])=>[0,1].map(b=>[w+b,step(m,b)])).filter(([w,m])=>amb(m));
 nums.push(W.reduce((a,[w])=>a+(1n<<BigInt([...w].filter(b=>b==="1").length-
  Number(w.endsWith("1")))),0n));
 if(L===6) {
  const images=new Set(W.map(x=>x[1])), indeg=new Map(W.map(x=>[x[1],0]));
  for(const [w,m] of W) for(const b of [0,1]){
   const z=step(m,b); if(amb(z)){
    if(!images.has(z))throw Error("escape");
    indeg.set(z,indeg.get(z)+1);
    console.log(w,b,W.find(x=>x[1]===z)[0]);
   }
  }
  if(W.length!==18||[...indeg.values()].some(v=>v!==1))throw Error("graph");
 }
 if(L>=7){
  const l=7+(L-7)%6,k=BigInt((L-l)/6),A=[44,56,72,92,112,152],B=[12,14,16,18,20,22];
  if(nums[L]!==1n+BigInt(A[l-7])*4n**k+BigInt(B[l-7])*2n**k)throw Error("weight");
 }
}
const counts=Array(19).fill(0);
for(let n=1;n<=2**18;n++){
 let x=n,m=S;
 for(let L=1;L<=18;L++){
   const b=x%2; m=step(m,b); if(!amb(m)) break;
   counts[L]++; x=b?3*x+1:x/2;
 }
}
for(let L=1;L<=18;L++)
 if(BigInt(counts[L])!==nums[L]*2n**BigInt(18-L))throw Error("physical density");
```
All 262,144 starts in a full residue bank agree at every depth 1...18; weighted ambiguous-word identity checked through length 42. No external code was executed.

Archive lenses (pinned): [small-scale coprime tent offenders](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23517-L23526) distinguish actual masses from generic count; [LPS/tensor code upgrade sketch](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31511-L31521) distinguishes local checkability from quantitative soundness (a sketch, not proven upgrade); [simplex-in-cuboid nesting obstruction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64123-L64133) distinguishes an actual independence polynomial from an algebraic composition with invalid constant term.

Next: obtain the exact zero-count joint histogram on the dyadic golden cut ladder, compare weighted cycle survival with actual descending height, and do not mistake resetting the observer for resetting the integer.
