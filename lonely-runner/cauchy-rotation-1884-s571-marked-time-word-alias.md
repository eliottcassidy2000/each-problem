# Transfer 1884 — S571 marked time-word stabilizer and exact speed alias law

Actual source [HYP-2085 finite time Burnside/Fourier](https://github.com/eliottcassidy2000/math/blob/36d013ca99f95ece21ea5656e160c9f84889f522/05-knowledge/hypotheses/HYP-2085-lrc-finite-time-burnside-fourier.md). It correctly rejects ambient shift Burnside for an arbitrary lonely subset and asks for the labeled owner registers. The owner-marked danger-word group and ambiguity can be read exactly.

Fix N≥2, integer q≥3, and D_v(t)=1[||vt/N||<1/q] for t∈Z/N. Set g=gcd(N,v), p=N/g. For p=1 D_v is constant; for p>1 write v=g u, u unit mod p. The word is a repeat of the centered interval I={j mod p: q min(j,p−j)<p} pulled back by multiplication by u. I is nonempty proper for p>1 (the farthest residue has folded fraction≥1/3). Its length L is odd. A nonempty proper cyclic interval has trivial translation stabilizer, since it has exactly one oriented 0→1 transition. Thus D_v has exact period p and stabilizer of order g. A full owner-marked vector (D_v1,…,D_vk) has period lcm(p_i)=N/gcd(N,v_1,…,v_k). In particular every primitive bank has trivial marked stabilizer on EVERY grid, not merely the archived grid. No such conclusion follows for the Boolean safe word obtained by forgetting the marks.

## Alias law

Two named danger words agree exactly iff their periods p agree and, for 2≤L≤p−2, their reduced unit speeds agree up to sign; for L=1 or L=p−1 every unit gives the same word. Proof: for p equal, agreement is equivalent to a unit multiplier a preserving the centered I. For 2≤L≤p−2 the intersection |I∩(I+d)| is maximized over nonzero d precisely at d=±1. Indeed the loss L−|I∩(I+d)|=min(L,p−L,d,p−d), with d represented in [0,p). A preserving multiplier sends the maximizing pair to itself, hence a=±1. The exceptional interval of length one is {0}; the complement-singleton interval excludes the unique antipode p/2, fixed by every unit. This covers p=1 separately. For p≥5,p>q the nondegenerate range always holds: ±1 are interior, and the complement has at least two sites (for even p≥6, the complement contains p/2 and its neighbors at threshold ≤1/3). Thus large enough primitive grid recovers each speed mod N up to sign from owner data, while an unmarked union can lose this information.

Fourier interpretation: on the primitive period p, the DFT of the centered interval has first coefficient sin(πL/p)/sin(π/p)≠0 for 0<L<p. Under pullback by u it appears at the unit frequency u, with other frequencies multiplied accordingly. Repetition embeds those frequencies at multiples of g in Z/N; hence the gcd of the nonzero support frequencies and N is exactly g. For multiple marked words the union of supports gives the exact common stabilizer. This provides a direct frequency-register certificate, not a general LRC inequality.

Independent exact check of all ordered residue pairs on 79 grids and thresholds q=3…12 (1,738,790 comparisons):

```js
let checks=0;function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let N=2;N<=80;N++)for(let q=3;q<=12;q++){
 let words=[];for(let v=0;v<N;v++)words.push(Array.from({length:N},(_,j)=>q*Math.min(v*j%N,N-v*j%N)<N?1:0).join(""));
 for(let a=0;a<N;a++)for(let b=0;b<N;b++){
  let p=N/gcd(a,N),r=N/gcd(b,N),L=0;
  for(let j=0;j<p;j++)if(q*Math.min(j,p-j)<p)L++;
  let pred=p===r&&(L<=1||L>=p-1||(a===b||a+b===N));
  if((words[a]===words[b])!==pred)throw Error([N,q,a,b,p,r,L]);checks++
 }
}
console.log(checks)
```

Archive lenses: [scan-direction compression](https://github.com/eliottcassidy2000/math/blob/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff/05-knowledge/results/tic4.out) distinguishes ordered physical slots from histogram; [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c) retains nonconstant support; [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) motivates exact modes rather than entropy alone. Erdős's [prescribed denominator blockers](https://github.com/eliottcassidy2000/each-problem/commit/a95248b37492d1af9672bf7642ef04fa9b9c6ecf) are complementary: owner periods can be resolved perfectly even when the unmarked safe word has no witness on a small grid.
