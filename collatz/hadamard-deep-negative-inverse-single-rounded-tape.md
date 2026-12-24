# Deep negative debt: one rounded tape, four-way exact reverse branching

24 December 2026. This strengthens the physical-intercept distinction in [the entrance entropy deficit](https://github.com/eliottcassidy2000/each-problem/commit/8b7f348e8d68c41d02739df5344e40554050b03f) using the literal relative controller in [the all-cap reset](https://github.com/eliottcassidy2000/each-problem/commit/1eb34d848f9f5bd476a2b09d26299748aaae2bdc). The result concerns the relative rounded-lap graph, not ordinary negative Collatz dynamics.

## Inverse rule
Use the negative chart for s,t≤0, t=s+j−1, j=J[v] with J=(0,1,1,2) and C=(0,1,2,5). The forward edge is
B'=(3B+C_v 3^(−t)−e)/4, v=(e+B)3^(−s) mod4, e∈{0,1,2}.
For any target (t,B') with t≤−1, each v∈{0,1,2,3} gives exactly one inverse edge:
s=t+1−J[v], e≡−B' mod3 with 0≤e≤2,
B=(4B'−C_v3^(−t)+e)/3.
Integrality is immediate because 3|(C_v3^(−t)). The recovered v is valid because mod4, e+B≡−3 C_v3^(−t), hence (e+B)3^(−s)≡−3^j C_v≡v mod4. Every inverse edge is covered, and all four share the same rounded input digit. The two neutral branches are distinct. At depth t≤−h all 4^h inverse paths of length h stay nonpositive; the last may reach zero.

## Strong common tape theorem
At t≤−h, all these 4^h reverse paths share the *entire* rounded reverse word of length h. It is obtained from the single auxiliary recursion Z_0=B', e_i=(−Z_i mod3), Z_(i+1)=(4Z_i+e_i)/3=ceil(4Z_i/3). At backward time i, the actual carry is congruent to Z_i mod 3^(h−i). Induction: the target depth remains at least h−i, so the C_v 3^(−t_i) correction is divisible by 3^(h−i); the digit is determined by the current common residue mod3, and division by 3 reduces precision by one. This proves the common tape.

All 4^h ancestors are distinct states: their forward word is the same reversed rounded tape, and the graph is forward deterministic given that word. Distinct inverse paths starting at an identical state would imply two different forward trajectories, impossible. Their debt displacement d=s_initial−t_final distributes exactly as coefficients of (z^(−1)+2+z)^h: there are binom(2h,h+d) ancestors at displacement d∈[−h,h]. Thus the inverse debt is an exact lazy centered walk even though all rounded digits are fixed; those 2h freely marked parity bits are not input freedom.

## Physical history cap
If an ancestor was reached from the root while never crossing below debt −L, the prior reset bound gives −2≤B≤5·3^L for every nonpositive state. Therefore at most (2h+1)(5·3^L+3) of the 4^h distinct ancestors can have such a history; in the central displacement d=0 slice the bound is only 5·3^L+3 against binom(2h,h). For t=−h and L=h+O(√h), the overall fraction is exponentially small, O(h·(3/4)^h·3^O(√h)). This is an explicit lost-input information bound for the marked reverse controller, not a probability bound for its forward physical path. Uniform reverse branch choice is not the same law as uniform rounded inputs from the root.

## Exact replay
Here are 7,272 inverse edge checks through h=6, retaining the full carry and tape. Arithmetic uses BigInt.
```js
const J=[0,1,1,2],C=[0,1,2,5];
function mod(x,m){return (x%m+m)%m}
function f(s,b,e){
 let v=Number(mod((BigInt(e)+b)*3n**BigInt(-s),4n)),j=J[v],t=s+j-1;
 return [t,(3n*b+BigInt(C[v])*3n**BigInt(-t)-BigInt(e))/4n]
}
let checks=0;
for(let h=1;h<=6;h++){
 let b=BigInt(5*h-11),states=[{t:-h,b,w:""}],z=b,w="";
 for(let i=0;i<h;i++){
  let e=Number(mod(-z,3n));z=(4n*z+BigInt(e))/3n;w+=e;
  let next=[];
  for(let p of states)for(let v=0;v<4;v++){
   let s=p.t+1-J[v],ee=Number(mod(-p.b,3n));
   let x=(4n*p.b-BigInt(C[v])*3n**BigInt(-p.t)+BigInt(ee))/3n;
   let out=f(s,x,ee);
   if(out[0]!==p.t||out[1]!==p.b)throw Error("inverse");
   next.push({t:s,b:x,w:p.w+ee});checks++
  }
  if(next.some(p=>p.w!==w))throw Error("tape");
  states=next;
 }
 if(new Set(states.map(p=>p.t+":"+p.b)).size!==4**h)throw Error("collision");
}
console.log(checks);
```

Three archive roots: [primitive reverse lattice](https://github.com/eliottcassidy2000/math/commit/3759a0b75c37a540c56bd7988eb7120ce82ebb60), [complement support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [tagged carry collisions](https://github.com/eliottcassidy2000/math/commit/a29f92859140ce140074e25345bd739e24c6b3d3). The distinction is between four reverse parity marks and three physical input symbols. The known entropy deficit is not proof of a counterexample, and neither ordinary Collatz nor rounded growth rate 3 follows.
