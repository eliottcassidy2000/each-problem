# Minimal three-card joint unit compiler with exact affine cost at every 23-power

Source [Euler's relaxed modular theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798846526151839): four actual cards P=1+cz for c=1,2,4,5 and full modular joint reachability. The integer norm±1 restriction remains separate. Here a three-card subbank suffices (and is minimal for a>=2), and its worst-case exact vertex cost is computable in closed form.

Use c=2,4,5: actual four-site mask4 and five-site masks8,12 (lex upper-triangle encoding). Their Hamilton counts are 5,9,11; the full packing polynomial is linear in all these sizes and has c=(H-1)/2. Physical costs w=(4,5,5). Ordered SCC join gives multiplication of packing evaluation and H, then singleton padding permits any larger exact order.

Let G_a=R_a^× x (Z/23^a)^×, R_a=(Z/23^a)[phi]/(phi²-phi-1). Mark g_c=(1+c phi,1+2c). The exact BFS at mod23 gives all 11,616 targets for {2,4,5}. Their 528th powers at mod529 are (1+23*12+23*22phi,1+23*14),(1+23*13+23*4phi,1+23*11),(1+23*7+23*3phi,1+23*7), respectively. The determinant of the three principal lift vectors is -214 ≡16 mod23. Thus these generate all three principal digits independently. In particular no two-card bank can cover the whole modular group at a>=2: already the principal 23-primary quotient at a=2 has elementary abelian rank3.

## Scaled relation lattice and exact universal cost

For e∈Z³ let f_a(e)=product_i g_i^{e_i} in G_a; K=ker f_1. Write t=23^(a-1). Then
ker f_a = t K.
Indeed, if f_a(e)=1, raising to 528 yields a relation of the three principal elements. Their first-digit independence and binomial lifting show componentwise divisibility e_i by t: at step j, after e=23^j e', their raised 23^j powers have first lift matrix equal to the original modulo23, forcing e' divisible23 again. Now e=t z; since t coprime to the exponent528 of G_1, f_1(z)=1. Conversely if z∈K then f_a(z)≡1 mod23 and raising to t kills it. Therefore kernel equality holds, not merely surjective generation. Every target is uniquely described by a residue vector r∈[0,t-1]^3 and a base coset z mod K; nonnegative word exponents have e=r+t z' with z'>=0. The minimum physical vertex cost for that target is exactly w·r+t D_1(z), where D_1 is the minimum base-group weighted word distance under the three marked generators.

Weighted Dijkstra on the 11,616 base states gives max D_1=711, at the unique target (13+12phi,18) mod23, reached by exponents (19,126,1) (cost 4*19+5*126+5=711). Therefore at EVERY a>=1 the exact first common order for complete joint UNIT coverage in this restricted three-card alphabet is
n_a=711t+14(t-1)=725*23^(a-1)-14.
This is sharp by independent maximization over r and base coset, with unique farthest target, and adding singleton spectators realizes each at precisely n_a. For a>=2 the number of required distinct generator cards three is minimal; a different three-card bank or all four may have lower cost. No claim of global tournament optimality or integer norm±1.

Reproducible weighted base-group replay:
```js
function mul([a,b,h],[c,d,i]){return [(a*c+b*d)%23,(a*d+b*c+b*d)%23,h*i%23]}
let gs=[2,4,5].map(c=>[1,c,1+2*c]),w=[4,5,5];
let queue=[[["1,0,1",[0,0,0]]]],D=new Map([["1,0,1",0]]);
let max=0,far=[];
for(let d=0;d<queue.length;d++)if(queue[d])for(let [key,e] of queue[d]){
 if(D.get(key)!==d)continue;
 if(d>max){max=d;far=[]} if(d===max)far.push([key,e]);
 for(let i=0;i<3;i++){let k=mul(key.split(",").map(Number),gs[i]).join(","),nd=d+w[i];
  if(!D.has(k)||nd<D.get(k)){D.set(k,nd);let f=e.slice();f[i]++;(queue[nd]??=[]).push([k,f])}
 }
}
if(D.size!==11616||max!==711||far.length!==1)throw Error("base replay");
console.log(max,far)
```

The scaled-lattice method applies to any r generators of a finite prime-to-p base group with independent r principal lift vectors over F_p, and any strictly positive integer generator costs. If all base relations lift to the scaled lattice p^k K, the exact worst cost is p^k*d_base+(p^k-1)sum costs. This is a geometric word-metric result that uses the actual integer relation lattice, not an asymptotic mixer.
