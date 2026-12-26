# Signed lifting of repeated-step cycle packings to named arcs

Consider a cyclic group of order n and an odd cyclic list of distinct units a_j with a_(j+1) = -(p-1)a_j. Use all translates of the cycle with p-1 consecutive steps a_j and one closing step a_(j+1), assuming these are simple cycles. Write X_j(v) for its multiplicity when the repeated run starts at v. Let D_a = 1-T^a, with (T^a f)(v)=f(v+a). The arc demand B_j(v) satisfies
```
 B_j = (1+T^(-a_j)+...+T^(-(p-2)a_j)) X_j + T^(a_j) X_(j-1).
```
For integer demands, this system has a signed integer solution if and only if (i) B is balanced at each vertex and (ii) the totals b_j=sum_v B_j(v) satisfy b_j=(p-1)x_j+x_(j-1) for integer x_j.

Indeed put Y_j=D_(a_(j+1))X_j. Multiplication of the arc equations by T^(-a_j)-1 gives Y_j-Y_(j-1)=(1-T^(-a_j))B_j. Balance closes this recursion. Every increment has sum zero. To choose Y_0, take delta at a_1 x_0 minus delta at 0, with positions modulo n. Its first moment modulo n is a_1 x_0. Generally the first moment of (1-T^(-a_j))B_j is -a_j b_j modulo n. Thus the prescribed moments a_(j+1)x_j propagate because a_(j+1)x_j-a_j x_(j-1)=-a_j b_j. Every a_(j+1) is a unit, so its one cyclic difference operator has integer antiderivatives for every sum-zero Y_j. Their sums modulo n are x_j, since the first moment of D_a X is a sum_v X(v) modulo n. Add the appropriate integer constant to each antiderivative to make its sum exactly x_j. Each resulting arc-equation error is constant in v, and its sum is zero, proving the result. Necessity is immediate by counting. Adding p to every demand adds one to every X_j, so sufficiently large uniform capacities in a fixed residue class admit nonnegative solutions.

## Exact 3,641-site parallel-capacity examples

For p=3, ell=15, n=3641 and steps a_j=(-2)^j, the two repeated-step types in each local incidence are the only relations (see the [orbit construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798289648256189)). The [adjacent-type bound](https://github.com/eliottcassidy2000/each-problem/commit/c44597d775de8c4ed85d590d8c4199da894dbd77) leaves at least nine arcs if capacity b is 1 mod 3, and fifteen if b is 2 mod 3. Choose the residual closed walk starting at 0 with the step indices given in the replay below. Its arcs are distinct and the demanded counts have the relaxed optimal totals. At b=1 the signed antiderivative range is [-1,2], hence at b=4 the range is [0,3]. At b=2 it is [0,2]. Each replay checks all 54,615 named arc equations. Uniform shifts by three extend these exact optima in their classes. This is a multigraph packing, not a decomposition of a simple uniform blowup: the latter must additionally place each cycle on compatible endpoint sheets.

```js

const n=3641,L=15,M=(x)=>((x%n)+n)%n,a=[1];for(let j=1;j<L;j++)a.push(M(-2*a[j-1]));
const MNE=e=>n*e%3;
function solve(e,word){
const z=Array.from({length:L},(_,j)=>MNE(e)===2&&j%2===0&&j<L-1?1:0);
const b=Array.from({length:L},()=>new Int32Array(n).fill(e));
let v=0;const removed=new Set();for(const j of word){b[j][v]--;removed.add(j+':'+v);v=M(v+a[j]);}if(v||removed.size!==word.length)throw Error(v);
const Y=new Int32Array(n);Y[M(a[1]*(Math.floor(n*e/3)+z[0]))]++;Y[0]--;
const X=[];
for(let j=0;j<L;j++){
if(j)for(let v=0;v<n;v++)Y[v]+=b[j][v]-b[j][M(v-a[j])];
const y=new Int32Array(n), step=a[(j+1)%L];let v=0,c=0,s=0;
for(let i=0;i<n;i++){y[v]=c;s+=c;c-=Y[v];v=M(v+step);}
const k=(Math.floor(n*e/3)+z[j]-s)/n;if(c||!Number.isInteger(k))throw Error([j,c,s,z[j]]);
X.push(y.map(t=>t+k));
}
for(let j=0;j<L;j++)for(let v=0;v<n;v++)if(X[j][v]+X[j][M(v-a[j])]+X[(j+L-1)%L][M(v+a[j])]!==b[j][v])throw Error('entry');
return {min:Math.min(...X.map(row=>Math.min(...row))),max:Math.max(...X.map(row=>Math.max(...row))), physicalRows:n*L};
}
const out=[];
for(const e of [1,2]){
const z=Array.from({length:L},(_,j)=>MNE(e)===2&&j%2===0&&j<L-1?1:0);
const w=[];for(let j=0;j<L;j++)for(let k=0;k<MNE(e)-2*z[j]-z[(j+L-1)%L];k++)w.push(j);
out.push({e,w,minimum:solve(e,w)});
}
console.log(JSON.stringify(out));
```
