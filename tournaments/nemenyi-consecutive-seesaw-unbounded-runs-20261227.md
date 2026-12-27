# S54: consecutive seesaw counterexample and exact amplification

Source [S54](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) conjectured β_pβ_(p+1)=0, with floating-point negative Betti values in its n8 sample. S55 subsequently found exceptions. Here is a concrete independently found integral counterexample and indefinite extension in the archived **distinct-vertex** path complex.

Row masks (bit j records i→j): [162,204,105,241,103,194,129,20]. Exact unit elimination of the raw forbidden boundary (F) and entire raw boundary (U) yields:
p 1..8, A=[28,88,230,486,770,818,423,0],
rank F=[0,27,141,404,724,804,422,0],
rank U=[7,48,181,452,757,817,423,0].
Thus Ω_p=A−rank F; rank d_p=rank U−rank F. All pivots ±1, zero residual. Both raw images are saturated, and actual admissible image is im U intersect allowed-face coordinate lattice, saturated there and in Ω_(p−1). Hence H over Z is torsion-free, Betti (1,0,0,1,1,0,0,0).
For actual regular paths, exact ranks through degree5 instead give H3=Z,H4=0; the consecutive counterexample is specific to distinct-vertex paths. We do not claim the regular consecutive conjecture here.

## Amplification
The ordinal join A→B has every distinct path decomposed into two consecutive runs (empty allowed). In the augmented chain complexes (empty path in degree −1), this identifies Ω_p with direct sum of tensor products Ω_i(A)⊗Ω_j(B) with i+j+1=p. A forbidden face can occur only INTERNAL to one run, and uniquely names its shore and the other run. Thus admissibility is exactly membership in the tensor of the two admissible kernels; over Z each kernel splits off its free allowed-path lattice because image is free. Signed deletion yields the shifted augmented tensor differential. Iteration gives reduced Künneth with degree shift r−1 for r factors. For r ordinal copies of this eight-board, all reduced groups are free, generated in degrees **4r−1+j, j=0,...,r**, with ranks binom(r,j): pick j factors in degree4 and r−j in degree3. Gives arbitrarily long runs of consecutive nonzero Betti numbers, and binomially large groups. These amplified examples are nonstrong, not a statement of strong regular-path homology.

## Exact replay
```js
function ranksZ(R,D,P){let n=R.length,paths=[[...Array(n).keys()].map(i=>[i])];function rank(L){let piv=[],nonunit=0;for(let z of L){for(let [i,w]of piv){let c=z.get(i)||0;if(c){for(let [j,a]of w){let s=(z.get(j)||0)-c*a;if(s)z.set(j,s);else z.delete(j)}}}if(z.size){let hit=[...z].find(([i,a])=>Math.abs(a)===1);if(!hit)return {rank:piv.length,nonunit:[...z].slice(0,8)};let [i,a]=hit;if(a===-1)for(let [j,b]of z)z.set(j,-b);piv.push([i,z])}}return {rank:piv.length,nonunit:0}}let out=[];for(let p=1;p<=P;p++){let cur=[];for(let q of paths[p-1])for(let i=0;i<n;i++)if((R[q[q.length-1]]>>i&1)&&(!D||!q.includes(i)))cur.push([...q,i]);paths.push(cur);let allowed=new Set(paths[p-1].map(q=>q.join(","))),F=[],U=[];for(let q of cur){let f=new Map(),u=new Map();for(let j=0;j<q.length;j++){let z=q.filter((_,i)=>i!==j);if(z.some((x,i)=>i&&z[i-1]===x))continue;let k=z.join(","),c=(-1)**j;let s=(u.get(k)||0)+c;if(s)u.set(k,s);else u.delete(k);if(!allowed.has(k)){s=(f.get(k)||0)+c;if(s)f.set(k,s);else f.delete(k)}}F.push(f);U.push(u)}out.push({p,A:cur.length,F:rank(F),U:rank(U)})}return out}
for(let d of [true,false])console.log(d,ranksZ([162,204,105,241,103,194,129,20],d,d?8:5));
```
