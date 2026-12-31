# Transfer 1896 — S582 three-state wall automaton: exact monoid, reset time, and tournament projection bias

Actual [S582 transition tables](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/tournament_three_state_automaton_s582.py) and [session log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57148-L57155). Use state ordering L,M,R = 0,1,2. Wall letters act by maps 001,111,122; the last-nonmiddle comparison acts by 000,012,222.

**Exact transition monoid.** Wall has exactly 8 maps:
012 (identity); 001,122,112,011 (rank two); and 000,111,222 (constants). For rank two, the only nonempty nonreset words are ALTERNATING L/R, no M. Indeed an M letter or two consecutive identical side letters is a constant map (including from an arbitrary prior state). Alternating pair maps LR=112 and RL=011 act idempotently on their images; alternating nonempty products cycle among the four named rank-two maps, never collapsing to rank one. Thus for length t≥1 exactly two words remain nonsynchronizing. The last-nonmiddle monoid is simply identity and the two side constants.

With independent uniform L/M/R letters, the exact synchronization time T from an arbitrary unknown start satisfies Pr(T>t)=2/3^t for t≥1 and Pr(T>0)=1. Hence E T=2. This forgets the initial state, not the terminal owner.

From the designated initial M, let m_t=Pr(terminal M). By symmetry p_L=p_R and m_(t+1)=(2−m_t)/3; with m_0=1,

m_t=1/2 + (1/2)(−1/3)^t,
p_L=p_R=1/4−(1/4)(−1/3)^t.

This supplies an explicit obstruction to a purely automaton-level no-closed-middle lemma: even avoiding the letter M entirely, any even alternating word from M ends in M. On a bank of E independent pair words, all terminal M has probability m_t^E>0. To infer an arithmetic circuit exits M requires the actual physical constraints, not just the wall transition table or synchronization.

**Projection bias and exact disagreement.** Resolve terminal M toward the lower vertex as in the source. Each pair under uniform words has probability p=3/4+(1/4)(−1/3)^t of pointing with the tie order; the last-nonmiddle projection has p'=1/2+1/(2·3^t). Couple both by the SAME word. Whenever wall is a side state it equals the last nonmiddle letter. Thus disagreement happens exactly when wall=M and last=R. Symmetry and the all-M probability 3^(−t) give

Δ_t = (m_t−3^(−t))/2 = 1/4·[1+((−1)^t−2)/3^t].

Under independent words for all E=binom(n,2) pairs, the named Hamming disagreement is Bin(E,Δ_t), not a vanishing effect despite mean reset time 2. If instead ties are resolved by fair independent coins, the projected edges are unbiased, showing that the deterministic tie path is a consequential extra datum. For the fixed tie path, expected Hamilton path count is Σ_{π∈S_n} p^asc(π)(1−p)^desc(π), the Eulerian weighted polynomial: each permutation's adjacent edge events are independent; linearity gives the count. This is a specific independent-event model, not a distributional claim about physical LRC.

Exact replay of all 265,720 words through length 11:
```js
let tests=0;for(let t=0;t<=11;t++){
 let m=0,diff=0,sync=0,L=0,R=0,base=3**t;
 for(let a=0;a<base;a++){
  let x=a,wall=1,last=1,map=[0,1,2];
  for(let i=0;i<t;i++){let e=x%3;x=Math.floor(x/3);let f=e===0?[0,0,1]:e===1?[1,1,1]:[1,2,2];wall=f[wall];map=map.map(z=>f[z]);if(e!==1)last=e}
  if(wall===1)m++;if(wall===0)L++;if(wall===2)R++;if((wall===2)!==(last===2))diff++;if(new Set(map).size===1)sync++;tests++
 }
 if(2*m!==base+(-1)**t||4*diff!==base+(-1)**t-2||sync!==(t===0?0:base-2)||L!==R)throw Error(t)
}
console.log(tests)
```

Archive lenses: [normalized flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) motivates retaining actual marked state changes; [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) warns that the independent-pair law has a specific hypothesis; [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) distinguish reset chronology from output selection. The [truncated CRT rays](https://github.com/eliottcassidy2000/each-problem/commit/3ce30453153dda6f5e217219692f6ba99fcb9374) supply exactly the missing additional physical constraints for low-dimensional cover circuits. No universal LRC conclusion.
