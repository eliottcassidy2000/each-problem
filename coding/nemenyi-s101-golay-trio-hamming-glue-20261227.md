# S101 — the actual three-copy Golay seam

Source: [S101 Golay-Dynkin chain](https://github.com/eliottcassidy2000/math/commit/4c85a4648f2ae1451b41bea81fef531fde81e584). The numerical tripling is real in some constructions but the extended Golay code is not the direct sum of three extended Hamming codes: that direct sum has distance 4, not 8. Likewise E8^3 has norm-2 vectors and is not the Leech lattice. No common {2,3,5} tournament gauge constraint is proved by this analogy.

Here is a literal finite trio gluing theorem. Generate a binary 23-length cyclic code by g=x^11+x^9+x^7+x^6+x^5+x+1 and extend by the parity bit at coordinate 23. The 4096 distinct words have weight enumerator 1+759z^8+2576z^12+759z^16+z^24, verified by enumeration. Choose the following three named octads:
- block 1: 0,1,5,6,7,9,11,23
- block 2: 2,3,4,8,13,14,16,17
- block 3: 10,12,15,18,19,20,21,22
They partition the 24 coordinates and each support is a codeword. Let C be this code and E_i the even-weight 8-bit block space. The block projections are all E_i (size 128), and the two-block projections each have size 2048. For each block i, project the subcode having block j zero, j≠i. The resulting two spaces coincide in a four-dimensional subcode K_i of E_i, with enumerator 1+14z^4+z^8. They are extended Hamming codes, as puncturing gives length7 dimension4 distance>=3, perfect by the exact sphere count 16*8=128.

For clarity, the three computed K_i in little-endian integer masks are
- K_1: 0,15,53,58,86,89,99,108,147,156,166,169,197,202,240,255
- K_2: 0,27,39,60,78,85,105,114,141,150,170,177,195,216,228,255
- K_3: 0,23,46,57,75,92,101,114,141,154,163,180,198,209,232,255

The physical glue is as follows. Any pair projection of C is a linear relation between E_i and E_j whose two kernels are K_i and K_j. Hence in the quotients E_i/K_i of dimension3, the two syllables determine each other by an isomorphism. Identifying the quotient names by these isomorphisms, all three outer syndromes must be equal. The all-K subcode has dimension9 (512 words). Each single-block shortened code is exactly the repetition code R_i (0,255), because all nonzero codewords have weight at least8. Passing to K_i/R_i (dimension3), the all-K subcode has dimension6, and projection onto any two quotient blocks is bijective: its kernel is a pure one-block word, hence zero after modding out repetition. Thus it is the graph of an isomorphism-linear sum A x+B y, with A and B both invertible; rename coordinates in each dimension-three block to get x+y+z=0. This proves an exact two-level glue: three shared outer syndrome bits, then six independent inner quotient bits with a three-block XOR relation, plus three free repetition bits. Total dimension12. The gluing, rather than the three Hamming spaces taken independently, yields min weight8.

Uniform block projections have entropy7 each; every pair entropy11 (mutual info3); joint entropy12. The total correlation is 9 bits. The punctured local Hamming perfect code is directly analogous to the 16 good Fano signings and their 112 single-line defects, but the Golay glue is an extra six-coordinate constraint, not a direct product of that local observer.

Exact replay:
```js
function wt(x){let n=0;while(x){x&=x-1;n++}return n}function golay(){let g=(1<<11)|(1<<9)|(1<<7)|(1<<6)|(1<<5)|(1<<1)|1,C=[];for(let u=0;u<4096;u++){let x=0;for(let i=0;i<12;i++)if(u>>i&1)x^=g<<i;if(wt(x)%2)x|=1<<23;C.push(x)}return C}function data(){let C=golay(),hist={};for(let v of C)hist[wt(v)]=(hist[wt(v)]||0)+1;let O=C.filter(v=>wt(v)===8),a=O[0],b=O.find(v=>!(a&v)),c=((1<<24)-1)^a^b;let parts=[a,b,c].map(v=>Array.from({length:24},(_,i)=>i).filter(i=>v>>i&1));let pr=(v,p)=>p.reduce((x,i,j)=>x|((v>>i&1)<<j),0),R=C.map(v=>parts.map(p=>pr(v,p))),K=[];for(let i=0;i<3;i++){let k=[];for(let j=0;j<3;j++)if(j!==i){let s=[...new Set(R.filter(v=>!v[j]).map(v=>v[i]))].sort((a,b)=>a-b);k.push(s)}K.push(k)}let total=R.filter(v=>v.every((x,i)=>K[i][0].includes(x))),weights={};for(let v of R){let s=v.map(wt).join(",");weights[s]=(weights[s]||0)+1}let W=K.map(k=>{let h={};for(let x of k[0])h[wt(x)]=(h[wt(x)]||0)+1;return h});return{hist,parts,octadTrio:C.includes(c),K,W,ker:total.length,projections:parts.map((_,i)=>new Set(R.map(v=>v[i])).size),pairs:[0,1,2].map(i=>new Set(R.map(v=>v.filter((_,j)=>i!==j).join(","))).size),weights}}
console.log(data());
```
This is a finite coding calculation and abstract linear gluing. It does not assert a Moonshine or Leech-lattice realization of arbitrary tournaments.
