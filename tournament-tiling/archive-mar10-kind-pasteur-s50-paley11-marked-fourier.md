# Paley(11) regular path complex: degree-five vanishing over F23

[Kind-Pasteur March 10 S50](https://github.com/eliottcassidy2000/math/commit/5066a1047fd3b11230fbdc6195b231e61a0a1e42) reports β₅=5 in an archived computation and proposes a chain-dimension palindrome. Its listed walk orbit counts already differ from the ordinary regular model (which allows a vertex to recur nonconsecutively). Replaying the genuine regular complex in a splitting field gives a different result. This is a field-specific certificate, not an assertion about rational comparison or about β₆.

## Exact Fourier certificate

Work over F23, where 2 has order 11. Translation splits into the eleven one-dimensional characters, and multiplication by S={1,3,4,5,9} on vertex labels identifies characters within each of two nontrivial orbits of size five. Representatives are t=1,2,4: exponents 0,1,2 with 2 nonsquare mod 11. At degree d the allowed input chart has 5^d step words for each character. Advancing the initial vertex by the first step s contributes t^s; the last deletion has sign (−1)^d; a middle deletion merges successive steps modulo 11 with sign (−1)^i. This gives one stacked matrix with forbidden merged-word rows first, then allowed rows. If its forbidden block has rank r and its full rank is R, the two desired numbers are 5^d−r and R−r, namely dim Ω_d and rank ∂_d on Ω_d. Eliminate forbidden rows first and count allowed pivots afterward; there is no need to build a dense kernel basis.

| d | dim Ω_d per character | ∂ rank, t=1 | ∂ rank, t=2 | ∂ rank, t=4 |
|---:|---:|---:|---:|---:|
| 1 | 5 | 0 | 1 | 1 |
| 2 | 20 | 5 | 4 | 4 |
| 3 | 76 | 15 | 16 | 16 |
| 4 | 285 | 61 | 60 | 60 |
| 5 | 1065 | 224 | 225 | 225 |
| 6 | 3976 | 841 | 840 | 840 |

For all three representative sectors, β₁ through β₅ vanish by subtracting the two incident boundary ranks from each chain dimension. The Ω dimensions can be read from any one because the forbidden block is independent of t: neither an endpoint deletion nor an allowed merge produces a forbidden row. This alone refutes the proposed regular Ω₅ = Ω₆ palindrome over F23 (11715 versus 43736). For any field, Ω₂ has rank 220: each of five forbidden sum labels has disjoint three-lift support in the 25 two-step words per start. The allowed two-letter pairs form a pentagon on the step alphabet; each forbidden triple consists of one square and both orders of one other pair, in contrast with S56's two-lift cancellation.

## Replay
```javascript
const read = (d,t=1,m=23)=>{const S=[1,3,4,5,9],P=new Map(),F=new Map(),N=x=>(x%m+m)%m,inv=Array.from({length:m},(_,x)=>Array.from({length:m},(_,y)=>y).find(y=>y*x%m===1)),o=11**d,key=w=>w.reduce((x,y)=>11*x+y,0);const add=(v,k,s)=>{const x=N((v.get(k)||0)+s);if(x)v.set(k,x);else v.delete(k);};function go(w){if(w.length<d){for(const s of S)go([...w,s]);return;}const v=new Map();add(v,o+key(w.slice(1)),t**w[0]%m);add(v,o+key(w.slice(0,-1)),(-1)**d);for(let i=1;i<d;i++){let s=(w[i-1]+w[i])%11;if(s)add(v,key([...w.slice(0,i-1),s,...w.slice(i+1)])+(S.includes(s)?o:0),(-1)**i);}
while(v.size){let k=Infinity;for(const j of v.keys())if(j<k)k=j;const b=v.get(k),B=k<o?P:F;if(!B.has(k)){for(const [j,x] of v)v.set(j,x*inv[b]%m);B.set(k,v);return;}for(const [j,x] of B.get(k))add(v,j,-b*x);}}
go([]);return [5**d-P.size,F.size];};
for (let d=1;d<=6;d++) console.log(d,read(d,1),read(d,2),read(d,4));
```

Archive links: S40 and S56's two-lift Paley(7) analysis; S44's forbidden-first projection; S50's palindrome test. For the general circulant method see [Tang–Yau](https://arxiv.org/abs/2602.04140).