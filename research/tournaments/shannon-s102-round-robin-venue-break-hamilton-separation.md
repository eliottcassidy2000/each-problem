# S102 transfer: Fano Hamilton maximization is not venue-break minimization

Source [S102 eight applications](https://github.com/eliottcassidy2000/math/commit/be5fdb5b29394c6685db352b2c6edf234458312d). Its sports scheduling suggestion has a precise but distinct scheduling objective. Model a venue assignment by the tournament arc from home to away, independently of game outcomes. No claim that maximizing Hamilton paths is the unique useful sporting objective.

## Exact all-order cyclic round-robin theorem

For n=2m+1 odd, index teams and rounds by Z/n. Round r has bye r and pairs v with 2r−v. Every unordered pair occurs in exactly one round. Define a cyclic venue break as two successive *played* games of a team having the same home/away sign, closing the cycle and ignoring byes.

There are precisely TWO zero-break venue assignments, global converses, at every odd order. Indeed at team v its 2m played games in cyclic order after its bye occur at r=v+a, a=1,...,2m. A zero-break assignment necessarily has alternating signs plus a team phase. At a game against u=2r−v, the opponent's a-coordinate is n−a, of opposite parity. The required opposite home/away signs force the two team phases to agree. Every pair meets, hence all phases agree globally. Conversely that common phase yields a valid schedule with zero breaks and m home and m away games at each team.

Its step set for home arcs is {2a mod n : a odd, 1≤a≤n−1}. Multiplication by 4^(-1) mod n carries this set to {−m,...,−1}, so the zero-break tournament is exactly the cyclic interval (carousel) tournament up to relabeling and converse. At n=7 this has H=175, not the Paley/Fano 189.

## Fano sign-cube exact signed break energy

Use the [S100 sign chart](https://github.com/eliottcassidy2000/each-problem/commit/5c027c08b7a5216af0bc704cd112a4f8da60c213), seven cyclic lines (i,i+1,i+3) with sign s_i=±1. Every orientation is degree-balanced. At team 0, the venue tape in cyclic played order is (s_6,s_4,−s_6,s_0,−s_0,−s_4); translating indices gives every other tape. Summing (1+bit_i bit_(i+1))/2 around the tapes gives
    B=(35−Σ_i s_i s_(i+1)−Σ_i s_i s_(i+2)+Σ_i s_i s_(i+3))/2
     =14+D_1+D_2−D_3,
where D_j counts sign disagreements at cyclic offset j. The triangle inequality D_3≤D_1+D_2 follows pointwise from the intermediate site i+1. Thus every member of the Fano orientation chart has at least fourteen cyclic venue breaks, and both zero-mask and all-one mask attain fourteen.

Exact 128-mask census (B:count):
    H=189: 14:2, 18:14
    H=171: 14:14, 16:42, 18:28, 20:14, 22:14.
The fourteen nonoptimal H masks with B=14 are rotations of three consecutive 1 bits and their complements. In particular mask 7 has H=171 and B=14, while its unique one-line Hamming Hamilton repair is mask 23, H=189 and B=18. Across all 112 nonoptimal Fano masks, the change in B under the unique Hamilton repair has distribution −4:14, −2:28, 0:28, +2:28, +4:14. The two-objective conflict is exact and symmetric, not a general empirical correlation claim.

Replay:
```js
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const good=m=>[23,46,75].every(r=>pc(m&r)%2===0);
const D=(m,k)=>Array.from({length:7},(_,i)=>((m>>i)^(m>>((i+k)%7)))&1).reduce((a,b)=>a+b,0);
const B=m=>14+D(m,1)+D(m,2)-D(m,3);
let hist={},delta={};
for(let m=0;m<128;m++){let k=(good(m)?189:171)+":"+B(m);hist[k]=(hist[k]||0)+1;if(!good(m)){let r=Array.from({length:7},(_,i)=>m^(1<<i)).filter(good);if(r.length!==1)throw Error("repair");let d=B(r[0])-B(m);delta[d]=(delta[d]||0)+1}}
if(JSON.stringify(Object.keys(delta).sort())!==JSON.stringify(["-2","-4","0","2","4"]))throw Error("delta support");
if(delta[-4]!==14||delta[-2]!==28||delta[0]!==28||delta[2]!==28||delta[4]!==14)throw Error("delta count");
if(hist["189:14"]!==2||hist["189:18"]!==14||hist["171:14"]!==14||hist["171:16"]!==42||hist["171:18"]!==28||hist["171:20"]!==14||hist["171:22"]!==14)throw Error("hist");
```
The n=7 carousel H=175 was separately computed by the exact Hamilton subset DP (steps {2,3,6}). This is a fully specified counterexample to equating the archive's scheduling proposal with minimum venue breaks. It does not refute other scheduling objectives, and it is not a new upper bound for Hamilton paths.

Three archival lenses: [marked arc score load](https://github.com/eliottcassidy2000/math/commit/408d47a3cf24837c54c0915bf09e096cb002981b), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [mixed Walsh quartic mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The Fano code reads Hamilton repair while the venue objective reads quadratic disagreement geometry. The two registers genuinely differ.
