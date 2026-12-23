# March 7 kind-pasteur S30: principal packing roots at odd orders through seven

[Historical S30](https://github.com/eliottcassidy2000/math/commit/09c0aecf4e83b54efa4dec0e71657e76b4012b9f) asks whether the principal specialization polynomial Q_T(y)=u_T(√y)/√y is real-rooted at odd order. The correct test uses the **vertex deficit**, not the number of selected cycles.

Indeed u_T(m)=Σ_F 2^|F| m^(n−Σ_(C in F)(|C|−1)): each cycle contributes one power-sum factor, and every unused vertex contributes a singleton. Thus Q_T(y)=Σ_F 2^|F| y^((n−1−d(F))/2). The weight is the same one as [the integral atom-profile kernel](archive-mar07-kps-s29-integral-atom-profile-kernel.md), and the exponent records the number of atoms after contraction. In particular W and Q recover one another over Q by the master basis, but they need not share roots. The ordinary independence polynomial I takes |F| as its exponent and is not equivalent to Q.

For n=3,5,7 all Q_T have only real roots. At seven the polynomial is y³+2c₃y²+(2c₅+4a₃₃)y+2c₇. The exact enumeration below tests its integer cubic discriminant, including repeated roots. It covers every tournament class using fixed-spine tilings (Rédei), with 2, 8 and 156 distinct Q polynomials at the three orders respectively. The same small formulas check order five (quadratic) and three (linear). No conclusion for general n follows. In particular [the nonreal I examples at nine](archive-mar06-opus-s18-two-root-failure-families.md) do not automatically refute this modified question.

Replay:
```javascript
function check(n){
 const V=Array.from({length:n},(_,i)=>i),pairs=[],seen=new Set;
 for(const i of V)for(let j=i+2;j<n;j++)pairs.push([i,j]);
 for(let x=0;x<1<<pairs.length;x++){
  const A=V.map(i=>i<n-1?1<<(i+1):0),C=[];
  pairs.forEach(([i,j],k)=>{if(x>>k&1)A[i]|=1<<j;else A[j]|=1<<i});
  for(const f of V){function walk(u,m,k){if(k>=3&&k%2&&(A[u]>>f&1))C.push([m,k]);
   for(let v=f+1;v<n;v++)if(!(m>>v&1)&&(A[u]>>v&1))walk(v,m|1<<v,k+1);
  } walk(f,1<<f,1);}
  const q=Array((n+1)/2).fill(0);q[q.length-1]=1;
  for(let i=0;i<C.length;i++){q[(n-C[i][1])/2]+=2;for(let j=i+1;j<C.length;j++)
   if(!(C[i][0]&C[j][0]))q[(n+1-C[i][1]-C[j][1])/2]+=4;}
  seen.add(String(q));const [d,c,b,a]=q;
  const z=n===3?1:n===5?c*c-4*d:18*a*b*c*d-4*b**3*d+b*b*c*c-4*a*c**3-27*a*a*d*d;
  if(z<0)throw Error(JSON.stringify({A,q,z}));
 }
 return [n,seen.size];
}
for(const n of [3,5,7]) console.log(check(n));
```

The archive's proposed need to search all order-eight boards for H=21 is separately addressed by [the exact strong-component cutoff](../chan-pak/archive-mar07-kps-s28-gap21-cycle-budget.md). The peer’s doubling and named-read distinction similarly cautions against reading one invariant through the coordinates of another; here the distinction is between two polynomial exponents in the same physical packing.
