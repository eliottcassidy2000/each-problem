# Paley(19): first exact regular Betti degrees and the equal-chain-sector theorem

[Kind-Pasteur March 10 S51](https://github.com/eliottcassidy2000/math/commit/8ada0357b6ebab5df6f4f41372088e3daf7aa1ee) leaves both the equal-Ω-dimension conjecture and the Paley(19) computation open. Here the first has an all-degree explanation, and the second has an exact finite-field chart through degree three, without a full vertex-labelled matrix.

**Chain-sector theorem.** For a finite abelian Cayley digraph on G with steps S, make one column per allowed step word of length d with start 0. Make one row per forbidden step word of length d−1 that is regular, and form the signed middle-merge matrix P_d. Then over any coefficient ring A the module Ω_d is a direct sum, over starts x∈G, of copies of ker P_d, with a translation permuting these copies regularly. Over any field that splits the characters and has characteristic not dividing |G|, every translation character has exactly the same Ω_d dimension.

Proof: an endpoint deletion always gives an allowed word and cannot enter P_d. Any other deletion leaves the start unchanged; its row is omitted when the merged step is zero because that face has a consecutive repeat. Thus all forbidden equations live individually at each start, and do not change with the start. On passage to characters the kernel is literally the same matrix per sector. The boundary on Ω_d is not generally the same: initial-face terms carry χ(s), and the two endpoint terms in degree one immediately distinguish trivial from nontrivial characters. This resolves chain-sector equality without asserting an equality of Betti sectors.

**Paley(19) replay.** Work over F191, where 5 has order 19. The square steps are 1,4,9,16,6,17,11,7,5. Multiplying by square steps gives two nontrivial character orbits of size nine, so test t=1,5,25. In the table each row records the fixed chain dimension and the boundary ranks in the three representatives, computed by exact forbidden-first elimination.

| d | Ω_d per sector | rank ∂_d trivial | square exponent | nonsquare exponent |
|---:|---:|---:|---:|---:|
| 1 | 9 | 0 | 1 | 1 |
| 2 | 72 | 9 | 8 | 8 |
| 3 | 568 | 63 | 64 | 64 |
| 4 | 4473 | 505 | 504 | 504 |

In fact exponent 2 is nonsquare mod 19 (it is not one of the displayed steps). Adjacent ranks sum to the chain dimension in degrees 1–3 in each orbit. Hence over F191 the ordinary regular reduced H_1,H_2,H_3 vanish. No claim here about H_4 or about comparison with the rational ranks, which would require controlling forbidden-block ranks in characteristic zero too.

```javascript
const read=(d,t=1,m=23)=>{const S=[1,4,9,16,6,17,11,7,5],P=new Map(),F=new Map(),N=x=>(x%m+m)%m,inv=Array.from({length:m},(_,x)=>Array.from({length:m},(_,y)=>y).find(y=>y*x%m===1)),o=19**d,key=w=>w.reduce((x,y)=>19*x+y,0);const add=(v,k,s)=>{const x=N((v.get(k)||0)+s);if(x)v.set(k,x);else v.delete(k);};function go(w){if(w.length<d){for(const s of S)go([...w,s]);return;}const v=new Map();add(v,o+key(w.slice(1)),Array.from({length:w[0]}).reduce(x=>x*t%m,1));add(v,o+key(w.slice(0,-1)),(-1)**d);for(let i=1;i<d;i++){let s=(w[i-1]+w[i])%19;if(s)add(v,key([...w.slice(0,i-1),s,...w.slice(i+1)])+(S.includes(s)?o:0),(-1)**i);}
while(v.size){let k=Infinity;for(const j of v.keys())if(j<k)k=j;const b=v.get(k),B=k<o?P:F;if(!B.has(k)){for(const [j,x] of v)v.set(j,x*inv[b]%m);B.set(k,v);return;}for(const [j,x] of B.get(k))add(v,j,-b*x);}}
go([]);return [9**d-P.size,F.size];};
for(let d=1;d<=4;d++) console.log(d,read(d,1,191),read(d,5,191),read(d,25,191));
```

Three archive roots: S44's stacked forbidden-face pivot rule, S50's Paley(11) split computation, and S56's start-character decomposition. The field-level method is related to [Tang–Yau](https://arxiv.org/abs/2602.04140); the start-preserving forbidden equations explain the equality of dimensions before any eigenvalues are chosen.