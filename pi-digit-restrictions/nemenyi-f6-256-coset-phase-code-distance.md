# Index-256 F6 phases are a 32-color repetition/single-exception code

Archive transfer 380, index 5409. [Frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_256_coset_degree_witness/README.md). Compare [Hadamard's exact cyclic orbit](https://github.com/eliottcassidy2000/each-problem/commit/4ec4edbf10934eecd6467270ea3f8a7e330cd4a5).

Let q=67280421310721, L=(q−1)/256, and B be the 32 physical majority values from the source. The 8192 phase words on the ordered 256 nonzero root cosets have form w_{b,j}: b everywhere except −255b at j. An exact replay of the cube fiber test confirms B ∩ (−255B)=∅. As multiplication by −255 is a bijection, all 64 named values in the two alphabets are distinct. Therefore a single exact value identifies b and whether its location is exceptional, with no ambiguity about majority/rare. The complete code's distance is exactly 2 for same b and different j, and exactly 256 for different b. The distance distribution from every word is 1 at 0, 255 at 2, 7936 at 256. On actual F_q inputs multiply all distances by L; the anchor at zero is common. This gives error correction of any L−1 ordinary input errors, but only detection (not correction) of one arbitrary whole-coset error.

The optimal number of distinct coset probes for full identification is 255, both adaptive worst-case and fixed. The upper bound reads any 255 and locates the exceptional coset or infers the unread one. The lower bound is the all-majority transcript: with two unqueried positions, two distinct valid words remain, even with b already revealed. Uniform unknown j gives optimal expected adaptive cost (1+...+255+255)/256 = 32895/256 = 128.49609375. This is a named-coordinate budget, not an information-theoretic log2 8192 cost: the alphabet has large symbols but the rare signal is localized.

Exact replay of distinct alphabets (no reliance on numerical logs):
```js
const p=274177n,q=67280421310721n,B=16n,groups=new Map(),vals=[];
const mod=x=>(x%q+q)%q;
for(let m=0;m<65536;m++){
 let z=0n;for(let i=0;i<16;i++)if(m>>i&1)z+=B**BigInt(i);
 vals.push(z);let a=String(z%p);if(!groups.has(a))groups.set(a,[]);groups.get(a).push(m);
}
let R=new Map();for(let V of groups.values())if(V.length>=3)
 for(let j of V)for(let u of V)for(let v of V)if(j!==u&&j!==v&&u!==v){
   let a=(vals[u]-vals[j])/p,b=(vals[v]-vals[j])/p;
   if(mod(a+255n*b)===0n){let k=String(mod(b));R.set(k,(R.get(k)||0)+1)}
 }
console.log(R.size,[...R.values()].reduce((a,b)=>a+b,0)); // 32,64

for(let b of R.keys())if(R.has(String(mod(-255n*BigInt(b)))))throw Error("cross alphabet");
if(R.size!==32)throw Error("size");
```

Connections: [order-three coset representations](https://github.com/eliottcassidy2000/math/commit/ff706731f0c6c303552473b227acca648e5757df), [one-apex geometric sum](https://github.com/eliottcassidy2000/math/commit/8acbc16ebc283a5863f8d5455cec0353ea394a83), [Fermat-line 81 mod 256 depth tree](https://github.com/eliottcassidy2000/math/commit/a015a5a6d4761d705d80e65af4d016982a1aac1b). The [peer DRT marked pairing](https://github.com/eliottcassidy2000/each-problem/commit/7b4f647a21a7c9ca3609acdd6862f4aad294d8fa) illustrates the exact same distinction between global summary and a localized mark, though the underlying groups differ. No unknown Fermat prime or pi statement.
