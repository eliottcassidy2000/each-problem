# S287 transfer: the correlated 2-adic/13-adic reset has additive basis order 11

2026-12-30. Chronological transfer 697/5415, index5344 (S287). Frozen source https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session287_padic_cores_20261112/reset/PROOF.md .

The archive proves minimum formal additive order 2 in Z_2 and 3 in Z_13 separately, but does NOT assert independent CRT addresses. The correlated diagonal set

 K = { (Phi_13(x,y), Psi_2(x,y)) : x,y are infinite binary sequences }

in Z_13 x Z_2 has **minimum simultaneous additive basis order exactly eleven**:

 11K=Z_13 x Z_2, but 10K is not the whole product.

The same eleven addresses suffice at every finite depth, with the archive's literal physical length-realization bound. This is formal addition of normalized two-observable responses, not an operation adding actual integer Hamilton counts.

## 1. Named joint digit alphabet

Work in G=Z/13 x Z/8, of size104. Root states 0,1,2,3 correspond to (x0,y0)=(0,0),(0,1),(1,0),(1,1). Archive root values and later pair increments, in the order 00,01,10,11, are:

|state|root (=Phi_13 mod13,Psi_2 mod8)|joint derivative alphabet at all subsequent depths|
|---|---|---|
|0|(0,0)| (0,0),(3,7),(11,5),(1,4) |
|1|(3,7)| (0,0),(3,7),(2,5),(5,4) |
|2|(11,5)| (0,0),(7,7),(11,5),(5,4) |
|3|(5,4)| (0,0),(7,7),(2,5),(9,4) |

These are paired increments from ONE bit-pair; taking the Cartesian product of the two marginal alphabets would give false extra choices. At depth t>=1 the actual increment after quotienting the previous precision is multiplied by the common unit factors (q/13)^t mod13 and (q/8)^t mod8, where q=104/471. The mixed XY term has no effect on higher-digit increments except via the root derivatives modulo13; at2 its coefficient after normalization has valuation6. Thus the table is valid uniformly in all preceding prefixes, by the archive's bilinear formula and leading-valuation computation.

## 2. Lower bound: one explicit missing joint root

The target (0,3) is not the sum of ten root states. Discard the zero state, and let a,b,c count the three nonzero root states, with a+b+c<=10. The two congruences are

 3a+11b+5c=0 mod13,
 7a+5b+4c=3 mod8.

The second gives a=5b+4c-3+8k. Substitution into the first gives k=2c+2 mod13, hence

 a=13+5b+20c mod104.

With a,b,c>=0 and total<=10 the right-hand expression lies between13 and213 and a<=10, so it must wrap at either104 or208. For wrap104, a=5b+20c-91. For c<=3 this forces b+c>=19-3c>=10 and a>=4 (by congruence modulo5); c=4 needs b>=3 and a>=4, total at least11, while c>=5 forces a>=9 and total at least14. For wrap208, 5b+20c>=195 forces c=10 under b+c<=10; then b=0 and a=5, contradiction. Thus ten fail, and fewer fail as 0 belongs to K. Equality of the minimum for this root is witnessed by (a,b,c)=(4,3,4), total11.

## 3. Upper bound: stable root choices

For a multiset of m root states with multiplicities c_0,...,c_3, c_i>=0, sum c_i=m, its root is their weighted sum in G. Its stable later derivative set is the Minkowski sum of c_i copies of the ith joint derivative alphabet. If that set is all G, the root multiset can be chosen for its root value and can lift EVERY later prescribed joint digit: any previously chosen prefixes contribute a known carry, and the common unit scaling is invertible in G.

The following exact finite census supplies a good multiset for all 104 root targets at m=11:

 m | root targets | root targets with a full stable derivative multiset
 1 | 4 | 0
 2 | 10 | 0
 3 | 20 | 0
 4 | 34 | 0
 5 | 51 | 0
 6 | 68 | 14
 7 | 83 | 61
 8 | 94 | 88
 9 | 100 | 99
 10 | 103 | 103
 11 | 104 | 104

At eleven, exactly 346 of the 364 multisets permit full derivative choices. Every root target has at least one; the minimum number of good multisets is one (at encoded targets 3,40,61,84,103, using index 8a+b). The construction is explicit, not a limiting probabilistic argument: enumerate the multisets, keep one for the target root, and at each later level use the same full derivative set to select a tuple of eleven next bit-pairs. Compactness/continuity gives an infinite solution. The archive's finite physical precision identity transfers these selected prefixes to actual length-2r reset words, each on 10r+13 vertices.

Exact executable finite certificate (no external packages):

```javascript
const root=[[0,0],[3,7],[11,5],[5,4]];
const D=[[[0,0],[3,7],[11,5],[1,4]],[[0,0],[3,7],[2,5],[5,4]],
 [[0,0],[7,7],[11,5],[5,4]],[[0,0],[7,7],[2,5],[9,4]]];
const id=(a,b)=>((a%13+13)%13)*8+((b%8+8)%8);
const plus=(x,y)=>id(Math.floor(x/8)+Math.floor(y/8),x%8+y%8);
const alph=D.map(xs=>xs.map(([a,b])=>id(a,b)));
let counts=[];
for(let m=1;m<=11;m++){
 let seen=new Set(), good=new Set(), nGood=0;
 for(let a=0;a<=m;a++)for(let b=0;b<=m-a;b++)for(let c=0;c<=m-a-b;c++){
  let v=[a,b,c,m-a-b-c];
  let r=id(v.reduce((s,x,i)=>s+x*root[i][0],0),v.reduce((s,x,i)=>s+x*root[i][1],0));
  seen.add(r);
  let t=new Set([0]);for(let i=0;i<4;i++)for(let j=0;j<v[i];j++){
   let u=new Set();for(let x of t)for(let y of alph[i])u.add(plus(x,y));t=u;
  }
  if(t.size===104){good.add(r);nGood++}
 }
 counts.push([seen.size,good.size]);
 if(m===10&&(seen.has(3)||seen.size!==103))throw Error("lower bound");
 if(m===11&&(good.size!==104||nGood!==346))throw Error("upper bound");
}
console.log(counts);
```

This provides an exact two-prime joint address cost: the individual 2 and 3 prices understate it by a wide margin. It does not create a physical full-central addition operation, remove the absolute normalization baselines, or prove Chan–Pak.
