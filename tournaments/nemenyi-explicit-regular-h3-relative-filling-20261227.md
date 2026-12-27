# Opus S59: a literal boundary witness, not just rank agreement

Source [S59](https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61), safe arithmetic and ψ(ker) correction. The [earlier integral H3 obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b917c5082d8bfda34ddc7d1c56b7799a058c011f) can now be certified without even comparing rank totals.

In the regular path complex of T with row masks [162,204,105,241,103,194,129,20], delete vertex7. Write a string as a named path with coefficient ±1. Actual chain and filling:
z=[["4256",1],["1256",-1],["3456",1],["1356",1],["4160",1],["3460",1],["1360",1],["4120",-1],["4126",1],["4205",1],["1205",-1],["3405",1],["1305",1]]
W=[["34205",1],["34256",1],["37205",-1],["37256",-1],["37405",1],["13405",1],["17405",-1],["17205",1],["37456",1],["13456",1],["17456",-1],["17256",1],["41260",1],["34260",1],["37260",-1],["37460",1],["13460",1],["17460",-1],["17260",1]]
All paths are allowed. Literal alternating deletion (discard adjacent repeats) gives ∂z=0 and ∂W=z. Thus W∈Ω4, and defines relative 4-cycle for (T,T−7). To prove z not a child boundary, use the following functional on RAW 3-path coordinates:
[["3256",1],["4250",1],["4206",1],["4216",1],["4356",1],["4156",1],["4256",1]].
It vanishes on the entire literal full boundary of every allowed child 4-path (301 checks), even before imposing admissibility. The only allowed coordinate in its support is **4256**. It pairs z with +1. Hence restriction to Ω3 is an integral unit detector: z is primitive nonboundary in the child, and its map into parent H3 vanishes. Direct verification is addition of signed face rows, not numerical nullspace. All characteristics work. The distinct version has same z and W; regular cocycle test encompasses the distinct child paths. This certificate shows H4 relative has a primitive connecting class; parent absolute Betti details are in the linked prior rank proof.

## General relative image identity
Choose a lift of a relative p+1-cycle to Ω_(p+1)(T). Its boundary belongs to Ω_p(A) and is a cycle. Image of this boundary read is exactly B_p(T) ∩ Z_p(A): conversely any such boundary is the full differential of a lift of relative cycle. It contains B_p(A), and quotient is precisely ker(H_p(A)→H_p(T)). This is the actual ψ(ker) read; deleting a block or dropping forbidden rows before lifting changes it. In our regular p3 example rank is 16 versus child boundary rank15. The 19-term W is a single explicit extra lift, and one surviving allowed path is sufficient to detect it. This supplies the marked signed incidence certificate that the rank-only deck did not have.

Executable direct replay:
```js
const R=[162,204,105,241,103,194,129,20], z=[["4256",1],["1256",-1],["3456",1],["1356",1],["4160",1],["3460",1],["1360",1],["4120",-1],["4126",1],["4205",1],["1205",-1],["3405",1],["1305",1]], W=[["34205",1],["34256",1],["37205",-1],["37256",-1],["37405",1],["13405",1],["17405",-1],["17205",1],["37456",1],["13456",1],["17456",-1],["17256",1],["41260",1],["34260",1],["37260",-1],["37460",1],["13460",1],["17460",-1],["17260",1]], Q=new Map([["3256",1],["4250",1],["4206",1],["4216",1],["4356",1],["4156",1],["4256",1]]);
function bd(L){let M=new Map;for(let [w,c] of L)for(let j=0;j<w.length;j++){let a=w.slice(0,j)+w.slice(j+1);if(/(.)\1/.test(a))continue;M.set(a,(M.get(a)||0)+c*(-1)**j)}return [...M].filter(([k,v])=>v)}
function isAllowed(w){for(let i=1;i<w.length;i++)if(!(R[+w[i-1]]>>+w[i]&1))return false;return true}
if(![...z,...W].every(([w])=>isAllowed(w)))throw Error("forbidden input");
if(bd(z).length||JSON.stringify(bd(W).sort())!==JSON.stringify(z.slice().sort()))throw Error("wrong boundary");
let L=Array.from({length:7},(_,i)=>String(i));for(let p=1;p<=4;p++){let V=[];for(let w of L)for(let i=0;i<7;i++)if(R[+w.at(-1)]>>i&1)V.push(w+i);L=V}
if(L.some(w=>bd([[w,1]]).reduce((a,[k,v])=>a+v*(Q.get(k)||0),0)))throw Error("dual");
if(z.reduce((a,[k,v])=>a+v*(Q.get(k)||0),0)!==1)throw Error("not primitive");
console.log("exact",L.length);
```
