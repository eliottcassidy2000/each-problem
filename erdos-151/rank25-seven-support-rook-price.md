# Seven-support rank25 pricing: reduce the row-sum exception to a Johnson star

This addresses the first exceptional kernel in the [six-support price](https://github.com/eliottcassidy2000/each-problem/commit/c812c895f6ec07bcea47946d5d7a1a13d63bec7a). In the (7 matching, 1 double-component, 4 tree) carrier, the twelve menus would give surplus 14. Assume the seven matching supports are distinct balanced-cut classes and some named support has all six others at kernel value -1/6. This case is impossible **unless the seven supports form one Johnson star**. Seven supports without such a row are not considered here.

The kernel is \(K(A,B)=(-1)^t/\binom6t\), \(t=|A\cap B|\). Orient the six neighbors to be one swap from the central six-set A: each is a distinct cell (removed element, inserted element) in a 6×6 array. Two swaps sharing a row or column have kernel -1/6, and other pairs have +1/15. Denote their rook adjacency by R. To equalize the seven prices on the named cuts, write the six neighbor weights as v and the central weight as \(w_0=1+\sum v_i/6\). Taking the Schur complement reduces the equations exactly to
\[
 (24I+J-6R)v=30\mathbf1 .
\]
These equations use unordered support cuts, so replacing a physical support by its complement in the chart does not authorize any physical five-core edge charge.

**At most four swaps in each row or column.** There are 6,616 possible labeled rook masks. The exact determinant certificate below gives \(v_i>0\) and \(W=w_0+\sum v_i\le103/5\) in all of them. Therefore the weighted kernel price is 1 at the named cuts and at most \(W/15\le103/75<2\) elsewhere. Applying the [transversal identity](https://github.com/eliottcassidy2000/each-problem/commit/873d5a6ede4d8807389196dc060a64803016b2d4) gives a charge of 28 from seven menus, whereas the total surplus 14 pays strictly less than 28.

~~~js
const parts=[];
function build(a,max){
 if(a.length===6){if(a.every(i=>a.filter(j=>i===j).length<=4))parts.push(a);return;}
 for(let i=0;i<=max+1;i++)build([...a,i],Math.max(max,i));
}
build([0],0);
const pairs=[];
for(let j=1;j<6;j++)for(let i=0;i<j;i++)pairs.push([i,j]);
const keys=new Set();
for(const a of parts)for(const b of parts){
 if(pairs.some(([i,j])=>a[i]===a[j]&&b[i]===b[j]))continue;
 let mask=0;
 pairs.forEach(([i,j],h)=>{if(a[i]===a[j]||b[i]===b[j])mask|=1<<h;});
 keys.add(mask);
}
function det(A){
 A=A.map(r=>r.slice());let prev=1n,sign=1n;
 for(let k=0;k<A.length-1;k++){
  if(!A[k][k]){
   let j=k+1;while(j<A.length&&!A[j][k])j++;
   if(j===A.length)return 0n;
   [A[k],A[j]]=[A[j],A[k]];sign=-sign;
  }
  const p=A[k][k];
  for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++)
   A[i][j]=(A[i][j]*p-A[i][k]*A[k][j])/prev;
  for(let i=k+1;i<A.length;i++)A[i][k]=0n;
  prev=p;
 }
 return sign*A.at(-1).at(-1);
}
if(keys.size!==6616)throw Error("mask count");
for(const mask of keys){
 const A=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>i===j?25n:1n));
 pairs.forEach(([i,j],h)=>{if(mask>>h&1)A[i][j]=A[j][i]=-5n;});
 const d=det(A), nums=A.map((_,k)=>det(A.map(r=>r.map((x,j)=>j===k?30n:x))));
 if(d<=0n||nums.some(x=>x<=0n))throw Error("nonpositive");
 const s=nums.reduce((x,y)=>x+y,0n);
 if(5n*(6n*d+7n*s)>103n*6n*d)throw Error("too expensive");
}
~~~

**Exactly five swaps in a row or column.** Up to permuting the original twelve sites and taking complements, the support representatives are bit masks \(63,126,190,318,574,1086\) and either \(2109\) or \(125\) (depending on whether the sixth swap shares a column with one of the five). In the first case \(w=(6,6,6,6,6,6,0)\); in the second \(w=(63,63,60,60,60,60,15)/10\) in the displayed order. Direct substitution equalizes the named prices. Enumerating the 462 unordered cuts gives maximum price 1 or \(57/50\), respectively: for each cut its exact numerator in units \(1/600\) is the dot product of ten times w with the seven entries of \((60,-10,4,-3,4,-10,60)\) indexed by intersection size. Both maxima are below 2 and give the same contradiction.

**All six swaps in one line.** The seven cuts form a Johnson star. The named matrix has diagonal 1 and off-diagonal -1/6, so its constant vector is null. In fact the full kernel kills the sum of these seven named columns, by the [projection identity](https://github.com/eliottcassidy2000/each-problem/commit/3c02307c8772ef36139bfce6e51a6fced50f4190). Thus for this bank the top harmonic of the seven matching terms is already zero. A different observer, or the capacities of the physical orientations, is necessary. This reduces the original diagonal-dominance failure to one precise zero sector rather than an uncontrolled ill-conditioned inverse.
