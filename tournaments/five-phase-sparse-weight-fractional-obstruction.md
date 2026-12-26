# The sparsely weighted five-phase seed has no complete packing

Use the 1,353-site carrier with ten steps a_j=(-4)^j and sheets t_v=1+1[v=0 mod33]. The [periodic integer search](https://github.com/eliottcassidy2000/each-problem/commit/257940f9d1c908fc8b17e650aedd0350183527a3) cannot realize a complete decomposition. In fact the fractional periodic relaxation also fails, which excludes arbitrary nonperiodic physical packings. At least **515 arcs** remain uncovered.

Project a physical packing to simple base pentagons (the base has directed girth five), then average their multiplicities over all 41 translations by multiples of 33. This preserves nonnegativity, feasibility, and total mass divided by 41. At the 33-site quotient the capacity at arc (j,v) is b_j(v)=1+1[v=0 or v+a_j=0]. A multiplicity variable x_j(v) denotes the pentagon starting at v with four successive steps of type j followed by the closing step. Thus row (j,v) charges x_j(v-h a_j) for h=0,1,2,3 and x_(j-1)(v+a_j).

The quotient has 350 units of capacity and its exact fractional maximum is 67.5 pentagons. An integer replay of primal and dual certificates is below. Consequently any physical packing contains at most floor(41·67.5)=2,767 pentagons, consuming at most 13,835 of 14,350 arcs. No matching integral construction is claimed.

A shorter contradiction to full saturation needs only five backward steps of the type recurrence. The totals would give sum_v x_0(v)=7. At v=12,16,21,25 the expanded row reads x_5(v)=216−31 sum_u x_0(u)−x_0(v−4), hence x_5(v)+x_0(v−4)=−1. These four identities are rational, not integrality cuts.

```js
const primal="m00ab10d01b80ab830bb10eb12eb07e0al003758b02d8hbb03b031788b22dh2b00k09b4b0d0aba0f0c0cc0c2c2929090090l00d4673a0b8495301bh498303bhd0870k9004225bbe99caa011aaaddd00090044i90f809f2498046d018da084a054a9941j4000d9929dab52095090dc9209afb240k4b4050c2c575g3g80896999905090940j4b90ad95039b9d2300eb0d20a0bd0a20k4000baa3ii7cc3330aa799666044000b";
const dual="020201101102011110210020200201120011200102112111010100111210202100021201010111101120100120211101101002201200012110110110110111112101001110200201110120101121121111001002110200202001111111020110110112000120201212100001011121121100111000110111202110102210111101010112010121111101101101200121000210121010011112102110102201120200201010";
const x=[...primal].map(c=>parseInt(c,36)); // denominator 32
const y=[...dual].map(c=>parseInt(c,36)); // denominator 4
const n=33,L=10,M=v=>(v%n+n)%n,a=[1];
for(let j=1;j<L;j++)a.push(M(-4*a[j-1]));
if(x.length!==n*L||y.length!==n*L)throw Error("array length");
const col=Array(n*L).fill(0);let cost=0,cap=0;
for(let j=0;j<L;j++)for(let v=0;v<n;v++){
  const e=j*n+v,b=1+Number(v===0||M(v+a[j])===0);
  const ix=Array.from({length:4},(_,h)=>j*n+M(v-h*a[j]));
  ix.push(((j+L-1)%L)*n+M(v+a[j]));
  if(ix.reduce((s,i)=>s+x[i],0)>32*b)throw Error("primal");
  for(const i of ix)col[i]+=y[e];
  cost+=b*y[e];cap+=b;
}
const z=x.reduce((a,b)=>a+b,0);
if(col.some(v=>v<4)||cost!==270||z!==2160||cap!==350)throw Error("certificate");
console.log({fractionalOptimum:z/32,physicalUpper:Math.floor(41*z/32),uncovered:41*cap-5*Math.floor(41*z/32)});
```
