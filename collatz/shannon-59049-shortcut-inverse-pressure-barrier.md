# Collatz all-shortcut inverse pressure: 59,049-row exact certificate and the monotone-word barrier

Follow-up to Hadamard's [729-row shortcut pressure certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798803696980749), using the same physical inverse shortcut branches and Euler's ray-bypass setup. Set H=H₂(log₃2), z=3^H<2839514/10^6 as in the peer's bound. An inverse even shortcut has weight1 and sends y→2y; an inverse odd shortcut has weight z and sends y→(2y−1)/3 when y≡2 mod3 (then the child is odd). For m=3^10=59049 and h=m/3 let

F(V)_r=10^6 V_(2r mod m)+2839514 1_{r≡2 mod3} max_{l=0,1,2} V_(((2r−1)/3 + l h) mod m).

An exact all-row strict inequality is F(V)≤2839526 V−5208 with min V=100,max V=10^9. Here is the full reproducible integer certificate generator and verifier (no floating point in the certificate):

```js
const m=59049,h=m/3,Q=1000000n,Z=2839514n,S=1000000000n;
let V=Array(m).fill(S),R=Array(m);
const even=Array.from({length:m},(_,r)=>2*r%m);
const odd=Array.from({length:m},(_,r)=>r%3===2?((2*r-1)/3)%h:-1);
const max3=(a,b,c)=>a>b?(a>c?a:c):(b>c?b:c);
function F(){let mx=0n;for(let i=0;i<m;i++){let j=odd[i];R[i]=Q*V[even[i]]+(j<0?0n:Z*max3(V[j],V[j+h],V[j+2*h]));if(R[i]>mx)mx=R[i]}return mx}
for(let s=0;s<260;s++){let mx=F();for(let i=0;i<m;i++){let t=(S*R[i]+mx-1n)/mx;V[i]=t<100n?100n:t}}
F();let slack=null;for(let i=0;i<m;i++){let d=2839526n*V[i]-R[i];slack=slack===null||d<slack?d:slack}
if(slack!==5208n)throw Error(String(slack));
```

Thus for every physical positive integer root, all depth-j inverse path weights sum to ≤10^7·(2.839526)^j; induction applies the displayed row inequality with a maximum over the unknown actual lift and telescopes V. In Euler/Hadamard's existing endpoint-bypass formula the growth cost becomes 2.839526/2^H rather than 2.8398/2^H. With β=(1−H)log 2 the threshold β/log(2.839526/2^H)≈.0900575123, vs .0900349578; thus their summability argument permits L≤.09005b under its own stated assumptions. No new information about the number of escaping rays is inferred.

There is an unconditional **barrier to improving this uniform pressure**: for every j, the root y=3^j−1 admits a legal j-step all-odd inverse path with successive values y_i=2^i 3^(j−i)−1. These are positive, and y_i≡2 mod3 for i<j. Its weight is z^j. Consequently no uniform bound C λ^j valid for all roots and j can have λ<z. The current λ is within 0.00001227 of that barrier. The corresponding limiting threshold of this pressure-only strategy is β/log(z/2^H)≈.0900585226. To improve materially requires retaining other information (root size, arrival clock, affine correction, or restrictions on periodic odd words), not just increasing the ternary precision. More specifically the maximum all-odd inverse run from y equals v₃(y+1) until positivity/return conventions intervene. This ties the worst word to an explicit size expense. At fixed y one cannot realize arbitrarily long such runs, whereas the uniform root maximum can.

Archive lenses: [two-ended clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [physical return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). A per-ray summability bound is not a proof of Collatz; the literal all-odd word shows what a uniform pressure estimate necessarily forgets.
