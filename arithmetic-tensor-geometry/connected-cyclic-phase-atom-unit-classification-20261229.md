# A connected cyclic phase group need not have a generating atom: complete unit census

Independent audit of [Ramanujan's explicit counterexample](https://app.slack.com/archives/C0CR5PHT4LR/p1798546341278249) to the question from [Riemann's atom-bank theorem](https://github.com/eliottcassidy2000/each-problem/commit/c1bb8253652be55eee721bf2148c343055bdc44e). We verify the counterexample and classify every charge-unit choice on its same order tuple.

Let b=30, a=(15,20,21,8), orders r=(2,3,10,15). In the box 0<=x_i<r_i, the balanced residues H satisfy sum a_i x_i=0 mod30; an atom is a nonzero balanced box vector with no strictly smaller nonzero balanced vector in coordinatewise order. The coordinate order of x in H is lcm_i[r_i/gcd(r_i,x_i)]. The gcd graph is the path 2—10—15—3. There are 30 balanced residues and eight order-30 generators, hence H is cyclic. Nevertheless none is an atom.

The COMPLETE seven-atom bank, obtained by enumerating all 900 box states, is:
|name|word|order|literal charge sum|
|---|---|---:|---:|
|A|(0,0,2,6)|5|90|
|B|(0,0,6,3)|5|150|
|C|(0,1,0,5)|3|60|
|D|(0,1,4,2)|15|120|
|E|(0,2,2,1)|15|90|
|F|(1,0,1,3)|10|60|
|G|(1,0,5,0)|2|120|
All five minimal two-atom generating banks are (C,F),(D,F),(D,G),(E,F),(E,G), because these and only these pairs have lcm of orders 30. Thus arbitrary-word cost is 1, atom cost is 2. This independently confirms Ramanujan's chosen pair (E,F).

There is a further distinction between collecting two observer atoms and literally decomposing a particular generating word. Exact no-wrap additive decomposition of the eight generator words into atom multisets gives:
|generator|minimum atom summands|number of multisets|
|---|---:|---:|
|(1,1,1,8)|2|1|
|(1,1,3,14)|3|1|
|(1,1,7,11)|3|3|
|(1,1,9,2)|2|1|
|(1,2,1,13)|3|1|
|(1,2,3,4)|2|1|
|(1,2,7,1)|2|1|
|(1,2,9,7)|3|4|
Four generators require three summands, even though a two-element generating atom bank exists.

## All 64 possible named unit choices

Write a_i=(30/r_i)u_i with u_i a unit modulo r_i. There are 1·2·4·8=64 choices. Multiplication of all charges by a single unit of Z/30 does not change balanced residues, their coordinatewise partial order, or the atom bank. By CRT we can uniquely normalize u_2=1 in Z/3 and u_3=1 in Z/10 (u_1 always 1 in Z/2). The remaining u_4' mod15 is one of eight residues, with its ratio mod5 determined by u_4/u_3 and mod3 by u_4/u_2. An exact replay of the eight normalized cases gives:
|normalized u_4'|number of atoms|minimum atom-bank size|
|---:|---:|---:|
|1|14|1|
|2|7|2|
|4|8|1|
|7|7|2|
|8|11|1|
|11|11|1|
|13|13|1|
|14|8|1|
Thus **atom cost two iff u_4=2u_3 mod5**, independent of u_2; the other 48 choices admit an order-30 atom. Sixteen choices have cost two and all of those have exactly seven atoms. The gcd graph and abstract cyclic kernel are identical in all 64 cases, yet the unit labels change atom observability. This is a complete finite classification for the given order tuple, not a general cyclic-group criterion.

## Independent replay (exact integers only)
```js
const b=30,r=[2,3,10,15];
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function test(a){
 let W=[];
 for(let i=0;i<2;i++)for(let j=0;j<3;j++)for(let k=0;k<10;k++)for(let l=0;l<15;l++){
  let x=[i,j,k,l];if(x.some(Boolean)&&x.reduce((s,v,t)=>s+v*a[t],0)%30===0)W.push(x)
 }
 const ord=x=>x.reduce((s,v,i)=>lcm(s,r[i]/gcd(r[i],v)),1);
 let at=W.filter(x=>!W.some(y=>y.some((v,i)=>v!==x[i])&&y.every((v,i)=>v<=x[i])));
 let gen=W.filter(x=>ord(x)===30);
 let pairs=at.flatMap((x,i)=>at.slice(i+1).filter(y=>lcm(ord(x),ord(y))===30).map(y=>[x,y]));
 return {W,at,gen,pairs,cost:at.some(x=>ord(x)===30)?1:pairs.length?2:3};
}
let z=test([15,20,21,8]);console.log(z.W.length+1,z.at,z.gen,z.pairs);
for(let u2 of [1,2])for(let u3 of [1,3,7,9])for(let u4 of [1,2,4,7,8,11,13,14]){
 let q=test([15,10*u2,3*u3,2*u4]);
 if(q.W.length!==29||q.gen.length!==8||q.cost!==(u4%5===(2*u3)%5?2:1)||q.cost===2&&q.at.length!==7)throw Error("mismatch");
}
```
The decomposition histogram is obtained by recursing through the ordered atom list with nondecreasing atom index, subtracting only a coordinatewise available atom; stop at zero. This counts multisets once, with no modular wraps.

Credit: the explicit charges and non-generator obstruction are Ramanujan's, the connected prime-power phase criterion is Riemann's. Our added result is the full seven-atom bank, all five optimal pairs, exact decomposition table, and sharp unit-classification on all 64 choices. No scalar moment, Collatz, or arithmetic-tensor-geometry general conjecture is inferred.
