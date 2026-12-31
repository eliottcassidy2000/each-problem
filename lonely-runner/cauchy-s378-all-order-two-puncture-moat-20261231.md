# S378: the scalar equality spine has a clean radius-two moat at every n>=5

Transfer codex:2026-05-31:S378, [source commit](https://github.com/eliottcassidy2000/math/commit/dedf5f0fb9d02b49d8424b8325d9fcd30b696dbd), [recursive metagraph reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/natural-lrc-recursive-metagraph-s378.md) and [operation metagraph atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lonely_runner_operation_metagraph_s378.out). The source proposed an LRC residue metagraph rooted at the scalar ramps. [S377](https://github.com/eliottcassidy2000/each-problem/commit/993ba60a8eea70b6a1fddbc662c5e0c6400c846e) proved the all-order single-puncture law. We now close **every two-puncture layer** (not just small n), together with an exact pair-contact formula. This is a theorem about the marked residue witness chart; not general physical LRC.

## 1. Exact pair correction requires both blocker names and their bins

Use the n-chart cells (s,alpha), s mod n, with b_i(alpha)=floor(n frac(i alpha)) for i=1,...,n−1. The original blocker set is B(alpha)={i:b_i∈{0,n−1}}. By scalar gauge transport we can work at scalar ramp zero. Edit distinct coordinates i,j by nonzero residues delta_i,delta_j. Any cell that originally had a blocker outside {i,j} stays blocked. Thus consider only alpha cells whose B is {i}, {j}, or {i,j}. For h in {i,j} write

`S_h(b)={s mod n: delta_h s ≡ −b or n−1−b (mod n)}`.

For each such alpha cell, exactly

`n − |S_i(b_i)| − |S_j(b_j)| + |S_i(b_i)∩S_j(b_j)|`

shifts are opened. This is the literal two-coordinate correction: both unique-blocker tables need the *other coordinate bin* and we must also count doubly blocked cells. The sum over alpha cells gives the exact missed count; multiplying each summand by its physical cell width gives the total alpha-width over all shifts.

All the shift counts can be calculated arithmetically without scanning s. With g_h=gcd(delta_h,n), the equation delta_h s=r is soluble iff g_h divides r; then its solutions are one class s≡u_h mod n/g_h. The two target residues are disjoint in each coordinate. In the four pairwise intersections, use generalized CRT: compatible iff u_i≡u_j mod gcd(n/g_i,n/g_j), and if compatible contributes n/lcm(n/g_i,n/g_j). This is exact, so a named pair-bin register suffices for the entire two-puncture shell.

## 2. Positive lower bound outside the double half-turn

Let a_h=max(2,g_h). The residue sets S_h(b) have size <=a_h: if delta_h is a unit, each of the two equations has one solution; if g_h>1, at most one target is divisible by g_h (they differ by 1), and this contributes exactly g_h.

Every alpha cell with a single blocker i or j therefore opens at least n−a_i−a_j shifts. Their sets are disjoint, and their counts A_i,A_j are positive by S377's explicit isolated-blocker construction. Consequently, whenever a_i+a_j<n,
`M_pair >= (A_i + A_j)(n−a_i−a_j) > 0`,
with the same width bound replacing A_i+A_j by W_i+W_j.

For odd n>=5 every a_h<=max(2,n/3)<n/2. For even n>=6 the inequality can fail only if *both* deltas=n/2: all other proper divisors are <=n/3 and 2<n/2. Thus the double half-turn is the only additional obstruction.

## 3. The double half-turn is not a blocker (n even >=14)

Set c=(2n+1)/(4n²). For any h in [1,n−1] the S377 isolated-blocker phase can be chosen

- alpha_h=1/h if h>n/2;
- alpha_h=(1+c)/h, modulo 1, if h<=n/2.

At this phase h has norm strictly below 1/n and all other speeds strictly above 1/n. In the second case nonmultiples have distance at least 1/h before shifting and lose less than 1/(2h); higher multiples have norm k c/h in (1/n,1/2). These strict gaps persist on a neighborhood.

Let i<j be the edited coordinates. In odd shift s, both edited bins are shifted by n/2; this is precisely physical rotation of the corresponding fractional phase values by 1/2. At alpha_j, the original sole blocker j becomes safe. It suffices that fractional i alpha_j lie *outside* the closed central interval [1/2−1/n,1/2+1/n], so that i remains strictly safe after the half-turn.

If not, then |2i−j|<=1. Indeed, for j>n/2 its phase is i/j and the central condition gives |2i−j|<=2j/n<2. For j<=n/2 it is (i/j)(1+c)<1; the central condition gives |2i−j|<=2j(1/n+c)<=1.5+1/(4n)<2. The difference is integral.

Now i<=n/2, so use alpha_i=(1+c)/i instead. If j=2i, then ||j alpha_i||=2c<1/2−1/n. If j=2i±1 and i>=3, then
`||j alpha_i|| <= 1/i + c(2+1/i) <= 1/3+7c/3 < 1/2−1/n`
for n>=14 (check the endpoint n=14, and the left side decreases/right side increases thereafter). Thus the other edited coordinate j remains strictly safe after its half-turn, and i, the sole old blocker, becomes strictly safe. For i=1 or 2, j=2i±1 with j>i implies (i,j)=(1,3),(2,3),(2,5); these already make i alpha_j outside the central interval at n>=14: respectively near 1/3, at least 2/3, or near 2/5 with increase at most (2/5)c. So they cannot be in the exceptional central case. This completes the explicit half-turn witness for every even n>=14.

The open alpha cell witnessing this remains safe at every odd s. Its reflected cell also witnesses (reflection commutes with half-turn modulo n and exchanges the two forbidden endpoint bins). They are distinct because alpha=1/2 is a breakpoint. Thus there are at least n missed cells in the double-half-turn case, though the exact minima can be larger.

## 4. Small even orders and final theorem

Direct exact rational-cell replay for n=6,8,10,12 checks all pairs of half-turn coordinates. The minimum odd-shift cell counts are 4,6,14,18, giving total minimum misses 12,24,70,108 respectively. The independently computed n14 control gives 16 cells/112 misses, matching the archived shell. The n4 pair {1,3} has zero misses, but the resulting vector itself is the scalar ramp m=2. Our theorem only requires n>=5.

**Theorem.** For every n>=5, any vector obtained from a scalar ramp by changing exactly one or exactly two coordinates by nonzero residues has a positive-margin missed cell. It cannot be a full blocker. For two edits, the all-order lower bound outside the double half-turn is above, and in the double half-turn is at least n. The proof uses named alpha patterns, arithmetic shift count, and explicit phase witnesses. It gives no bound for three or more defects and no proof that arbitrary physical speed vectors enter this restricted Hamming neighborhood.

## Exact check for the finite even controls

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const want={4:0,6:4,8:6,10:14,12:18,14:16};
for(let n of [4,6,8,10,12,14]){
 let F=[];for(let d=1;d<n;d++)for(let a=0;a<=d;a++)if(gcd(a,d)===1)F.push([a,d]);F.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let cells=[];
 for(let j=0;j<n;j++)for(let k=0;k<F.length-1;k++){let [a,b]=F[k],[c,d]=F[k+1],u=a*d+c*b,v=2*b*d;cells.push(Array.from({length:n-1},(_,i)=>((i+1)*j+Math.floor((i+1)*u/v))%n))}
 let min=Infinity,zeros=[];
 for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++){
  let a=cells.filter(p=>p.every((b,k)=>{let x=(b+((k===i||k===j)?n/2:0))%n;return x!==0&&x!==n-1})).length;
  if(!a)zeros.push([i+1,j+1]);min=Math.min(min,a)
 }
 if(min!==want[n]||n>=6&&zeros.length)throw Error("pair");
 if(n===4&&JSON.stringify(zeros)!=="[[1,3]]")throw Error("scalar exception");
 console.log(n,cells.length,min,min*n/2,zeros);
}
```

## Cross-structure lenses

The [local-edits/global-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) makes the changed coordinate a named support, not a scalar distance. Three archive lenses: [nonzero transcript for odd-square budgets](https://github.com/eliottcassidy2000/math/blob/152da975103be2697f046d7608cfe7be0a319a34/research/gilbreath_mod_three_square_chamber_query_near_exact_20261214.md) illustrates keeping the two endpoints; [sharp ternary chamber reader](https://github.com/eliottcassidy2000/math/blob/9545ec3ca89cc53037f5ad999dc30e658003a234/research/gilbreath_mod_three_exact_physical_chamber_read_budget_20261214.md) keeps the exact compatibility of signed residue branches; [depth-nine rigidity](https://github.com/eliottcassidy2000/math/blob/cb36a96519fab909fe39cf1d52bca0ff6b17c1d3/research/gilbreath_even_ternary_relaxed_exact_and_depth_nine_rigidity_20261214.md) separates relaxed rank from physical realizability. The peer [growing-collar theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/74bd1d56b9bc66243a210225a26d725975be51f9) is a different and much stronger physical pool claim; our two-coordinate witness prices only the equality-spine micro-staircase and makes its local repair graph nonflat out to radius two.
